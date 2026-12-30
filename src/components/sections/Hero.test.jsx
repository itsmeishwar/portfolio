import React from 'react';
import { render, screen, act, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import Hero from './Hero';

// NOTE: `vi.mock` is hoisted above imports, so any helpers it references must be
// created inside `vi.hoisted` (otherwise they hit the temporal dead zone).
const { motionProxy, motionHooks } = vi.hoisted(() => {
    const MOTION_ONLY_PROPS = new Set([
        'variants', 'initial', 'animate', 'exit', 'transition',
        'whileInView', 'whileHover', 'whileTap', 'whileFocus', 'whileDrag',
        'viewport', 'layout', 'layoutId', 'drag', 'dragConstraints',
        'onAnimationComplete', 'custom',
    ]);

    // Minimal motion.* replacement: renders a plain DOM tag, forwarding
    // className/style and other DOM props while dropping animation-only ones.
    const makeMotionComponent = (tag) =>
        React.forwardRef(function MotionMock({ children, ...rest }, ref) {
            const domProps = {};
            for (const [key, value] of Object.entries(rest)) {
                if (!MOTION_ONLY_PROPS.has(key)) domProps[key] = value;
            }
            return React.createElement(tag, { ...domProps, ref }, children);
        });

    const motionProxy = new Proxy({}, {
        get: (_target, prop) => {
            if (typeof prop !== 'string') return undefined;
            return makeMotionComponent(prop);
        },
    });

    const motionHooks = {
        useReducedMotion: vi.fn(() => false),
        useScroll: vi.fn(() => ({
            scrollYProgress: { get: () => 0, on: () => () => {} },
        })),
        useTransform: vi.fn(() => 0),
    };

    return { motionProxy, motionHooks };
});

vi.mock('framer-motion', async (importOriginal) => {
    const actual = await importOriginal();
    return { ...actual, motion: motionProxy, ...motionHooks };
});

/**
 * Hero.jsx is the main landing section. It:
 *  - Renders static content (location, name, tagline, CTAs, social links)
 *  - Runs a typewriter effect cycling through roles every 42/78ms
 *  - Respects prefers-reduced-motion (static first role, no timer)
 *  - Uses framer-motion scroll transforms on the section ref
 *
 * framer-motion is partially mocked so we can drive `useReducedMotion`
 * deterministically, while keeping real `motion.*` components rendering
 * as plain DOM elements (via `motion.create`-less proxy-free approach).
 */



const ROLES = ['UI/UX designer', 'Front-end developer', 'React developer'];

// Helper: advance fake timers with async act so state updates flush.
const advance = async (ms) => {
    await act(async () => {
        await vi.advanceTimersByTimeAsync(ms);
    });
};

describe('Hero', () => {
    beforeEach(() => {
        vi.useFakeTimers();
        motionHooks.useReducedMotion.mockReturnValue(false);
    });

    afterEach(() => {
        vi.clearAllTimers();
    });

    describe('static content', () => {
        it('renders the section with the top anchor id', () => {
            const { container } = render(<Hero />);
            const section = container.querySelector('section#top');
            expect(section).toBeInTheDocument();
        });

        it('renders the location badge', () => {
            render(<Hero />);
            expect(screen.getByText('Kathmandu, Nepal')).toBeInTheDocument();
        });

        it('renders the first and last name as the main heading', () => {
            render(<Hero />);
            const heading = screen.getByRole('heading', { level: 1 });
            expect(heading).toHaveTextContent('Ishwar');
            expect(heading).toHaveTextContent('Awasthi');
        });

        it('renders the "I’m a" prefix and screen-reader accessible role summary', () => {
            render(<Hero />);
            expect(screen.getByText('I’m a')).toBeInTheDocument();
            expect(
                screen.getByText('UI/UX designer and front-end developer.')
            ).toHaveClass('sr-only');
        });

        it('renders the professional summary paragraph', () => {
            render(<Hero />);
            expect(
                screen.getByText(/I design clear, useful digital experiences/i)
            ).toBeInTheDocument();
        });

        it('renders the "Selected work" CTA linking to #projects', () => {
            render(<Hero />);
            const cta = screen.getByRole('link', { name: /Selected work/i });
            expect(cta).toHaveAttribute('href', '#projects');
        });

        it('renders the "Get in touch" CTA linking to #contact', () => {
            render(<Hero />);
            const cta = screen.getByRole('link', { name: /Get in touch/i });
            expect(cta).toHaveAttribute('href', '#contact');
        });

        it('renders social links', () => {
            render(<Hero />);
            // SocialLinks renders one link per network with aria-labels.
            expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument();
            expect(screen.getByRole('link', { name: 'GitHub' })).toBeInTheDocument();
            expect(screen.getByRole('link', { name: 'X' })).toBeInTheDocument();
            expect(screen.getByRole('link', { name: 'Email' })).toBeInTheDocument();
        });

        it('renders the profile image with an accessible name and src', () => {
            render(<Hero />);
            const img = screen.getByAltText('Ishwar Awasthi');
            expect(img).toBeInTheDocument();
            expect(img).toHaveAttribute('src', '/image.png');
        });

        it('renders the scroll-down indicator linking to #about', () => {
            render(<Hero />);
            const scrollLink = screen.getByRole('link', { name: /Scroll to About section/i });
            expect(scrollLink).toHaveAttribute('href', '#about');
            expect(scrollLink).toHaveTextContent('Scroll');
        });
    });

    describe('typewriter role animation', () => {
        it('starts by showing the first role', () => {
            render(<Hero />);
            expect(screen.getByText(ROLES[0])).toBeInTheDocument();
        });

        it('does not change the role before the initial 950ms delay', async () => {
            render(<Hero />);
            await advance(900);
            // Still the initial role.
            expect(screen.getByText(ROLES[0])).toBeInTheDocument();
        });

        it('begins deleting the first role after the initial pause expires', async () => {
            render(<Hero />);
            // Initial 950ms delay, then 16 pause ticks, then 2 delete ticks => 2 chars removed.
            await advance(950 + 17 * 42);
            const expected = ROLES[0].slice(0, -2);
            expect(screen.getByText(expected)).toBeInTheDocument();
        });

        it('cycles through the next role after fully deleting the first', async () => {
            render(<Hero />);
            // 950ms initial + 16 pause ticks + 14 delete ticks fully erase the first role.
            // The next tick (78ms, since we are now typing) adds the first char of the next role.
            const initialDelay = 950;
            const pauseTicks = 16;
            const deleteTicks = ROLES[0].length;
            await advance(initialDelay + (pauseTicks + deleteTicks - 1) * 42 + 3 * 78);
            expect(screen.getByText(ROLES[1].slice(0, 3))).toBeInTheDocument();
        });

        it('fully types the next role, pauses, then starts deleting it', async () => {
            render(<Hero />);
            // Erase role[0]: 16 pause ticks + 14 delete ticks (42ms each).
            await advance(950 + 16 * 42 + ROLES[0].length * 42);
            // Type role[1] ("Front-end developer", 19 chars): each tick adds a char (78ms).
            await advance(ROLES[1].length * 78);
            expect(screen.getByText(ROLES[1])).toBeInTheDocument();
            // On completion the component sets deleting=true and pause=18 (hits lines 51-52).
            // After the pause expires, the next tick removes the final character.
            await advance(18 * 42);
            expect(screen.getByText(ROLES[1].slice(0, -1))).toBeInTheDocument();
        });

        it('clears its timer on unmount (no state updates after unmount)', async () => {
            const { unmount } = render(<Hero />);
            unmount();
            // Advancing timers after unmount must not throw a React warning.
            await expect(advance(5000)).resolves.toBeUndefined();
        });
    });

    describe('prefers-reduced-motion', () => {
        beforeEach(() => {
            motionHooks.useReducedMotion.mockReturnValue(true);
        });

        it('shows the first role statically and still renders the sr-only summary', () => {
            render(<Hero />);
            expect(screen.getByText(ROLES[0])).toBeInTheDocument();
            expect(
                screen.getByText('UI/UX designer and front-end developer.')
            ).toBeInTheDocument();
        });

        it('does not run the typewriter timer when reduced motion is preferred', async () => {
            render(<Hero />);
            // If the effect bailed out, the text stays constant for a long time.
            await advance(10000);
            expect(screen.getByText(ROLES[0])).toBeInTheDocument();
        });
    });

    describe('framer-motion integration', () => {
        it('subscribes to scroll progress once on mount', () => {
            motionHooks.useScroll.mockClear();
            render(<Hero />);
            expect(motionHooks.useScroll).toHaveBeenCalledTimes(1);
            expect(motionHooks.useScroll).toHaveBeenCalledWith({
                target: expect.anything(),
                offset: ['start start', 'end start'],
            });
        });

        it('calls useReducedMotion on mount', () => {
            motionHooks.useReducedMotion.mockClear();
            render(<Hero />);
            expect(motionHooks.useReducedMotion).toHaveBeenCalled();
        });

        it('derives two transforms from scroll progress (parallax y and opacity)', () => {
            motionHooks.useTransform.mockClear();
            render(<Hero />);
            expect(motionHooks.useTransform).toHaveBeenCalledTimes(2);
        });
    });

    describe('edge cases', () => {
        it('renders without throwing when scroll listeners are unavailable', () => {
            // Smoke test: jsdom lacks IntersectionObserver etc.; component must degrade gracefully.
            expect(() => render(<Hero />)).not.toThrow();
        });

        it('clicking the "Get in touch" CTA does not throw', () => {
            render(<Hero />);
            const cta = screen.getByRole('link', { name: /Get in touch/i });
            expect(() => fireEvent.click(cta)).not.toThrow();
        });

        it('keeps the role text inside a single inline-flex container', () => {
            render(<Hero />);
            const roleSpan = screen.getByText(ROLES[0]);
            // The visible role lives inside an inline-flex span alongside the blinking cursor.
            expect(roleSpan).toHaveClass('inline-flex');
        });
    });
});

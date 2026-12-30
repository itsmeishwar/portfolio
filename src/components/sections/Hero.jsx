import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { styles } from '../../styles';
import SocialLinks from '../ui/SocialLinks';
import { FaArrowRight, FaArrowDown } from 'react-icons/fa';

const roles = ['UI/UX designer', 'Front-end developer', 'React developer'];

const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const Hero = () => {
    const ref = useRef(null);
    const prefersReducedMotion = useReducedMotion();
    const [currentRole, setCurrentRole] = useState(roles[0]);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start start', 'end start'],
    });
    const yImage = useTransform(scrollYProgress, [0, 1], [0, 120]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

    useEffect(() => {
        if (prefersReducedMotion) return undefined;

        let wordIndex = 0;
        let visibleText = roles[0];
        let deleting = true;
        let pause = 16;
        let timer;

        const typeNextCharacter = () => {
            if (pause > 0) {
                pause -= 1;
            } else if (deleting) {
                visibleText = visibleText.slice(0, -1);
                if (!visibleText) {
                    deleting = false;
                    wordIndex = (wordIndex + 1) % roles.length;
                }
            } else {
                visibleText = roles[wordIndex].slice(0, visibleText.length + 1);
                if (visibleText === roles[wordIndex]) {
                    deleting = true;
                    pause = 18;
                }
            }

            setCurrentRole(visibleText);
            timer = window.setTimeout(typeNextCharacter, deleting ? 42 : 78);
        };

        timer = window.setTimeout(typeNextCharacter, 950);
        return () => window.clearTimeout(timer);
    }, [prefersReducedMotion]);

    return (
        <section id="top" ref={ref} className="relative mx-auto min-h-[92svh] w-full">
            <div className={`${styles.paddingX} relative mx-auto flex min-h-[92svh] max-w-7xl flex-col items-center justify-between gap-10 pt-28 lg:flex-row lg:gap-16 lg:pt-20`}>
                {/* Left Column - Content */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="z-10 flex-1 pt-6 text-center lg:pt-0 lg:text-left"
                >
                    <motion.p
                        variants={item}
                        className="mb-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)] sm:text-sm"
                    >
                        <span className="inline-block h-px w-8 bg-[var(--accent)]" />
                        Kathmandu, Nepal
                    </motion.p>

                    <h1 className={`${styles.heroHeadText} mb-4`}>
                        <motion.span variants={item} className="block">Ishwar</motion.span>
                        <motion.span variants={item} className="block text-[var(--accent)]">Awasthi</motion.span>
                    </h1>

                    <motion.p
                        variants={item}
                        className="mb-6 flex min-h-8 items-center justify-center gap-2 text-base font-semibold text-[var(--accent-blue)] sm:text-lg lg:justify-start"
                    >
                        <span aria-hidden="true">I’m a</span>
                        <span aria-hidden="true" className="inline-flex items-center">
                            {prefersReducedMotion ? roles[0] : currentRole}
                            <span className="ml-1 inline-block h-5 w-px animate-pulse bg-[var(--accent-coral)]" />
                        </span>
                        <span className="sr-only">UI/UX designer and front-end developer.</span>
                    </motion.p>

                    <motion.p
                        variants={item}
                        className="mx-auto mb-8 max-w-xl text-sm leading-7 text-secondary sm:text-base lg:mx-0"
                    >
                        I design clear, useful digital experiences and build them into responsive web interfaces. My work moves between product flows in Figma, thoughtful interaction design, and front-end development with React.
                    </motion.p>

                    <motion.div
                        variants={item}
                        className="mb-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"
                    >
                        <a
                            href="#projects"
                            className="group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 font-bold text-white transition-colors hover:bg-[var(--accent-blue)]"
                        >
                            <span>Selected work</span>
                            <FaArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                            href="#contact"
                            className="rounded-full border border-[var(--black-100)] px-7 py-3.5 text-center font-bold text-white-100 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                            Get in touch
                        </a>
                    </motion.div>

                    <motion.div
                        variants={item}
                        className="flex justify-center lg:justify-start"
                    >
                        <SocialLinks />
                    </motion.div>
                </motion.div>

                {/* Right Column - Profile Image */}
                <motion.div
                    style={{ y: yImage, opacity }}
                    className="relative z-10 flex flex-1 items-center justify-center pb-14 lg:justify-end lg:pb-0"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
                        className="relative h-64 w-64 sm:h-80 sm:w-80 lg:h-[25rem] lg:w-[25rem]"
                    >
                        {/* Constrained hairline orbit */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
                            className="absolute -inset-6 rounded-full border border-dashed border-black-100"
                        >
                            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-white-100" />
                        </motion.div>

                        {/* Still ring */}
                        <div className="absolute -inset-3 rounded-full border border-black-100" />

                        <div className="relative w-full h-full rounded-full border border-black-100 p-1.5">
                            <div className="w-full h-full rounded-full bg-tertiary overflow-hidden">
                                <img
                                    src="/image.png"
                                    alt="Ishwar Awasthi"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Down Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute bottom-6 w-full flex justify-center items-center z-10"
            >
                <a href="#about" aria-label="Scroll to About section" className="group flex flex-col items-center gap-2">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-secondary group-hover:text-white-100 transition-colors">
                        Scroll
                    </span>
                    <motion.span
                        animate={{ y: [0, 5, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                        className="text-secondary group-hover:text-white-100 transition-colors"
                    >
                        <FaArrowDown size={12} />
                    </motion.span>
                </a>
            </motion.div>
        </section>
    );
};

export default Hero;
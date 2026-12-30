import React, { useEffect, useRef } from "react";

/**
 * 3D animated background — VANTA BIRDS (monochrome).
 *
 * Loads the classic browser globals the same way the official Vanta snippet does:
 *   1. three r134 UMD  -> window.THREE
 *   2. vanta.birds UMD -> window.VANTA.BIRDS
 * then mounts the scene into the container ref.
 *
 * The scripts are injected once (shared across every page) and cached.
 * If they fail to load (offline, blocked CDN) the background is simply absent —
 * it never blocks or breaks the page.
 */
const THREE_CDN = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js";
const VANTA_CDN = "https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.birds.min.js";

let scriptsPromise = null;

const loadScript = (src, key) =>
    new Promise((resolve, reject) => {
        if (window[key]) return resolve();
        const existing = document.querySelector(`script[data-vanta-lib="${src}"]`);
        if (existing) {
            existing.addEventListener("load", () => resolve());
            existing.addEventListener("error", () => reject(new Error(`failed: ${src}`)));
            return;
        }
        const script = document.createElement("script");
        script.src = src;
        script.async = true;
        script.dataset.vantaLib = src;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error(`failed: ${src}`));
        document.head.appendChild(script);
    });

const loadVanta = () => {
    if (scriptsPromise) return scriptsPromise;
    scriptsPromise = loadScript(THREE_CDN, "THREE")
        .then(() => loadScript(VANTA_CDN, "VANTA"))
        .then(() => {
            if (!window.VANTA || !window.VANTA.BIRDS) {
                throw new Error("VANTA.BIRDS unavailable");
            }
            return window.VANTA.BIRDS;
        })
        .catch((err) => {
            scriptsPromise = null; // allow a retry on next mount
            throw err;
        });
    return scriptsPromise;
};

const palette = {
    backgroundColor: 0xffffff,
    color1: 0xc8c8c8,
    color2: 0x8a8a8a,
    color3: 0x333333,
};

const Background = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return undefined;

        let effect = null;
        let cancelled = false;

        const prefersReducedMotion =
            window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

        if (!prefersReducedMotion) {
            loadVanta()
                .then((BIRDS) => {
                    if (cancelled) return;
                    effect = BIRDS({
                        el,
                        mouseControls: true,
                        touchControls: true,
                        gyroControls: false,
                        minHeight: 200,
                        minWidth: 200,
                        scale: 1,
                        scaleMobile: 1,
                        colorMode: "lerpGradient",
                        birdSize: 1.2,
                        wingSpan: 25,
                        speedLimit: 4,
                        separation: 26,
                        alignment: 24,
                        cohesion: 18,
                        quantity: 3,
                        ...palette,
                    });
                })
                .catch(() => {
                    /* decorative background only — never break the page */
                });
        }

        return () => {
            cancelled = true;
            if (effect) {
                effect.destroy();
                effect = null;
            }
        };
    }, []);

    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
        >
            <div
                ref={containerRef}
                className="absolute inset-0"
                style={{ opacity: 0.75 }}
            />
            {/* Soft vignette so foreground text always stays readable */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,var(--primary)_100%)]" />
        </div>
    );
};

export default Background;
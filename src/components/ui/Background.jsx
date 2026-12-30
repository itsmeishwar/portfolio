import { useEffect, useRef } from "react";

const Background = () => {
    const backgroundRef = useRef(null);

    useEffect(() => {
        const element = backgroundRef.current;
        if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return undefined;
        }

        let cancelled = false;
        let effect;

        Promise.all([
            import("three"),
            import("vanta/dist/vanta.birds.min"),
        ])
            .then(([THREE, { default: BIRDS }]) => {
                if (cancelled) return;
                effect = BIRDS({
                    el: element,
                    THREE,
                    mouseControls: true,
                    touchControls: true,
                    gyroControls: false,
                    minHeight: 200,
                    minWidth: 200,
                    scale: 1,
                    scaleMobile: 1,
                    backgroundColor: 0xffffff,
                    color1: 0x2e765e,
                    color2: 0xc27a5c,
                    colorMode: "lerpGradient",
                    birdSize: 1.05,
                    speedLimit: 1.7,
                    quantity: 3.5,
                });
            })
            .catch((error) => {
                if (!cancelled) {
                    console.error("Unable to initialize the animated background.", error);
                }
            });

        return () => {
            cancelled = true;
            effect?.destroy();
        };
    }, []);

    return (
        <div
            ref={backgroundRef}
            aria-hidden="true"
            className="vanta-background fixed inset-0 z-0 overflow-hidden bg-primary pointer-events-none"
        />
    );
};

export default Background;

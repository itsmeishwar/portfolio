import { useEffect, useRef } from "react";
import { createBirds, scatterBirds, updateBirds } from "../../utils/birdFlock";

const Background = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext("2d");

        if (!canvas || !context) {
            console.error("Unable to initialize the interactive bird background.");
            return undefined;
        }

        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let width = 0;
        let height = 0;
        let pixelRatio = 1;
        let birds = [];
        let frameId;
        let previousTime = 0;
        const pointer = {
            x: 0,
            y: 0,
            active: false,
            down: false,
            scatterUntil: 0,
            speed: 0,
        };

        const resize = () => {
            const bounds = canvas.getBoundingClientRect();
            width = bounds.width;
            height = bounds.height;
            pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(width * pixelRatio);
            canvas.height = Math.round(height * pixelRatio);
            context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

            if (!birds.length) {
                birds = createBirds(width, height);
                return;
            }

            birds.forEach((bird) => {
                bird.x = Math.min(bird.x, width);
                bird.y = Math.min(bird.y, height);
            });
        };

        const draw = (time) => {
            context.clearRect(0, 0, width, height);
            birds.forEach((bird) => {
                const wing = Math.sin(time * 0.012 + bird.phase) * 0.22;
                const heading = Math.atan2(bird.vy, bird.vx);

                context.save();
                context.translate(bird.x, bird.y);
                context.rotate(heading);
                context.strokeStyle = bird.color;
                context.globalAlpha = 0.82;
                context.lineWidth = 1.6;
                context.lineCap = "round";
                context.beginPath();
                context.moveTo(-bird.size, 0);
                context.quadraticCurveTo(-bird.size * 0.35, -bird.size * (0.72 + wing), 0, 0);
                context.quadraticCurveTo(bird.size * 0.35, -bird.size * (0.72 + wing), bird.size, 0);
                context.stroke();
                context.restore();
            });
        };

        const animate = (time) => {
            const delta = previousTime ? Math.min((time - previousTime) / 16.67, 2) : 1;
            previousTime = time;
            updateBirds(birds, pointer, time, delta, width, height);
            draw(time);
            frameId = window.requestAnimationFrame(animate);
        };

        const getPointerPosition = (event) => {
            const bounds = canvas.getBoundingClientRect();
            return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
        };

        const handlePointerMove = (event) => {
            const position = getPointerPosition(event);
            if (pointer.active) {
                const distance = Math.hypot(position.x - pointer.x, position.y - pointer.y);
                if (distance > 10) {
                    pointer.scatterUntil = performance.now() + 700;
                    pointer.speed = Math.min(distance / 24, 2.4);
                    scatterBirds(birds, position.x, position.y);
                }
            }
            pointer.x = position.x;
            pointer.y = position.y;
            pointer.active = true;
        };

        const handlePointerDown = (event) => {
            if (event.pointerType === "mouse" && event.button !== 0) return;
            handlePointerMove(event);
            pointer.down = true;
            pointer.scatterUntil = 0;
        };

        const handlePointerUp = () => {
            if (!pointer.down) return;
            pointer.down = false;
            pointer.scatterUntil = performance.now() + 300;
            scatterBirds(birds, pointer.x, pointer.y, 0.75);
        };

        const handlePointerLeave = (event) => {
            if (event.relatedTarget) return;
            pointer.active = false;
            pointer.down = false;
        };

        resize();
        window.addEventListener("resize", resize);

        if (prefersReducedMotion) {
            draw(performance.now());
            return () => window.removeEventListener("resize", resize);
        }

        window.addEventListener("pointermove", handlePointerMove);
        window.addEventListener("pointerdown", handlePointerDown);
        window.addEventListener("pointerup", handlePointerUp);
        window.addEventListener("pointercancel", handlePointerUp);
        window.addEventListener("pointerout", handlePointerLeave);
        frameId = window.requestAnimationFrame(animate);

        return () => {
            window.cancelAnimationFrame(frameId);
            window.removeEventListener("resize", resize);
            window.removeEventListener("pointermove", handlePointerMove);
            window.removeEventListener("pointerdown", handlePointerDown);
            window.removeEventListener("pointerup", handlePointerUp);
            window.removeEventListener("pointercancel", handlePointerUp);
            window.removeEventListener("pointerout", handlePointerLeave);
        };
    }, []);

    return (
        <div
            aria-hidden="true"
            className="bird-background fixed inset-0 z-0 overflow-hidden bg-primary pointer-events-none"
        >
            <canvas ref={canvasRef} className="block h-full w-full" />
        </div>
    );
};

export default Background;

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
                const heading = Math.atan2(bird.vy, bird.vx);
                const wing = Math.sin(time * 0.014 + bird.phase) * 0.3;

                context.save();
                context.translate(bird.x, bird.y);
                context.rotate(heading);
                context.strokeStyle = bird.color;
                context.fillStyle = bird.color;
                context.globalAlpha = pointer.down ? 0.95 : time < pointer.scatterUntil ? 0.82 : 0.64;
                context.lineWidth = 0.65;
                context.lineCap = "round";
                context.beginPath();
                context.moveTo(bird.size * 1.25, 0);
                context.quadraticCurveTo(bird.size * 0.4, -bird.size * 0.12, 0, 0);
                context.quadraticCurveTo(
                    -bird.size * 0.55,
                    -bird.size * (0.75 + wing),
                    -bird.size * 1.55,
                    -bird.size * (0.92 + wing)
                );
                context.lineTo(-bird.size * 1.05, -bird.size * (0.42 + wing));
                context.lineTo(-bird.size * 1.55, -bird.size * 0.2);
                context.lineTo(-bird.size * 0.62, -bird.size * 0.08);
                context.quadraticCurveTo(-bird.size * 0.22, bird.size * 0.24, -bird.size * 0.95, bird.size * 0.66);
                context.lineTo(-bird.size * 0.12, bird.size * 0.24);
                context.quadraticCurveTo(bird.size * 0.35, bird.size * 0.2, bird.size * 0.75, bird.size * 0.42);
                context.lineTo(bird.size * 0.42, bird.size * 0.05);
                context.quadraticCurveTo(bird.size * 0.8, -bird.size * 0.1, bird.size * 1.25, 0);
                context.closePath();
                context.fill();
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
            const position = getPointerPosition(event);
            pointer.x = position.x;
            pointer.y = position.y;
            pointer.active = true;
            pointer.down = true;
            pointer.scatterUntil = 0;
            pointer.speed = 0;
        };

        const handlePointerUp = () => {
            if (!pointer.down) return;
            pointer.down = false;
            pointer.scatterUntil = performance.now() + 300;
            scatterBirds(birds, pointer.x, pointer.y, 0.75);
        };

        const handlePointerLeave = () => {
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
        window.addEventListener("pointerleave", handlePointerLeave);
        window.addEventListener("blur", handlePointerLeave);
        frameId = window.requestAnimationFrame(animate);

        return () => {
            window.cancelAnimationFrame(frameId);
            window.removeEventListener("resize", resize);
            window.removeEventListener("pointermove", handlePointerMove);
            window.removeEventListener("pointerdown", handlePointerDown);
            window.removeEventListener("pointerup", handlePointerUp);
            window.removeEventListener("pointercancel", handlePointerUp);
            window.removeEventListener("pointerleave", handlePointerLeave);
            window.removeEventListener("blur", handlePointerLeave);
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

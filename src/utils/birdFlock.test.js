import { afterEach, describe, expect, it, vi } from "vitest";
import { scatterBirds, updateBirds } from "./birdFlock";

const makeBird = (overrides = {}) => ({
    x: 200,
    y: 100,
    vx: 0,
    vy: 0,
    phase: 0,
    orbitAngle: Math.PI / 2,
    orbitSpeed: 0,
    orbitRadius: 40,
    maxSpeed: 4,
    ...overrides,
});

afterEach(() => {
    vi.restoreAllMocks();
});

describe("bird flock interaction", () => {
    it("steers birds toward an orbit around a held pointer", () => {
        const bird = makeBird();
        const pointer = { x: 200, y: 200, active: true, down: true, scatterUntil: 0, speed: 0 };

        for (let frame = 1; frame <= 90; frame += 1) {
            updateBirds([bird], pointer, frame * 16.67, 1, 800, 600);
        }

        const orbitDistance = Math.hypot(bird.x - pointer.x, bird.y - pointer.y);
        expect(orbitDistance).toBeGreaterThan(26);
        expect(orbitDistance).toBeLessThan(45);
    });

    it("pushes nearby birds away while the pointer moves", () => {
        const bird = makeBird({ x: 60, y: 30 });
        const pointer = { x: 10, y: 20, active: true, down: false, scatterUntil: 1000, speed: 1 };

        updateBirds([bird], pointer, 500, 1, 800, 600);

        expect(bird.x).toBeGreaterThan(60);
        expect(bird.y).toBeGreaterThan(30);
    });

    it("lets a bird escape when the cursor is directly over it", () => {
        const bird = makeBird();
        const pointer = { x: 200, y: 100, active: true, down: false, scatterUntil: 0, speed: 0 };

        updateBirds([bird], pointer, 500, 1, 800, 600);

        expect(bird.x).toBeGreaterThan(200);
    });

    it("scatters separate birds in different directions", () => {
        vi.spyOn(Math, "random").mockReturnValue(0.5);
        const birds = [
            makeBird({ x: 50, y: 0 }),
            makeBird({ x: 0, y: 50 }),
            makeBird({ x: -50, y: 0 }),
        ];

        scatterBirds(birds, 0, 0);

        expect(birds[0].vx).toBeGreaterThan(0);
        expect(birds[1].vy).toBeGreaterThan(0);
        expect(birds[2].vx).toBeLessThan(0);
    });
});

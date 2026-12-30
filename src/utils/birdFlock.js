const BIRD_COLORS = ["#176b5b", "#d35f3f", "#3d7180", "#a87928"];
const BIRD_COUNT = 28;

export const createBirds = (width, height) =>
    Array.from({ length: BIRD_COUNT }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        phase: Math.random() * Math.PI * 2,
        orbitAngle: (index / BIRD_COUNT) * Math.PI * 2,
        orbitSpeed: 0.48,
        orbitRadius: index % 2 === 0 ? 54 + Math.random() * 8 : 88 + Math.random() * 8,
        size: 6 + Math.random() * 2.5,
        maxSpeed: 1.5 + Math.random() * 1.2,
        color: BIRD_COLORS[index % BIRD_COLORS.length],
    }));

export const scatterBirds = (birds, x, y, strength = 1) => {
    birds.forEach((bird) => {
        const angle = Math.atan2(bird.y - y, bird.x - x) + (Math.random() - 0.5) * 1.6;
        const impulse = strength * (0.8 + Math.random() * 1.3);
        bird.vx += Math.cos(angle) * impulse;
        bird.vy += Math.sin(angle) * impulse;
    });
};

export const updateBirds = (birds, pointer, time, delta, width, height) => {
    const attracted = pointer.down && pointer.active && time >= pointer.scatterUntil;
    const scattering = time < pointer.scatterUntil;

    birds.forEach((bird) => {
        const dx = bird.x - pointer.x;
        const dy = bird.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const awayX = distance ? dx / distance : Math.cos(bird.phase);
        const awayY = distance ? dy / distance : Math.sin(bird.phase);

        if (attracted) {
            bird.orbitAngle += bird.orbitSpeed * delta * 0.05;
            const radius = Math.min(bird.orbitRadius, Math.min(width, height) * 0.22);
            const radiusY = radius;
            const centerX = Math.max(radius + 12, Math.min(width - radius - 12, pointer.x));
            const centerY = Math.max(radiusY + 12, Math.min(height - radiusY - 12, pointer.y));
            const targetX = centerX + Math.cos(bird.orbitAngle) * radius;
            const targetY = centerY + Math.sin(bird.orbitAngle) * radiusY;
            const previousX = bird.x;
            const previousY = bird.y;
            const targetDistance = Math.hypot(targetX - bird.x, targetY - bird.y);
            const follow = Math.min(1 - Math.pow(0.88, delta), (13 * delta) / (targetDistance || 1));

            bird.x += (targetX - bird.x) * follow;
            bird.y += (targetY - bird.y) * follow;
            bird.vx = bird.x - previousX;
            bird.vy = bird.y - previousY;
        } else if (scattering || (pointer.active && !pointer.down && distance < 105)) {
            const proximity = Math.max(0, 1 - distance / 105);
            const force = scattering ? 0.2 + pointer.speed * 0.05 : proximity * 0.4;
            bird.vx += awayX * force * delta;
            bird.vy += awayY * force * delta;
        } else {
            const drift = time * 0.00012 + bird.phase;
            const targetX = width * (0.5 + Math.sin(drift) * 0.43);
            const targetY = height * (0.5 + Math.cos(drift * 0.83) * 0.38);
            bird.vx += (targetX - bird.x) * 0.00045 * delta;
            bird.vy += (targetY - bird.y) * 0.00045 * delta;
            bird.vx *= 0.995;
            bird.vy *= 0.995;
        }

        if (!attracted) {
            const speed = Math.hypot(bird.vx, bird.vy);
            if (speed > bird.maxSpeed) {
                bird.vx = (bird.vx / speed) * bird.maxSpeed;
                bird.vy = (bird.vy / speed) * bird.maxSpeed;
            }

            bird.x += bird.vx * delta;
            bird.y += bird.vy * delta;

            if (bird.x < -20) bird.x = width + 20;
            if (bird.x > width + 20) bird.x = -20;
            if (bird.y < -20) bird.y = height + 20;
            if (bird.y > height + 20) bird.y = -20;
        }
    });
};

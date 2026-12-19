const r = require("raylib");
const g = require("./geometry");

const createCactus = (ground, screenWidth) => {
    const gapRange = { min: 150, max: 250 };
    const widthRange = { min: 16, max: 32 };
    const heightRange = { min: 8, max: 42 };

    const width = g.getRandomInRange(widthRange);
    const height = g.getRandomInRange(heightRange);
    const gap = g.getRandomInRange(gapRange);

    const color = r.MAROON;
    let x = screenWidth;
    let y = ground.getYOnGround(height);

    return {
        draw: () => {
            r.DrawRectangle(x, y, width, height, color);
        },

        isLeftScreen: () => {
            return x < -width;
        },

        isGapReached: () => {
            return x + gap < screenWidth;
        },

        update: (velocity, dt) => {
            x += velocity.x * dt;
            y += velocity.y * dt;
        },

        getPosition: () => {
            return { x, y, width, height };
        },
    };
};

const createObstacles = (screenWidth, ground) => {
    const velocity = { x: -100, y: 0 };
    let obstacles = [];

    obstacles.push(createCactus(ground, screenWidth));

    return {
        draw: () => {
            obstacles.forEach((cactus) => cactus.draw());
        },

        update: (dt) => {
            obstacles.forEach((cactus) => cactus.update(velocity, dt));

            if (obstacles.at(-1).isGapReached()) {
                obstacles.push(createCactus(ground, screenWidth));
            }

            obstacles = obstacles.filter(
                (obstacle) => !obstacle.isLeftScreen(),
            );
        },

        getObstacles: () => {
            return obstacles;
        },
    };
};

module.exports = {
    createObstacles,
};

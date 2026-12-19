const r = require("raylib");
const { createGround } = require("./ground");
const { createDino } = require("./dino");
const { createObstacles } = require("./obstacles");

const createGame = (width, height) => {
    const gravity = { x: 0, y: 500 };
    const ground = createGround(height, width);
    const dino = createDino(50, 30, 20, ground);
    const obstacles = createObstacles(width, ground);
    let isGameOver = false;

    return {
        draw: () => {
            if (isGameOver) {
                r.DrawText("Game Over", width / 3, height / 4, 50, r.RED);
            }

            ground.draw();
            dino.draw();
            obstacles.draw();
        },

        update: (dt) => {
            if (dino.isCollided(obstacles.getObstacles())) {
                isGameOver = true;
                return;
            }

            if (r.IsKeyPressed(r.KEY_SPACE)) dino.jump();

            dino.update(gravity, dt);
            obstacles.update(dt);
        },
    };
};

module.exports = {
    createGame,
};

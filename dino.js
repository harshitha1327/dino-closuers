const r = require("raylib");
const g = require("./geometry");

const createDino = (initialX, height, width, ground) => {
    let y = ground.getYOnGround(height);
    let x = initialX;

    const jumpVelocity = {
        x: 0,
        y: -300,
    };

    const velocity = {
        x: 0,
        y: 0,
    };

    let isJumping = false;

    return {
        draw: () => {
            r.DrawRectangle(x, y, width, height, r.WHITE);
        },

        jump: () => {
            if (isJumping) return;

            isJumping = true;
            velocity.x = jumpVelocity.x;
            velocity.y = jumpVelocity.y;
        },

        update: (gravity, dt) => {
            if (isJumping) {
                velocity.x += gravity.x * dt;
                velocity.y += gravity.y * dt;
            }

            x += velocity.x * dt;
            y += velocity.y * dt;

            if (ground.isBelow(y, height)) {
                isJumping = false;
                y = ground.getYOnGround(height);

                velocity.x = 0;
                velocity.y = 0;
            }
        },

        isCollided: (obstacles) => {
            for (const cactus of obstacles) {
                if (
                    g.checkCollisionRecs(
                        { x, y, height, width },
                        cactus.getPosition(),
                    )
                )
                    return true;
            }

            return false;
        },
    };
};

module.exports = { createDino };

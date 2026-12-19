const r = require("raylib");

const createGround = (height, width) => {
    const y = height * 0.7;

    return {
        draw: () => {
            r.DrawLine(0, y, width, y, r.WHITE);
        },

        getYOnGround: (height) => {
            return y - height;
        },

        isBelow: (dinoY, dinoHeight) => {
            return dinoY + dinoHeight > y;
        },
    };
};

module.exports = { createGround };

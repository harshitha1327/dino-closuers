const r = require("raylib");
const { createGame } = require("./game.js");

const main = () => {
    const width = 800;
    const height = 400;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(width, height, "Dino");
    r.SetTargetFPS(50);

    const game = createGame(width, height);

    while (!r.WindowShouldClose()) {
        const dt = r.GetFrameTime();
        game.update(dt);

        r.BeginDrawing();
        r.ClearBackground(r.BLACK);
        game.draw();
        r.EndDrawing();
    }
};

main();

import Fastify from "fastify";
import { logger } from "./shared/logger/index.js";

export function buildApp() {
    const app = Fastify({
        loggerInstance: logger,
    });

    app.get("/health", async () => {
        return {
        status: "ok",
        };
    });

    return app;
}

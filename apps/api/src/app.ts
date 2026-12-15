import type { HealthResponse } from "@prepity/core";
import { Hono } from "hono";
import { version } from "../package.json";

const app = new Hono();

app.get("/api/v1/health", (context) => {
  const response = {
    status: "ok",
    service: "api",
    version,
  } satisfies HealthResponse;

  return context.json(response);
});

app.all("/api/v1/*", (context) => context.json({ error: "not_found" }, 404));

export default app;

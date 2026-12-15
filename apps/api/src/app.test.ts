import { HealthResponse } from "@prepity/core";
import { expect, it } from "vitest";
import packageJson from "../package.json" with { type: "json" };
import app from "./app";

it("returns a health response with the API package version", async () => {
  const response = await app.request("/api/v1/health");

  expect(response.status).toBe(200);
  expect(response.headers.get("content-type")).toContain("application/json");
  expect(HealthResponse.parse(await response.json())).toEqual({
    status: "ok",
    service: "api",
    version: packageJson.version,
  });
});

it("returns a JSON 404 for an unknown v1 route", async () => {
  const response = await app.request("/api/v1/nope");

  expect(response.status).toBe(404);
  expect(response.headers.get("content-type")).toContain("application/json");
  expect(await response.json()).toEqual({ error: "not_found" });
});

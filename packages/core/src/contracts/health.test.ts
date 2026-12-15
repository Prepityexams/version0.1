import { expect, it } from "vitest";
import { HealthResponse } from "./health";

it("accepts an ok health response and rejects a down status", () => {
  const response = { status: "ok", service: "api", version: "0.1.0" };

  expect(HealthResponse.parse(response)).toEqual(response);
  expect(
    HealthResponse.safeParse({ ...response, status: "down" }).success,
  ).toBe(false);
});

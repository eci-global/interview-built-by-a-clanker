import { describe, it, expect } from "vitest";
import { registerSchema } from "./auth.js";

describe("registerSchema", () => {
  it("accepts a valid registration", () => {
    const r = registerSchema.safeParse({ username: "alice", email: "alice@example.com", password: "secret1" });
    expect(r.success).toBe(true);
  });

  it("refuses a password shorter than 6 characters", () => {
    const r = registerSchema.safeParse({ username: "alice", email: "alice@example.com", password: "123" });
    expect(r.success).toBe(false);
  });
});

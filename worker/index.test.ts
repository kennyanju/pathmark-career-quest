import { describe, expect, it, vi } from "vitest";
import worker from "./index";

describe("Cloudflare Worker entrypoint", () => {
  it("returns ok JSON on /api/health", async () => {
    const mockEnv = {
      ASSETS: { fetch: vi.fn() },
    } as unknown as Env;

    const res = await worker.fetch(
      new Request("https://example.com/api/health"),
      mockEnv,
    );
    expect(res.status).toBe(200);
    const body = (await res.json()) as { ok: boolean; service: string };
    expect(body.ok).toBe(true);
    expect(body.service).toBe("pathmark-career-quest");
  });

  it("returns 404 JSON for unknown /api/ paths", async () => {
    const mockEnv = {
      ASSETS: { fetch: vi.fn() },
    } as unknown as Env;

    const res = await worker.fetch(
      new Request("https://example.com/api/nonexistent"),
      mockEnv,
    );
    expect(res.status).toBe(404);
  });
});

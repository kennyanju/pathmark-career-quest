export interface CareerQuery {
  region?: string;
  ageBand?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      console.log(
        JSON.stringify({
          message: "health check",
          method: request.method,
          path: url.pathname,
        }),
      );
      return Response.json({
        ok: true,
        service: "pathmark-career-quest",
        timestamp: new Date().toISOString(),
      });
    }

    if (url.pathname.startsWith("/api/")) {
      console.log(
        JSON.stringify({
          message: "unknown api route",
          method: request.method,
          path: url.pathname,
        }),
      );
      return Response.json(
        { ok: false, error: "Endpoint not found" },
        { status: 404 },
      );
    }

    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;

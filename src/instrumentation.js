// Server-side errors. posthog-node is imported only on the Node.js runtime.
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { getPostHogClient } = await import("./lib/posthog-server");
    getPostHogClient();

    // PostHog Logs. Emit and move on, so boot never waits on delivery.
    const { posthogLogger } = await import("./lib/posthog-logs");
    const { SeverityNumber } = await import("@opentelemetry/api-logs");
    posthogLogger?.emit({
      severityNumber: SeverityNumber.INFO,
      severityText: "INFO",
      body: "Next.js server started",
      attributes: { environment: process.env.NODE_ENV },
    });
  }
}

// Next.js calls this when a Server Component, Route Handler or Server Action throws.
export async function onRequestError(error, request, context) {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    // The route template and method only: no URL, headers or error message.
    const { posthogLogger } = await import("./lib/posthog-logs");
    const { SeverityNumber } = await import("@opentelemetry/api-logs");
    posthogLogger?.emit({
      severityNumber: SeverityNumber.ERROR,
      severityText: "ERROR",
      body: "Next.js server request failed",
      attributes: {
        route: context.routePath,
        route_type: context.routeType,
        method: request.method,
      },
    });

    const { getPostHogClient } = await import("./lib/posthog-server");
    await getPostHogClient()
      ?.captureExceptionImmediate(error)
      .catch(() => {});
  }
}

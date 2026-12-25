import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";

// A dedicated logger for PostHog Logs (Node.js runtime only). Only what is
// emitted through it is exported; console output is left as it is.
function createLogger() {
  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();

  if (!token || !host) {
    if (process.env.NODE_ENV !== "production") {
      const name = token
        ? "NEXT_PUBLIC_POSTHOG_HOST"
        : "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN";
      console.warn(
        `${name} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${name} is configured`
      );
    }
    return null;
  }

  const provider = new LoggerProvider({
    resource: resourceFromAttributes({ "service.name": "eventix" }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url: `${host.replace(/\/$/, "")}/i/v1/logs`,
          headers: { Authorization: `Bearer ${token}` },
          timeoutMillis: 2000,
        }),
      }),
    ],
  });

  // Send what is still batched when the server stops.
  for (const signal of ["SIGINT", "SIGTERM"]) {
    process.once(signal, async () => {
      await provider.shutdown().catch(() => {});
      // If nothing else handles the signal, let it end the process as usual.
      if (process.listenerCount(signal) === 0) process.kill(process.pid, signal);
    });
  }

  return provider.getLogger("eventix");
}

export const posthogLogger = createLogger();

import { PostHog } from "posthog-node";

let posthogClient = null;
let hasWarnedMissingConfig = false;

// Returns null when PostHog is not configured, so call with optional chaining
// and `await posthog?.flush().catch(() => {})` before the request ends.
export function getPostHogClient() {
  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();

  if (!token || !host) {
    if (!hasWarnedMissingConfig && process.env.NODE_ENV !== "production") {
      hasWarnedMissingConfig = true;
      const name = token
        ? "NEXT_PUBLIC_POSTHOG_HOST"
        : "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN";
      console.warn(
        `${name} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${name} is configured`
      );
    }
    return null;
  }

  if (!posthogClient) {
    posthogClient = new PostHog(token, {
      host,
      flushAt: 1,
      flushInterval: 0,
      requestTimeout: 2000,
      fetchRetryCount: 0,
      enableExceptionAutocapture: true,
    });
  }

  return posthogClient;
}

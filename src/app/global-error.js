"use client";

import posthog from "posthog-js";
import NextError from "next/error";
import { useEffect } from "react";

export default function GlobalError({ error }) {
  useEffect(() => {
    posthog.captureException(error);
  }, [error]);

  return (
    // global-error replaces the root layout, so it needs its own html and body tags
    <html lang="en">
      <body>
        {/* The default Next.js error page */}
        <NextError statusCode={0} />
      </body>
    </html>
  );
}

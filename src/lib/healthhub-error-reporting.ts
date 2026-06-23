type HealthHubErrorOptions = {
  mechanism?: "manual" | "onerror" | "unhandledrejection" | "react_error_boundary";
  handled?: boolean;
  severity?: "error" | "warning" | "info";
};

type HealthHubEvents = {
  captureException?: (
    error: unknown,
    context?: Record<string, unknown>,
    options?: HealthHubErrorOptions,
  ) => void;
};

declare global {
  interface Window {
    __healthHubEvents?: HealthHubEvents;
  }
}

export function reportHealthHubError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.__healthHubEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context,
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error",
    },
  );
}

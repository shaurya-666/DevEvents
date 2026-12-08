import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs"
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http"
import { SeverityNumber, type Logger } from "@opentelemetry/api-logs"
import { resourceFromAttributes } from "@opentelemetry/resources"

// Server-only (Node runtime) logger dedicated to PostHog Logs. Only lines emitted
// through this logger are exported; the app's existing console output is untouched.
const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim()
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim().replace(/\/+$/, "")

function warnMissing(name: string) {
  if (process.env.NODE_ENV !== "production") {
    console.warn(
      `${name} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${name} is configured`
    )
  }
}

let loggerProvider: LoggerProvider | undefined

if (token && host) {
  loggerProvider = new LoggerProvider({
    resource: resourceFromAttributes({ "service.name": "devevents" }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url: `${host}/i/v1/logs`,
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }),
      }),
    ],
  })
} else {
  if (!token) warnMissing("NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN")
  if (!host) warnMissing("NEXT_PUBLIC_POSTHOG_HOST")
}

// Logger taken from the LoggerProvider constructed above (not the global logs API).
const logger: Logger | undefined = loggerProvider?.getLogger("devevents")

export function logInfo(body: string, attributes: Record<string, string | number | boolean> = {}) {
  try {
    logger?.emit({ body, severityNumber: SeverityNumber.INFO, severityText: "INFO", attributes })
  } catch {
    // Logging must never affect the app.
  }
}

// Flush buffered log lines at shutdown, without blocking if PostHog is slow.
export function flushPostHogLogsOnSigterm() {
  process.once("SIGTERM", () => {
    logInfo("devevents server shutting down")
    void Promise.race([flushPostHogLogs(), new Promise((resolve) => setTimeout(resolve, 2000))])
  })
}

// Flush only at shutdown; never awaited during boot.
export async function flushPostHogLogs() {
  try {
    await loggerProvider?.forceFlush()
  } catch {
    // Ignore delivery errors.
  }
}

/// <reference types="node" />

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { logInfo, flushPostHogLogsOnSigterm } = await import("./lib/posthog-logger")

    logInfo("devevents server started", {
      "node.env": process.env.NODE_ENV ?? "unknown",
    })

    flushPostHogLogsOnSigterm()
  }
}

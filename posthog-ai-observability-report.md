# PostHog AI Observability report

## Result: no changes made, because the project has no LLM calls

I found nothing to instrument, so I did not install a skill or change any files.

## What I checked

- `package.json` has no LLM SDK. I looked for OpenAI, Anthropic, Google Gemini, LangChain, Vercel AI SDK, Groq, Mistral and Cohere.
- No other manifest exists: no `pyproject.toml` and no `requirements.txt`.
- No source file calls an LLM. The app is a Next.js app with `app/layout.tsx`, `app/page.tsx` and `app/global-error.tsx`, plus a few components and `lib/` helpers.
- There are no API routes or server actions. Nothing references an LLM provider endpoint, completion call or model name.

The `manual-capture` variant needs a place where the app makes an LLM call. There is no such call here, so adding `$ai_generation` events would mean inventing code.

## Existing setup left as it was

- `posthog-js` initialization in `instrumentation-client.ts`
- The OpenTelemetry logs setup in `instrumentation.ts` and `lib/posthog-logger.ts`
- Dependencies and their versions

## Next steps

If you add LLM calls later, for example with the OpenAI or Anthropic Node SDK, the Vercel AI SDK, or direct `fetch` calls, run this flow again. The matching skill is `ai-observability-openai-node`, `ai-observability-anthropic-node`, `ai-observability-vercel-ai`, or `ai-observability-manual-capture` for direct HTTP calls.

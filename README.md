# FOROVA

A school research workspace for students in Papua New Guinea: ask questions at your study level, read AI-assisted explanations, follow source citations, and save research briefs in a browser-local library. Built with Node.js and plain HTML/CSS/JavaScript; no runtime dependencies or build step.

## Run locally

Requires Node.js 22 or newer (Node 24 recommended).

```sh
cp .env.example .env
# Edit .env and set OPENAI_API_KEY to a newly generated OpenAI API key.
npm start
```

Open http://127.0.0.1:3000. Without a key, the UI works for exploring prompts and shows configuration guidance; it does not produce demo answers. Restart the server after changing `.env`.

| Server variable  | Default        | Purpose                                               |
| ---------------- | -------------- | ----------------------------------------------------- |
| `OPENAI_API_KEY` | unset          | Required for answers; stored only on the server       |
| `OPENAI_MODEL`   | `gpt-5.4-mini` | OpenAI Responses model with hosted web search support |
| `WEB_SEARCH`     | `true`         | Set exactly `false` to disable hosted web search      |
| `HOST`           | `127.0.0.1`    | Local-only by default                                 |
| `PORT`           | `3000`         | HTTP listening port                                   |
| `MODERATOR_KEY`  | unset          | Private key teachers use to remove discussion posts   |
| `FORUM_FILE`     | `data/forum.json` | Where discussion threads and replies are saved     |

The server calls the [OpenAI Responses API with hosted web search](https://developers.openai.com/api/docs/guides/tools-web-search). No separate search key is needed, but model and search calls can incur provider charges. Source cards and inline links come exclusively from provider `url_citation` annotations, never model-generated source lists. Answers without citations are explicitly marked unverified. Students should open and evaluate sources. Search-disabled answers use model knowledge. The server does not fetch URLs suggested by a user or model.

Both the OpenAI and OpenRouter keys previously shared in chat are exposed: revoke each in its provider dashboard. Create a replacement OpenAI API key at https://platform.openai.com/api-keys; do not reuse either exposed key or paste a replacement into chat. Put the new key only in the server's private, ignored `.env` file (locally) or your hosting platform's secret/environment settings (deployment), as `OPENAI_API_KEY`. The existing `npm start` and `npm run dev` commands load `.env`; hosting environment variables take precedence. Set optional `OPENAI_MODEL` to a model available to your OpenAI project that supports the Responses API and, when enabled, hosted web search. The default is `gpt-5.4-mini`. API billing, credits, and model access must be enabled separately from any ChatGPT subscription. Restart the server and refresh the app after changing configuration. Never put a key in browser code, localStorage, public/build-prefixed variables, screenshots, or version control. `.env.example` contains placeholders and defaults only. OpenRouter configuration is no longer read.

Without a securely configured replacement key, only fixture-based verification is possible; live answers also depend on API billing, network access, and model/tool permissions.

Questions and study levels are sent to OpenAI with `store: false`; OpenAI data retention and privacy policies still apply. The app does not log questions or persist them on the server. Up to 40 saved briefs (including source links) stay in localStorage on the current browser and can be removed in My library. The original browser storage key is retained so existing saved briefs remain available after the rename. Clearing browser data removes them. There are no accounts or cross-device sync. Follow-up prompts include the original question but do not automatically transmit prior answers as conversation history. Avoid personal information in questions.

## Discussion

The Discussion page is a shared space where students start threads by subject and reply to each other. Posts are visible to everyone who can reach the server. There are no accounts: students post under a nickname saved in their browser, and the page reminds them not to share personal details.

- Posts are saved on the server in `FORUM_FILE` (default `data/forum.json`, ignored by git). Back up or move this file to keep discussions. Up to 300 threads and 200 replies per thread are kept; the least recently active threads are removed first.
- Each nickname can post 5 times a minute, each network address 30 times a minute, and the server 120 times a minute, so a class sharing one school connection can still post.
- Set `MODERATOR_KEY` to a long private value and share it only with teachers. On the Discussion page, choose **Teacher moderation**, enter the key, and **Remove** buttons appear on every discussion and reply. Without the key, nobody can remove posts.
- Text is shown as plain text, never as HTML or links.

## Checks

```sh
npm run check
npm test
```

Tests use explicit provider fixtures, not real AI calls or credentials. They cover request validation, missing configuration, provider failures/timeouts/incomplete answers, citation extraction and unsafe URLs, search configuration, secret isolation, and cross-origin protection.

## Hosting

This is a local-first minimal app. The API has a global limit of 12 requests/minute and 3 concurrent requests per server process, input/output bounds, a 90-second provider timeout, and browser origin checks. **Before exposing it publicly, put it behind authentication and HTTPS and add per-user quotas / provider spend limits.** There is no built-in user authentication; the global limiter is not a substitute. Multiple server instances do not share limits. Set `HOST=0.0.0.0` only when your deployment needs it. Keep `.env` and API keys out of version control and browser code. Only explicit public assets are served, and provider error details are not forwarded to the browser.

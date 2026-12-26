import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createApp, extractAnswer } from "../server.js";
import { createForum } from "../forum.js";

const fixture = {
  status: "completed",
  output: [
    {
      type: "message",
      role: "assistant",
      content: [
        {
          type: "output_text",
          text: "A researched answer. source",
          annotations: [
            {
              type: "url_citation",
              title: "Example source",
              url: "https://example.edu/research",
              start_index: 21,
              end_index: 27,
            },
          ],
        },
      ],
    },
  ],
};
const valid = { question: "Why is the sky blue?", level: "High school" };
async function withApp(options, fn) {
  const server = createApp(options);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const root = `http://127.0.0.1:${server.address().port}`;
  const post = (input = valid, headers = {}) =>
    fetch(`${root}/api/research`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(input),
    });
  try {
    await fn({ root, post });
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test("missing key is actionable; config and static files never expose secrets", async () => {
  await withApp({ env: {} }, async ({ root, post }) => {
    const response = await post();
    assert.equal(response.status, 503);
    assert.equal((await response.json()).code, "NOT_CONFIGURED");
    assert.deepEqual(await (await fetch(`${root}/api/config`)).json(), {
      configured: false,
      webSearch: true,
      moderation: false,
    });
    assert.equal((await fetch(`${root}/.env`)).status, 404);
    assert.equal((await fetch(`${root}/server.js`)).status, 404);
    const home = await fetch(root);
    assert.equal(home.status, 200);
    assert.match(
      home.headers.get("content-security-policy"),
      /frame-ancestors 'none'/,
    );
  });
});

test("valid questions call real API contract with server secret and only citation metadata", async () => {
  await withApp(
    {
      env: { OPENAI_API_KEY: "  test-server-secret  " },
      fetchImpl: async (url, options) => {
        assert.equal(url, "https://api.openai.com/v1/responses");
        assert.equal(
          options.headers.Authorization,
          "Bearer test-server-secret",
        );
        const body = JSON.parse(options.body);
        assert.equal(body.model, "gpt-5.4-mini");
        assert.equal(body.store, false);
        assert.equal(body.max_output_tokens, 5000);
        assert.deepEqual(body.tools, [{ type: "web_search" }]);
        assert.equal(body.tool_choice, "required");
        assert.match(body.instructions, /FOROVA/);
        assert.equal(
          body.input,
          `Study level: High school\nResearch question: ${valid.question}`,
        );
        return Response.json(fixture);
      },
    },
    async ({ root, post }) => {
      const config = await (await fetch(`${root}/api/config`)).text();
      assert.ok(!config.includes("test-server-secret"));
      for (const path of ["/", "/app.js", "/styles.css", "/favicon.svg"]) {
        const asset = await (await fetch(`${root}${path}`)).text();
        assert.ok(!asset.includes("test-server-secret"));
      }
      const response = await post();
      assert.equal(response.status, 200);
      const answer = await response.json();
      assert.equal(answer.sources[0].url, "https://example.edu/research");
      assert.deepEqual(answer.parts[0].citations[0], {
        start: 21,
        end: 27,
        source: 0,
      });
      assert.ok(!JSON.stringify(answer).includes("test-server-secret"));
    },
  );
});

test("validation, input bounds, and cross-origin protection reject before provider calls", async () => {
  await withApp(
    {
      env: { OPENAI_API_KEY: "test" },
      fetchImpl: () => assert.fail("must not call provider"),
    },
    async ({ post, root }) => {
      for (const input of [
        null,
        {},
        { ...valid, question: "tiny" },
        { ...valid, question: "a".repeat(2001) },
        { ...valid, level: "invalid" },
      ])
        assert.equal((await post(input)).status, 400);
      assert.equal(
        (await post({ ...valid, question: "a".repeat(17000) })).status,
        413,
      );
      assert.equal(
        (await post(valid, { Origin: "https://attacker.example" })).status,
        403,
      );
      assert.equal((await post(valid, { Origin: "null" })).status, 403);
      assert.equal(
        (
          await fetch(`${root}/api/research`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: "{",
          })
        ).status,
        400,
      );
      assert.equal(
        (await fetch(`${root}/api/research`, { method: "POST", body: "{}" }))
          .status,
        415,
      );
    },
  );
});

test("search-disabled answers do not claim sources or send search tools", async () => {
  await withApp(
    {
      env: {
        OPENAI_API_KEY: "test",
        WEB_SEARCH: "false",
        OPENAI_MODEL: "configured-model",
      },
      fetchImpl: async (_, options) => {
        const body = JSON.parse(options.body);
        assert.equal(body.model, "configured-model");
        assert.equal(body.tools, undefined);
        assert.equal(body.tool_choice, undefined);
        return Response.json({
          status: "completed",
          output: [
            {
              type: "message",
              role: "assistant",
              content: [
                { type: "output_text", text: "Unverified model knowledge." },
              ],
            },
          ],
        });
      },
    },
    async ({ post }) => {
      const answer = await (await post()).json();
      assert.equal(answer.webSearch, false);
      assert.deepEqual(answer.sources, []);
    },
  );
});

test("citations deduplicate; unsafe and fabricated source links are not promoted", () => {
  const data = structuredClone(fixture);
  data.output[0].content[0].annotations.push(
    {
      type: "url_citation",
      title: "Duplicate",
      url: "https://example.edu/research",
    },
    {
      type: "url_citation",
      title: "Unsafe",
      url: "javascript:alert(1)",
      start_index: 0,
      end_index: 3,
    },
    { type: "url_citation", title: "Broken", url: "not-a-url" },
  );
  data.output[0].content.push({
    type: "output_text",
    text: "Invented source: https://not-a-real-source.example",
  });
  const result = extractAnswer(data);
  assert.equal(result.sources.length, 1);
  assert.equal(result.parts[0].citations.length, 1);
  assert.deepEqual(result.parts[1].citations, []);
});

test("provider errors, incomplete output and network failure are honest and sanitized", async () => {
  for (const [provider, status, pattern] of [
    [
      async () => new Response("secret-provider-detail", { status: 401 }),
      502,
      /rejected the server API key/,
    ],
    [async () => new Response("", { status: 429 }), 429, /usage limit/],
    [
      async () => new Response("secret-provider-detail", { status: 402 }),
      502,
      /could not complete/,
    ],
    [
      async () => new Response("secret-provider-detail", { status: 500 }),
      502,
      /could not complete/,
    ],
    [
      async () =>
        Response.json({ error: { message: "secret-provider-detail" } }),
      502,
      /incomplete/,
    ],
    [
      async () => Response.json({ status: "completed", output: [] }),
      502,
      /No answer/,
    ],
    [async () => new Response("invalid-json"), 502, /could not be reached/],
    [
      async () => {
        throw new DOMException("secret-provider-detail", "TimeoutError");
      },
      502,
      /took too long/,
    ],
    [
      async () =>
        Response.json({ status: "incomplete", output: fixture.output }),
      502,
      /incomplete/,
    ],
    [
      async () =>
        Response.json({
          status: "completed",
          output: [
            {
              type: "message",
              role: "assistant",
              content: [{ type: "output_text", text: "" }],
            },
          ],
        }),
      502,
      /No answer/,
    ],
    [
      async () => {
        throw new Error("secret-provider-detail");
      },
      502,
      /could not be reached/,
    ],
  ]) {
    await withApp(
      { env: { OPENAI_API_KEY: "test" }, fetchImpl: provider },
      async ({ post }) => {
        const response = await post();
        assert.equal(response.status, status);
        const body = await response.text();
        assert.match(body, pattern);
        assert.ok(!body.includes("secret-provider-detail"));
      },
    );
  }
});

test("global request budget bounds repeated provider usage", async () => {
  let calls = 0;
  await withApp(
    {
      env: { OPENAI_API_KEY: "test" },
      fetchImpl: async () => {
        calls++;
        return Response.json(fixture);
      },
    },
    async ({ post }) => {
      for (let i = 0; i < 12; i++) assert.equal((await post()).status, 200);
      assert.equal((await post()).status, 429);
      assert.equal(calls, 12);
    },
  );
});

test("blank or legacy provider keys cannot enable OpenAI", async () => {
  for (const env of [
    { OPENAI_API_KEY: "   " },
    { OPENROUTER_API_KEY: "unused-legacy-test-key" },
  ]) {
    await withApp(
      { env, fetchImpl: () => assert.fail("must not call provider") },
      async ({ root, post }) => {
        assert.equal(
          (await (await fetch(`${root}/api/config`)).json()).configured,
          false,
        );
        assert.equal((await post()).status, 503);
      },
    );
  }
});

test("Responses tool output and refusals are skipped; citations keep their source across text parts", () => {
  const data = structuredClone(fixture);
  data.output.unshift({ type: "web_search_call", status: "completed" });
  data.output[1].content.unshift({
    type: "refusal",
    refusal: "Not answer text",
  });
  data.output[1].content.push({
    type: "output_text",
    text: "Another source",
    annotations: [
      {
        type: "url_citation",
        title: "Same source",
        url: "https://example.edu/research",
        start_index: 8,
        end_index: 14,
      },
    ],
  });
  const answer = extractAnswer(data);
  assert.equal(answer.parts.length, 2);
  assert.equal(answer.sources.length, 1);
  assert.deepEqual(answer.parts[1].citations, [
    { start: 8, end: 14, source: 0 },
  ]);
});

test("config reports moderation only for a usable key", async () => {
  await withApp({ env: { MODERATOR_KEY: "short" } }, async ({ root }) => {
    assert.equal((await (await fetch(`${root}/api/config`)).json()).moderation, false);
  });
  await withApp({ env: { MODERATOR_KEY: "teacher-key-123" } }, async ({ root }) => {
    const config = await (await fetch(`${root}/api/config`)).text();
    assert.equal(JSON.parse(config).moderation, true);
    assert.ok(!config.includes("teacher-key-123"));
  });
});

function forumClient(root) {
  return (path, { method = "POST", body, headers = {} } = {}) =>
    fetch(`${root}${path}`, {
      method,
      headers: body ? { "Content-Type": "application/json", ...headers } : headers,
      body: body ? JSON.stringify(body) : undefined,
    });
}

test("students can start discussions and reply; text is cleaned and listed by activity", async () => {
  await withApp({ env: {}, forum: createForum() }, async ({ root }) => {
    const send = forumClient(root);
    const empty = await (await fetch(`${root}/api/forum`)).json();
    assert.deepEqual(empty.threads, []);
    assert.ok(empty.subjects.includes("Maths A"));
    assert.ok(empty.subjects.includes("Bible"));
    const first = await send("/api/forum/threads", {
      body: {
        author: "  Kila\u202E  ",
        subject: "Physics",
        title: "  Why is the sky blue?  ",
        body: "I think it is\n\n\n\nabout scattering.",
      },
    });
    assert.equal(first.status, 201);
    const { thread } = await first.json();
    assert.equal(thread.author, "Kila");
    assert.equal(thread.title, "Why is the sky blue?");
    assert.equal(thread.body, "I think it is\n\nabout scattering.");
    const second = await (
      await send("/api/forum/threads", {
        body: { author: "Mere", subject: "Bible", title: "Favourite parable", body: "The lost sheep." },
      })
    ).json();
    const reply = await send(`/api/forum/threads/${thread.id}/replies`, {
      body: { author: "Mere", body: "Rayleigh scattering!" },
    });
    assert.equal(reply.status, 201);
    const list = await (await fetch(`${root}/api/forum`)).json();
    assert.deepEqual(
      list.threads.map((item) => [item.id, item.replyCount]),
      [
        [thread.id, 1],
        [second.thread.id, 0],
      ],
    );
    const full = await (await fetch(`${root}/api/forum/threads/${thread.id}`)).json();
    assert.equal(full.thread.replies[0].body, "Rayleigh scattering!");
    assert.equal(
      (await fetch(`${root}/api/forum/threads/00000000-0000-4000-8000-000000000000`)).status,
      404,
    );
  });
});

test("invalid, cross-origin and rapid posts are rejected", async () => {
  await withApp({ env: {}, forum: createForum() }, async ({ root }) => {
    const send = forumClient(root);
    const valid = { author: "Kila", subject: "ICT", title: "Hello class", body: "Hi all" };
    for (const body of [
      { ...valid, author: "K" },
      { ...valid, author: "x".repeat(31) },
      { ...valid, title: "Hey" },
      { ...valid, body: "" },
      { ...valid, body: "x".repeat(2001) },
      { ...valid, subject: "Cooking" },
      { ...valid, author: 12 },
    ]) {
      assert.equal((await send("/api/forum/threads", { body })).status, 400);
    }
    assert.equal(
      (await send("/api/forum/threads", { body: valid, headers: { Origin: "https://evil.example" } })).status,
      403,
    );
    const statuses = [];
    for (let i = 0; i < 6; i++)
      statuses.push((await send("/api/forum/threads", { body: valid })).status);
    assert.deepEqual(statuses, [201, 201, 201, 201, 201, 429]);
    // Classmates on the same school network still get their own allowance.
    assert.equal(
      (await send("/api/forum/threads", { body: { ...valid, author: "Mere" } })).status,
      201,
    );
    const shared = [];
    for (let i = 0; i < 30; i++)
      shared.push(
        (await send("/api/forum/threads", { body: { ...valid, author: `Student ${i}` } })).status,
      );
    assert.equal(shared.filter((status) => status === 429).length, 6);
  });
});

test("only a moderator key can remove discussions and replies", async () => {
  const forum = createForum();
  await withApp({ env: { MODERATOR_KEY: "teacher-key-123" }, forum }, async ({ root }) => {
    const send = forumClient(root);
    const { thread } = await (
      await send("/api/forum/threads", {
        body: { author: "Kila", subject: "General", title: "Unkind post", body: "..." },
      })
    ).json();
    const { reply } = await (
      await send(`/api/forum/threads/${thread.id}/replies`, { body: { author: "Mere", body: "Not nice" } })
    ).json();
    const replyPath = `/api/forum/threads/${thread.id}/replies/${reply.id}`;
    assert.equal((await send(replyPath, { method: "DELETE" })).status, 403);
    assert.equal(
      (await send(replyPath, { method: "DELETE", headers: { "X-Moderator-Key": "wrong-key-000" } })).status,
      403,
    );
    assert.equal((await send("/api/forum/moderator", { headers: { "X-Moderator-Key": "wrong-key-000" } })).status, 403);
    const moderator = { "X-Moderator-Key": "teacher-key-123" };
    assert.equal((await send("/api/forum/moderator", { headers: moderator })).status, 200);
    assert.equal((await send(replyPath, { method: "DELETE", headers: moderator })).status, 200);
    assert.equal((await forum.get(thread.id)).replies.length, 0);
    assert.equal(
      (await send(`/api/forum/threads/${thread.id}`, { method: "DELETE", headers: moderator })).status,
      200,
    );
    assert.equal((await forum.list()).length, 0);
  });
  await withApp({ env: {}, forum: createForum() }, async ({ root }) => {
    const send = forumClient(root);
    assert.equal(
      (await send("/api/forum/moderator", { headers: { "X-Moderator-Key": "anything-at-all" } })).status,
      403,
    );
  });
});

test("discussions persist to the forum file", async () => {
  const dir = await mkdtemp(join(tmpdir(), "forova-"));
  try {
    const file = join(dir, "nested", "forum.json");
    const forum = createForum({ file });
    await forum.createThread({ subject: "Biology", title: "Cells", body: "Mitochondria", author: "Kila" });
    const reloaded = createForum({ file });
    const [thread] = await reloaded.list();
    assert.equal(thread.title, "Cells");
    await writeFile(file, "{not json");
    assert.deepEqual(await createForum({ file }).list(), []);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

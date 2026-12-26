import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { randomUUID } from "node:crypto";

export const forumSubjects = [
  "General",
  "Bible",
  "Agriculture",
  "ICT",
  "Geography",
  "Economics",
  "Business Studies",
  "Maths A",
  "Maths B",
  "Physics",
  "Biology",
  "Science",
  "History",
  "Literature",
  "Our world",
];
const MAX_THREADS = 300;
const MAX_REPLIES = 200;
const LIMITS = { name: [2, 30], title: [4, 120], body: [2, 2000] };
// Control, zero-width and bidirectional override characters can hide or disguise text.
const HIDDEN = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u2028\u2029\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF]/g;

export function cleanText(value, kind) {
  if (typeof value !== "string") return null;
  let text = value.replace(HIDDEN, "").replace(/\r\n?/g, "\n");
  text =
    kind === "body"
      ? text.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n")
      : text.replace(/\s+/g, " ");
  text = text.trim();
  const [min, max] = LIMITS[kind];
  return text.length >= min && text.length <= max ? text : null;
}

function isPost(item) {
  return (
    item &&
    typeof item.id === "string" &&
    typeof item.author === "string" &&
    typeof item.body === "string" &&
    typeof item.createdAt === "string"
  );
}
function isThread(item) {
  return (
    isPost(item) &&
    typeof item.title === "string" &&
    forumSubjects.includes(item.subject) &&
    Array.isArray(item.replies)
  );
}
const lastActivity = (thread) =>
  thread.replies.at(-1)?.createdAt ?? thread.createdAt;

/**
 * Discussion threads kept in memory and, when `file` is set, saved as JSON.
 * Writes are serialized and replace the file atomically.
 */
export function createForum({ file = null } = {}) {
  let data = null;
  let loading = null;
  let writing = Promise.resolve();

  async function load() {
    if (data) return data;
    loading ??= (async () => {
      let threads = [];
      if (file) {
        try {
          const parsed = JSON.parse(await readFile(file, "utf8"));
          if (Array.isArray(parsed?.threads))
            threads = parsed.threads
              .filter(isThread)
              .map((thread) => ({
                ...thread,
                replies: thread.replies.filter(isPost),
              }));
        } catch (error) {
          if (error.code !== "ENOENT") {
            // Keep an unreadable file for inspection instead of overwriting it.
            await rename(file, `${file}.unreadable-${Date.now()}`).catch(
              () => {},
            );
          }
        }
      }
      data = { threads };
      return data;
    })();
    return loading;
  }

  function save() {
    if (!file) return Promise.resolve();
    const snapshot = JSON.stringify(data);
    writing = writing
      .catch(() => {})
      .then(async () => {
        await mkdir(dirname(file), { recursive: true });
        const temporary = `${file}.${process.pid}.tmp`;
        await writeFile(temporary, snapshot);
        await rename(temporary, file);
      });
    return writing;
  }

  return {
    async list() {
      const { threads } = await load();
      return threads
        .map((thread) => ({
          id: thread.id,
          subject: thread.subject,
          title: thread.title,
          author: thread.author,
          excerpt: thread.body.slice(0, 220),
          createdAt: thread.createdAt,
          lastActivity: lastActivity(thread),
          replyCount: thread.replies.length,
        }))
        .sort((a, b) => b.lastActivity.localeCompare(a.lastActivity));
    },
    async get(id) {
      const { threads } = await load();
      return threads.find((thread) => thread.id === id) ?? null;
    },
    async createThread({ subject, title, body, author }) {
      const store = await load();
      const thread = {
        id: randomUUID(),
        subject,
        title,
        body,
        author,
        createdAt: new Date().toISOString(),
        replies: [],
      };
      store.threads.push(thread);
      if (store.threads.length > MAX_THREADS) {
        // Drop the least recently active discussions first.
        store.threads.sort((a, b) =>
          lastActivity(b).localeCompare(lastActivity(a)),
        );
        store.threads.length = MAX_THREADS;
      }
      await save();
      return thread;
    },
    async reply(id, { body, author }) {
      const thread = await this.get(id);
      if (!thread) return { error: "missing" };
      if (thread.replies.length >= MAX_REPLIES) return { error: "full" };
      const reply = {
        id: randomUUID(),
        body,
        author,
        createdAt: new Date().toISOString(),
      };
      thread.replies.push(reply);
      await save();
      return { reply };
    },
    async removeThread(id) {
      const store = await load();
      const index = store.threads.findIndex((thread) => thread.id === id);
      if (index === -1) return false;
      store.threads.splice(index, 1);
      await save();
      return true;
    },
    async removeReply(id, replyId) {
      const thread = await this.get(id);
      const index = thread?.replies.findIndex((reply) => reply.id === replyId);
      if (index === undefined || index === -1) return false;
      thread.replies.splice(index, 1);
      await save();
      return true;
    },
  };
}

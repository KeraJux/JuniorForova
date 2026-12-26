const $ = (selector) => document.querySelector(selector);
const newTopics = [
  {
    subject: "Bible",
    icon: "✝",
    title: "What do the parables teach us today?",
    detail: "Stories, faith & meaning",
    question:
      "What are the main lessons of Jesus' parables, such as the Good Samaritan, and how can students apply them today?",
  },
  {
    subject: "Bible",
    icon: "❧",
    title: "How did the Bible come together?",
    detail: "Books, writers & translation",
    question:
      "How were the books of the Bible written, collected, and translated over time?",
  },
  {
    subject: "Agriculture",
    icon: "⚘",
    title: "How can we grow more food on less land?",
    detail: "Soil, crops & smart farming",
    question:
      "What sustainable farming methods help small farmers in Papua New Guinea grow more food while protecting the soil?",
  },
  {
    subject: "Agriculture",
    icon: "❋",
    title: "What keeps soil healthy?",
    detail: "Compost, rotation & life underground",
    question:
      "What makes soil healthy, and how do composting and crop rotation improve it?",
  },
  {
    subject: "ICT",
    icon: "⌨",
    title: "How does the internet actually work?",
    detail: "Networks, data & connection",
    question:
      "How does data travel across the internet from one device to another?",
  },
  {
    subject: "ICT",
    icon: "⚿",
    title: "How can I stay safe online?",
    detail: "Privacy, passwords & scams",
    question:
      "What are the most important ways students can protect their privacy and stay safe online?",
  },
  {
    subject: "Geography",
    icon: "▲",
    title: "Why does PNG have so many volcanoes?",
    detail: "Plates, landforms & hazards",
    question:
      "Why does Papua New Guinea have so many volcanoes and earthquakes, and how do communities prepare for them?",
  },
  {
    subject: "Geography",
    icon: "↝",
    title: "How do rivers shape the land?",
    detail: "Water, landscapes & people",
    question:
      "How do rivers like the Sepik and Fly shape the landscape and the lives of people who live near them?",
  },
  {
    subject: "Economics",
    icon: "⇅",
    title: "What makes prices go up?",
    detail: "Supply, demand & inflation",
    question:
      "What causes inflation, and how does it affect families in Papua New Guinea?",
  },
  {
    subject: "Economics",
    icon: "⇄",
    title: "Why do countries trade?",
    detail: "Exports, imports & the world",
    question:
      "Why do countries trade with each other, and what does Papua New Guinea export and import?",
  },
  {
    subject: "Business Studies",
    icon: "▣",
    title: "How do you start a small business?",
    detail: "Ideas, planning & profit",
    question:
      "What are the key steps to start a small business, such as a market stall, and make it profitable?",
  },
  {
    subject: "Business Studies",
    icon: "☆",
    title: "How do small businesses find customers?",
    detail: "Marketing on a small budget",
    question:
      "How do small businesses use marketing to attract customers with a small budget?",
  },
  {
    subject: "Maths A",
    icon: "∫",
    title: "What is calculus really for?",
    detail: "Change, rates & limits",
    question:
      "What is calculus used for in the real world, and what does a derivative measure?",
  },
  {
    subject: "Maths A",
    icon: "⌒",
    title: "How do quadratics model the world?",
    detail: "Curves, motion & equations",
    question:
      "How are quadratic equations used to model real situations like the path of a thrown ball?",
  },
  {
    subject: "Maths B",
    icon: "%",
    title: "How do banks calculate interest?",
    detail: "Everyday money maths",
    question:
      "How do simple and compound interest work, and how do they affect savings and loans?",
  },
  {
    subject: "Maths B",
    icon: "▦",
    title: "Can a graph tell a lie?",
    detail: "Reading statistics honestly",
    question:
      "How can graphs and averages be misleading, and how do we interpret statistics correctly?",
  },
  {
    subject: "Physics",
    icon: "↓",
    title: "Why do things fall?",
    detail: "Forces, motion & energy",
    question:
      "How does gravity work, and how did Newton and Einstein explain it differently?",
  },
  {
    subject: "Physics",
    icon: "ϟ",
    title: "How does electricity reach our homes?",
    detail: "Power stations to power points",
    question:
      "How is electricity generated, including hydroelectric power, and transmitted to homes?",
  },
  {
    subject: "Biology",
    icon: "⚕",
    title: "How do vaccines protect us?",
    detail: "Cells, immunity & health",
    question: "How do vaccines train the immune system to fight disease?",
  },
  {
    subject: "Biology",
    icon: "❁",
    title: "Why is PNG's rainforest so diverse?",
    detail: "Species, habitats & threats",
    question:
      "Why are Papua New Guinea's rainforests so rich in biodiversity, and what threatens them?",
  },
];
const topics = [
  ...newTopics,
  {
    subject: "Science",
    icon: "⚛",
    title: "Could we ever live on Mars?",
    detail: "Space, science & possibility",
    question:
      "What are the biggest scientific challenges of humans living on Mars?",
  },
  {
    subject: "History",
    icon: "▥",
    title: "How did the printing press change the world?",
    detail: "Small invention. Big impact.",
    question:
      "How did the printing press change access to knowledge and reshape society?",
  },
  {
    subject: "Literature",
    icon: "❦",
    title: "Why do stories stay with us?",
    detail: "Words, meaning & imagination",
    question:
      "How do authors use symbolism and character to make stories memorable?",
  },
  {
    subject: "Our world",
    icon: "◎",
    title: "What makes a city sustainable?",
    detail: "People, places & our planet",
    question:
      "What makes a city sustainable, and which real examples can we learn from?",
  },
  {
    subject: "Science",
    icon: "❋",
    title: "What can a forest teach us?",
    detail: "The hidden life of ecosystems",
    question:
      "How do trees and fungi interact in a forest ecosystem, and what is still uncertain?",
  },
  {
    subject: "History",
    icon: "◷",
    title: "How do we know what happened?",
    detail: "Evidence, perspective & the past",
    question:
      "How do historians evaluate conflicting primary sources about the same event?",
  },
  {
    subject: "Literature",
    icon: "❧",
    title: "Can a poem change a mind?",
    detail: "Reading between the lines",
    question:
      "How do poets use imagery and rhythm to influence how readers think and feel?",
  },
  {
    subject: "Our world",
    icon: "↝",
    title: "Where does our water go?",
    detail: "Everyday questions, global impact",
    question:
      "How does a city treat and reuse wastewater, and what are the environmental trade-offs?",
  },
];
const subjects = [...new Set(topics.map((topic) => topic.subject))];
const accents = ["lime", "amber", "pink", "cyan", "violet"];
const accentFor = (subject) =>
  `accent-${accents[Math.max(0, subjects.indexOf(subject)) % accents.length]}`;
let configured = false;
let webSearch = true;
let current = null;
let busy = false;
// Keep the original storage key so existing saved briefs survive the rename.
let library = [];
try {
  const saved = JSON.parse(localStorage.getItem("folio-library") || "[]");
  if (Array.isArray(saved))
    library = saved
      .filter(
        (item) =>
          item &&
          typeof item.id === "string" &&
          typeof item.question === "string" &&
          Array.isArray(item.parts) &&
          Array.isArray(item.sources),
      )
      .slice(0, 40);
} catch {
  /* A disabled or full browser store should not prevent research. */
}

const views = {
  research: "Research",
  library: "My library",
  discussion: "Discussion",
};
let activeView = "research";
function showView(view) {
  activeView = view;
  for (const name of Object.keys(views)) {
    $(`#${name}-view`).hidden = view !== name;
    $(`#nav-${name}`).classList.toggle("active", view === name);
    $(`#nav-${name}`).setAttribute(
      "aria-current",
      view === name ? "page" : "false",
    );
  }
  $("#page-label").textContent = views[view];
  if (view === "library") renderLibrary();
  if (view === "discussion") openDiscussion();
}
function setQuestion(question) {
  if (busy) return;
  showView("research");
  $("#question").value = question;
  updateCount();
  $("#question").focus();
  $("#research-form").scrollIntoView({ behavior: "smooth", block: "center" });
}
function renderTopics(subject = "All topics") {
  // "All topics" features one prompt from each of the first six subjects.
  const list =
    subject === "All topics"
      ? subjects
          .slice(0, 6)
          .map((name) => topics.find((topic) => topic.subject === name))
      : topics.filter((topic) => topic.subject === subject);
  $("#topic-grid").replaceChildren(
    ...list.map((topic) => {
      const button = document.createElement("button");
      button.className = `topic-card ${accentFor(topic.subject)}`;
      const label = document.createElement("span");
      label.className = "topic-label";
      const icon = document.createElement("span");
      icon.className = "topic-icon";
      icon.textContent = topic.icon;
      icon.setAttribute("aria-hidden", "true");
      label.append(icon, document.createTextNode(topic.subject));
      const title = document.createElement("h3");
      title.textContent = topic.title;
      const bottom = document.createElement("span");
      bottom.className = "topic-bottom";
      const detail = document.createElement("span");
      detail.textContent = topic.detail;
      const arrow = document.createElement("span");
      arrow.textContent = "↗";
      arrow.setAttribute("aria-hidden", "true");
      bottom.append(detail, arrow);
      button.append(label, title, bottom);
      button.addEventListener("click", () => setQuestion(topic.question));
      return button;
    }),
  );
}
function feedback(message, error = false, setup = false) {
  const node = $("#feedback");
  node.replaceChildren(document.createTextNode(message));
  node.hidden = !message;
  node.className = error ? "error" : "";
  if (setup) {
    const button = document.createElement("button");
    button.className = "text-button";
    button.textContent = "View setup ↗";
    button.addEventListener("click", openSetup);
    node.append(button);
  }
}
function safeSource(source) {
  try {
    const url = new URL(source.url);
    return ["http:", "https:"].includes(url.protocol) ? url : null;
  } catch {
    return null;
  }
}
function renderAnswer(answer) {
  current = answer;
  $("#answer-section").hidden = false;
  $("#answer-title").textContent = answer.question;
  $("#answer-meta").textContent =
    `${answer.level} · ${answer.sources.length ? "Includes web citations" : "No source citations returned"} · ${new Date(answer.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}`;
  const body = $("#answer-body");
  body.replaceChildren();
  let paragraph = null;
  const appendText = (text) => {
    text.split(/\n{2,}/).forEach((chunk, index) => {
      if (index > 0) paragraph = null;
      if (!chunk) return;
      if (!paragraph) {
        if (!chunk.trim()) return;
        paragraph = document.createElement("p");
        body.append(paragraph);
        chunk = chunk.replace(/^\n+/, "");
      }
      paragraph.append(document.createTextNode(chunk));
    });
  };
  const appendNode = (node) => {
    if (!paragraph) {
      paragraph = document.createElement("p");
      body.append(paragraph);
    }
    paragraph.append(node);
  };
  for (const part of answer.parts) {
    if (typeof part.text !== "string") continue;
    let cursor = 0;
    for (const citation of [...(part.citations || [])].sort(
      (a, b) => a.start - b.start,
    )) {
      const source = answer.sources[citation.source];
      const url = source && safeSource(source);
      if (
        !url ||
        !Number.isInteger(citation.start) ||
        !Number.isInteger(citation.end) ||
        citation.start < cursor ||
        citation.end <= citation.start ||
        citation.end > part.text.length
      )
        continue;
      appendText(part.text.slice(cursor, citation.start));
      const link = document.createElement("a");
      link.className = "citation";
      link.href = url.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `[${citation.source + 1}]`;
      link.title = source.title;
      link.setAttribute(
        "aria-label",
        `Source ${citation.source + 1}: ${source.title}`,
      );
      appendNode(link);
      cursor = citation.end;
    }
    appendText(part.text.slice(cursor) + "\n\n");
  }
  const paragraphs = [...body.children];
  paragraphs.forEach((node, index) => {
    const text = node.textContent.trim();
    if (
      index < paragraphs.length - 1 &&
      !node.querySelector("a") &&
      !text.includes("\n") &&
      text.length <= 70 &&
      !/[.!?…"”)]$/.test(text)
    )
      node.className = "answer-heading";
  });
  const sources = $("#sources");
  sources.replaceChildren();
  answer.sources.forEach((source, index) => {
    const url = safeSource(source);
    if (!url) return;
    const link = document.createElement("a");
    link.className = "source-link";
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `${index + 1}. ${source.title} ↗`;
    const host = document.createElement("small");
    host.textContent = url.hostname;
    link.append(host);
    sources.append(link);
  });
  $("#source-count").textContent = `${sources.children.length} sources`;
  if (!sources.children.length) {
    const note = document.createElement("p");
    note.className = "no-sources";
    note.textContent = answer.webSearch
      ? "No source citations were returned for this answer. Treat it as an unverified starting point and check claims independently."
      : "Live web search is off. This answer is based on model knowledge and has no verified web sources.";
    sources.append(note);
  }
  updateSaveButton();
}
function updateSaveButton() {
  const saved = current && library.some((item) => item.id === current.id);
  $("#save-button").textContent = saved
    ? "✓ Saved to library"
    : "＋ Save to library";
  $("#save-button").disabled = Boolean(saved);
  $("#library-count").textContent = library.length;
}
function persistLibrary(next) {
  try {
    localStorage.setItem("folio-library", JSON.stringify(next));
    library = next;
    updateSaveButton();
    return true;
  } catch {
    showView("research");
    feedback(
      "Your browser could not save this brief. Free up browser storage or enable local storage, then retry.",
      true,
    );
    return false;
  }
}
function renderLibrary() {
  const container = $("#library-items");
  container.replaceChildren();
  if (!library.length) {
    const empty = document.createElement("div");
    empty.className = "empty-library";
    const icon = document.createElement("span");
    icon.textContent = "❦";
    const title = document.createElement("h2");
    title.textContent = "Your next discovery belongs here.";
    const text = document.createElement("p");
    text.textContent =
      "Explore a question, then save your research brief. Your answers and source links will be kept together on this browser.";
    const button = document.createElement("button");
    button.className = "primary-button";
    button.textContent = "Start a little research ↗";
    button.addEventListener("click", () => {
      showView("research");
      $("#question").focus();
    });
    empty.append(icon, title, text, button);
    container.append(empty);
  }
  for (const item of library) {
    const row = document.createElement("article");
    row.className = "saved-item";
    const open = document.createElement("button");
    open.className = "saved-open";
    open.textContent = item.question;
    const meta = document.createElement("small");
    meta.textContent = `${item.level} · ${item.sources.length} sources · ${new Date(item.createdAt).toLocaleDateString()}`;
    open.append(meta);
    open.addEventListener("click", () => {
      showView("research");
      renderAnswer(item);
      $("#answer-title").focus();
    });
    const remove = document.createElement("button");
    remove.className = "remove-button";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", `Remove ${item.question} from library`);
    remove.addEventListener("click", () => {
      if (persistLibrary(library.filter((saved) => saved.id !== item.id)))
        renderLibrary();
    });
    row.append(open, remove);
    container.append(row);
  }
}
function openSetup() {
  $("#setup-status").textContent = configured
    ? `A server API key is set. Live web search is ${webSearch ? "on" : "off"}. Key validity and provider access are checked when you submit a question.`
    : "AI is not connected yet. You can explore topic prompts now; answers need a server API key.";
  $("#setup-dialog").showModal();
}
function updateCount() {
  $("#char-count").textContent =
    `${$("#question").value.length.toLocaleString()} / 2,000`;
}

$("#research-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (busy) return;
  const question = $("#question").value.trim();
  if (question.length < 8) {
    feedback(
      "Give your question a little more detail — at least 8 characters.",
      true,
    );
    return;
  }
  const level = $("#level").value;
  if (!configured) {
    feedback(
      "Connect AI to start your research. Your question is ready when you are.",
      true,
      true,
    );
    return;
  }
  busy = true;
  $("#ask-button").disabled = true;
  $("#ask-button").textContent = "Exploring…";
  $("#question").readOnly = true;
  $("#level").disabled = true;
  $("#answer-section").hidden = true;
  $("#research-form").setAttribute("aria-busy", "true");
  feedback(
    webSearch
      ? "Following your question, searching the web, and putting the ideas together… This can take up to 90 seconds."
      : "Thinking through your question… Live web search is off.",
  );
  try {
    const response = await fetch("/api/research", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, level }),
      signal: AbortSignal.timeout(100000),
    });
    const data = await response.json();
    if (!response.ok) {
      if (data.code === "NOT_CONFIGURED") configured = false;
      feedback(
        data.error || "Research could not be completed. Please retry.",
        true,
        ["NOT_CONFIGURED", "KEY_REJECTED"].includes(data.code),
      );
      return;
    }
    feedback("");
    showView("research");
    renderAnswer({
      ...data,
      question,
      level,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    });
    $("#answer-title").focus();
  } catch {
    feedback(
      "We could not complete your research. Check your connection and try again. Your question is still here.",
      true,
    );
  } finally {
    busy = false;
    $("#ask-button").disabled = false;
    $("#ask-button").replaceChildren(
      document.createTextNode("Start exploring "),
    );
    const arrow = document.createElement("span");
    arrow.textContent = "↗";
    arrow.setAttribute("aria-hidden", "true");
    $("#ask-button").append(arrow);
    $("#question").readOnly = false;
    $("#level").disabled = false;
    $("#research-form").setAttribute("aria-busy", "false");
  }
});
$("#question").addEventListener("input", updateCount);
$("#nav-research").addEventListener("click", () => showView("research"));
$("#nav-library").addEventListener("click", () => showView("library"));
$("#setup-button").addEventListener("click", openSetup);
$("#close-setup").addEventListener("click", () => $("#setup-dialog").close());
$("#done-setup").addEventListener("click", () => $("#setup-dialog").close());
$("#setup-dialog").addEventListener("click", (event) => {
  if (event.target === $("#setup-dialog")) {
    const rect = event.target.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      event.target.close();
  }
});
$("#save-button").addEventListener("click", () => {
  if (!current || library.some((item) => item.id === current.id)) return;
  if (library.length >= 40) {
    feedback(
      "Your library holds up to 40 briefs. Remove one to make room for a new discovery.",
      true,
    );
    return;
  }
  if (persistLibrary([current, ...library]))
    feedback("Research brief saved to your library on this browser.");
});
$("#followup-button").addEventListener("click", () => {
  if (current) setQuestion(`About “${current.question}”: `);
});
function renderFilters(container, names, selected, onSelect) {
  container.replaceChildren(
    ...names.map((name) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = name === selected ? "filter active" : "filter";
      button.textContent = name;
      button.setAttribute("aria-pressed", String(name === selected));
      button.addEventListener("click", () => {
        for (const filter of container.children) {
          const active = filter === button;
          filter.classList.toggle("active", active);
          filter.setAttribute("aria-pressed", String(active));
        }
        onSelect(name);
      });
      return button;
    }),
  );
}
renderFilters(
  $("#topic-filters"),
  ["All topics", ...subjects],
  "All topics",
  renderTopics,
);
renderTopics();
updateSaveButton();
showView("research");
fetch("/api/config")
  .then((response) => {
    if (!response.ok) throw new Error("Config unavailable");
    return response.json();
  })
  .then((config) => {
    configured = config.configured;
    webSearch = config.webSearch;
    moderation = Boolean(config.moderation);
    $("#forum-moderation").hidden = !moderation;
    $("#connection-dot").classList.toggle("connected", configured);
    $("#search-label").textContent = webSearch
      ? "Web sources"
      : "Web search off";
    if (!configured)
      feedback(
        "Your workspace is ready. Connect AI to turn your questions into research.",
        false,
        true,
      );
  })
  .catch(() =>
    feedback(
      "Could not check the AI connection. Refresh the page to try again.",
      true,
    ),
  );

// Discussion: shared threads and replies stored by this app's server.
let moderation = false;
let forumSubjectList = [];
let forumThreads = [];
let forumFilter = "All subjects";
let openThreadId = null;
let forumLoaded = false;
let forumTimer = null;
let moderatorKey = "";
try {
  moderatorKey = sessionStorage.getItem("forova-moderator") || "";
  $("#forum-name").value = localStorage.getItem("forova-nickname") || "";
} catch {
  /* Storage may be disabled; posting still works for this visit. */
}
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function forumFeedback(message, error = false) {
  const node = $("#forum-feedback");
  node.textContent = message;
  node.hidden = !message;
  node.className = error ? "error" : "";
}
async function forumRequest(path, { method = "GET", body } = {}) {
  const headers = {};
  if (body) headers["Content-Type"] = "application/json";
  if (moderatorKey && method !== "GET") headers["X-Moderator-Key"] = moderatorKey;
  let response;
  try {
    response = await fetch(path, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new Error(
      "Could not reach discussions. Check your connection and try again.",
    );
  }
  let data = {};
  try {
    data = await response.json();
  } catch {
    /* Fall back to a generic message below. */
  }
  if (!response.ok) {
    const error = new Error(
      data.error || "Something went wrong. Please try again.",
    );
    error.status = response.status;
    throw error;
  }
  return data;
}
function timeAgo(iso) {
  const seconds = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hr ago`;
  const days = Math.floor(seconds / 86400);
  if (days < 7) return days === 1 ? "yesterday" : `${days} days ago`;
  return new Date(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}
function nickname() {
  const value = $("#forum-name").value.replace(/\s+/g, " ").trim();
  if (value.length < 2 || value.length > 30) {
    forumFeedback("Add a nickname of 2 to 30 characters before posting.", true);
    $("#forum-name").focus();
    return null;
  }
  try {
    localStorage.setItem("forova-nickname", value);
  } catch {
    /* Keep posting even if the nickname cannot be remembered. */
  }
  return value;
}
function subjectLabel(subject) {
  return el("span", `topic-label ${accentFor(subject)}`, subject);
}
function removeButton(label, onRemove) {
  const button = el("button", "remove-button", "Remove");
  button.type = "button";
  button.setAttribute("aria-label", label);
  button.addEventListener("click", async (event) => {
    event.stopPropagation();
    if (!confirm(`${label}? This can’t be undone.`)) return;
    try {
      await onRemove();
    } catch (error) {
      if (error.status === 403) signOutModerator();
      forumFeedback(error.message, true);
    }
  });
  return button;
}
function renderForumSubjects() {
  const select = $("#thread-subject");
  const previous = select.value;
  select.replaceChildren(
    ...forumSubjectList.map((subject) => {
      const option = el("option", "", subject);
      option.value = subject;
      return option;
    }),
  );
  if (forumSubjectList.includes(previous)) select.value = previous;
  if (!forumSubjectList.includes(forumFilter)) forumFilter = "All subjects";
  renderFilters(
    $("#forum-filters"),
    ["All subjects", ...forumSubjectList],
    forumFilter,
    (name) => {
      forumFilter = name;
      renderThreadList();
    },
  );
}
function renderThreadList() {
  const list = $("#thread-list");
  const shown = forumThreads.filter(
    (thread) => forumFilter === "All subjects" || thread.subject === forumFilter,
  );
  if (!shown.length) {
    const empty = el("div", "empty-library forum-empty");
    const icon = el("span", "", "✦");
    icon.setAttribute("aria-hidden", "true");
    empty.append(
      icon,
      el(
        "h2",
        "",
        forumThreads.length
          ? "No discussions in this subject yet."
          : "Be the first to start a discussion.",
      ),
      el(
        "p",
        "",
        "Ask a question, share something you learned, or invite classmates to help.",
      ),
    );
    list.replaceChildren(empty);
    return;
  }
  list.replaceChildren(
    ...shown.map((thread) => {
      const item = el("article", `thread-item ${accentFor(thread.subject)}`);
      const open = el("button", "thread-open");
      open.type = "button";
      const top = el("span", "thread-top");
      top.append(
        subjectLabel(thread.subject),
        el("span", "thread-time", timeAgo(thread.lastActivity)),
      );
      const meta = el("span", "thread-meta");
      meta.append(
        el("span", "", `by ${thread.author}`),
        el(
          "span",
          "reply-count",
          `${thread.replyCount} ${thread.replyCount === 1 ? "reply" : "replies"}`,
        ),
      );
      open.append(
        top,
        el("span", "thread-title", thread.title),
        el("span", "thread-excerpt", thread.excerpt),
        meta,
      );
      open.addEventListener("click", () => openThread(thread.id));
      item.append(open);
      if (moderatorKey)
        item.append(
          removeButton(`Remove discussion “${thread.title}”`, async () => {
            await forumRequest(`/api/forum/threads/${thread.id}`, {
              method: "DELETE",
            });
            await loadForum();
            forumFeedback("Discussion removed.");
          }),
        );
      return item;
    }),
  );
}
async function loadForum({ quiet = false } = {}) {
  try {
    const data = await forumRequest("/api/forum");
    forumThreads = data.threads;
    if (!forumLoaded || forumSubjectList.join() !== data.subjects.join()) {
      forumSubjectList = data.subjects;
      renderForumSubjects();
    }
    forumLoaded = true;
    renderThreadList();
    if (!quiet) forumFeedback("");
  } catch (error) {
    if (!quiet) forumFeedback(error.message, true);
  }
}
function renderThread(thread) {
  const detail = $("#thread-detail");
  detail.setAttribute("tabindex", "-1");
  const top = el("div", "answer-top");
  top.append(subjectLabel(thread.subject));
  if (moderatorKey)
    top.append(
      removeButton(`Remove discussion “${thread.title}”`, async () => {
        await forumRequest(`/api/forum/threads/${thread.id}`, {
          method: "DELETE",
        });
        closeThread();
        await loadForum();
        forumFeedback("Discussion removed.");
      }),
    );
  const count = `${thread.replies.length} ${thread.replies.length === 1 ? "reply" : "replies"}`;
  const heading = el("div", "sources-heading");
  heading.append(el("h3", "", "Replies"), el("span", "", count));
  const replies = el("div", "reply-list");
  if (!thread.replies.length)
    replies.append(
      el("p", "no-sources", "No replies yet. Share your thinking below."),
    );
  for (const reply of thread.replies) {
    const item = el("div", "reply");
    const head = el("div", "reply-head");
    const avatar = el(
      "span",
      "avatar reply-avatar",
      reply.author.slice(0, 1).toUpperCase(),
    );
    avatar.setAttribute("aria-hidden", "true");
    head.append(
      avatar,
      el("strong", "", reply.author),
      el("span", "thread-time", timeAgo(reply.createdAt)),
    );
    if (moderatorKey)
      head.append(
        removeButton(`Remove reply from ${reply.author}`, async () => {
          await forumRequest(
            `/api/forum/threads/${thread.id}/replies/${reply.id}`,
            { method: "DELETE" },
          );
          await openThread(thread.id, { quiet: true });
          forumFeedback("Reply removed.");
        }),
      );
    item.append(head, el("p", "post-body", reply.body));
    replies.append(item);
  }
  detail.replaceChildren(
    top,
    el("h2", "", thread.title),
    el(
      "div",
      "answer-meta",
      `Started by ${thread.author} · ${timeAgo(thread.createdAt)}`,
    ),
    el("p", "post-body thread-body", thread.body),
    heading,
    replies,
  );
}
async function openThread(id, { quiet = false } = {}) {
  try {
    const { thread } = await forumRequest(`/api/forum/threads/${id}`);
    openThreadId = id;
    renderThread(thread);
    $("#forum-list-view").hidden = true;
    $("#thread-view").hidden = false;
    if (!quiet) {
      forumFeedback("");
      $("#thread-detail").focus();
    }
  } catch (error) {
    if (error.status === 404) {
      closeThread();
      loadForum({ quiet: true });
    }
    if (!quiet || error.status === 404) forumFeedback(error.message, true);
  }
}
function closeThread() {
  openThreadId = null;
  $("#thread-view").hidden = true;
  $("#forum-list-view").hidden = false;
}
function refreshForum() {
  if (openThreadId) openThread(openThreadId, { quiet: true });
  else loadForum({ quiet: true });
}
function openDiscussion() {
  if (!forumLoaded) loadForum();
  else refreshForum();
  clearInterval(forumTimer);
  forumTimer = setInterval(() => {
    if (activeView !== "discussion") return clearInterval(forumTimer);
    if (!document.hidden) refreshForum();
  }, 20000);
}
function updateModeratorUI() {
  $("#moderator-toggle").textContent = moderatorKey
    ? "Sign out of moderation"
    : "Teacher moderation";
}
function signOutModerator() {
  moderatorKey = "";
  try {
    sessionStorage.removeItem("forova-moderator");
  } catch {
    /* Nothing stored. */
  }
  updateModeratorUI();
  if (forumLoaded) refreshForum();
}
$("#nav-discussion").addEventListener("click", () => showView("discussion"));
$("#forum-refresh").addEventListener("click", () => loadForum());
$("#thread-back").addEventListener("click", () => {
  closeThread();
  loadForum({ quiet: true });
});
$("#forum-name").addEventListener("change", () => {
  if ($("#forum-name").value.trim()) nickname();
});
$("#thread-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const author = nickname();
  if (!author) return;
  const button = $("#thread-form button[type=submit]");
  button.disabled = true;
  try {
    const { thread } = await forumRequest("/api/forum/threads", {
      method: "POST",
      body: {
        author,
        subject: $("#thread-subject").value,
        title: $("#thread-title").value,
        body: $("#thread-body").value,
      },
    });
    $("#thread-title").value = "";
    $("#thread-body").value = "";
    loadForum({ quiet: true });
    await openThread(thread.id, { quiet: true });
    $("#thread-detail").focus();
    forumFeedback("Your discussion is live.");
  } catch (error) {
    forumFeedback(error.message, true);
  } finally {
    button.disabled = false;
  }
});
$("#reply-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const author = nickname();
  if (!author || !openThreadId) return;
  const button = $("#reply-form button[type=submit]");
  button.disabled = true;
  try {
    await forumRequest(`/api/forum/threads/${openThreadId}/replies`, {
      method: "POST",
      body: { author, body: $("#reply-body").value },
    });
    $("#reply-body").value = "";
    await openThread(openThreadId, { quiet: true });
    forumFeedback("Reply posted.");
  } catch (error) {
    forumFeedback(error.message, true);
  } finally {
    button.disabled = false;
  }
});
$("#moderator-toggle").addEventListener("click", () => {
  if (moderatorKey) {
    signOutModerator();
    forumFeedback("Signed out of moderation.");
    return;
  }
  $("#moderator-form").hidden = !$("#moderator-form").hidden;
  if (!$("#moderator-form").hidden) $("#moderator-key").focus();
});
$("#moderator-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  moderatorKey = $("#moderator-key").value.trim();
  try {
    await forumRequest("/api/forum/moderator", { method: "POST" });
    try {
      sessionStorage.setItem("forova-moderator", moderatorKey);
    } catch {
      /* Moderation lasts for this page only. */
    }
    $("#moderator-key").value = "";
    $("#moderator-form").hidden = true;
    updateModeratorUI();
    refreshForum();
    forumFeedback("Signed in as moderator. Remove buttons now appear on posts.");
  } catch (error) {
    moderatorKey = "";
    forumFeedback(error.message, true);
  }
});
updateModeratorUI();

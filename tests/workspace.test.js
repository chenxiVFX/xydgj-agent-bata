import assert from "node:assert/strict";
import test from "node:test";
import { createWorkspaceState } from "../src/data/fixtures.js";
import { replyToMessage } from "../src/services/local-conversation.js";

test("workspace instances do not share mutable task data", () => {
  const first = createWorkspaceState();
  const second = createWorkspaceState();
  first.tasks[0].done = !first.tasks[0].done;
  first.tasks.push({ id: 100, title: "isolated state" });
  assert.notEqual(first.tasks[0].done, second.tasks[0].done);
  assert.equal(second.tasks.length, 5);
});

test("fixture dates, IDs and plan categories are valid", () => {
  const state = createWorkspaceState();
  assert.equal(
    new Set(state.tasks.map((task) => task.id)).size,
    state.tasks.length,
  );
  for (const task of state.tasks) {
    assert.match(task.date, /^\d{4}-\d{2}-\d{2}$/);
    assert(!Number.isNaN(new Date(task.date).getTime()));
    assert(["daily", "goal", "review"].includes(task.kind));
    assert(task.title.trim() && task.goal.trim());
  }
});

test("conversation provider works without network and selects plan navigation", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = () => {
    throw new Error("Unexpected network request");
  };
  try {
    const plan = await replyToMessage("帮我安排学习计划");
    assert.equal(plan.nextView, "plan");
    assert.match(plan.content, /小目标/);
    const writing = await replyToMessage("作文开头");
    assert.match(writing.content, /读者/);
    assert.equal(writing.nextView, undefined);
    const generic = await replyToMessage("<img src=x onerror=alert(1)>");
    assert(!generic.content.includes("<img"));
  } finally {
    globalThis.fetch = originalFetch;
  }
});

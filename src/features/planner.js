import { one, all, toast } from "../shared/dom.js";
import { state } from "../state/workspace.js";

export function initPlanner() {
  let nextId = 10;
  function askPlan() {
    location.hash = "chat";
    one("#chat-input").value = "帮我安排今天的学习计划";
    one("#chat-input").focus();
  }
  one("#plan-ai").addEventListener("click", askPlan);
  one("#tree-ai").addEventListener("click", askPlan);
  function isoDate(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }
  function renderCalendar() {
    const year = state.month.getFullYear(),
      month = state.month.getMonth();
    one("#calendar-month").textContent = `${year} 年 ${month + 1} 月`;
    one("#calendar-days").replaceChildren();
    const start = (new Date(year, month, 1).getDay() + 6) % 7,
      count = new Date(year, month + 1, 0).getDate();
    for (let i = 0; i < start; i++)
      one("#calendar-days").append(document.createElement("span"));
    for (let day = 1; day <= count; day++) {
      const key = isoDate(new Date(year, month, day)),
        button = document.createElement("button");
      button.type = "button";
      button.textContent = String(day);
      const hasTask = state.tasks.some((task) => task.date === key);
      if (hasTask) button.className = "has-task";
      button.setAttribute(
        "aria-label",
        `${month + 1}月${day}日${hasTask ? "，有安排" : ""}`,
      );
      button.setAttribute("aria-pressed", String(key === state.date));
      button.addEventListener("click", () => {
        state.date = key;
        renderCalendar();
        renderTasks();
      });
      one("#calendar-days").append(button);
    }
  }
  one("#previous-month").addEventListener("click", () => {
    state.month.setMonth(state.month.getMonth() - 1);
    renderCalendar();
  });
  one("#next-month").addEventListener("click", () => {
    state.month.setMonth(state.month.getMonth() + 1);
    renderCalendar();
  });
  function renderTasks() {
    const tasks = state.tasks.filter(
      (task) => task.date === state.date && task.kind === state.kind,
    );
    const date = state.date.split("-");
    one("#selected-date").textContent =
      `${Number(date[1])} 月 ${Number(date[2])} 日安排`;
    one("#task-progress").textContent =
      `${tasks.filter((task) => task.done).length} / ${tasks.length} 项已完成`;
    one("#task-list").replaceChildren();
    if (!tasks.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "今天留一点空间，给新的小目标。";
      one("#task-list").append(empty);
    }
    tasks.forEach((task) => {
      const row = document.createElement("div");
      row.className = "task-row" + (task.done ? " done" : "");
      const copy = document.createElement("div");
      copy.className = "task-copy";
      const title = document.createElement("strong");
      title.textContent = task.title;
      const goal = document.createElement("small");
      goal.textContent = task.goal;
      copy.append(title, goal);
      const complete = document.createElement("button");
      complete.className = "complete-task";
      complete.textContent = task.done ? "已完成 ✓" : "标记完成";
      complete.setAttribute("aria-pressed", String(task.done));
      complete.setAttribute(
        "aria-label",
        (task.done ? "取消完成：" : "标记完成：") + task.title,
      );
      complete.addEventListener("click", () => {
        task.done = !task.done;
        renderTasks();
      });
      const remove = document.createElement("button");
      remove.className = "delete-task";
      remove.textContent = "删除";
      remove.setAttribute("aria-label", "删除安排：" + task.title);
      remove.addEventListener("click", () => {
        state.tasks = state.tasks.filter((item) => item.id !== task.id);
        renderTasks();
        renderCalendar();
        toast("已删除安排");
      });
      row.append(copy, complete, remove);
      one("#task-list").append(row);
    });
  }
  all("[data-kind]").forEach((button) =>
    button.addEventListener("click", () => {
      state.kind = button.dataset.kind;
      all("[data-kind]").forEach((el) =>
        el.setAttribute("aria-selected", String(el === button)),
      );
      renderTasks();
    }),
  );
  function planMode(tree) {
    one("#normal-plan").hidden = tree;
    one("#tree-plan").hidden = !tree;
    one("#normal-mode").setAttribute("aria-pressed", String(!tree));
    one("#tree-mode").setAttribute("aria-pressed", String(tree));
  }
  one("#normal-mode").addEventListener("click", () => planMode(false));
  one("#tree-mode").addEventListener("click", () => planMode(true));
  const nodes = [
    "选好一篇短文。目标是找到难度适中的英语阅读材料。",
    "梳理文章结构。目标是用自己的话概括每段的主要意思。",
    "完成一次复盘。目标是整理陌生词，并记下一个有效阅读方法。",
  ];
  all("[data-node]").forEach((button) =>
    button.addEventListener(
      "click",
      () =>
        (one("#node-detail").textContent =
          "节点目标：" + nodes[Number(button.dataset.node)]),
    ),
  );
  one("#add-task").addEventListener("click", () => {
    one("#task-form").reset();
    one("#task-date").value = state.date;
    one("#task-dialog").showModal();
  });
  one("#close-task").addEventListener("click", () =>
    one("#task-dialog").close(),
  );
  one("#cancel-task").addEventListener("click", () =>
    one("#task-dialog").close(),
  );
  one("#task-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const title = one("#task-title").value.trim();
    const date = one("#task-date").value;
    if (!title || !date) return;
    state.tasks.push({
      id: nextId++,
      date,
      kind: state.kind,
      title,
      goal: one("#task-goal").value.trim(),
      done: false,
    });
    state.date = date;
    state.month = new Date(
      Number(date.slice(0, 4)),
      Number(date.slice(5, 7)) - 1,
      1,
    );
    renderTasks();
    renderCalendar();
    one("#task-dialog").close();
    toast("已添加安排");
  });

  renderCalendar();
  renderTasks();
}

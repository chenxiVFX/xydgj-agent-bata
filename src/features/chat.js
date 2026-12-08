import { one, all, toast } from "../shared/dom.js";
import { replyToMessage } from "../services/local-conversation.js";

export function initChat() {
  let busy = false;

  all("[data-agent]").forEach((button) =>
    button.addEventListener("click", () => {
      all("[data-agent]").forEach((item) =>
        item.classList.toggle("selected", item === button),
      );
      one("#active-agent").textContent = button.dataset.agent;
      location.hash = "chat";
      one("#sidebar").classList.remove("open");
      one("#menu-toggle").setAttribute("aria-expanded", "false");
      toast("已切换学习工具");
    }),
  );

  all("[data-prompt]").forEach((button) =>
    button.addEventListener("click", () => {
      one("#chat-input").value = button.dataset.prompt;
      one("#chat-input").focus();
    }),
  );

  function appendMessage(text, kind) {
    const row = document.createElement("article");
    row.className = "message " + kind;
    const heading = document.createElement("div");
    heading.className = "message-heading";
    heading.textContent =
      kind === "user" ? "你" : one("#active-agent").textContent;
    const content = document.createElement("p");
    content.textContent = text;
    row.append(heading, content);
    one("#messages").append(row);
    return row;
  }

  one("#chat-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const text = one("#chat-input").value.trim();
    if (!text || busy) return;
    busy = true;
    one("#send-button").disabled = true;
    one("#send-button").textContent = "处理中…";
    one(".chat-intro").hidden = true;
    one(".suggestions").hidden = true;
    appendMessage(text, "user");
    one("#chat-input").value = "";
    try {
      const reply = await replyToMessage(text);
      const row = appendMessage(reply.content, "assistant");
      if (reply.nextView === "plan") {
        const button = document.createElement("button");
        button.className = "text-button";
        button.textContent = "查看学习计划 ↗";
        button.addEventListener("click", () => {
          location.hash = "plan";
        });
        row.append(button);
      }
      row.scrollIntoView({
        block: "nearest",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    } catch {
      toast("暂时无法处理，请稍后重试");
    } finally {
      busy = false;
      one("#send-button").disabled = false;
      one("#send-button").textContent = "发送 ↑";
    }
  });

  one("#chat-input").addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      one("#chat-form").requestSubmit();
    }
  });
}

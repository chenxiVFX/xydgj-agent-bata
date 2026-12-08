document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileMenuPanel = document.getElementById("mobile-menu-panel");
  const closeMobileMenu = () => {
    mobileMenuToggle?.classList.remove("is-open");
    mobileMenuPanel?.classList.remove("is-open");
    mobileMenuToggle?.setAttribute("aria-expanded", "false");
  };
  mobileMenuToggle?.addEventListener("click", (event) => {
    event.stopPropagation();
    const shouldOpen = !mobileMenuPanel?.classList.contains("is-open");
    mobileMenuToggle.classList.toggle("is-open", shouldOpen);
    mobileMenuPanel?.classList.toggle("is-open", shouldOpen);
    mobileMenuToggle.setAttribute("aria-expanded", String(shouldOpen));
  });
  mobileMenuPanel?.addEventListener("click", (event) => {
    if (event.target.closest(".mobile-menu-link")) closeMobileMenu();
  });
  document.addEventListener("click", (event) => {
    if (!mobileMenuPanel?.classList.contains("is-open")) return;
    if (
      mobileMenuPanel.contains(event.target) ||
      mobileMenuToggle?.contains(event.target)
    )
      return;
    closeMobileMenu();
  });

  // ----------------------------------------------------
  // 1. 核心极复杂组装逻辑 (Sticky Scroll & 多端联动)
  // ----------------------------------------------------
  const track = document.getElementById("scroll-track");
  const scrollDownHint = document.getElementById("scroll-down-hint");
  const hint = document.getElementById("scroll-hint");
  const hintTitle = document.getElementById("hint-title");
  const pcCopyTitle = document.getElementById("pc-copy-title");
  const pcCopyBody = document.getElementById("pc-copy-body");
  const mobileCopyTitle = document.getElementById("mobile-copy-title");
  const mobileCopyBody = document.getElementById("mobile-copy-body");
  const promptScene = document.getElementById("prompt-scene");
  const typedPrompt = document.getElementById("typed-prompt");
  const promptPlaceholder = document.getElementById("prompt-placeholder");
  const promptAgentLabel = document.getElementById("prompt-agent-label");
  const sceneCursor = document.getElementById("flow-cursor");
  const promptSendButton = document.getElementById("prompt-send-button");
  const sendRipple = document.getElementById("send-ripple");
  const workspaceScene = document.getElementById("workspace-scene");
  const aiStreamText = document.getElementById("ai-stream-text");
  const promptTexts = [
    {
      text: "上传这张试卷，帮我逐题确认错因，并推荐针对性的同类题。",
      label: "考后错题归因分析",
    },
    {
      text: "基于这道原题，设计由易到难的变式题，说明知识点与思维路径。",
      label: "生成变式题",
    },
    {
      text: "孩子说作业太多不想写，请和我模拟对话，点评我的回应。",
      label: "共情练习",
    },
  ];
  const aiReply =
    "我们先用这个情景练习回应。\n\n孩子：“今天作业太多了，我不想写。”\n\n你可以先试着回应：“听起来你已经有点累了。是任务太多，还是有一道题特别难？”\n\n这句回应先接住感受，再给孩子说清困难的空间。接下来，我会扮演孩子继续对话，并对你的回应逐轮点评。";
  const getStageScale = () =>
    Math.max(
      0.28,
      Math.min(
        1,
        (window.innerWidth - 28) / 1200,
        (window.innerHeight - 120) / 700,
      ),
    );
  const getPromptScale = () =>
    Math.max(
      0.3,
      Math.min(
        1,
        (window.innerWidth - 28) / 1120,
        (window.innerHeight - 140) / 360,
      ),
    );
  const getSoftwareScale = () =>
    Math.max(
      0.3,
      Math.min(
        1,
        (window.innerWidth - 28) / 1120,
        (window.innerHeight - 120) / 700,
      ),
    );

  function updateScrollAnimation() {
    const rect = track.getBoundingClientRect();
    const scrollDistance = rect.height - window.innerHeight;

    let localProgress = -rect.top / scrollDistance;
    localProgress = Math.max(0, Math.min(1, localProgress));
    track.style.setProperty("--stage-scale", getStageScale());
    const arrowProgress = Math.max(
      0,
      Math.min(1, 1 - window.scrollY / (window.innerHeight * 0.45)),
    );
    scrollDownHint.style.opacity = String(arrowProgress);
    scrollDownHint.style.transform = `translateX(-50%) translateY(${(1 - arrowProgress) * 14}px)`;

    const getLinearP = (start, end) =>
      Math.max(0, Math.min(1, (localProgress - start) / (end - start)));
    const easeProgress = (t) => t * t * t * (t * (t * 6 - 15) + 10);
    const getP = (start, end) => easeProgress(getLinearP(start, end));

    /* ======================
                   史诗级动画时间轴安排
                   将所有变量均挂载到 track 级别，修复背景组件无法读取进度的问题
                   ====================== */
    // 1. 背景公式逐行打字浮现与图表绘制 (0.00 ~ 0.26) 增加到了6处，且不会重叠
    track.style.setProperty("--p-type1", getP(0.0, 0.025));
    track.style.setProperty("--p-type2", getP(0.025, 0.06));
    track.style.setProperty("--p-type3", getP(0.08, 0.13));
    track.style.setProperty("--p-type4", getP(0.22, 0.3));
    track.style.setProperty("--p-type5", getP(0.46, 0.56));
    track.style.setProperty("--p-type6", getP(0.68, 0.76));
    track.style.setProperty("--p-graph1", getP(0.045, 0.105));
    track.style.setProperty("--p-graph2", getP(0.565, 0.72));

    // 2. PC 端搭建：总轴拉长后整体提前，避免开场空转
    track.style.setProperty("--p-border", getP(0.002, 0.018));
    track.style.setProperty("--p-bg", getP(0.012, 0.032));
    track.style.setProperty("--p-sidebar", getP(0.032, 0.065));
    track.style.setProperty("--p-header", getP(0.045, 0.08));
    track.style.setProperty("--p-msg1", getP(0.09, 0.15));
    track.style.setProperty("--p-msg2", getP(0.17, 0.25));
    track.style.setProperty("--p-msg3", getP(0.25, 0.34));
    track.style.setProperty("--p-input", getP(0.3, 0.38));

    // 3. PC 端让出左侧文案空间，随后切换到多端联动
    track.style.setProperty("--p-pc-focus", getP(0.14, 0.28));
    track.style.setProperty("--p-pc-copy", getP(0.14, 0.22));
    track.style.setProperty("--p-pc-copy-out", getP(0.5, 0.58));
    track.style.setProperty("--p-shift", getP(0.42, 0.58));
    track.style.setProperty(
      "--p-pc-angle",
      Math.max(0, getP(0.16, 0.3) - getP(0.44, 0.58)),
    );
    track.style.setProperty("--p-pair-angle", getP(0.42, 0.64));
    track.style.setProperty("--p-mobile-depth", getP(0.52, 0.68));
    track.style.setProperty(
      "--p-device-shadow",
      Math.max(getP(0.24, 0.42), getP(0.44, 0.68)),
    );

    // 4. 移动端在右侧无缝搭建
    track.style.setProperty("--p-mob-border", getP(0.5, 0.54));
    track.style.setProperty("--p-mob-bg", getP(0.52, 0.56));
    track.style.setProperty("--p-mob-header", getP(0.54, 0.58));
    // 手机端逐条出现动画逻辑
    track.style.setProperty("--p-mob-msg1", getP(0.58, 0.62));
    track.style.setProperty("--p-mob-msg2", getP(0.62, 0.66));
    track.style.setProperty("--p-mob-msg3", getP(0.66, 0.7));
    track.style.setProperty("--p-mob-input", getP(0.7, 0.74));

    // 5. 双端共同退场解构，完整展示后先退干净，再接输入框场景
    track.style.setProperty("--p-out", getP(0.78, 0.84));

    // === 动态修改顶部的震撼旁白 ===
    if (localProgress > 0.004 && localProgress < 0.78) {
      hint.style.opacity = "1";
      // 当手机端开始出现时，更新提示词
      if (localProgress > 0.55) {
        hintTitle.innerText = "电脑手机同步，学习随时接上";
      } else {
        hintTitle.innerText = "从提问到提升，一步步完成学习";
      }
    } else {
      hint.style.opacity = "0";
    }

    // === 左侧文案分段淡入淡出，保持单段显示 ===
    let copyOpacity = 0;
    let copyTitle = "";
    let copyBody = "";
    if (localProgress < 0.26) {
      copyTitle = "一道题，找到学习的起点";
      copyBody =
        "题目、作文、图片和资料都能从同一个入口开始，少切换工具，把注意力留给真正的理解和练习。";
      copyOpacity = getP(0.145, 0.18) * (1 - getP(0.235, 0.26));
    } else if (localProgress < 0.38) {
      copyTitle = "思路看清楚，继续练一练";
      copyBody =
        "把解题步骤和公式、函数图像对照起来理解，再用小测或变式题检验掌握情况。";
      copyOpacity = getP(0.26, 0.29) * (1 - getP(0.35, 0.38));
    } else {
      copyTitle = "学习、教学与陪伴，各有具体帮手";
      copyBody =
        "学生做考后复盘，老师做分层改题，家长练习回应孩子；选择对应工具，从眼前的任务开始。";
      copyOpacity = getP(0.38, 0.41) * (1 - getP(0.5, 0.56));
    }
    pcCopyTitle.innerText = copyTitle;
    pcCopyBody.innerText = copyBody;
    mobileCopyTitle.innerText = copyTitle;
    mobileCopyBody.innerText = copyBody;
    track.style.setProperty("--p-copy-text", copyOpacity);
  }

  function updatePromptAnimation() {
    const rect = track.getBoundingClientRect();
    const scrollDistance = rect.height - window.innerHeight;
    let trackProgress = -rect.top / scrollDistance;
    trackProgress = Math.max(0, Math.min(1, trackProgress));

    const smooth = (t) => t * t * t * (t * (t * 6 - 15) + 10);
    const promptRawProgress = Math.max(
      0,
      Math.min(1, (trackProgress - 0.78) / 0.22),
    );
    const promptProgress = smooth(promptRawProgress);
    const promptRange = (start, end) =>
      smooth(
        Math.max(0, Math.min(1, (promptProgress - start) / (end - start))),
      );
    const typeText = (text, amount) =>
      text.slice(0, Math.round(text.length * amount));

    track.style.setProperty("--p-prompt-in", promptRange(0.0, 0.18));
    track.style.setProperty("--p-prompt-type-a", promptRange(0.04, 0.26));
    track.style.setProperty("--p-prompt-type-b", promptRange(0.32, 0.56));
    track.style.setProperty("--p-prompt-graph", promptRange(0.1, 0.82));

    let active = promptTexts[0];
    let rendered = "";

    if (promptProgress < 0.22) {
      active = promptTexts[0];
      rendered = typeText(active.text, promptRange(0.03, 0.18));
    } else if (promptProgress < 0.32) {
      active = promptTexts[0];
      rendered = active.text.slice(
        0,
        Math.round(active.text.length * (1 - promptRange(0.24, 0.32))),
      );
    } else if (promptProgress < 0.52) {
      active = promptTexts[1];
      rendered = typeText(active.text, promptRange(0.34, 0.48));
    } else if (promptProgress < 0.62) {
      active = promptTexts[1];
      rendered = active.text.slice(
        0,
        Math.round(active.text.length * (1 - promptRange(0.54, 0.62))),
      );
    } else {
      active = promptTexts[2];
      rendered = typeText(active.text, promptRange(0.64, 0.78));
    }

    typedPrompt.innerText = rendered;
    promptAgentLabel.innerText = active.label;
    promptPlaceholder.style.display = rendered ? "none" : "inline";

    const appearIn = smooth(
      Math.max(0, Math.min(1, promptRawProgress / 0.035)),
    );
    const appear = appearIn * (1 - promptRange(0.84, 0.94));
    const settle = promptRange(0.08, 0.22);
    const promptScale =
      (0.97 + settle * 0.03) * (window.innerWidth < 768 ? getPromptScale() : 1);
    promptScene.style.opacity = String(appear);
    promptScene.style.transform = `translate(-50%, -50%) translateY(${(1 - appear) * 36}px) scale(${promptScale})`;

    const cursorIn = promptRange(0.76, 0.82);
    const cursorOut = promptRange(0.91, 0.98);
    const cursorMove = promptRange(0.79, 0.88);
    const clickDown = promptRange(0.875, 0.895);
    const clickUp = promptRange(0.915, 0.945);
    const click = Math.max(0, clickDown - clickUp);
    const ripple = promptRange(0.89, 0.96) * (1 - promptRange(0.96, 1.0));
    const sendRect = promptSendButton.getBoundingClientRect();
    const targetX =
      sendRect.left + sendRect.width * 0.58 - window.innerWidth / 2;
    const targetY =
      sendRect.top + sendRect.height * 0.5 - window.innerHeight / 2;
    const startX = Math.max(-260, -window.innerWidth * 0.22);
    const startY = -118;
    sceneCursor.style.setProperty(
      "--p-cursor",
      Math.max(0, cursorIn - cursorOut),
    );
    sceneCursor.style.setProperty("--p-click", click);
    sceneCursor.style.setProperty(
      "--cursor-x",
      `${startX + cursorMove * (targetX - startX)}px`,
    );
    sceneCursor.style.setProperty(
      "--cursor-y",
      `${startY + cursorMove * (targetY - startY)}px`,
    );
    promptSendButton.style.setProperty("--p-send-press", click);
    sendRipple.style.setProperty("--p-send-ripple", ripple);

    const softwareIn = promptRange(0.9, 1.0);
    workspaceScene.style.setProperty("--p-software", softwareIn);
    const softwareScale =
      (0.96 + softwareIn * 0.04) *
      (window.innerWidth < 768 ? getSoftwareScale() : 1);
    workspaceScene.style.transform = `translate(-50%, -50%) translateY(${(1 - softwareIn) * 34}px) scale(${softwareScale})`;
    const replyProgress = promptRange(0.94, 1.0);
    aiStreamText.innerText = typeText(aiReply, replyProgress);
  }

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateScrollAnimation();
        updatePromptAnimation();
        ticking = false;
      });
      ticking = true;
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) closeMobileMenu();
    updateScrollAnimation();
    updatePromptAnimation();
  });
  updateScrollAnimation();
  updatePromptAnimation();

  // ----------------------------------------------------
  // 2. 页面普通元素的滚动入场动画 (IntersectionObserver)
  // ----------------------------------------------------
  const fadeElements = document.querySelectorAll(
    ".fade-up-element, .fade-right-element, .fade-left-element",
  );
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  fadeElements.forEach((el) => observer.observe(el));

  // ----------------------------------------------------
  // 3. 卡片 3D 悬浮交互特效
  // ----------------------------------------------------
  const cards = document.querySelectorAll(".card-3d");
  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateY = -1 * ((x - rect.width / 2) / (rect.width / 2)) * 8;
      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
  });
});

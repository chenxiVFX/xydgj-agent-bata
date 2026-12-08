// Public fixture data, independent of production accounts or databases.
export function createWorkspaceState() {
  return {
    date: "2026-12-08",
    month: new Date(2026, 11, 1),
    kind: "daily",
    badge: 1,
    tasks: [
      {
        id: 1,
        date: "2026-12-08",
        kind: "daily",
        title: "整理一道数学错题",
        goal: "说清楚出错的原因，再独立完成一次",
        done: true,
      },
      {
        id: 2,
        date: "2026-12-08",
        kind: "daily",
        title: "阅读一篇英语短文",
        goal: "用一句话概括每一段的主要意思",
        done: false,
      },
      {
        id: 3,
        date: "2026-12-10",
        kind: "daily",
        title: "给本周的作文润色",
        goal: "让开头的画面更具体",
        done: false,
      },
      {
        id: 4,
        date: "2026-12-08",
        kind: "goal",
        title: "本周建立一次复盘习惯",
        goal: "留下一个有效方法和一个待解决的问题",
        done: false,
      },
      {
        id: 5,
        date: "2026-12-08",
        kind: "review",
        title: "今天的一点收获",
        goal: "先画关系图，再列方程，思路会更清楚",
        done: true,
      },
    ],
  };
}

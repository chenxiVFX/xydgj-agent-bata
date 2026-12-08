/** Local fixture provider. No model invocation, credentials or network fallback. */
export async function replyToMessage(input) {
  const text = String(input).trim();
  await new Promise((resolve) => setTimeout(resolve, 240));
  if (/计划|安排/.test(text)) {
    return {
      content:
        "先整理一道数学错题，再阅读一篇英语短文。每件事保留一个明确的小目标。\n\n完成后，留几分钟记下一个有效方法和一个还想弄懂的问题。",
      nextView: "plan",
    };
  }
  if (/作文|开头|表达/.test(text)) {
    return {
      content:
        "把“我很紧张”换成一个可以看见的动作，例如握紧笔、停顿或深呼吸，读者就更容易进入画面。\n\n你可以试着重写一句，看看表达有什么变化。",
    };
  }
  if (/方程|解题|思路/.test(text)) {
    return {
      content:
        "1. 先圈出题目里的已知量和未知量。\n2. 找到它们之间的数量关系。\n3. 试着把这个关系写成方程。\n\n不要急着计算。你想先从哪一个关系开始？",
    };
  }
  return {
    content:
      "可以先把题目或目标说得再具体一些：你已经知道什么，尝试到了哪一步，又卡在了哪里？\n\n我们从一个小问题开始。",
  };
}

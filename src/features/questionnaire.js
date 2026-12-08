import { one, toast } from "../shared/dom.js";

export function initQuestionnaire() {
  one("#questionnaire-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const role = one('input[name="role"]:checked').value;
    one("#report-role").textContent = role + "用户";
    const result = one("#questionnaire-result");
    result.textContent = `资料已更新。可以到“我的报告”查看${role}身份下的成长记录。`;
    result.hidden = false;
    toast("资料已更新");
  });
}

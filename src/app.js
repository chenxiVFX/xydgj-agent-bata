import { initNavigation } from "./navigation/router.js";
import { initChat } from "./features/chat.js";
import { initPlanner } from "./features/planner.js";
import { initQuestionnaire } from "./features/questionnaire.js";
import { initReport } from "./features/report.js";

initNavigation();
initChat();
initPlanner();
initQuestionnaire();
initReport();

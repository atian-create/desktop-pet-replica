const desktop = document.querySelector(".desktop");
const activityButton = document.querySelector(".start-demo");
const shutdownButton = document.querySelector(".replay-demo");
const bigShutdownButton = document.querySelector(".shutdown-button");
const closeButton = document.querySelector(".close-demo");
const clock = document.querySelector(".clock strong");
const clockCaption = document.querySelector(".clock span");
const toastTitle = document.querySelector(".activity-toast strong");
const toastCopy = document.querySelector(".activity-toast span");
const staffNodes = [...document.querySelectorAll(".staff")];

const api = window.desktopCompany || {
  getState: async () => ({ demoMode: true }),
  setIgnoreMouse: () => {},
  close: () => window.close()
};

const activities = [
  { name: "closer", title: "关窗专员正在巡桌面", copy: "把暂时不用的窗口叠整齐。" },
  { name: "lead", title: "摸鱼监督提醒一下", copy: "喝口水，看看远处，再继续。" },
  { name: "archiver", title: "归档专员搬走一张卡", copy: "进行中的事，也可以先放回原位。" },
  { name: "printer", title: "完成认证 +1", copy: "刚才那件小事，也值得被算进去。" }
];

let sequenceToken = 0;
let activityTimer = 0;
let demoMode = true;

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function updateClock() {
  const now = new Date();
  clock.textContent = now.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: false });
  const hour = now.getHours();
  clockCaption.textContent = hour >= 23 || hour < 6 ? "小员工陪你加班" : "小员工值班中";
}

function showToast(title, copy) {
  toastTitle.textContent = title;
  toastCopy.textContent = copy;
  desktop.classList.remove("toast-visible");
  void desktop.offsetWidth;
  desktop.classList.add("toast-visible");
}

function scheduleActivity() {
  window.clearTimeout(activityTimer);
  activityTimer = window.setTimeout(() => runActivity(), 7000 + Math.random() * 7000);
}

async function runActivity(preferredName) {
  if (desktop.dataset.scene === "shutdown" || desktop.dataset.scene === "proof" || desktop.dataset.scene === "goodnight") return;
  const token = ++sequenceToken;
  const activity = activities.find((item) => item.name === preferredName) || activities[Math.floor(Math.random() * activities.length)];
  desktop.dataset.scene = "activity";
  desktop.dataset.action = activity.name;
  activityButton.disabled = true;
  showToast(activity.title, activity.copy);
  await wait(2900);
  if (token !== sequenceToken) return;
  desktop.dataset.scene = "idle";
  desktop.dataset.action = "";
  activityButton.disabled = false;
  scheduleActivity();
}

async function playShutdown() {
  window.clearTimeout(activityTimer);
  const token = ++sequenceToken;
  activityButton.disabled = true;
  shutdownButton.disabled = true;
  desktop.dataset.action = "";
  desktop.dataset.scene = "shutdown";
  showToast("收到，准备收摊", "小员工开始处理最后一轮工作。 ");

  await wait(3400);
  if (token !== sequenceToken) return;
  desktop.dataset.scene = "proof";

  await wait(2600);
  if (token !== sequenceToken) return;
  desktop.dataset.scene = "goodnight";
}

function enterIdleMode() {
  sequenceToken += 1;
  desktop.dataset.scene = "arriving";
  desktop.dataset.action = "";
  activityButton.disabled = true;
  shutdownButton.disabled = false;
  window.setTimeout(() => {
    desktop.dataset.scene = "idle";
    activityButton.disabled = false;
    showToast("AI 小员工已上班", "点一下员工，也可以指定他们做事。 ");
    scheduleActivity();
  }, 1100);
}

function updateMouseCapture(event) {
  if (demoMode) return;
  const target = event.target;
  const interactive = Boolean(target.closest("button, .staff, .activity-toast"));
  api.setIgnoreMouse(!interactive);
}

async function initialise() {
  const state = await api.getState();
  demoMode = state.demoMode;
  document.body.classList.toggle("demo-mode", demoMode);
  updateClock();
  window.setInterval(updateClock, 15000);
  enterIdleMode();
}

activityButton.addEventListener("click", () => runActivity());
shutdownButton.addEventListener("click", playShutdown);
bigShutdownButton.addEventListener("click", playShutdown);
closeButton.addEventListener("click", api.close);

staffNodes.forEach((node) => {
  node.addEventListener("click", () => {
    const role = [...node.classList].find((name) => name.startsWith("staff-")).replace("staff-", "");
    runActivity(role);
  });
});

document.addEventListener("mousemove", updateMouseCapture);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") api.close();
  if (event.key === " " && desktop.dataset.scene === "idle") {
    event.preventDefault();
    runActivity();
  }
});

initialise();

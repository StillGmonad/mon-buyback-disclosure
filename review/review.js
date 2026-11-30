"use strict";

const language = new URLSearchParams(location.search).get("lang");
const locales = ["en", "ko", "zh-CN"];
const localeIndex = Math.max(0, locales.indexOf(language));
const locale = locales[localeIndex];
const localized = (values) => values[localeIndex];
const text = (id, values) => { document.getElementById(id).textContent = localized(values); };
const categoryLabels = {
  sale: ["Supply disclosure", "공급 공시", "供应披露"],
  official: ["Official update", "공식 발표", "官方动态"],
  commentary: ["Market commentary", "시장 의견", "市场评论"],
  purchase: ["Open-market purchases", "공개시장 매입", "公开市场购买"],
  foundation: ["Separate foundation program", "별도의 재단 프로그램", "基金会独立计划"],
  reply: ["Public response", "공개 답변", "公开回应"],
  incentive: ["Public incentive", "공개 인센티브", "公开激励"],
  event: ["Public event", "공개 행사", "公开活动"],
  partnership: ["Disclosed partnership", "공개된 파트너십", "已披露合作"],
};
const agencies = [
  ["NYAG", "https://pcf.ag.ny.gov/form/FFC", ["New York Attorney General", "뉴욕주 법무장관실", "纽约州总检察长办公室"], ["New York investment fraud", "뉴욕주 관련 투자 사기", "涉及纽约州的投资欺诈"]],
  ["SEC", "https://www.sec.gov/welcome-tips-complaints-and-referrals", ["Securities and Exchange Commission", "미국 증권거래위원회", "美国证券交易委员会"], ["Potential securities law violations", "증권법 위반 의혹", "可能涉及证券法的线索"]],
  ["CFTC", "https://www.cftc.gov/complaint", ["Commodity Futures Trading Commission", "미국 상품선물거래위원회", "美国商品期货交易委员会"], ["Commodity fraud or manipulation", "상품 거래 사기·시세조종", "商品市场欺诈或操纵"]],
];

function element(tag, content = "", className) {
  const node = document.createElement(tag);
  node.textContent = content;
  if (className) node.className = className;
  return node;
}

function link(label, url) {
  const anchor = element("a", label);
  anchor.href = url;
  return anchor;
}

function prependIcon(control, name) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const use = document.createElementNS(svg.namespaceURI, "use");
  svg.classList.add("action-icon");
  svg.setAttribute("aria-hidden", "true");
  use.setAttribute("href", "#icon-" + name);
  svg.append(use);
  control.prepend(svg);
}

const dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" });
const chartEntries = records.timeline.concat(records.promotion.filter((entry) => entry.date), records.additionalCommentary);
const eventCards = new Map();
let activePanel = "disclosures";
let timeline;
const panels = new Map();

const tabs = [...document.querySelectorAll('[role="tab"]')];
const workstation = document.querySelector(".workstation");
const viewButtons = [...document.querySelectorAll(".view-switch button")];

function setView(view) {
  workstation.dataset.view = view;
  for (const button of viewButtons) button.setAttribute("aria-pressed", String(button.id === view + "-view"));
}

for (const button of viewButtons) {
  button.addEventListener("click", () => setView(button.id.replace("-view", "")));
}

function openPanel(name) {
  activePanel = name;
  for (const tab of tabs) {
    const active = tab.getAttribute("aria-controls") === name;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
  }
  highlightCurrentRecord();
}

function openCard(index, focus = true) {
  const card = eventCards.get(index);
  const name = card.closest(".review-panel").id;
  const pager = panels.get(name);
  pager.show(pager.items.indexOf(card));
  openPanel(name);
  if (focus) {
    setView("records");
    card.querySelector("h4").focus({ preventScroll: true });
  }
}

function paginate(container, name, initialCard) {
  const items = [...container.children];
  let position = 0;
  const picker = element("label", "", "record-picker");
  const pickerLabel = element("span", localized(["Jump to a record", "기록 바로 찾기", "选择一条记录"]));
  const select = element("select");
  for (const item of items) {
    const date = item.querySelector("time");
    const title = item.querySelector("h4").textContent;
    select.append(element("option", date ? date.textContent + " · " + title : title));
  }
  picker.append(pickerLabel, select);
  container.before(picker);
  const controls = element("div", "", "record-pager");
  const counter = element("output");
  counter.setAttribute("aria-live", "polite");
  const previous = element("button", localized(["Previous", "이전", "上一条"]));
  const next = element("button", localized(["Next", "다음", "下一条"]));
  previous.type = next.type = "button";
  for (const [button, symbol] of [[previous, "‹"], [next, "›"]]) {
    button.setAttribute("aria-label", button.textContent);
    const label = element("span", button.textContent, "pager-label");
    const icon = element("span", symbol, "pager-arrow");
    icon.setAttribute("aria-hidden", "true");
    button.replaceChildren(label, icon);
  }
  controls.append(previous, counter, next);
  container.after(controls);

  function show(index) {
    if (index < 0 || index >= items.length) return;
    position = index;
    select.selectedIndex = index;
    for (const [i, item] of items.entries()) {
      item.hidden = i !== position;
      item.toggleAttribute("data-selected", i === position);
    }
    previous.setAttribute("aria-disabled", String(position === 0));
    next.setAttribute("aria-disabled", String(position === items.length - 1));
    counter.textContent = (position + 1) + " / " + items.length;
    container.scrollTop = 0;
    if (name === activePanel) highlightCurrentRecord();
  }

  select.addEventListener("change", () => show(select.selectedIndex));
  previous.addEventListener("click", () => show(position - 1));
  next.addEventListener("click", () => show(position + 1));
  panels.set(name, { items, show, current: () => items[position] });
  show(Math.max(0, items.indexOf(initialCard)));
}

function highlightCurrentRecord() {
  const record = panels.get(activePanel)?.current();
  timeline?.showEvent(record?.id ? Number(record.id.slice("event-".length)) : null);
}

function chooseEvent(index) {
  openCard(index, false);
  timeline.showDetails();
}

function postSource(url) {
  const match = /^https:\/\/(?:x|twitter)\.com\/([\w]+)\/status\/(\d+)(?:[/?#]|$)/i.exec(url);
  return match && { handle: match[1], id: match[2] };
}

function makeActor(name, post) {
  const actor = element("p", name, "actor");
  if (!post) return actor;

  const avatar = element("span", post.handle[0].toUpperCase(), "actor-avatar");
  avatar.setAttribute("aria-hidden", "true");
  const image = element("img");
  image.alt = "";
  image.width = image.height = 28;
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener("error", () => image.remove(), { once: true });
  image.src = "avatars/" + post.handle.toLowerCase() + ".webp";
  avatar.append(image);
  actor.prepend(avatar);
  if (!name.includes("@")) actor.append(element("span", "@" + post.handle, "actor-handle"));
  return actor;
}

function makeRecord(entry, index) {
  const article = element("article", "", "record");
  const meta = element("div", "", "metadata");
  if (entry.date) {
    const date = element("time", dateFormat.format(new Date(entry.date + "T00:00:00Z")));
    date.dateTime = entry.date;
    meta.append(date);
  }
  meta.append(element("span", localized(categoryLabels[entry.kind]), "category"));
  const heading = element("h4", localized(entry.title));
  heading.tabIndex = -1;
  const posts = entry.sources.map(([, url]) => postSource(url)).filter(Boolean);
  const handle = entry.actor.match(/@([\w]+)/)?.[1].toLowerCase();
  const authorPost = posts.find((post) => post.handle.toLowerCase() === handle) ?? posts[0];
  article.append(meta, heading, makeActor(entry.actor, authorPost), element("p", localized(entry.fact)));
  const sources = element("ul", "", "sources");
  for (const [label, url] of entry.sources) {
    const item = element("li");
    item.append(link(label, url));
    sources.append(item);
  }
  article.append(element("p", localized(["Sources", "출처", "来源"]), "source-label"), sources);
  const archived = postArchive[authorPost?.id] ?? posts.map(({ id }) => postArchive[id]).find(Boolean);
  if (archived) {
    const details = element("details", "", "archive-details");
    const published = element("time", new Date(archived.published).toISOString().replace(".000Z", "Z"));
    published.dateTime = archived.published;
    const origin = element("p", "@" + archived.handle + " · ");
    origin.append(published, " · " + localized(["Captured", "보관일", "存档日"]) + " " + archived.captured.slice(0, 10));
    details.append(element("summary", localized(["Archived excerpt", "보관된 발췌", "已存档摘录"])), element("blockquote", archived.excerpt), origin);
    article.append(details);
  }
  if (index !== undefined) {
    article.id = "event-" + index;
    eventCards.set(index, article);
  }
  return article;
}

document.documentElement.lang = locale;
const heading = ["MON Buyback Disclosure Review", "MON 매입 공시 검토", "MON 回购披露核查"];
document.title = localized(heading);
text("title", heading);
text("summary", [
  "Public records on Category Labs’ plans to buy MON, the Monad network token.",
  "MON은 Monad 네트워크의 토큰입니다. Category Labs가 MON 매입에 대해 무엇을 발표했고 공개 자료로 무엇을 확인할 수 있는지 살펴봅니다.",
  "MON 是 Monad 网络的代币。这里整理 Category Labs 关于买入 MON 的公开说法，以及现有材料能确认什么。",
]);
text("brief-title", ["What the public records show", "공개 자료에서 확인할 수 있는 내용", "公开材料说了什么"]);
text("brief-summary", [
  "Category Labs set an $80 million cap. Actual purchases remain unconfirmed.",
  "8,000만 달러는 Category Labs가 MON 매입에 쓸 수 있다고 밝힌 상한액입니다. 이곳의 공개 자료만으로는 실제 매입 금액을 확인하기 어렵습니다.",
  "8,000 万美元是 Category Labs 公告中的回购金额上限。本站整理的公开材料仍无法确认实际买了多少。",
]);
text("records-title", ["Public records", "공개 자료", "公开记录"]);
text("records-view", ["Public records", "공개 자료", "公开记录"]);
text("chart-view", ["Price chart", "가격 차트", "价格图"]);
text("timeline-link", ["Official", "공식 발언", "官方发言"]);
text("creators-link", ["Commentary", "외부 공개 의견", "博主与投资者"]);
text("promotion-link", ["Promotions", "홍보 활동", "推广记录"]);
text("submission-link", ["Share a public lead", "공개 제보 공유", "分享公开线索"]);
text("timeline-title", ["MON historical price (USD)", "MON 과거 가격 (USD)", "MON 历史价格（美元）"]);
text("disclosure-title", ["Announcements and founder responses", "공식 발표와 창업자 답변", "官方公告与创始人回应"]);
text("creators-title", ["Public posts and research", "공개 게시물 및 리서치", "公开帖文与研究"]);
text("promotion-title", ["Promotions and incentives", "홍보와 인센티브", "推广与激励计划"]);
text("official-title", ["Official U.S. reporting", "미국 공식 신고", "美国官方举报"]);
text("report-link", ["Prepare a regulator tip", "공식 신고 초안 작성", "准备监管举报草稿"]);
text("submission-title", ["Share a public lead on this site", "이 사이트에 공개 제보 공유", "向本站分享公开线索"]);
text("submission-close", ["Close", "닫기", "关闭"]);
prependIcon(document.getElementById("report-link"), "report");
prependIcon(document.getElementById("submission-link"), "submit");
document.getElementById("report-link").href += { en: "", ko: "ko.html", "zh-CN": "zh-CN.html" }[locale];
function syncLanguageLinks() {
  for (const choice of document.querySelectorAll(".languages a")) {
    choice.href = "?lang=" + choice.getAttribute("hreflang") + location.hash;
  }
}
document.querySelector('.languages a[hreflang="' + locale + '"]').setAttribute("aria-current", "page");
syncLanguageLinks();
window.addEventListener("hashchange", syncLanguageLinks);

const disclosures = document.getElementById("disclosure-records");
const creators = document.getElementById("creator-records");
for (const [index, entry] of records.timeline.entries()) {
  if (entry.kind !== "commentary") disclosures.append(makeRecord(entry, index));
}
const commentary = chartEntries.map((entry, index) => ({ entry, index }))
  .filter(({ entry }) => entry.kind === "commentary")
  .sort((a, b) => b.entry.date.localeCompare(a.entry.date) || b.index - a.index);
creators.replaceChildren(...commentary.map(({ entry, index }) => makeRecord(entry, index)));
document.getElementById("promotion-records").replaceChildren(...records.promotion.map((entry) =>
  makeRecord(entry, entry.date ? chartEntries.indexOf(entry) : undefined)
));

for (const [code, url, name, scope] of agencies) {
  const item = element("li");
  const card = element("a", "", "agency-card");
  const copy = element("span");
  const title = element("strong", localized(name), "agency-name");
  const short = element("strong", code, "agency-code");
  copy.append(title, short, element("span", localized(scope), "agency-scope"));
  card.setAttribute("aria-label", localized(name) + " (" + code + ") · " + localized(scope));
  card.title = localized(scope);
  card.href = url;
  card.append(copy);
  prependIcon(card, code.toLowerCase());
  item.append(card);
  document.getElementById("agencies").append(item);
}

const highlights = [
  ["2026-01-21", "purchase", ["Potential $30M buyback", "최대 3,000만 달러 매입 가능성 발표", "宣布可能买入最多 3,000 万美元"]],
  ["2026-04-29", "purchase", ["Raises cap to $80M", "상한을 8,000만 달러로 확대", "将上限提高至 8,000 万美元"]],
  ["2026-11-30", "reply", ["Co-founder responds", "공동 창업자가 매입 질문에 답변", "联合创始人回应回购疑问"]],
];
const keyRecords = document.getElementById("key-records");
for (const [date, kind, label] of highlights) {
  const index = records.timeline.findIndex((entry) => entry.date === date && entry.kind === kind);
  if (index < 0) continue;
  const item = element("li");
  const target = link(localized(label), "#event-" + index);
  const stamp = element("time", dateFormat.format(new Date(date + "T00:00:00Z")));
  stamp.dateTime = date;
  target.prepend(stamp, " ");
  target.addEventListener("click", () => {
    if (location.hash === target.hash) openCard(index);
  });
  item.append(target);
  keyRecords.append(item);
}

const firstPurchase = records.timeline.findIndex((entry) => entry.date === highlights[0][0] && entry.kind === highlights[0][1]);
paginate(disclosures, "disclosures", eventCards.get(firstPurchase));
paginate(creators, "creator-posts");
paginate(document.getElementById("promotion-records"), "promotion");
timeline = buildPriceTimeline(document.getElementById("price-timeline"), chartEntries, chooseEvent, openCard);
highlightCurrentRecord();

function activateTab(tab) {
  const name = tab.getAttribute("aria-controls");
  openPanel(name);
  history.replaceState(null, "", "#" + name);
  syncLanguageLinks();
}

for (const [index, tab] of tabs.entries()) {
  tab.addEventListener("click", () => activateTab(tab));
  tab.addEventListener("keydown", (event) => {
    const next = { ArrowLeft: (index + tabs.length - 1) % tabs.length, ArrowRight: (index + 1) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    activateTab(tabs[next]);
    tabs[next].focus();
  });
}

const submissionDialog = document.getElementById("community");
const submissionTrigger = document.getElementById("submission-link");
let intakeLoaded = false;
function openIntake() {
  if (submissionDialog.open) return;
  submissionDialog.showModal();
  if (intakeLoaded) return;
  intakeLoaded = true;
  renderCommunity(document.getElementById("community-form"), localeIndex);
}
submissionTrigger.addEventListener("click", openIntake);
submissionDialog.addEventListener("close", () => {
  if (location.hash === "#community") {
    history.replaceState(null, "", location.pathname + location.search);
    syncLanguageLinks();
  }
  submissionTrigger.focus({ preventScroll: true });
});

function routePanel() {
  const name = location.hash.slice(1);
  if (panels.has(name)) {
    openPanel(name);
    setView("records");
  }
  if (name === "timeline") setView("chart");
  if (name === "community") openIntake();
  const match = /^event-(\d+)$/.exec(name);
  if (match && eventCards.has(Number(match[1]))) openCard(Number(match[1]));
}
routePanel();
window.addEventListener("hashchange", routePanel);

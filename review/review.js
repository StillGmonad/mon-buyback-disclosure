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
  foundation: ["Foundation program", "재단 프로그램", "基金会计划"],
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

function sdkButton(control) {
  const wrapper = element("ui-button");
  wrapper.append(control);
  return wrapper;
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
const eventCards = new Map();
let selectedEvent = null;
let timeline;
const panels = new Map();

function setMobileView(view) {
  document.querySelector(".workstation").dataset.mobileView = view;
  document.getElementById("mobile-chart").setAttribute("aria-pressed", String(view === "chart"));
  document.getElementById("mobile-content").setAttribute("aria-pressed", String(view === "content"));
}

function openPanel(name, exposeOnMobile = true) {
  const tabs = document.getElementById("review-tabs");
  tabs.value = name;
  for (const panel of tabs.querySelectorAll("ui-tabs-panel")) {
    panel.hidden = panel.getAttribute("value") !== name;
  }
  if (exposeOnMobile) setMobileView("content");
}

function openCard(index, exposeOnMobile = true) {
  const isCreator = records.timeline[index].kind === "commentary";
  const name = isCreator ? "creator-posts" : "disclosures";
  const pager = panels.get(name);
  pager.show(pager.items.findIndex((item) => item.querySelector("article")?.id === "event-" + index));
  openPanel(name, exposeOnMobile);
}

function paginate(container, name) {
  const items = [...container.children];
  let position = 0;
  const controls = element("div", "", "record-pager");
  const counter = element("output");
  counter.setAttribute("aria-live", "polite");
  const previous = element("button", localized(["Previous", "이전", "上一条"]));
  const next = element("button", localized(["Next", "다음", "下一条"]));
  previous.type = next.type = "button";
  controls.append(sdkButton(previous), counter, sdkButton(next));
  container.after(controls);
  function show(index) {
    if (index < 0 || index >= items.length) return;
    position = index;
    items.forEach((item, i) => { item.hidden = i !== position; });
    previous.parentElement.toggleAttribute("disabled", position === 0);
    next.parentElement.toggleAttribute("disabled", position === items.length - 1);
    counter.textContent = (position + 1) + " / " + items.length;
  }
  previous.addEventListener("click", () => show(position - 1));
  next.addEventListener("click", () => show(position + 1));
  panels.set(name, { items, show });
  show(0);
}

function chooseEvent(index) {
  if (selectedEvent !== null) {
    const previous = eventCards.get(selectedEvent);
    previous.dataset.selected = "false";
    previous.querySelector(".show-on-chart").setAttribute("aria-pressed", "false");
  }
  selectedEvent = index;
  if (index !== null) {
    const current = eventCards.get(index);
    current.dataset.selected = "true";
    current.querySelector(".show-on-chart").setAttribute("aria-pressed", "true");
  }
  timeline.showEvent(index);
  if (index !== null) openCard(index, false);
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
  article.append(meta, element("h3", localized(entry.title)), element("p", entry.actor, "actor"), element("p", localized(entry.fact)));
  const sources = element("ul", "", "sources");
  for (const [label, url] of entry.sources) {
    const item = element("li");
    item.append(link(label, url));
    sources.append(item);
  }
  article.append(sources);
  const archived = entry.sources.map(([, url]) => postArchive[url.match(/\/status\/(\d+)$/)?.[1]]).find(Boolean);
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
    const button = element("button", localized(["Highlight on chart", "차트에서 강조", "在 K 线上高亮"]), "show-on-chart");
    button.type = "button";
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      chooseEvent(index);
      if (matchMedia("(max-width: 980px)").matches) {
        setMobileView("chart");
        document.querySelector(".price-plot").focus({ preventScroll: true });
      }
    });
    article.append(sdkButton(button));
    eventCards.set(index, article);
  }
  return article;
}

document.documentElement.lang = locale;
document.title = localized([
  "Monad Foundation & Category Labs | Potential Fraud Review",
  "Monad 재단 및 Category Labs | 잠재적 투자 사기 검토",
  "Monad 基金会与 Category Labs | 潜在投资欺诈核查",
]);
text("title", ["Monad Foundation & Category Labs", "Monad 재단 및 Category Labs", "Monad 基金会与 Category Labs"]);
text("summary", [
  "Public records on MON disclosures, buybacks, and potential investor fraud.",
  "MON 공시와 매입, 잠재적 투자 사기 의혹에 관한 공개 기록입니다.",
  "收录 MON 披露、回购与潜在投资欺诈线索的公开记录。",
]);
text("mobile-chart", ["Chart", "차트", "K 线"]);
text("mobile-content", ["Evidence", "자료", "证据"]);
text("timeline-link", ["Disclosures", "공시", "官方披露"]);
text("creators-link", ["Creator posts", "창작자 게시물", "KOL 帖文"]);
text("promotion-link", ["Promotions", "홍보 활동", "推广披露"]);
text("submission-link", ["Submit evidence", "자료 제출", "提交线索"]);
text("timeline-title", ["MON / USD", "MON / USD", "MON / USD"]);
text("disclosure-title", ["Official disclosures and founder statements", "공식 공시와 창업자 발언", "官方披露与创始人发言"]);
text("creators-title", ["Creator and investor posts about MON", "MON 관련 창작자 및 투자자 게시물", "KOL 与投资者关于 MON 的帖文"]);
text("promotion-title", ["Promotions and incentives", "홍보와 인센티브", "推广与激励记录"]);
text("official-title", ["Official U.S. reporting", "미국 공식 신고 창구", "美国官方举报入口"]);
text("report-link", ["Report guide", "신고 안내", "举报指南"]);
text("submission-title", ["Submit a lead", "자료 제출", "提交线索"]);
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
  const item = element("ui-timeline-item");
  item.append(element("ui-timeline-title", localized(entry.title), "sr-only"), makeRecord(entry, index));
  (entry.kind === "commentary" ? creators : disclosures).append(item);
}
document.getElementById("promotion-records").replaceChildren(...records.promotion.map((entry) => makeRecord(entry)));
for (const [code, url, name, scope] of agencies) {
  const item = element("li");
  const card = element("a", code, "agency-card");
  card.href = url;
  card.setAttribute("aria-label", localized(name));
  card.title = localized(scope);
  card.dataset.variant = "outline";
  prependIcon(card, code.toLowerCase());
  item.append(sdkButton(card));
  document.getElementById("agencies").append(item);
}
paginate(disclosures, "disclosures");
paginate(creators, "creator-posts");
paginate(document.getElementById("promotion-records"), "promotion");
timeline = buildPriceTimeline(document.getElementById("price-timeline"), records.timeline, chooseEvent, openCard);
document.getElementById("mobile-chart").addEventListener("click", () => setMobileView("chart"));
document.getElementById("mobile-content").addEventListener("click", () => setMobileView("content"));

const reviewTabs = document.getElementById("review-tabs");
reviewTabs.addEventListener("valuechange", (event) => {
  const value = event.detail.value;
  for (const panel of reviewTabs.querySelectorAll("ui-tabs-panel")) {
    panel.hidden = panel.getAttribute("value") !== value;
  }
});
let intakeLoaded = false;
function loadIntake() {
  if (intakeLoaded) return;
  intakeLoaded = true;
  renderCommunity(document.getElementById("community-form"), localeIndex);
}
const submissionDialog = document.getElementById("submission-dialog");
const submissionTrigger = document.getElementById("submission-link");
submissionDialog.addEventListener("openchange", (event) => {
  if (event.detail.value) loadIntake();
});
function routePanel() {
  const name = location.hash.slice(1);
  if (["disclosures", "creator-posts", "promotion"].includes(name)) openPanel(name);
  if (name === "community") {
    customElements.whenDefined("ui-dialog-trigger").then(() => {
      if (location.hash === "#community" && document.getElementById("community").hidden) submissionTrigger.click();
    });
  }
}
customElements.whenDefined("ui-tabs").then(routePanel);
routePanel();
window.addEventListener("hashchange", routePanel);

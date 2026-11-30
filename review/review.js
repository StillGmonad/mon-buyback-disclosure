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
const sections = {
  timeline: {
    tab: ["Disclosure timeline", "공시 연표", "披露时间线"],
    title: ["Market and disclosure timeline", "시장·공시 연표", "市场与披露时间线"],
    summary: [
      "Daily MON/USD prices with dated public statements, disclosures, and market commentary.",
      "MON/USD 일별 시세와 공개 발언, 공시, 시장 의견을 날짜별로 확인할 수 있습니다.",
      "将 MON/USD 日线与同期的公开发言、披露和市场评论对照查看。",
    ],
  },
  community: {
    tab: ["Submit evidence", "자료 제출", "提交证据"],
    title: ["Submit evidence for review", "검토할 자료 제출", "提交待核查线索"],
    summary: [
      "Send original public sources to moderators first. Approved summaries can be voted on by GitHub users. Votes measure community feedback.",
      "원본 공개 자료를 먼저 운영진에게 보내세요. 승인된 요약에 GitHub 사용자가 투표할 수 있습니다.",
      "先把公开原始来源提交给审核者。审核通过的摘要可由 GitHub 用户投票，票数反映社区反馈。",
    ],
  },
  promotion: {
    tab: ["Promotion disclosures", "홍보 관계 공개", "推广披露核查"],
    title: ["Promotions and incentives", "홍보와 인센티브", "推广与激励记录"],
    summary: [
      "The sources document public programs and a disclosed partnership. No reviewed source establishes that a named creator was paid by Monad Foundation or Category Labs to make a misleading MON endorsement.",
      "공개 자료에서 확인되는 프로그램과 파트너십을 정리했습니다. 검토한 자료로는 특정 창작자가 Monad 재단이나 Category Labs의 보수를 받고 MON에 대해 오해를 부르는 홍보를 했다고 확인할 수 없습니다.",
      "这里记录有公开依据的推广与激励。已核对的资料未能证实某位创作者由 Monad 基金会或 Category Labs 付费发布误导性的 MON 推广。",
    ],
  },
};
const agencyLinks = [
  ["NYAG", "https://pcf.ag.ny.gov/form/FFC", ["New York investment fraud", "뉴욕주 관련 투자 사기", "涉及纽约州的投资欺诈"]],
  ["SEC", "https://www.sec.gov/welcome-tips-complaints-and-referrals", ["Potential securities-law violations", "증권법 위반 의혹", "可能涉及证券法的线索"]],
  ["CFTC", "https://www.cftc.gov/complaint", ["Commodity fraud or manipulation", "상품 거래 사기·시세조종", "商品市场欺诈或操纵"]],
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

function makeRecord(entry) {
  const article = element("article", "", "record");
  const meta = element("div", "", "metadata");
  if (entry.date) {
    const timestamp = new Date(entry.date + "T00:00:00Z");
    const dateLabel = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" }).format(timestamp);
    const date = element("time", dateLabel);
    date.dateTime = entry.date;
    meta.append(date);
  }
  meta.append(element("span", localized(categoryLabels[entry.kind]), "category"));
  article.append(meta, element("h3", localized(entry.title)), element("p", entry.actor, "actor"));
  article.append(element("p", localized(entry.fact)));
  const sources = element("ul", "", "sources");
  for (const [label, url] of entry.sources) {
    const item = element("li", "");
    item.append(link(label, url));
    sources.append(item);
  }
  article.append(sources);
  const archived = entry.sources.map(([, url]) => postArchive[url.match(/\/status\/(\d+)$/)?.[1]]).find(Boolean);
  if (archived) {
    const details = element("details", "", "archive-details");
    const published = element("time", new Date(archived.published).toISOString().replace(".000Z", "Z"));
    published.dateTime = archived.published;
    const captured = localized(["Captured", "보관일", "存档日"]);
    const origin = element("p", "@" + archived.handle + " · ");
    origin.append(published, " · " + captured + " " + archived.captured.slice(0, 10));
    const quote = element("blockquote", archived.excerpt);
    const archiveLabel = localized(["Archived excerpt", "보관된 발췌", "已存档摘录"]);
    details.append(element("summary", archiveLabel), quote, origin);
    article.append(details);
  }
  return article;
}

function renderSection() {
  const requestedSection = location.hash.slice(1);
  const section = Object.hasOwn(sections, requestedSection) ? requestedSection : "timeline";
  for (const id of Object.keys(sections)) {
    const tab = document.getElementById(id + "-tab");
    tab.removeAttribute("aria-current");
    if (id === section) tab.setAttribute("aria-current", "location");
  }
  for (const choice of document.querySelectorAll(".languages a")) {
    choice.href = "?lang=" + choice.getAttribute("hreflang") + "#" + section;
  }
  document.querySelector(".layout").dataset.section = section;
  text("section-title", sections[section].title);
  text("section-summary", sections[section].summary);
  const container = document.getElementById("records");
  const community = document.getElementById("community");
  community.hidden = section !== "community";
  const graph = document.getElementById("price-timeline");
  graph.hidden = section !== "timeline";
  container.hidden = section === "community";
  if (section === "community") {
    renderCommunity(community, localeIndex);
    return;
  }
  container.className = section;
  if (section === "timeline") {
    const cards = element("ui-timeline");
    cards.id = "event-list";
    cards.setAttribute("orientation", "horizontal");
    cards.setAttribute("loop", "false");
    cards.setAttribute("aria-label", localized(sections.timeline.title));
    for (const [index, entry] of records.timeline.entries()) {
      const card = element("ui-timeline-item");
      card.id = "event-" + index;
      const title = element("ui-timeline-title", localized(entry.title), "sr-only");
      card.append(title, makeRecord(entry));
      cards.append(card);
    }
    container.replaceChildren(cards);
    buildPriceTimeline(graph, records.timeline, (index) => {
      const card = document.getElementById("event-" + index);
      if (!card) return;
      card.scrollIntoView({ block: "nearest", inline: "center" });
      const source = card.querySelector(".sources a");
      source?.focus({ preventScroll: true });
    }, (first, last) => {
      const firstCard = records.timeline.findIndex((entry) => {
        const date = toIndex(entry.date);
        return date >= first && date <= last;
      });
      if (firstCard < 0) return;
      const list = document.getElementById("event-list");
      const card = document.getElementById("event-" + firstCard);
      if (list && card) list.scrollLeft = Math.max(0, card.offsetLeft - 3);
    });
  } else {
    container.replaceChildren(...records[section].map(makeRecord));
  }
  if (section === "promotion") {
    const guidance = element("p", "", "guidance");
    guidance.append(link(localized([
      "FTC guidance on disclosing sponsorships",
      "FTC의 후원 관계 공개 지침",
      "FTC 关于推广利益关系的指引",
    ]), "https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers"));
    container.append(guidance);
  }
}

document.documentElement.lang = locale;
text("title", ["Monad Foundation & Category Labs", "Monad 재단 및 Category Labs", "Monad 基金会与 Category Labs"]);
document.title = localized([
  "Monad Foundation & Category Labs | Potential Fraud Review",
  "Monad 재단 및 Category Labs | 잠재적 투자 사기 검토",
  "Monad 基金会与 Category Labs | 潜在投资欺诈核查",
]);
text("summary", [
  "A review of potential investor fraud involving MON disclosures, buyback statements, and promotional activity. Read the public record alongside the market timeline.",
  "MON 공시, 매입 관련 발언, 홍보 활동과 관련한 잠재적 투자 사기 의혹을 검토합니다. 공개 자료를 시장 연표와 함께 확인할 수 있습니다.",
  "核查涉及 MON 披露、回购陈述和推广活动的潜在投资欺诈线索，对照原始公开记录和市场时间线。",
]);
text("cutoff", ["Daily MON/USD · UTC", "MON/USD 일별 · UTC", "MON/USD 日线 · UTC"]);
text("timeline-tab", sections.timeline.tab);
text("promotion-tab", sections.promotion.tab);
text("community-tab", sections.community.tab);
text("help-title", ["Have a source or concern?", "자료나 우려 사항이 있나요?", "有线索或疑虑？"]);
text("help-copy", [
  "Submit a public source for private review, or prepare a report for the appropriate agency.",
  "검증 가능한 공개 자료를 공유하거나 관할 기관에 비공개로 제출할 신고서를 준비하세요.",
  "可以分享可核验的公开资料，或准备私下向适用的监管机构提交。",
]);
text("report-link", ["Prepare a report", "신고서 작성", "准备举报草稿"]);
text("source-link", ["Submit a lead", "자료 제출", "提交线索"]);
text("official-title", ["Official U.S. reporting", "미국 공식 신고 창구", "美国官方举报入口"]);
document.getElementById("report-link").href += { en: "", ko: "ko.html", "zh-CN": "zh-CN.html" }[locale];
document.querySelector('.languages a[hreflang="' + locale + '"]').setAttribute("aria-current", "page");
for (const [name, url, description] of agencyLinks) {
  const item = element("li", "");
  item.append(link(name, url), element("span", localized(description)));
  document.getElementById("agencies").append(item);
}
renderSection();
window.addEventListener("hashchange", renderSection);

"use strict";

const utcDay = 86_400_000;
const firstDay = Date.parse("2025-11-24");
const chartText = {
  full: ["All days · UTC", "전체 기간 · UTC", "全部日期 · UTC"],
  chart: ["MON/USD daily chart and events", "MON/USD 일별 가격 및 사건", "MON/USD 日线与事件"],
  help: [
    "Select a date to read its prices, or an event marker to highlight a source.",
    "날짜를 선택해 가격을 확인하거나 사건 표시를 선택해 출처를 강조하세요.",
    "选择日期查看当天价格，或选择事件标记高亮原帖。",
  ],
  market: ["Coinbase MON/USD candles", "Coinbase MON/USD 일별 시세", "Coinbase MON/USD 日线"],
  today: ["UTC day in progress", "UTC 기준 오늘 진행 중", "UTC 当日未收盘"],
  snapshot: ["Archived prices", "보관된 시세", "存档价格"],
  noPrice: ["No candle", "가격 없음", "暂无日线"],
  open: ["Open", "시가", "开"],
  high: ["High", "고가", "高"],
  low: ["Low", "저가", "低"],
  close: ["Close", "종가", "收"],
  change: ["Change since first close", "첫 종가 대비", "较首日收盘"],
  from: ["First close", "첫 종가", "首日收盘"],
  latest: ["Latest", "최근 가격", "最新价"],
  selected: ["Selected post", "선택한 게시물", "已选帖文"],
  nearby: ["Posts at this marker", "이 표시의 게시물", "该标记的帖文"],
  view: ["View evidence card", "자료 카드 보기", "查看证据卡片"],
};
const dateKey = (stamp) => new Date(stamp).toISOString().slice(0, 10);
const toIndex = (date) => Math.round((Date.parse(date) - firstDay) / utcDay);
const fromIndex = (index) => firstDay + index * utcDay;
const todayIndex = () => Math.max(0, Math.floor((Date.now() - firstDay) / utcDay));

function buildPriceTimeline(root, entries, chooseEvent, openCard) {
  const phrase = (key) => localized(chartText[key]);
  const prices = new Map(priceSnapshot.candles.map(([date, ...candle]) => [toIndex(date), candle]));
  const formatDate = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" });
  const tickDate = new Intl.DateTimeFormat(locale, { month: "short", day: "numeric", timeZone: "UTC" });
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1, signDisplay: "exceptZero" });
  const valueLabel = (value) => "$" + value.toFixed(value < .01 ? 5 : 4);
  let latest = todayIndex();
  let day = latest;
  let selected = null;
  let markerGroups = [];
  let animation = 0;
  let width = 0;
  let markerLayout = "";

  const overview = element("div", "", "chart-overview");
  const range = element("div", "", "chart-range");
  range.append(element("strong", phrase("full")), element("span"));
  const performance = element("div", "", "chart-performance");
  const change = element("strong", "", "price-change");
  const comparison = element("p");
  performance.append(element("span", phrase("change")), change, comparison);
  overview.append(range, performance);

  const current = element("output", "", "chart-readout");
  current.setAttribute("aria-live", "polite");
  const chart = element("div", "", "price-plot");
  const canvas = element("canvas");
  const markerLayer = element("div", "", "price-markers");
  chart.append(canvas, markerLayer);
  chart.tabIndex = 0;
  chart.setAttribute("role", "group");
  chart.setAttribute("aria-label", phrase("chart"));
  chart.setAttribute("aria-describedby", "timeline-help");
  canvas.setAttribute("aria-hidden", "true");

  const description = element("p", phrase("help"), "chart-help");
  description.id = "timeline-help";
  const dataState = element("span", phrase("snapshot") + " · " + dateKey(priceSnapshot.captured));
  const credit = element("div", "", "chart-credit");
  credit.append(link(phrase("market"), "https://docs.cdp.coinbase.com/api-reference/exchange-api/rest-api/products/get-product-candles"), dataState);
  const selection = element("div", "", "chart-selection");
  selection.hidden = true;
  selection.setAttribute("role", "region");
  selection.setAttribute("aria-label", phrase("selected"));
  root.append(overview, current, chart, description, credit, selection);

  const left = 64;
  const plotWidth = () => Math.max(1, width - left - 16);
  const x = (index) => left + (index / Math.max(1, latest)) * plotWidth();

  function readDay(index) {
    day = Math.min(latest, Math.max(0, Math.round(index)));
    const candle = prices.get(day);
    const label = element("time", formatDate.format(fromIndex(day)));
    label.dateTime = dateKey(fromIndex(day));
    const metrics = candle
      ? ["open", "high", "low", "close"].map((key, i) => {
        const metric = element("span", "", key === "close" ? "candle-close" : "candle-value");
        metric.append(element("span", phrase(key)), " ", valueLabel(candle[i]));
        return metric;
      })
      : [element("span", phrase("noPrice"))];
    current.replaceChildren(label, ...metrics);
    if (day === latest && candle) current.append(element("span", phrase("today"), "chart-temporary"));
    scheduleDraw();
  }

  function updateOverview() {
    range.lastElementChild.textContent = formatDate.format(firstDay) + " – " + formatDate.format(fromIndex(latest));
    const firstPrice = prices.get(0)?.[3];
    const mostRecent = prices.get(Math.max(...prices.keys()))?.[3];
    if (!firstPrice || !mostRecent) return;
    const delta = mostRecent / firstPrice - 1;
    change.textContent = percent.format(delta);
    change.dataset.direction = delta < 0 ? "down" : "up";
    comparison.textContent = phrase("from") + " " + valueLabel(firstPrice) + " · " + phrase("latest") + " " + valueLabel(mostRecent);
  }

  function scheduleDraw() {
    if (!animation) animation = requestAnimationFrame(draw);
  }

  function draw() {
    animation = 0;
    width = chart.clientWidth;
    const height = chart.clientHeight;
    if (!width || !height) return;
    const density = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(width * density);
    const pixelHeight = Math.round(height * density);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(density, 0, 0, density, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const candles = [...prices].filter(([index]) => index <= latest);
    const highest = candles.length ? Math.max(...candles.map(([, candle]) => candle[1])) : .01;
    const lowest = candles.length ? Math.min(...candles.map(([, candle]) => candle[2])) : 0;
    const margin = Math.max((highest - lowest) * .035, highest * .004, .00002);
    const max = highest + margin;
    const min = Math.max(0, lowest - margin);
    const top = Math.min(42, height * .26);
    const bottom = Math.max(top + 1, height - 28);
    const y = (price) => bottom - (price - min) / (max - min) * (bottom - top);
    const gridRows = height < 500 ? 6 : 8;
    ctx.font = "12px system-ui, sans-serif";
    ctx.fillStyle = "#475264";
    ctx.strokeStyle = "#e1e5ea";
    ctx.lineWidth = 1;
    for (let i = 0; i <= gridRows; i++) {
      const price = min + (max - min) * i / gridRows;
      ctx.beginPath();
      ctx.moveTo(left, y(price));
      ctx.lineTo(width - 16, y(price));
      ctx.stroke();
      ctx.fillText(valueLabel(price), 5, y(price) + 4);
    }
    const target = Math.max(2, Math.floor(plotWidth() / 88));
    const tickDays = Math.max(7, 7 * Math.ceil(latest / target / 7));
    for (let i = 0; i <= latest; i += tickDays) {
      const point = x(i);
      ctx.beginPath();
      ctx.moveTo(point, top);
      ctx.lineTo(point, bottom);
      ctx.stroke();
      ctx.fillText(tickDate.format(fromIndex(i)), Math.min(width - 56, Math.max(left, point - 14)), height - 9);
    }

    const body = Math.max(1, Math.min(8, plotWidth() / Math.max(1, latest) * .68));
    ctx.save();
    ctx.beginPath();
    ctx.rect(left - 1, top, plotWidth() + 2, bottom - top);
    ctx.clip();
    for (const [index, [open, high, low, close]] of candles) {
      const point = x(index);
      ctx.strokeStyle = ctx.fillStyle = close >= open ? "#216957" : "#a03640";
      ctx.beginPath();
      ctx.moveTo(point, y(high));
      ctx.lineTo(point, y(low));
      ctx.stroke();
      ctx.fillRect(point - body / 2, Math.min(y(open), y(close)), body, Math.max(1, Math.abs(y(open) - y(close))));
    }
    ctx.restore();

    const highlightedDay = selected === null ? day : toIndex(entries[selected].date);
    ctx.setLineDash(selected === null ? [4, 4] : []);
    ctx.strokeStyle = selected === null ? "#617797" : "#a5641c";
    ctx.lineWidth = selected === null ? 1 : 2;
    ctx.beginPath();
    ctx.moveTo(x(highlightedDay), top);
    ctx.lineTo(x(highlightedDay), bottom);
    ctx.stroke();
    ctx.setLineDash([]);
    const close = prices.get(highlightedDay)?.[3];
    if (close) {
      ctx.beginPath();
      ctx.arc(x(highlightedDay), y(close), selected === null ? 3 : 5, 0, 2 * Math.PI);
      ctx.fillStyle = selected === null ? "#234674" : "#a5641c";
      ctx.fill();
    }
    renderMarkers();
  }

  function renderMarkers() {
    const layout = width + ":" + latest;
    if (layout !== markerLayout) {
      markerLayout = layout;
      markerGroups = [];
      for (const [index, entry] of entries.entries()) {
        const date = toIndex(entry.date);
        if (date < 0 || date > latest) continue;
        const point = Math.min(width - 19, Math.max(left, x(date)));
        const previous = markerGroups.at(-1);
        if (previous && point - previous.point < 39) previous.items.push(index);
        else markerGroups.push({ point, items: [index] });
      }
      const pins = markerGroups.map((group) => {
        const pin = element("button", group.items.length === 1 ? "•" : String(group.items.length), "event-pin");
        pin.type = "button";
        pin.style.left = group.point + "px";
        const names = group.items.map((index) => localized(entries[index].title)).join(" / ");
        pin.setAttribute("aria-label", names);
        pin.title = names;
        pin.addEventListener("click", () => chooseEvent(group.items.includes(selected) ? selected : group.items[0]));
        return pin;
      });
      markerLayer.replaceChildren(...pins);
    }
    markerGroups.forEach((group, index) => {
      markerLayer.children[index].setAttribute("aria-pressed", String(group.items.includes(selected)));
    });
  }

  function showEvent(index) {
    selected = index;
    selection.hidden = index === null;
    selection.replaceChildren();
    if (index === null) {
      scheduleDraw();
      return;
    }
    const entry = entries[index];
    const date = toIndex(entry.date);
    readDay(date);
    const title = element("div", "", "selected-post");
    const review = element("button", phrase("view"), "view-evidence");
    review.type = "button";
    review.addEventListener("click", () => openCard(index));
    const action = sdkButton(review);
    action.className = "mobile-evidence-link";
    title.append(element("strong", localized(entry.title)), action);
    selection.append(element("p", phrase("selected"), "selection-label"), title);
    const nearby = markerGroups.find((group) => group.items.includes(index))?.items ?? [index];
    if (nearby.length <= 1) return;
    const options = element("div", "", "nearby-posts");
    options.setAttribute("aria-label", phrase("nearby"));
    for (const item of nearby) {
      const button = element("button", localized(entries[item].title));
      button.type = "button";
      button.setAttribute("aria-pressed", String(index === item));
      button.addEventListener("click", () => {
        chooseEvent(item);
        selection.querySelector('.nearby-posts button[aria-pressed="true"]')?.focus();
      });
      options.append(sdkButton(button));
    }
    selection.append(options);
  }

  function selectDay(index) {
    chooseEvent(null);
    readDay(index);
  }

  chart.addEventListener("click", (event) => {
    if (event.target.closest("button")) return;
    const offset = event.clientX - chart.getBoundingClientRect().left - left;
    selectDay(offset / plotWidth() * latest);
  });
  chart.addEventListener("keydown", (event) => {
    if (event.target !== chart) return;
    const next = { ArrowLeft: day - 1, ArrowRight: day + 1, Home: 0, End: latest };
    if (!Object.hasOwn(next, event.key)) return;
    event.preventDefault();
    selectDay(next[event.key]);
  });

  async function refreshPrices() {
    const followsToday = day === latest;
    latest = todayIndex();
    const seed = Math.max(...prices.keys());
    const start = Math.max(0, Math.min(latest - 2, seed - 1));
    try {
      for (let cursor = start; cursor <= latest; cursor += 240) {
        const end = Math.min(Date.now(), fromIndex(cursor + 240));
        const query = new URLSearchParams({ granularity: "86400", start: new Date(fromIndex(cursor)).toISOString(), end: new Date(end).toISOString() });
        const response = await fetch("https://api.exchange.coinbase.com/products/MON-USD/candles?" + query, { signal: AbortSignal.timeout(8000) });
        if (!response.ok) throw new Error("Price feed unavailable");
        for (const [time, low, high, open, close] of await response.json()) {
          const candle = [open, high, low, close];
          if (!Number.isFinite(time) || !candle.every((price) => Number.isFinite(price) && price > 0) ||
              low > Math.min(open, close) || high < Math.max(open, close)) continue;
          const index = toIndex(dateKey(time * 1000));
          if (index >= 0 && index <= latest) prices.set(index, candle);
        }
      }
      dataState.textContent = "";
    } catch {
      dataState.textContent = phrase("snapshot") + " · " + dateKey(priceSnapshot.captured);
    }
    updateOverview();
    readDay(followsToday ? latest : day);
  }
  new ResizeObserver(scheduleDraw).observe(chart);
  updateOverview();
  readDay(day);
  refreshPrices();
  setInterval(() => { if (!document.hidden) refreshPrices(); }, 15 * 60 * 1000);
  return { showEvent };
}

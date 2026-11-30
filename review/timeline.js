"use strict";

const utcDay = 86_400_000;
const firstDay = Date.parse("2025-11-24");
const chartText = {
  full: ["All days", "전체", "全部"],
  recent: ["30 days", "30일", "30 天"],
  out: ["Zoom out", "축소", "缩小"],
  in: ["Zoom in", "확대", "放大"],
  chart: ["MON/USD daily chart and events", "MON/USD 일별 가격 및 사건", "MON/USD 日线与事件"],
  help: [
    "Drag to pan. Pinch or use +/− to zoom. Arrow keys move by day. Select an event marker for its source.",
    "드래그하여 이동하고 핀치 또는 +/−로 확대하세요. 방향키로 날짜를 바꾸고 표시를 선택하면 원문을 볼 수 있습니다.",
    "拖动平移，双指或 +/− 缩放。方向键按天查看，选择标记可看出处。",
  ],
  market: ["Coinbase MON/USD candles", "Coinbase MON/USD 일별 시세", "Coinbase MON/USD 日线"],
  today: ["current UTC day, still in progress", "오늘(UTC) 진행 중", "UTC 当日尚未结束"],
  snapshot: ["Showing archived price data", "보관된 시세 표시 중", "正在显示存档价格"],
  noPrice: ["No candle", "가격 없음", "暂无日线"],
  open: ["Open", "시가", "开"],
  high: ["High", "고가", "高"],
  low: ["Low", "저가", "低"],
  close: ["Close", "종가", "收"],
};
const dateKey = (stamp) => new Date(stamp).toISOString().slice(0, 10);
const toIndex = (date) => Math.round((Date.parse(date) - firstDay) / utcDay);
const fromIndex = (index) => firstDay + index * utcDay;
const chartInstances = new WeakMap();

function buildPriceTimeline(root, entries, selectEvent, showRange) {
  if (chartInstances.has(root)) {
    chartInstances.get(root)();
    return;
  }
  const phrase = (key) => localized(chartText[key]);
  const prices = new Map(priceSnapshot.candles.map(([date, ...candle]) => [toIndex(date), candle]));
  const endOfRange = () => Math.max(0, Math.floor((Date.now() - firstDay) / utcDay));
  let latest = endOfRange();
  let width = 0;
  let left = 0;
  let span = latest + 1;
  let day = latest;
  let live = false;
  let animation = 0;
  const formatDate = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" });
  const tickDate = new Intl.DateTimeFormat(locale, { month: "short", day: "numeric", timeZone: "UTC" });

  const toolbar = element("div", "", "chart-toolbar");
  const toolbarButton = (label, onClick, accessibleName = label) => {
    const button = element("button", label);
    button.type = "button";
    button.setAttribute("aria-label", accessibleName);
    button.addEventListener("click", onClick);
    toolbar.append(button);
    return button;
  };
  const zoomOut = toolbarButton("−", () => zoom(1.6), phrase("out"));
  const zoomIn = toolbarButton("+", () => zoom(.625), phrase("in"));
  toolbarButton(phrase("full"), () => setRange(0, latest + 1));
  toolbarButton(phrase("recent"), () => setRange(latest - 29, 30));

  const chart = element("div", "", "price-plot");
  const canvas = element("canvas");
  const markerLayer = element("div", "", "price-markers");
  const current = element("output", "", "chart-readout");
  current.setAttribute("aria-live", "polite");
  const range = element("span", "", "chart-range");
  const description = element("p", phrase("help"), "chart-help");
  description.id = "timeline-help";
  const dataState = element("span", "", "chart-state");
  const credit = element("div", "", "chart-credit");
  credit.append(link(phrase("market"), "https://docs.cdp.coinbase.com/api-reference/exchange-api/rest-api/products/get-product-candles"), dataState);
  toolbar.append(range);
  chart.append(canvas, markerLayer);
  chart.tabIndex = 0;
  chart.setAttribute("role", "group");
  chart.setAttribute("aria-label", phrase("chart"));
  chart.setAttribute("aria-describedby", description.id);
  canvas.setAttribute("aria-hidden", "true");
  root.append(toolbar, current, chart, description, credit);

  const padding = 12;
  const priceLabelSpace = 49;
  const axisStart = () => padding + priceLabelSpace;
  const chartWidth = () => Math.max(1, width - axisStart() - padding);
  const x = (index) => axisStart() + ((index - left) / Math.max(1, span - 1)) * chartWidth();
  const fromX = (value) => left + (value - axisStart()) / chartWidth() * (span - 1);
  const clampDay = (index) => Math.min(latest, Math.max(0, Math.round(index)));
  const valueLabel = (value) => "$" + value.toFixed(value < .01 ? 5 : 4);

  function setRange(start, days) {
    span = Math.max(Math.min(7, latest + 1), Math.min(latest + 1, days));
    left = Math.min(Math.max(0, start), latest + 1 - span);
    scheduleDraw();
  }

  function zoom(factor, center = left + (span - 1) / 2) {
    const days = Math.min(latest + 1, Math.max(7, Math.round(span * factor)));
    const ratio = Math.max(0, Math.min(1, (center - left) / Math.max(1, span - 1)));
    setRange(center - ratio * (days - 1), days);
  }

  function updateReadout(next) {
    day = clampDay(next);
    const candle = prices.get(day);
    const metrics = candle
      ? ["open", "high", "low", "close"].map((key, i) => {
        const metric = element("span", "", i === 3 ? "candle-close" : "candle-value");
        metric.append(element("span", phrase(key)), " ", valueLabel(candle[i]));
        return metric;
      })
      : [element("span", phrase("noPrice"))];
    const label = element("time", formatDate.format(fromIndex(day)));
    label.dateTime = dateKey(fromIndex(day));
    current.replaceChildren(label, ...metrics);
    if (day === latest && (live || candle)) current.append(element("span", phrase("today"), "chart-temporary"));
    scheduleDraw();
  }

  function scheduleDraw() {
    if (!animation) animation = requestAnimationFrame(draw);
  }

  function draw() {
    animation = 0;
    width = chart.clientWidth;
    if (!width) return;
    const height = chart.clientHeight;
    const plotTop = 43;
    const plotBottom = height - 32;
    const density = Math.min(window.devicePixelRatio || 1, 2);
    const pixelsWide = Math.round(width * density);
    const pixelsHigh = Math.round(height * density);
    if (canvas.width !== pixelsWide || canvas.height !== pixelsHigh) {
      canvas.width = pixelsWide;
      canvas.height = pixelsHigh;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(density, 0, 0, density, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const first = Math.ceil(left);
    const last = Math.min(latest, Math.floor(left + span - 1));
    const visible = [];
    for (let i = first; i <= last; i++) if (prices.has(i)) visible.push([i, prices.get(i)]);
    const highest = visible.length ? Math.max(...visible.map(([, candle]) => candle[1])) : .01;
    const lowest = visible.length ? Math.min(...visible.map(([, candle]) => candle[2])) : 0;
    const margin = Math.max((highest - lowest) * .075, highest * .004, .00002);
    const max = highest + margin;
    const min = Math.max(0, lowest - margin);
    const y = (price) => plotBottom - (price - min) / (max - min) * (plotBottom - plotTop);
    const gridRows = height < 360 ? 5 : 7;
    ctx.font = "12px system-ui, sans-serif";
    ctx.fillStyle = "#475264";
    ctx.strokeStyle = "#e1e5ea";
    ctx.lineWidth = 1;
    for (let index = 0; index <= gridRows; index++) {
      const price = min + (max - min) * index / gridRows;
      const lineY = y(price);
      ctx.beginPath();
      ctx.moveTo(axisStart(), lineY);
      ctx.lineTo(width - padding, lineY);
      ctx.stroke();
      ctx.fillText(valueLabel(price), 5, lineY + 4);
    }
    const steps = [1, 2, 7, 14, 30, 60, 90, 180, 365];
    const tickCount = Math.max(2, Math.floor(chartWidth() / 83));
    const cadence = steps.find((step) => step >= span / tickCount) ?? Math.ceil(span / tickCount);
    for (let i = Math.ceil(first / cadence) * cadence; i <= last; i += cadence) {
      const at = x(i);
      ctx.beginPath();
      ctx.moveTo(at, plotTop);
      ctx.lineTo(at, plotBottom);
      ctx.stroke();
      ctx.fillText(tickDate.format(fromIndex(i)), Math.min(width - 54, Math.max(axisStart(), at - 15)), height - 10);
    }

    const interval = chartWidth() / Math.max(1, span - 1);
    const bodyWidth = Math.max(1, Math.min(12, interval * .65));
    ctx.save();
    ctx.beginPath();
    ctx.rect(axisStart() - 1, plotTop, chartWidth() + 2, plotBottom - plotTop);
    ctx.clip();
    for (const [index, [open, high, low, close]] of visible) {
      const at = x(index);
      const color = close >= open ? "#216957" : "#9b3c42";
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(at, y(high));
      ctx.lineTo(at, y(low));
      ctx.stroke();
      ctx.fillRect(at - bodyWidth / 2, Math.min(y(open), y(close)), bodyWidth, Math.max(1, Math.abs(y(open) - y(close))));
    }
    ctx.restore();
    if (day >= first && day <= last) {
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1;
      ctx.strokeStyle = "#617797";
      ctx.beginPath();
      ctx.moveTo(x(day), plotTop);
      ctx.lineTo(x(day), plotBottom);
      ctx.stroke();
      ctx.setLineDash([]);
      if (prices.has(day)) {
        ctx.beginPath();
        ctx.arc(x(day), y(prices.get(day)[3]), 4, 0, 2 * Math.PI);
        ctx.fillStyle = "#163c77";
        ctx.fill();
      }
    }
    renderMarkers(first, last);
    const rangeText = formatDate.format(fromIndex(first)) + " – " + formatDate.format(fromIndex(last));
    if (range.textContent !== rangeText) {
      range.textContent = rangeText;
      showRange(first, last);
    }
    zoomOut.disabled = span >= latest + 1;
    zoomIn.disabled = span <= 7;
  }

  let markerKey = "";
  function renderMarkers(first, last) {
    // Keep focused event buttons mounted when only a day cursor moves.
    const nextKey = [left, span, width, latest].join(":");
    if (nextKey === markerKey) return;
    markerKey = nextKey;
    const groups = [];
    for (const [index, entry] of entries.entries()) {
      const date = toIndex(entry.date);
      if (date < first || date > last) continue;
      const at = Math.min(width - 20, Math.max(axisStart(), x(date)));
      const previous = groups.at(-1);
      if (previous && at - previous.at < 37) previous.entries.push([index, entry]);
      else groups.push({ at, entries: [[index, entry]] });
    }
    markerLayer.replaceChildren(...groups.map((group) => {
      const button = element("button", group.entries.length === 1 ? "•" : String(group.entries.length), "event-pin");
      button.type = "button";
      button.style.left = group.at + "px";
      button.setAttribute("aria-label", group.entries.map(([, item]) => localized(item.title)).join(" / "));
      button.title = group.entries.map(([, item]) => localized(item.title)).join("\n");
      button.addEventListener("click", () => {
        const [index, entry] = group.entries[0];
        const firstEventDay = toIndex(entry.date);
        const lastDay = toIndex(group.entries.at(-1)[1].date);
        if (lastDay > firstEventDay && span > Math.max(7, lastDay - firstEventDay + 4)) {
          setRange(firstEventDay - 1, lastDay - firstEventDay + 4);
          updateReadout(firstEventDay);
          return;
        }
        updateReadout(toIndex(entry.date));
        selectEvent(index);
      });
      return button;
    }));
  }

  function locateDay(next) {
    const target = clampDay(next);
    if (target < Math.ceil(left)) setRange(target, span);
    if (target > Math.floor(left + span - 1)) setRange(target - span + 1, span);
    updateReadout(target);
  }
  chart.addEventListener("keydown", (event) => {
    if (event.target !== chart) return;
    const keys = {
      ArrowLeft: () => locateDay(day - 1),
      ArrowRight: () => locateDay(day + 1),
      Home: () => locateDay(0),
      End: () => locateDay(latest),
      "+": () => zoom(.625, day),
      "=": () => zoom(.625, day),
      "-": () => zoom(1.6, day),
      "0": () => setRange(0, latest + 1),
    };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    keys[event.key]();
  });
  chart.addEventListener("wheel", (event) => {
    if (!event.ctrlKey && !event.metaKey && Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    event.preventDefault();
    const offset = event.clientX - chart.getBoundingClientRect().left;
    if (event.ctrlKey || event.metaKey) zoom(event.deltaY < 0 ? .85 : 1.18, fromX(offset));
    else setRange(left + event.deltaX / chartWidth() * span, span);
  }, { passive: false });

  const pointers = new Map();
  let moved = false;
  function distance() {
    const [a, b] = [...pointers.values()];
    return Math.max(1, Math.hypot(a.x - b.x, a.y - b.y));
  }
  chart.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button") || event.button !== 0) return;
    if (!pointers.size) moved = false;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, start: event.clientX });
    chart.setPointerCapture(event.pointerId);
  });
  chart.addEventListener("pointermove", (event) => {
    const previous = pointers.get(event.pointerId);
    if (!previous) return;
    const before = pointers.size > 1 ? distance() : 0;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, start: previous.start });
    if (before) {
      moved = true;
      const [a, b] = [...pointers.values()];
      zoom(before / distance(), fromX((a.x + b.x) / 2 - chart.getBoundingClientRect().left));
    } else if (moved || Math.abs(event.clientX - previous.start) > 4) {
      moved = true;
      setRange(left - (event.clientX - previous.x) / chartWidth() * (span - 1), span);
    }
  });
  chart.addEventListener("pointerup", (event) => {
    if (pointers.has(event.pointerId) && !moved) updateReadout(fromX(event.clientX - chart.getBoundingClientRect().left));
    pointers.delete(event.pointerId);
  });
  chart.addEventListener("pointercancel", (event) => pointers.delete(event.pointerId));

  async function refreshPrices() {
    const wasFull = span >= latest + 1;
    const followsToday = day === latest;
    latest = endOfRange();
    if (wasFull) setRange(0, latest + 1);
    const latestSeed = Math.max(...prices.keys());
    const start = Math.max(0, Math.min(latest - 2, latestSeed - 1));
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
      live = true;
      dataState.textContent = "";
    } catch {
      live = false;
      dataState.textContent = phrase("snapshot") + " · " + dateKey(priceSnapshot.captured);
    }
    updateReadout(followsToday ? latest : day);
  }
  new ResizeObserver(scheduleDraw).observe(chart);
  chartInstances.set(root, () => {
    range.textContent = "";
    scheduleDraw();
  });
  dataState.textContent = phrase("snapshot") + " · " + dateKey(priceSnapshot.captured);
  updateReadout(day);
  refreshPrices();
  setInterval(() => { if (!document.hidden) refreshPrices(); }, 15 * 60 * 1000);
}

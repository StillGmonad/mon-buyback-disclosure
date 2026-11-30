"use strict";

const report = document.querySelector("#report");
const draft = document.querySelector("#draft");
const status = document.querySelector("#status");
const copyButton = document.querySelector("#copy");
const downloadButton = document.querySelector("#download");
const sections = [
  ["statement", "Statement and context"],
  ["concern", "Reason for requesting review"],
  ["observation", "How I obtained this information"],
  ["impact", "Transaction history and impact"],
  ["records", "Jurisdiction and supporting records"],
];

function updateActions() {
  const empty = !draft.value.trim();
  copyButton.disabled = empty;
  downloadButton.disabled = empty;
}

report.addEventListener("submit", (event) => event.preventDefault());
document.querySelector("#generate").addEventListener("click", () => {
  for (const field of report.querySelectorAll("[required]")) {
    field.setCustomValidity(field.value.trim() ? "" : "请填写这一项。");
  }
  if (!report.reportValidity()) return;

  const details = sections.flatMap(([name, heading]) => {
    const value = report.elements.namedItem(name).value.trim();
    return value ? [heading + "\n" + value] : [];
  });
  draft.value = [
    "Subject: Request for review of Category Labs' MON buyback disclosures",
    "I am requesting a review of whether the following statements about Category Labs' MON open-market purchase program materially misled investors.",
    ...details,
    "Please review the statements and supporting records described above.",
  ].join("\n\n");
  updateActions();
  status.textContent = "已生成草稿，可直接编辑。";
  draft.focus();
});

report.addEventListener("input", (event) => {
  event.target.setCustomValidity("");
});
draft.addEventListener("input", () => {
  updateActions();
  status.textContent = "";
});
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(draft.value);
    status.textContent = "已复制草稿。";
  } catch {
    draft.focus();
    draft.select();
    status.textContent = "已选中草稿，请使用系统复制快捷键。";
  }
});
downloadButton.addEventListener("click", () => {
  const file = new Blob([draft.value], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "mon-buyback-review-tip.txt";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = "已发起 TXT 下载。";
});

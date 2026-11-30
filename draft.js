"use strict";

const report = document.querySelector("#report");
const draft = document.querySelector("#draft");
const status = document.querySelector("#status");
const copyButton = document.querySelector("#copy");
const downloadButton = document.querySelector("#download");
const messagesByLanguage = {
  en: {
    required: "Please fill out this field.",
    generated: "Draft generated. You can edit it directly.",
    copied: "Draft copied.",
    selected: "Draft selected. Use your system copy shortcut.",
    downloaded: "TXT download started.",
  },
  ko: {
    required: "이 항목을 작성해 주세요.",
    generated: "초안을 만들었습니다. 직접 수정할 수 있습니다.",
    copied: "초안을 복사했습니다.",
    selected: "초안을 선택했습니다. 복사 단축키를 사용하세요.",
    downloaded: "TXT 다운로드를 시작했습니다.",
  },
  "zh-CN": {
    required: "请填写这一项。",
    generated: "已生成草稿，可直接编辑。",
    copied: "已复制草稿。",
    selected: "已选中草稿，请使用系统复制快捷键。",
    downloaded: "已发起 TXT 下载。",
  },
};
const messages = messagesByLanguage[document.documentElement.lang] ?? messagesByLanguage.en;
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
    field.setCustomValidity(field.value.trim() ? "" : messages.required);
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
  status.textContent = messages.generated;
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
    status.textContent = messages.copied;
  } catch {
    draft.focus();
    draft.select();
    status.textContent = messages.selected;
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
  status.textContent = messages.downloaded;
});

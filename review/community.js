"use strict";

const communityText = {
  login: ["Sign in with GitHub", "GitHub로 로그인", "使用 GitHub 登录"],
  logout: ["Sign out", "로그아웃", "退出登录"],
  loading: ["Loading community evidence…", "커뮤니티 자료 불러오는 중…", "正在加载社区线索…"],
  unavailable: ["Community submissions are currently unavailable. You can use the official reporting links on this page.", "현재 커뮤니티 제출을 이용할 수 없습니다. 이 페이지의 공식 신고 링크를 이용해 주세요.", "社区投稿目前不可用，可使用本页的官方举报入口。"],
  creator: ["Creator promotion lead", "창작자 홍보 관련 제보", "KOL 推广线索"],
  evidence: ["Other evidence", "기타 자료", "其他潜在证据"],
  kind: ["Submission type", "자료 유형", "线索类型"],
  handle: ["Public X handle", "공개 X 계정", "公开 X 账号"],
  source: ["Original public source URL", "공개 원본 링크", "公开原始来源链接"],
  details: ["What the source shows, including any short relevant quote", "자료로 확인되는 사항과 아직 불확실한 점", "来源支持什么事实，还有什么待核查"],
  consent: ["I am submitting public material and have excluded private identifying information.", "공개 자료만 제출하며 개인 식별 정보는 제외했습니다.", "我提交的是公开材料，且已去除个人身份资料。"],
  private: ["Only moderators see your raw submission. Keep private evidence and personal records for regulators or your lawyer.", "원본 제출 내용은 운영진만 봅니다. 비공개 증거와 개인 기록은 감독기관이나 변호사에게 직접 전달하세요.", "仅审核者能看到原始投稿。私密证据及个人交易记录请交给监管机构或律师。"],
  submit: ["Send for review", "검토 요청", "提交审核"],
  success: ["Submitted privately for review.", "비공개로 검토를 요청했습니다.", "已私下提交审核。"],
  approved: ["Approved community evidence", "승인된 커뮤니티 자료", "审核通过的社区线索"],
  empty: ["No community submissions have been approved yet.", "아직 승인된 커뮤니티 자료가 없습니다.", "暂无审核通过的社区线索。"],
  like: ["Like", "좋아요", "赞"],
  dislike: ["Dislike", "싫어요", "踩"],
  original: ["Open original source", "원본 보기", "查看原始来源"],
  queue: ["Moderation", "검토 관리", "投稿审核"],
  publicTitle: ["Verified public title", "검증된 공개 제목", "核实后的公开标题"],
  publicSummary: ["Verified public summary", "검증된 공개 요약", "核实后的公开摘要"],
  approve: ["Publish verified summary", "검증된 요약 공개", "发布核实后的摘要"],
  reject: ["Reject", "반려", "驳回"],
  retract: ["Unpublish", "공개 취소", "撤下"],
  reviewed: ["Moderation decision saved.", "검토 결과를 저장했습니다.", "已保存审核决定。"],
  age: ["GitHub accounts must be at least 7 days old to vote.", "투표에는 개설 7일 이상인 GitHub 계정이 필요합니다.", "投票需要注册满 7 天的 GitHub 账号。"],
  duplicate: ["You have already submitted this source under this type.", "같은 유형으로 이 링크를 이미 제출했습니다.", "你已在此类别提交过这个来源。"],
  limit: ["You reached today’s limit. Try again after midnight UTC.", "하루 한도에 도달했습니다. UTC 자정 이후에 다시 시도하세요.", "已达到今日上限，请在 UTC 零点后重试。"],
  invalid: ["Check the source URL and required fields.", "원본 링크와 필수 항목을 확인하세요.", "请检查来源链接和必填项。"],
  failed: ["The action could not be completed. Reload and try again.", "작업을 완료하지 못했습니다. 새로고침 후 다시 시도하세요.", "未能完成操作。请刷新后重试。"],
};

async function communityRequest(action, body) {
  const options = body === undefined ? {} : {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
  const response = await fetch("/api/community?action=" + action, options);
  if (!response.headers.get("content-type")?.includes("application/json")) throw new Error("unavailable");
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

async function renderCommunity(container, languageIndex) {
  const locale = document.documentElement.lang;
  const phrase = (key) => communityText[key][languageIndex];
  const view = document.createElement("div");
  view.append(element("p", phrase("loading")));
  container.replaceChildren(view);

  let state;
  try {
    state = await communityRequest("list");
  } catch {
    view.replaceChildren(element("p", phrase("unavailable"), "record"));
    return;
  }

  const status = element("p", "", "community-status");
  status.setAttribute("role", "status");
  view.replaceChildren(status);
  const showError = (error) => {
    const labels = { limit: "limit", duplicate: "duplicate", invalid: "invalid", account_age: "age" };
    status.textContent = phrase(labels[error.message] ?? "failed");
  };

  const loginUrl = "/api/community?action=login&lang=" + encodeURIComponent(locale);
  const account = element("div", "", "record");
  if (!state.viewer && state.loginEnabled) {
    account.append(link(phrase("login"), loginUrl));
    if (new URLSearchParams(location.search).has("login")) status.textContent = phrase("failed");
  } else if (state.viewer) {
    const button = makeButton(phrase("logout"));
    button.addEventListener("click", async () => {
      try {
        await communityRequest("logout", {});
        location.reload();
      } catch (error) {
        showError(error);
      }
    });
    account.append(element("p", "@" + state.viewer.login), button);
    if (!state.viewer.eligible) account.append(element("p", phrase("age")));
  }
  view.append(submissionForm(phrase, status, showError));
  if (account.children.length) view.append(account);
  const approved = element("div", "");
  const renderApproved = (items) => {
    approved.replaceChildren(element("h3", phrase("approved")));
    if (!items.length) approved.append(element("p", phrase("empty")));
    for (const item of items) {
      const card = element("article", "", "record");
      card.append(element("h4", item.title), element("p", item.summary), link(phrase("original"), item.source_url));
      const votes = element("div", "", "vote-buttons");
      for (const [choice, label, count] of [[1, "like", item.likes], [-1, "dislike", item.dislikes]]) {
        const button = makeButton(phrase(label) + " · " + count);
        button.setAttribute("aria-pressed", String(item.choice === choice));
        button.disabled = !state.loginEnabled || Boolean(state.viewer && !state.viewer.eligible);
        button.addEventListener("click", async () => {
          if (!state.viewer) {
            location.assign(loginUrl);
            return;
          }
          for (const control of approved.querySelectorAll("button")) control.disabled = true;
          try {
            const result = await communityRequest("vote", { id: item.id, choice: item.choice === choice ? 0 : choice });
            renderApproved(result.records);
            approved.querySelector('[data-vote-id="' + item.id + ":" + choice + '"]')?.focus();
          } catch (error) {
            showError(error);
            for (const control of approved.querySelectorAll("button")) control.disabled = false;
          }
        });
        button.dataset.voteId = item.id + ":" + choice;
        votes.append(button);
      }
      card.append(votes);
      approved.append(card);
    }
  };
  renderApproved(state.records);
  view.append(approved);

  if (state.viewer?.moderator) {
    const moderation = element("section", "", "record");
    view.append(moderation);
    try {
      const queue = await communityRequest("queue");
      moderation.append(element("h3", phrase("queue")));
      for (const item of queue.records) moderation.append(moderationForm(item, phrase, status, showError));
    } catch (error) {
      showError(error);
    }
  }
}

function makeButton(label, type = "button") {
  const button = element("button", label);
  button.type = type;
  return button;
}

function field(label, control, name) {
  control.name = name;
  const wrapper = element("label", label);
  wrapper.append(control);
  return wrapper;
}

function requiredText(tag, min, max) {
  const input = element(tag, "");
  input.required = true;
  input.minLength = min;
  input.maxLength = max;
  return input;
}

function submissionForm(phrase, status, showError) {
  const form = element("form", "", "record community-form");
  form.method = "post";
  form.action = "/api/community?action=submit";
  const kind = element("select", "");
  for (const value of ["evidence", "creator"]) {
    const option = element("option", phrase(value));
    option.value = value;
    kind.append(option);
  }
  const handle = requiredText("input", 2, 31);
  handle.pattern = "@?[A-Za-z0-9_]{1,30}";
  const handleField = field(phrase("handle"), handle, "handle");
  const source = requiredText("input", 5, 600);
  source.type = "url";
  const details = requiredText("textarea", 30, 2500);
  details.rows = 4;
  const consent = element("input", "");
  consent.type = "checkbox";
  consent.required = true;
  const consentLabel = field(phrase("consent"), consent, "consent");
  consentLabel.className = "consent";
  const website = element("input", "");
  website.name = "website";
  website.tabIndex = -1;
  website.autocomplete = "off";
  const hiddenField = field("Website", website, "website");
  hiddenField.hidden = true;
  const submit = makeButton(phrase("submit"), "submit");
  const updateKind = () => {
    handleField.hidden = kind.value !== "creator";
    handle.disabled = handleField.hidden;
  };
  kind.addEventListener("change", updateKind);
  updateKind();
  form.append(
    element("p", phrase("private")), field(phrase("kind"), kind, "kind"), handleField,
    field(phrase("source"), source, "source"), field(phrase("details"), details, "details"), hiddenField, consentLabel, submit,
  );
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    submit.disabled = true;
    try {
      await communityRequest("submit", { kind: kind.value, handle: handle.value, source: source.value, details: details.value, consent: consent.checked, website: website.value });
      form.reset();
      updateKind();
      status.textContent = phrase("success");
    } catch (error) {
      showError(error);
    } finally {
      submit.disabled = false;
    }
  });
  return form;
}

function moderationForm(item, phrase, status, showError) {
  const form = element("form", "", "community-form moderation-item");
  form.method = "post";
  form.action = "/api/community?action=moderate";
  const title = requiredText("input", 5, 160);
  const summary = requiredText("textarea", 30, 2500);
  summary.rows = 3;
  form.append(element("p", "#" + item.id + " · " + phrase(item.kind)), element("p", item.handle), element("p", item.details), link(phrase("original"), item.source_url));
  if (item.status === "pending") {
    form.append(field(phrase("publicTitle"), title, "title"), field(phrase("publicSummary"), summary, "summary"), makeButton(phrase("approve"), "submit"));
  }
  const reject = makeButton(phrase(item.status === "pending" ? "reject" : "retract"));
  form.append(reject);

  const decide = async (decision) => {
    for (const control of form.querySelectorAll("button")) control.disabled = true;
    try {
      await communityRequest("moderate", { id: item.id, decision, title: title.value, summary: summary.value });
      form.remove();
      status.textContent = phrase("reviewed");
      if (item.status === "approved" || decision === "approved") location.reload();
    } catch (error) {
      showError(error);
      for (const control of form.querySelectorAll("button")) control.disabled = false;
    }
  };
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    decide("approved");
  });
  reject.addEventListener("click", () => decide("rejected"));
  return form;
}

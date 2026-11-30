"use strict";

const communityText = {
  login: ["Sign in to vote with GitHub", "GitHub로 로그인하여 투표", "使用 GitHub 登录投票"],
  logout: ["Sign out", "로그아웃", "退出登录"],
  loading: ["Loading community evidence…", "커뮤니티 자료 불러오는 중…", "正在加载社区线索…"],
  unavailable: ["Community submissions are temporarily unavailable. Public records and the reporting guide are still accessible.", "현재 커뮤니티 제보를 이용할 수 없습니다. 공개 자료와 신고 안내는 계속 볼 수 있습니다.", "社区投稿暂不可用。你仍可查阅公开记录或准备监管举报草稿。"],
  retry: ["Try again", "다시 시도", "重试"],
  creator: ["Creator promotion lead", "창작자 홍보 관련 제보", "KOL 推广线索"],
  evidence: ["Other evidence", "기타 자료", "其他潜在证据"],
  kind: ["Submission type", "자료 유형", "线索类型"],
  handle: ["Public X handle", "공개 X 계정", "公开 X 账号"],
  source: ["Original public source URL", "공개 원본 링크", "公开原始来源链接"],
  details: ["What does the source show?", "자료에서 어떤 사실을 확인할 수 있나요?", "这份来源说明了什么？"],
  detailsHint: ["Describe what readers can check in the source. Use at least 12 characters.", "출처에서 확인할 수 있는 내용을 12자 이상으로 적어 주세요.", "请写明读者可以在原文核对的内容，至少 12 个字符。"],
  consent: ["I am sharing public material without private identifying information.", "개인 식별 정보가 없는 공개 자료만 공유합니다.", "我只分享公开资料，且已去除个人身份信息。"],
  publication: ["No account is needed. Your link and description appear publicly as soon as you submit.", "계정 없이 제출할 수 있습니다. 제출 즉시 링크와 설명이 공개됩니다.", "无需登录。提交后，链接和说明会立即公开。"],
  pending: ["Sending…", "제출 중…", "正在提交…"],
  submit: ["Publish lead", "제보 게시", "发布线索"],
  success: ["Published.", "게시되었습니다.", "已发布。"],
  leads: ["Community leads", "커뮤니티 제보", "社区线索"],
  unverified: ["These leads come from visitors and are unverified. Votes reflect reader feedback.", "방문자가 제출한 미확인 제보입니다. 투표는 독자의 반응을 나타냅니다.", "这些是访客提交的未经核实线索。投票仅代表读者反馈。"],
  empty: ["No community leads yet.", "아직 커뮤니티 제보가 없습니다.", "暂无社区线索。"],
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
  failed: ["The action could not be completed. Please try again.", "작업을 완료하지 못했습니다. 다시 시도하세요.", "操作未完成，请重试。"],
};

async function communityRequest(action, body) {
  const options = body === undefined ? {} : {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
  const response = await fetch("/api/community?action=" + action, { ...options, signal: AbortSignal.timeout(12000) });
  if (!response.headers.get("content-type")?.includes("application/json")) throw new Error("unavailable");
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

async function renderCommunity(container, languageIndex) {
  const locale = document.documentElement.lang;
  const phrase = (key) => communityText[key][languageIndex];
  const view = document.createElement("div");
  const loading = element("p", phrase("loading"), "intake-hint");
  loading.setAttribute("role", "status");
  view.append(loading);
  container.replaceChildren(view);

  let state;
  try {
    state = await communityRequest("list");
  } catch {
    const message = element("p", phrase("unavailable"), "intake-offline");
    message.setAttribute("role", "status");
    const retry = makeButton(phrase("retry"));
    const guide = document.getElementById("report-link");
    retry.addEventListener("click", () => {
      renderCommunity(container, languageIndex);
      document.getElementById("submission-close").focus();
    });
    const actions = element("div", "", "intake-actions");
    actions.append(retry, link(guide.textContent, guide.href));
    view.replaceChildren(message, actions);
    return;
  }

  const status = element("p", "", "community-status");
  status.setAttribute("role", "status");
  const showError = (error) => {
    const labels = { limit: "limit", duplicate: "duplicate", invalid: "invalid", account_age: "age" };
    status.textContent = phrase(labels[error.message] ?? "failed");
  };

  const loginUrl = "/api/community?action=login&lang=" + encodeURIComponent(locale);
  const account = element("div", "", "community-account");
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
  const leads = element("section", "", "record community-evidence");
  const renderLeads = (items) => {
    state.records = items;
    leads.replaceChildren(element("h3", phrase("leads")), element("p", phrase("unverified"), "intake-hint"), status);
    if (account.children.length) leads.append(account);
    if (!items.length) leads.append(element("p", phrase("empty")));
    for (const item of items) {
      const card = element("article", "", "community-entry");
      const source = link(phrase("original"), item.source_url);
      source.rel = "ugc nofollow noreferrer";
      card.append(element("h4", item.title || phrase(item.kind)), element("p", item.summary), source);
      const votes = element("div", "", "vote-buttons");
      for (const [choice, label, count] of [[1, "like", item.likes], [-1, "dislike", item.dislikes]]) {
        const button = makeButton(phrase(label) + " · " + count);
        button.setAttribute("aria-pressed", String(item.choice === choice));
        button.disabled = !state.canVote && !(state.loginEnabled && !state.viewer);
        button.addEventListener("click", async () => {
          if (state.loginEnabled && !state.viewer) {
            location.assign(loginUrl);
            return;
          }
          for (const control of leads.querySelectorAll("button")) control.disabled = true;
          try {
            const result = await communityRequest("vote", { id: item.id, choice: item.choice === choice ? 0 : choice });
            renderLeads(result.records);
            leads.querySelector('[data-vote-id="' + item.id + ":" + choice + '"]')?.focus();
          } catch (error) {
            showError(error);
            for (const control of leads.querySelectorAll("button")) control.disabled = false;
          }
        });
        button.dataset.voteId = item.id + ":" + choice;
        votes.append(button);
      }
      card.append(votes);
      leads.append(card);
    }
  };
  renderLeads(state.records);
  view.replaceChildren(submissionForm(phrase, (record) => {
    renderLeads([record, ...state.records.filter((item) => item.id !== record.id)]);
  }), leads);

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
  const wrapper = element("label", "", control.type === "checkbox" ? "consent" : "form-field");
  wrapper.append(element("span", label), control);
  return wrapper;
}

function requiredText(tag, min, max) {
  const input = element(tag, "");
  input.required = true;
  input.minLength = min;
  input.maxLength = max;
  return input;
}

function submissionForm(phrase, onPublished) {
  const form = element("form", "", "record community-form evidence-intake");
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
  source.placeholder = "https://…";
  const details = requiredText("textarea", 12, 2500);
  details.rows = 4;
  const detailsField = field(phrase("details"), details, "details");
  const detailsHint = element("small", phrase("detailsHint"));
  detailsHint.id = "details-hint";
  details.setAttribute("aria-describedby", detailsHint.id);
  detailsField.append(detailsHint);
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
  const status = element("p", "", "community-status");
  status.setAttribute("role", "status");
  const fields = element("fieldset", "", "intake-fields");
  const footer = element("div", "", "intake-actions");
  submit.className = "primary";
  footer.append(submit, status);
  const updateKind = () => {
    handleField.hidden = kind.value !== "creator";
    handle.disabled = handleField.hidden;
  };
  kind.addEventListener("change", updateKind);
  updateKind();
  fields.append(
    field(phrase("kind"), kind, "kind"), field(phrase("source"), source, "source"),
    handleField, detailsField, hiddenField, consentLabel, footer,
  );
  form.append(element("p", phrase("publication"), "intake-hint"), fields);
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    submit.disabled = true;
    submit.textContent = phrase("pending");
    status.textContent = "";
    try {
      const result = await communityRequest("submit", { kind: kind.value, handle: handle.value, source: source.value, details: details.value, consent: consent.checked, website: website.value });
      form.reset();
      updateKind();
      status.dataset.state = "success";
      status.textContent = phrase("success") + " #" + result.id;
      onPublished(result.record);
    } catch (error) {
      const labels = { limit: "limit", duplicate: "duplicate", invalid: "invalid", unconfigured: "unavailable" };
      status.dataset.state = "error";
      status.textContent = phrase(labels[error.message] ?? "failed");
    } finally {
      submit.disabled = false;
      submit.textContent = phrase("submit");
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

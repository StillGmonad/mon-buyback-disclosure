"use strict";

// Display text uses [English, Korean, Simplified Chinese]. Every entry links to its sources.
const records = {
  timeline: [
    {
      date: "2025-11-17",
      kind: "sale",
      actor: "MF Services (BVI) Ltd.",
      title: ["MON public sale opens", "MON 공개 판매 시작", "MON 公开销售开始"],
      fact: [
        "The Coinbase sale disclosure lists a price of $0.025 per MON, up to 7.5 billion tokens and separate lock-up and vesting terms for team and investor allocations.",
        "Coinbase 판매 설명서는 MON당 0.025달러, 최대 75억 개의 판매 한도, 팀과 투자자 물량에 적용되는 별도 락업·베스팅 조건을 명시했습니다.",
        "Coinbase 公开销售文件列出每枚 0.025 美元、最多 75 亿枚 MON，并说明团队和投资者份额适用不同的锁定及归属条件。",
      ],
      question: [
        "Which terms were shown to buyers at the point of purchase, and did later summaries preserve those qualifications?",
        "실제 구매 시 어떤 조건이 표시됐고, 이후의 설명도 그 조건을 전달했나요?",
        "购买时投资者实际看到了哪些条款？后续宣传是否保留了这些条件？",
      ],
      sources: [["Coinbase · MON disclosure (PDF)", "https://static-assets.coinbase.com/raise/cb_token_sales_monad_disclosure.pdf"]],
    },
    {
      date: "2026-01-21",
      kind: "purchase",
      actor: "Category Labs",
      title: ["Up to $30M in possible purchases", "최대 3,000만 달러 매입 가능성 발표", "公布最高 3,000 万美元的潜在购买计划"],
      fact: [
        "Category Labs said it may buy MON on the open market in the first half of 2026, subject to market conditions and its discretion.",
        "Category Labs는 시장 상황과 회사 재량에 따라 2026년 상반기에 공개시장에서 MON을 매입할 수 있다고 발표했습니다.",
        "Category Labs 表示可能在 2026 年上半年视市场情况酌情在公开市场买入 MON。",
      ],
      question: [
        "Did another statement describe optional purchases as a commitment? A specific statement and its context are needed to test that.",
        "재량적 매입이 확정 약속으로 전달된 사례가 있었나요? 구체적인 발언과 맥락을 확인해야 합니다.",
        "是否有其他陈述把酌情购买描述为确定承诺？核查需要具体原话和上下文。",
      ],
      sources: [["Category Labs · X", "https://x.com/category_xyz/status/2013988153888055806"]],
    },
    {
      date: "2026-04-29",
      kind: "purchase",
      actor: "Category Labs",
      title: ["Authorization rises to $80M", "매입 승인 한도를 8,000만 달러로 확대", "潜在购买授权上限增至 8,000 万美元"],
      fact: [
        "The update raised the ceiling to $80M through the end of 2026. Category Labs retained discretion to start, pause, or stop purchases and gave no commitment to a specific amount.",
        "2026년 말까지 승인 한도를 8,000만 달러로 올렸습니다. 회사는 매입의 개시·중단 여부를 재량으로 결정하고 특정 수량의 매입을 약속하지 않았습니다.",
        "更新将上限提高到 8,000 万美元，期限延至 2026 年底。公司保留启动、暂停或停止购买的决定权，未承诺购买特定数量。",
      ],
      question: [
        "If the $80M figure circulated without these conditions, identify the exact version, who published it, and when.",
        "8,000만 달러가 조건 없이 유통됐다면 정확한 문구, 게시자와 게시일을 확인할 수 있나요?",
        "若这 8,000 万美元在传播时省略了条件，需要核对具体版本、发布者和时间。",
      ],
      sources: [["Category Labs · X", "https://x.com/category_xyz/status/2049602286159106223"]],
    },
    {
      date: "2026-08-17",
      kind: "foundation",
      actor: "Monad Foundation",
      title: ["Early-investor liquidity program concludes", "초기 투자자 유동성 프로그램 종료", "早期投资者流动性计划结束"],
      fact: [
        "The Foundation said its separate program offered certain early investors up to $60M in aggregate for locked MON at a discount. It said nearly all holders approached declined and purchased tokens would retain their lock-up.",
        "재단은 별도 프로그램을 통해 일부 초기 투자자의 잠긴 MON을 할인 가격에 총 6,000만 달러 한도로 매입하겠다고 제안했습니다. 접촉한 보유자 대부분이 거절했고, 매입된 토큰에도 락업이 유지된다고 밝혔습니다.",
        "基金会称，其独立计划以折扣价向部分早期投资者购买锁定的 MON，总额上限为 6,000 万美元。被接洽者几乎都拒绝了，已购入的代币维持原有锁定。",
      ],
      question: [
        "Were the Foundation’s private liquidity offer and Category Labs’ open-market authorization presented as if they were the same program?",
        "재단의 비공개 유동성 제안과 Category Labs의 공개시장 매입 승인이 하나의 프로그램처럼 전달된 사례가 있었나요?",
        "是否有转述把基金会面向早期投资者的计划与 Category Labs 的公开市场购买授权混为一谈？",
      ],
      sources: [["Monad Foundation · program results", "https://monad.xyz/blog/early-investor-liquidity-program"]],
    },
    {
      date: "2026-11-24",
      kind: "sale",
      actor: "Monad tokenomics",
      title: ["Scheduled first unlock milestone", "예정된 첫 락업 해제 시점", "首批预定解锁节点"],
      fact: [
        "The published schedule places the one-year lock-up milestone for investor, team, and Category Labs treasury allocations at the first mainnet anniversary. Individual release terms differ.",
        "공개된 일정에 따르면 투자자·팀·Category Labs 재무 물량의 1년 락업 기준일은 메인넷 출시 1주년입니다. 개별 해제 조건은 서로 다릅니다.",
        "公开时间表将投资者、团队及 Category Labs 金库份额的一年锁定节点设在主网上线一周年。不同类别及个人的释放条件有所不同。",
      ],
      question: [
        "What portion became eligible for release, what moved on-chain, and what can be tied to an actual sale? Each needs its own evidence.",
        "얼마가 해제 대상이 됐고, 얼마가 온체인에서 이동했으며, 실제 매도로 확인할 수 있는 분량은 얼마인가요?",
        "多少代币具备释放资格、多少发生链上转移、多少能证实实际出售？三者各需证据。",
      ],
      sources: [
        ["Monad · tokenomics", "https://monad.xyz/blog/mon-tokenomics-overview"],
        ["Token holder report · Q3 2026", "https://app.blockworks.com/report/monad-token-holder-report-q3-2026"],
      ],
    },
    {
      date: "2026-11-30",
      kind: "reply",
      actor: "James Hunsaker",
      title: ["Co-founder responds to buyback questions", "공동 창업자가 매입 관련 질문에 답변", "联合创始人回应回购疑问"],
      fact: [
        "Asked whether the $80M authorization would be used, Hunsaker said the announcement was drafted in consultation with a law firm. He expressed his view that further disclosure would typically wait until the program ended.",
        "8,000만 달러 한도의 매입이 실행될지 묻자 Hunsaker는 발표문을 로펌과 협의해 작성했으며 추가 공개는 통상 프로그램 종료 후에 이루어진다는 견해를 밝혔습니다.",
        "在被问到 8,000 万美元授权是否会执行时，Hunsaker 称公告曾咨询律师事务所，并表示他认为通常要等计划结束后才进一步披露。",
      ],
      question: [
        "What, if anything, had been spent by this date, and what would be disclosed after year-end? The reply does not state an execution amount.",
        "이 시점까지 실제 집행액은 얼마였으며 연말 이후 무엇이 공개될까요? 답변에는 집행액이 명시되지 않았습니다.",
        "截至该日是否实际购入、金额是多少、期满后将披露什么？回复未给出执行金额。",
      ],
      sources: [
        ["Question · X", "https://x.com/whitesocks256/status/2127258267730792719"],
        ["James Hunsaker · X", "https://x.com/_jhunsaker/status/2127260651768668406"],
      ],
    },
  ],
  promotion: [
    {
      kind: "incentive",
      actor: "Monad Foundation",
      title: ["MON community airdrop", "MON 커뮤니티 에어드롭", "MON 社区空投"],
      fact: [
        "The Foundation publicly announced multiple eligibility tracks, including one for Monad community members. The sale disclosure reports approximately 3.3B MON claimed across the airdrop.",
        "재단은 Monad 커뮤니티를 포함해 여러 에어드롭 자격 유형을 공개했습니다. 판매 설명서는 총 약 33억 MON이 청구됐다고 기재합니다.",
        "基金会公开宣布了包括 Monad 社区成员在内的多类资格。销售披露文件显示，空投共领取约 33 亿枚 MON。",
      ],
      question: [
        "A distribution record can support receipt of tokens. To connect it to an endorsement, look for evidence linking a verified recipient and the benefit to a specific post or agreement.",
        "분배 기록은 수령 사실을 뒷받침할 수 있습니다. 홍보와 연결하려면 확인된 수령인 및 혜택과 특정 게시물 또는 계약 사이의 근거가 필요합니다.",
        "分配记录可以支持代币领取事实。若要与推广建立联系，需要证明已核实的领取人、利益与具体帖子或协议之间的关联。",
      ],
      sources: [
        ["Monad · official explainer", "https://www.youtube.com/watch?v=sEGFWqVjxuk"],
        ["Coinbase · MON disclosure (PDF)", "https://static-assets.coinbase.com/raise/cb_token_sales_monad_disclosure.pdf"],
      ],
    },
    {
      kind: "event",
      actor: "Nad.fun / Monad ecosystem",
      title: ["Moltiverse event promotion", "Moltiverse 행사 홍보", "Moltiverse 活动推广"],
      fact: [
        "Monad’s X account named the event partners and advertised $200,000 in hackathon prizes. The organizer published prize and eligibility details.",
        "Monad 공식 X 계정은 행사 파트너와 해커톤 상금 20만 달러를 공개했습니다. 주최측은 상금과 참가 조건을 게시했습니다.",
        "Monad 官方 X 公布了活动合作方和 20 万美元黑客松奖金。主办方公开了奖金和参与条件。",
      ],
      question: [
        "The sources document promotion of a builder event and its prize pool. A creator’s payment for a MON endorsement would need separate evidence.",
        "자료는 개발자 행사와 상금의 홍보를 보여 줍니다. 특정 창작자가 MON을 홍보하고 받은 대가는 별도 자료가 필요합니다.",
        "公开材料支持开发者活动及奖金的宣传事实。如要证实某位创作者因推广 MON 获得报酬，还需额外材料。",
      ],
      sources: [
        ["Monad · X", "https://x.com/monad/status/2018354399010042242"],
        ["Moltiverse · organizer", "https://moltiverse.dev/"],
      ],
    },
    {
      kind: "incentive",
      actor: "Monday Trade / Kaito Studio",
      title: ["Disclosed ambassador incentive program", "공개된 앰배서더 인센티브 프로그램", "公开披露的大使激励计划"],
      fact: [
        "Monday Trade announced a creator program with Kaito Studio for its own project and the Monad ecosystem. It advertised revenue sharing and token bonuses among potential benefits.",
        "Monday Trade는 자체 프로젝트와 Monad 생태계를 대상으로 Kaito Studio와 창작자 프로그램을 발표했습니다. 잠재적 혜택으로 수익 배분과 토큰 보너스를 안내했습니다.",
        "Monday Trade 宣布与 Kaito Studio 合作，面向其项目及 Monad 生态创作者推出计划，公开列出的潜在权益包括收入分成和代币奖励。",
      ],
      question: [
        "Check the specific sponsor, recipient, deliverable, and disclosure. The program announcement alone does not establish payment by Monad Foundation or Category Labs.",
        "구체적인 후원 주체, 수령인, 활동 조건과 공개 여부를 확인해야 합니다. 이 공지만으로 Monad 재단이나 Category Labs가 보수를 지급했다고 볼 수 없습니다.",
        "核查时应确认具体赞助方、领取人、约定内容和披露。仅凭该项目公告无法证实 Monad 基金会或 Category Labs 付款。",
      ],
      sources: [["Monday Trade · program announcement", "https://blog.monday.trade/monday-maverick-ambassador-program/"]],
    },
     {
      date: "2026-11-24",
      kind: "partnership",
      actor: "Hannah Web3 · @thaiha_nhth",
      title: ["Paid partnership label on a Zerion post", "Zerion 게시물의 유료 파트너십 표기", "Zerion 相关帖文标注付费合作"],
      fact: [
        "The X post promoted Zerion’s Monad DeFi tracking feature and displayed a paid partnership label. Zerion’s own launch post describes the feature and coverage.",
        "해당 X 게시물은 Zerion의 Monad DeFi 추적 기능을 홍보하고 유료 파트너십을 표시했습니다. Zerion의 발표에서 기능과 지원 범위를 확인할 수 있습니다.",
        "这条 X 帖子推广 Zerion 的 Monad DeFi 仓位追踪功能，并带有付费合作标识。Zerion 自己的发布说明列出了功能和覆盖范围。",
      ],
      question: [
        "The label establishes a disclosed partnership. The public post does not identify the payer or connect the promotion to Category Labs’ MON buyback.",
        "표시는 파트너십이 공개됐음을 보여 줍니다. 게시물에는 지급 주체가 명시되지 않았고 Category Labs의 MON 매입과의 연결 근거도 없습니다.",
        "标签表明帖子披露了付费合作。公开帖文未明示付款方，也没有材料将该推广与 Category Labs 的 MON 回购联系起来。",
      ],
      sources: [
        ["Creator post · X", "https://x.com/thaiha_nhth/status/2125165077653536922"],
        ["Zerion · feature announcement", "https://zerion.io/blog/monad-defi-positions-now-in-zerion/"],
      ],
    },
  ],
};

"use strict";

// Display text uses [English, Korean, Simplified Chinese]. Every entry links to its sources.
const records = {
  timeline: [
    {
      date: "2026-09-09",
      kind: "official",
      actor: "@monad",
      title: ["Monad announces $1B in DeFi TVL", "Monad가 디파이 TVL 10억 달러를 발표", "Monad 公布 DeFi TVL 达 10 亿美元"],
      fact: [
        "The official account posted that Monad DeFi total value locked reached $1 billion. Alea’s Q3 report says that the reported metric counted Reservoir collateral twice and estimates a peak of $983M on October 4 under its adjusted method.",
        "공식 계정은 Monad 디파이의 총 예치액이 10억 달러에 이르렀다고 발표했습니다. Alea의 3분기 보고서는 당시 지표가 Reservoir 담보를 중복 집계했다고 설명하며, 보정한 방식에서 10월 4일 최고치를 9억 8,300만 달러로 추정했습니다.",
        "官方账号称 Monad DeFi 总锁仓价值达到 10 亿美元。Alea 的第三季度报告认为当时的统计重复计入了 Reservoir 抵押品，并估算按其调整口径于 10 月 4 日达到 9.83 亿美元的峰值。",
      ],
      question: [
        "Compare the included assets, handling of overlapping collateral, and observation dates. Alea’s adjustment is a separate calculation.",
        "포함 자산, 중복 담보 처리 방식, 관측 날짜를 비교하세요. Alea의 보정 수치는 별도 계산입니다.",
        "需要比较纳入的资产、重复抵押品的处理和观察日期。Alea 的数字来自单独计算。",
      ],
      sources: [
        ["Monad · X", "https://x.com/monad/status/2097714152152129805"],
        ["Alea · Q3 research", "https://alearesearch.io/reports/benchmark/monad-q3-2026"],
      ],
    },
    {
      "date": "2025-11-24",
      "kind": "official",
      "actor": "@monad",
      "title": [
        "Monad announces mainnet launch",
        "Monad가 메인넷 출시를 발표",
        "Monad 宣布主网上线"
      ],
      "fact": [
        "The official account announced that mainnet was live and directed readers to the ecosystem app.",
        "공식 계정은 메인넷 가동을 알리고 생태계 앱을 안내했습니다.",
        "官方账号宣布主网已上线，并附上生态应用入口。"
      ],
      "question": [
        "The announcement documents the start date and gives no price target.",
        "이 게시물은 시작 날짜를 보여 주며 가격 목표는 제시하지 않습니다.",
        "公告可核对上线日期，没有给出价格目标。"
      ],
      "sources": [
        [
          "@monad · X",
          "https://x.com/monad/status/1992956417263935947"
        ]
      ]
    },
    {
      "date": "2025-11-25",
      "kind": "commentary",
      "actor": "Arthur Hayes · @CryptoHayes",
      "title": [
        "Hayes says he bought MON and posts a $10 target",
        "Hayes가 MON 매수와 10달러 목표를 언급",
        "Hayes 自称买入 MON，并提到 10 美元目标"
      ],
      "fact": [
        "Hayes said he bought MON and wrote a $10 target, while also criticizing its low float and high fully diluted valuation.",
        "Hayes는 낮은 유통량과 높은 완전희석가치를 비판하면서도 MON을 샀다고 말하고 10달러 목표를 적었습니다.",
        "Hayes 一边批评 MON 流通量低、完全稀释估值高，一边自称买入并写下 10 美元目标。"
      ],
      "question": [
        "The trade is self-reported. He later said he exited. No source here establishes promotion compensation.",
        "거래는 본인 진술이며 이후 청산했다고 밝혔습니다. 이 자료에서 홍보 대가는 확인되지 않습니다.",
        "交易为作者自述。他之后称已退出。现有来源未证实推广报酬。"
      ],
      "sources": [
        [
          "Arthur Hayes · @CryptoHayes · X",
          "https://x.com/CryptoHayes/status/1993303011918029217"
        ],
        [
          "Hayes · later exit post",
          "https://x.com/CryptoHayes/status/1993970828002930748"
        ]
      ]
    },
    {
      "date": "2025-11-25",
      "kind": "reply",
      "actor": "James Hunsaker · @_jhunsaker",
      "title": [
        "Hunsaker warns of impersonated transfer logs",
        "Hunsaker가 지갑을 사칭한 전송 기록을 경고",
        "Hunsaker 提醒有冒用钱包的转账记录"
      ],
      "fact": [
        "Hunsaker said there were ERC-20 transfer logs that appeared to come from his wallet and pointed to an explorer example.",
        "Hunsaker는 자신의 지갑에서 보낸 것처럼 보이는 ERC-20 전송 기록이 있다며 탐색기 사례를 제시했습니다.",
        "Hunsaker 称出现了看似来自他钱包的 ERC-20 转账记录，并指向区块浏览器示例。"
      ],
      "question": [
        "Verify the originating contract and transaction before attributing a transfer to a person.",
        "전송을 특정인에게 귀속하기 전에 원본 계약과 거래를 확인하세요.",
        "将链上转账归因给个人之前，应核实合约和交易本身。"
      ],
      "sources": [
        [
          "James Hunsaker · @_jhunsaker · X",
          "https://x.com/_jhunsaker/status/1993433511584297327"
        ]
      ]
    },
    {
      "date": "2025-11-27",
      "kind": "commentary",
      "actor": "Arthur Hayes · @CryptoHayes",
      "title": [
        "Hayes says he exited MON",
        "Hayes가 MON 포지션 종료를 언급",
        "Hayes 自称已退出 MON"
      ],
      "fact": [
        "About 44 hours after the earlier post, Hayes publicly said he was out and expressed a bearish view.",
        "앞선 글 약 44시간 뒤 Hayes는 포지션을 종료했다고 밝히고 비관적인 견해를 보였습니다.",
        "前一条帖子约 44 小时后，Hayes 公开称自己已经退出，并表达看空观点。"
      ],
      "question": [
        "Compare both statements together. The posts alone do not verify executed trades or market impact.",
        "두 발언을 함께 확인하세요. 게시물만으로 체결 내역이나 시장 영향을 입증할 수 없습니다.",
        "应合并阅读两帖。公开发言本身无法核实成交或市场影响。"
      ],
      "sources": [
        [
          "Arthur Hayes · @CryptoHayes · X",
          "https://x.com/CryptoHayes/status/1993970828002930748"
        ],
        [
          "Hayes · earlier buy post",
          "https://x.com/CryptoHayes/status/1993303011918029217"
        ]
      ]
    },
    {
      "date": "2025-11-27",
      "kind": "commentary",
      "actor": "Haseeb Qureshi · @hosseeb",
      "title": [
        "Dragonfly partner discloses its MON investment",
        "Dragonfly 파트너가 MON 투자 사실을 공개",
        "Dragonfly 合伙人披露其 MON 投资"
      ],
      "fact": [
        "In an essay about blockchain valuations, Qureshi disclosed that Dragonfly was invested in MON among other tokens.",
        "Qureshi는 블록체인 가치평가 글에서 Dragonfly가 MON을 비롯한 여러 토큰에 투자했다고 공개했습니다.",
        "Qureshi 在讨论公链估值时披露 Dragonfly 投资了 MON 和若干其他代币。"
      ],
      "question": [
        "He explicitly declined to recommend any specific purchase. The disclosure identifies an investment interest.",
        "특정 매수를 권하지 않는다고 명시했습니다. 해당 공개는 투자 관계를 보여 줍니다.",
        "作者明确表示不建议买入特定资产。这条披露可核实投资利益关系。"
      ],
      "sources": [
        [
          "Haseeb Qureshi · @hosseeb · X",
          "https://x.com/hosseeb/status/1994110900454949263"
        ],
        [
          "Author’s full essay",
          "https://haseebq.com/in-defense-of-exponentials/"
        ]
      ]
    },
    {
      "date": "2025-11-29",
      "kind": "reply",
      "actor": "Keone Hon · @keoneHD",
      "title": [
        "Hon defends the sale allocation and offers test tokens",
        "Hon이 판매 배분 방식을 설명하고 테스트 토큰을 제안",
        "Hon 为销售分配方式辩护，并提出赠送测试代币"
      ],
      "fact": [
        "Hon defended the sale’s retail access and fill-from-bottom allocation method and offered Hayes a small amount of MON to try the network.",
        "Hon은 일반 참여자의 접근성과 소액 신청 우선 배분 방식을 설명하고 Hayes에게 네트워크 테스트용 MON을 제안했습니다.",
        "Hon 为面向散户的销售和小额优先分配方式辩护，并提出给 Hayes 少量 MON 体验网络。"
      ],
      "question": [
        "An offer to provide tokens does not establish that tokens were sent or that coverage was commissioned.",
        "토큰 제공 제안만으로 전송 여부나 홍보 의뢰 여부를 알 수 없습니다.",
        "提出愿意提供代币，不足以证实已发送或委托推广。"
      ],
      "sources": [
        [
          "Keone Hon · @keoneHD · X",
          "https://x.com/keoneHD/status/1994865326937313744"
        ]
      ]
    },
    {
      "date": "2025-11-29",
      "kind": "reply",
      "actor": "Keone Hon · @keoneHD",
      "title": [
        "Hon disputes a claim about MON inflation",
        "Hon이 MON 인플레이션 주장에 반박",
        "Hon 反驳关于 MON 通胀的说法"
      ],
      "fact": [
        "Hon said annual protocol inflation was 2% and that locked tokens could not stake under the then-current rules.",
        "Hon은 당시 규칙에서 연간 프로토콜 인플레이션이 2%이며 잠긴 토큰을 스테이킹할 수 없다고 설명했습니다.",
        "Hon 表示按当时规则，协议年通胀率为 2%，锁定代币不能质押。"
      ],
      "question": [
        "Protocol issuance and supply entering circulation through unlocks are distinct measures.",
        "프로토콜 발행량과 락업 해제로 유통되는 물량은 별도 지표입니다.",
        "协议新增发行与解锁导致的流通量增加是两项不同指标。"
      ],
      "sources": [
        [
          "Keone Hon · @keoneHD · X",
          "https://x.com/keoneHD/status/1994912846702911740"
        ]
      ]
    },
    {
      "date": "2026-06-06",
      "kind": "commentary",
      "actor": "Crypto Safe · @poptyedev",
      "title": [
        "Post compares buying MON to buying early ETH",
        "MON 매수를 초기 ETH 매수에 비유",
        "帖文把买入 MON 类比为早期买入 ETH"
      ],
      "fact": [
        "The account compared buying MON at $0.02 with buying ETH at $20.",
        "해당 계정은 0.02달러에 MON을 매수하는 것을 20달러에 ETH를 매수하는 것에 비유했습니다.",
        "该账号把以 0.02 美元买入 MON 类比为以 20 美元买入 ETH。"
      ],
      "question": [
        "This is a price analogy and does not substantiate a valuation forecast or payment.",
        "가격 비유만으로 가치 전망이나 보수 지급을 입증할 수 없습니다.",
        "价格类比不能证实估值预测或报酬关系。"
      ],
      "sources": [
        [
          "Crypto Safe · @poptyedev · X",
          "https://x.com/poptyedev/status/2063179724285678068"
        ]
      ]
    },
    {
      "date": "2026-07-15",
      "kind": "official",
      "actor": "@monad",
      "title": [
        "Monad announces Interactive Brokers access",
        "Monad가 Interactive Brokers 거래 지원을 공지",
        "Monad 公布 Interactive Brokers 上线 MON 交易"
      ],
      "fact": [
        "The official account announced MON trading on Interactive Brokers and USDC transfer support on Monad.",
        "공식 계정은 Interactive Brokers의 MON 거래와 Monad의 USDC 입출금 지원을 발표했습니다.",
        "官方账号宣布 Interactive Brokers 上线 MON 交易，同时支持 Monad 网络的 USDC 充提。"
      ],
      "question": [
        "This post describes market access and gives no price target.",
        "거래 경로를 안내하며 가격 목표는 제시하지 않습니다.",
        "该帖说明交易渠道，没有给出价格目标。"
      ],
      "sources": [
        [
          "@monad · X",
          "https://x.com/monad/status/2077447656671003108"
        ]
      ]
    },
    {
      "date": "2026-08-17",
      "kind": "commentary",
      "actor": "John Galt · @lurkaroundfind",
      "title": [
        "Commentator describes a $60M cap as a completed buyback",
        "논평자가 6,000만 달러 한도를 완료된 매입으로 표현",
        "评论者把 6,000 万美元上限说成已完成回购"
      ],
      "fact": [
        "The account said the Foundation had bought $60M of locked MON. The linked Foundation announcement called $60M the cap, said almost all approached holders declined and gave no executed amount.",
        "해당 계정은 재단이 잠긴 MON을 6,000만 달러어치 매입했다고 썼습니다. 인용한 재단 공지는 6,000만 달러가 한도이고 대부분 참여하지 않았으며 실제 금액은 밝히지 않았습니다.",
        "该账号称基金会已买入 6,000 万美元的锁定 MON。其引用的基金会公告说 6,000 万美元是上限，几乎所有被接洽者拒绝参与，也未披露实际金额。"
      ],
      "question": [
        "A follow-up treated full uptake as a possibility. The sources show a difference in wording and do not establish motive or payment.",
        "후속 글은 전액 집행을 가능성으로 표현했습니다. 자료는 표현의 차이를 보여 주며 동기나 보수를 입증하지 않습니다.",
        "后续发言把全额执行改说为一种可能。材料能证实措辞差异，无法据此确定动机或付款关系。"
      ],
      "sources": [
        [
          "John Galt · @lurkaroundfind · X",
          "https://x.com/lurkaroundfind/status/2089496434210939269"
        ],
        [
          "Monad Foundation · X",
          "https://x.com/monad/status/2089490691999043632"
        ],
        [
          "John Galt · follow-up",
          "https://x.com/lurkaroundfind/status/2089509642070057158"
        ]
      ]
    },
    {
      "date": "2026-09-10",
      "kind": "reply",
      "actor": "James Hunsaker · @_jhunsaker",
      "title": [
        "Hunsaker describes Monad incentives as conservative",
        "Hunsaker가 Monad 인센티브를 보수적이라고 평가",
        "Hunsaker 称 Monad 的激励力度相对保守"
      ],
      "fact": [
        "In a discussion about selling pressure, Hunsaker said he considered Monad incentives conservative compared with some L1 and L2 launches.",
        "매도 압력 논의에서 Hunsaker는 일부 L1 및 L2 출시와 비교해 Monad 인센티브가 보수적이라고 평가했습니다.",
        "在讨论抛压时，Hunsaker 表示相比其他一些 L1 和 L2 上线时的安排，Monad 的激励力度较保守。"
      ],
      "question": [
        "The reply names no comparison period, measure, or data set and gives no buyback execution figure.",
        "답변은 비교 기간, 지표, 데이터 또는 매입 집행액을 제시하지 않았습니다.",
        "这条回复未给出比较区间、指标或数据，也未披露实际回购金额。"
      ],
      "sources": [
        [
          "James Hunsaker · @_jhunsaker · X",
          "https://x.com/_jhunsaker/status/2098063892282757584"
        ]
      ]
    },
    {
      "date": "2026-09-27",
      "kind": "commentary",
      "actor": "guru · @guruttdd",
      "title": [
        "Post recommends buying MON at $0.022",
        "0.022달러에 MON 매수를 권한 게시물",
        "帖文建议在 MON 回到 0.022 美元时买入"
      ],
      "fact": [
        "The account recommended buying MON if it returned to $0.022.",
        "해당 계정은 MON이 0.022달러에 돌아오면 매수하라고 권했습니다.",
        "该账号明确建议在 MON 回到 0.022 美元时买入。"
      ],
      "question": [
        "This is a conditional recommendation. The source does not document compensation.",
        "조건부 매수 권유이며 출처에서 보수 관계는 확인되지 않습니다.",
        "这是有条件的买入建议，来源未证实报酬关系。"
      ],
      "sources": [
        [
          "guru · @guruttdd · X",
          "https://x.com/guruttdd/status/2104125554677154135"
        ]
      ]
    },
    {
      "date": "2026-10-06",
      "kind": "official",
      "actor": "@monad",
      "title": [
        "Monad announces Robinhood listing",
        "Monad가 Robinhood 상장을 공지",
        "Monad 公布 Robinhood 上线 MON"
      ],
      "fact": [
        "The official account announced that MON trading was live on Robinhood.",
        "공식 계정은 Robinhood에서 MON 거래를 시작했다고 알렸습니다.",
        "官方账号宣布 Robinhood 已上线 MON 交易。"
      ],
      "question": [
        "The post announces availability and gives no price or return commitment.",
        "거래 지원을 알리며 가격이나 수익을 약속하지 않습니다.",
        "该帖告知交易渠道，没有承诺价格或回报。"
      ],
      "sources": [
        [
          "@monad · X",
          "https://x.com/monad/status/2107459200267800889"
        ]
      ]
    },
    {
      "date": "2026-11-23",
      "kind": "commentary",
      "actor": "@oak_xyz",
      "title": [
        "Post says the author bought MON before the unlock",
        "작성자가 락업 해제 전 MON 매수를 언급",
        "帖文称作者在解锁前买入 MON"
      ],
      "fact": [
        "The author said they had completed a final buy before the MON unlock. The timestamp is for the linked edited version.",
        "작성자는 MON 락업 해제 전 마지막 매수를 마쳤다고 밝혔습니다. 시각은 링크된 수정본 기준입니다.",
        "作者自称在 MON 解锁前完成了最后一笔买入。时间对应所链接的编辑版本。"
      ],
      "question": [
        "The trade is self-reported and its execution is unverified.",
        "작성자 진술이며 실제 체결은 확인되지 않았습니다.",
        "交易为作者自述，执行情况仍待核实。"
      ],
      "sources": [
        [
          "@oak_xyz · X",
          "https://x.com/oak_xyz/status/2124925828240703696"
        ]
      ]
    },
    {
      date: "2025-11-24",
      kind: "official",
      actor: "@monad",
      title: ["Monad announces MON exchange listings", "Monad가 MON 거래소 상장을 공지", "Monad 公布 MON 上市交易平台"],
      fact: [
        "The official account announced where MON was listed on mainnet launch day.",
        "공식 계정은 메인넷 출시일에 MON이 상장된 거래소를 공개했습니다.",
        "主网上线当天，官方账号公布了 MON 的上市交易平台。",
      ],
      question: [
        "The post advertised trading availability. It did not make a price or return commitment.",
        "게시물은 거래 가능 여부를 안내했으며 가격이나 수익을 약속하지 않았습니다.",
        "帖子告知了交易渠道，没有承诺价格或回报。",
      ],
      sources: [["Monad · X", "https://x.com/monad/status/1993035447665410308"]],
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
      sources: [
        ["Monad Foundation · X", "https://x.com/monad/status/2089490691999043632"],
        ["Monad Foundation · program results", "https://monad.xyz/blog/early-investor-liquidity-program"],
      ],
    },
    {
      date: "2026-11-21",
      kind: "commentary",
      actor: "Paul Warren · @papabun",
      title: ["Post suggests a buying window after unlock", "락업 해제 후 매수 시점을 제안한 게시물", "帖文建议在解锁后关注买入时机"],
      fact: [
        "The author said that for someone with a positive long-term MON thesis, the two weeks after unlock could be a historical buying window. He added that calling the bottom is hard.",
        "작성자는 MON의 장기 전망을 긍정적으로 보는 사람에게 락업 해제 후 약 2주가 과거 사례상 매수 구간일 수 있다고 말했습니다. 바닥을 판단하기 어렵다는 점도 덧붙였습니다.",
        "作者认为，如果长期看好 MON，解锁后约两周可能是历史上值得关注的买入区间，并提醒底部难以判断。",
      ],
      question: [
        "This is a public trading opinion. The post does not establish any payment by Monad.",
        "공개 거래 의견입니다. 게시물에서 Monad의 보수 지급은 확인되지 않습니다.",
        "这是一项公开的交易观点。帖文本身无法证实 Monad 曾向作者付款。",
      ],
      sources: [["Paul Warren · X", "https://x.com/papabun/status/2124042580409397704"]],
    },
    {
      date: "2026-11-21",
      kind: "commentary",
      actor: "MONKEY · @MonkeHQ",
      title: ["Post weighs the unlock against potential purchases", "락업 해제와 잠재적 매입을 비교한 게시물", "帖文对照解锁规模和潜在回购"],
      fact: [
        "The post argued that unlocks need not turn into sell orders and explicitly cautioned that Category Labs could make no purchases under its $80M authorization.",
        "게시물은 해제가 매도 주문으로 이어질 필요는 없으며 Category Labs가 8,000만 달러 승인에도 아무것도 매입하지 않을 수 있다고 명시했습니다.",
        "帖文认为解锁不一定会变成卖单，并明确提示 Category Labs 在 8,000 万美元授权下仍可能一笔未买。",
      ],
      question: [
        "The post makes a market argument and preserves the discretionary nature of purchases.",
        "게시물은 시장 전망을 제시하면서 매입이 재량에 달렸다는 조건을 전달합니다.",
        "这是一种市场判断，转述保留了回购可酌情执行的条件。",
      ],
      sources: [["MONKEY · X", "https://x.com/MonkeHQ/status/2124277203726713306"]],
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
      date: "2026-11-24",
      kind: "reply",
      actor: "Keone Hon · @keoneHD",
      title: ["Keone Hon publishes mainnet anniversary update", "Keone Hon이 메인넷 1주년 글을 게시", "Keone Hon 发布主网一周年回顾"],
      fact: [
        "The article reviewed Monad’s technical development and reliability at the first anniversary of mainnet.",
        "메인넷 출시 1주년을 맞아 Monad 기술 개발과 안정성을 돌아봤습니다.",
        "文章在主网上线一周年回顾了 Monad 的技术开发与稳定性。",
      ],
      question: [
        "The article supplies launch-anniversary context. It does not disclose an actual buyback amount.",
        "메인넷 기념일의 맥락을 제공합니다. 실제 매입액은 공개하지 않습니다.",
        "这篇文章提供了主网周年的背景，没有披露实际回购金额。",
      ],
      sources: [["Keone Hon · X", "https://x.com/keoneHD/status/2125141989880414619"]],
    },
    {
      date: "2026-11-24",
      kind: "commentary",
      actor: "@eyobnad",
      title: ["Post frames MON as a long-term opportunity", "MON의 장기 투자 기회를 언급한 게시물", "帖文看好 MON 的长期机会"],
      fact: [
        "The author described MON near $0.0098 as a long-term opportunity and said they wished they had capital to invest.",
        "작성자는 0.0098달러 부근의 MON을 장기 기회로 평가하며 투자할 자금이 있었으면 좋겠다고 말했습니다.",
        "作者把约 0.0098 美元的 MON 描述为长期机会，并表示希望自己有资金投资。",
      ],
      question: [
        "This is bullish commentary. The source does not establish that either Monad entity paid for it.",
        "낙관적 의견입니다. 어느 Monad 관련 법인이 보수를 지급했다는 사실은 이 자료로 확인되지 않습니다.",
        "这是看多评论。该来源不能证实 Monad 任何相关实体为此付费。",
      ],
      sources: [["eyobnad · X", "https://x.com/eyobnad/status/2125306632372731931"]],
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

records.timeline.sort((a, b) => {
  const day = a.date.localeCompare(b.date);
  if (day) return day;
  const published = (item) => postArchive[item.sources[0][1].match(/\/status\/(\d+)$/)?.[1]]?.published ?? item.date;
  return published(a).localeCompare(published(b));
});

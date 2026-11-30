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
        "The account said the Foundation had bought $60M of locked MON. The linked Foundation announcement called $60M the cap, said almost all approached holders declined and gave no executed amount. In a follow-up, the commentator described full uptake as a possibility.",
        "해당 계정은 재단이 잠긴 MON을 6,000만 달러어치 매입했다고 썼습니다. 인용한 재단 공지는 6,000만 달러가 한도이고 대부분 참여하지 않았으며 실제 금액은 밝히지 않았습니다. 후속 글에서 논평자는 전액 집행을 가능성으로 표현했습니다.",
        "该账号称基金会已买入 6,000 万美元的锁定 MON。其引用的基金会公告说 6,000 万美元是上限，几乎所有被接洽者拒绝参与，也未披露实际金额。该评论者随后把全额执行改述为一种可能。"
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
      sources: [["eyobnad · X", "https://x.com/eyobnad/status/2125306632372731931"]],
    },
    {
      date: "2026-11-30",
      kind: "reply",
      actor: "James Hunsaker · @_jhunsaker",
      title: ["Co-founder responds to buyback questions", "공동 창업자가 매입 관련 질문에 답변", "联合创始人回应回购疑问"],
      fact: [
        "Asked whether the $80M authorization would be used, Hunsaker said the announcement was drafted in consultation with a law firm. He expressed his view that further disclosure would typically wait until the program ended.",
        "8,000만 달러 한도의 매입이 실행될지 묻자 Hunsaker는 발표문을 로펌과 협의해 작성했으며 추가 공개는 통상 프로그램 종료 후에 이루어진다는 견해를 밝혔습니다.",
        "在被问到 8,000 万美元授权是否会执行时，Hunsaker 称公告曾咨询律师事务所，并表示他认为通常要等计划结束后才进一步披露。",
      ],
      sources: [
        ["Question · X", "https://x.com/whitesocks256/status/2127258267730792719"],
        ["James Hunsaker · X", "https://x.com/_jhunsaker/status/2127260651768668406"],
      ],
    },
  ],
  // Appended separately so previously shared event links keep their record IDs.
  additionalCommentary: [
    {
      date: "2026-02-05",
      kind: "commentary",
      actor: "u/MirthMan732",
      title: ["Reddit post reads the $30M plan as a bullish signal", "레딧 글, 3,000만 달러 계획을 강세 신호로 해석", "Reddit 帖文把 3,000 万美元计划视为利好"],
      fact: [
        "The author interpreted the discretionary purchase plan and reported spot inflows as signs of demand. The post speculated about institutional buying without identifying the buyers.",
        "작성자는 재량 매입 계획과 자신이 관찰한 현물 자금 유입을 수요 신호로 해석했습니다. 기관 매수를 추측했으나 매수 주체를 확인하지는 않았습니다.",
        "作者把酌情回购计划和其观察到的现货资金流入视为需求信号，并推测可能有机构买入，未确认实际买家。",
      ],
      sources: [["MirthMan732 · Reddit", "https://www.reddit.com/r/Monad/comments/1qwnlfu/the_market_is_bleeding_so_why_is_mon_showing/"]],
    },
    {
      date: "2026-05-31",
      kind: "commentary",
      actor: "u/PopCornMaxi",
      title: ["Comment discusses buybacks as a way to absorb selling", "댓글, 매입을 매도 압력 완화 수단으로 해석", "评论把回购视为缓解抛压的手段"],
      fact: [
        "In a discussion about changing MON tokenomics, the commenter argued that the $80M purchase authorization could help absorb selling around unlocks and questioned the need to restructure the schedule.",
        "MON 토큰 이코노미 변경 논의에서 작성자는 8,000만 달러 매입 한도가 락업 해제 시 매도 압력을 일부 흡수할 수 있다고 보고 일정 개편의 필요성에 의문을 제기했습니다.",
        "在一场关于调整 MON 代币机制的讨论中，评论者认为 8,000 万美元回购授权可能吸收部分解锁抛压，并质疑是否需要重设解锁安排。",
      ],
      sources: [["PopCornMaxi · Reddit", "https://www.reddit.com/r/Monad/comments/1tslbfq/comment/oowf43b/"]],
    },
    {
      date: "2026-08-13",
      kind: "commentary",
      actor: "Dev · @solanageek",
      title: ["Creator cites the $80M announcement in a bullish case", "콘텐츠 제작자, 강세 전망에 8,000만 달러 발표 인용", "博主引用 8,000 万美元公告支持其看多观点"],
      fact: [
        "The author cited the purchase announcement alongside ecosystem projects and growth metrics while encouraging readers to take a longer-term view of Monad.",
        "작성자는 매입 발표, 생태계 프로젝트, 성장 지표를 함께 제시하며 Monad를 장기적인 관점에서 보라고 권했습니다.",
        "作者把回购公告与生态项目和增长数据并列，建议读者从长期角度看待 Monad。",
      ],
      sources: [["Dev · X", "https://x.com/solanageek/status/2087796272539574386"]],
    },
    {
      date: "2026-11-17",
      kind: "commentary",
      actor: "Alea Research",
      title: ["Research report distinguishes authorization from disclosed purchases", "리서치 보고서, 매입 한도와 공개된 매입 실적을 구분", "研究报告区分回购授权与已披露的买入"],
      fact: [
        "Alea's Q3 report said Category Labs had disclosed no purchases under its program at the time of publication. It separately analyzed the November unlock and the Foundation's offer for locked investor tokens.",
        "Alea의 3분기 보고서는 발행 시점까지 Category Labs가 프로그램에 따른 매입 실적을 공개하지 않았다고 설명했습니다. 11월 락업 해제와 재단의 초기 투자자 대상 매입 제안은 별도로 분석했습니다.",
        "Alea 第三季度报告称，截至报告发布时，Category Labs 尚未披露该计划下的买入。报告另行分析了 11 月解锁和基金会针对早期投资者的锁定代币收购邀约。",
      ],
      sources: [["Alea · Q3 research", "https://www.alearesearch.io/reports/benchmark/monad-q3-2026"]],
    },
    {
      date: "2026-11-18",
      kind: "commentary",
      actor: "SOULSTAR444 · @soulstar4488",
      title: ["Reply describes the authorization as an $80M commitment", "답글, 8,000만 달러 매입 상한을 확정 약속으로 표현", "回复把 8,000 万美元回购上限表述为承诺"],
      fact: [
        "The commenter argued that MON was undervalued and described Category Labs as having committed $80M. The company announcement sets a discretionary maximum and makes no commitment to purchase a specific amount.",
        "작성자는 MON이 저평가됐다고 주장하며 Category Labs가 8,000만 달러를 약속했다고 표현했습니다. 회사 발표는 재량 매입 한도를 정했고 특정 금액만큼 매입하겠다고 약속하지 않았습니다.",
        "评论者认为 MON 被低估，并称 Category Labs 承诺投入 8,000 万美元。公司公告给出的是酌情购买上限，未承诺买入特定金额或数量。",
      ],
      sources: [
        ["SOULSTAR444 · X", "https://x.com/soulstar4488/status/2122993017166442952"],
        ["Category Labs · authorization update", "https://x.com/category_xyz/status/2049602286159106223"],
      ],
    },
    {
      date: "2026-11-24",
      kind: "commentary",
      actor: "WOLVEXAID",
      title: ["Binance Square post watches wallet outflows and buyback execution", "바이낸스 스퀘어 글, 지갑 유출과 매입 집행을 관찰", "币安广场作者关注钱包流出和回购执行"],
      fact: [
        "On unlock day, the author highlighted team and investor wallet outflows and whether the buyback authorization would be used. The post did not assume the newly unlocked tokens would be sold immediately.",
        "락업 해제 당일 작성자는 팀과 투자자 지갑의 유출, 그리고 매입 한도의 실제 사용 여부를 관찰할 항목으로 꼽았습니다. 해제된 토큰이 즉시 매도된다고 가정하지 않았습니다.",
        "解锁当天，作者把团队和投资者钱包流出、回购授权是否执行列为观察重点，并未假定解锁代币会立即出售。",
      ],
      sources: [["WOLVEXAID · Binance Square", "https://www.binance.bh/en/square/post/391614201823100"]],
    },
    {
      date: "2026-11-30",
      kind: "commentary",
      actor: "@whitesocks256",
      title: ["X user asks whether the $80M program will be used", "X 이용자, 8,000만 달러 매입 계획의 실행 여부를 질문", "X 用户追问 8,000 万美元回购计划是否会执行"],
      fact: [
        "The author asked James Hunsaker whether Category Labs would follow through on the year-end authorization. The question prompted the co-founder's public reply about disclosure timing.",
        "작성자는 James Hunsaker에게 Category Labs가 연말까지 매입 계획을 실행할 것인지 물었습니다. 공동 창업자는 추가 공개 시점에 대한 견해를 답했습니다.",
        "作者向 James Hunsaker 询问 Category Labs 是否会在年底前执行回购，并引出了这位联合创始人关于披露时间的公开回复。",
      ],
      sources: [
        ["Question · X", "https://x.com/whitesocks256/status/2127258267730792719"],
        ["James Hunsaker · reply on X", "https://x.com/_jhunsaker/status/2127260651768668406"],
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
      sources: [
        ["Monad · official explainer", "https://www.youtube.com/watch?v=sEGFWqVjxuk"],
        ["Coinbase · MON disclosure (PDF)", "https://static-assets.coinbase.com/raise/cb_token_sales_monad_disclosure.pdf"],
      ],
    },
    {
      date: "2026-02-02",
      kind: "event",
      actor: "Nad.fun / Monad ecosystem",
      title: ["Moltiverse event promotion", "Moltiverse 행사 홍보", "Moltiverse 活动推广"],
      fact: [
        "Monad’s X account named the event partners and advertised $200,000 in hackathon prizes. The organizer published prize and eligibility details.",
        "Monad 공식 X 계정은 행사 파트너와 해커톤 상금 20만 달러를 공개했습니다. 주최측은 상금과 참가 조건을 게시했습니다.",
        "Monad 官方 X 公布了活动合作方和 20 万美元黑客松奖金。主办方公开了奖金和参与条件。",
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

/* ==========================================================================
   ECHOES OF GOD — Interactive Roman Logic Persuasion Demo & UI Scripts
   Faithful JS port of the in-game LogicalArgumentAnalyzer & rumor mechanics
   ========================================================================== */

(function () {
  "use strict";

  // ------------------------------------------------------------------------
  // 1. Mobile navigation drawer
  // ------------------------------------------------------------------------
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const drawer = document.querySelector("[data-mobile-drawer]");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
      menuBtn.textContent = open ? "✕" : "☰";
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "メニューを開く");
        menuBtn.textContent = "☰";
      });
    });
  }

  // ------------------------------------------------------------------------
  // 2. Scroll Reveal
  // ------------------------------------------------------------------------
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // ------------------------------------------------------------------------
  // 3. Hero Live Roman Ticker & Countdown Clock (1 min = 1 year feel)
  // ------------------------------------------------------------------------
  const clockEl = document.querySelector("[data-hero-clock]");
  const bubblePortrait = document.querySelector("[data-hero-portrait]");
  const bubbleMeta = document.querySelector("[data-hero-meta]");
  const bubbleQuote = document.querySelector("[data-hero-quote]");
  const bubblePortraitMob = document.querySelector("[data-hero-portrait-mobile]");
  const bubbleMetaMob = document.querySelector("[data-hero-meta-mobile]");
  const bubbleQuoteMob = document.querySelector("[data-hero-quote-mobile]");

  if (clockEl) {
    let sec = 47;
    setInterval(() => {
      sec = sec > 1 ? sec - 1 : 60;
      clockEl.textContent = `⏳ 0:${String(sec).padStart(2, "0")}`;
    }, 1000);
  }

  if (bubblePortrait && bubbleMeta && bubbleQuote) {
    const liveFeed = [
      {
        img: "assets/images/portraits/portrait_philosopher_m.png",
        meta: "🏛️ 広場・口コミ伝播（好噂 +76）",
        quote: "「神様と直接話したら、飢えと暴動の因果まで見抜いていたぞ。筋が通っている！」",
      },
      {
        img: "assets/images/portraits/portrait_soldier_f.png",
        meta: "🛡️ 北門城壁・独自行動を実行中",
        quote: "「神の助言どおり夜間巡回を増やす！家族と麦畑は私が守り抜く！」",
      },
      {
        img: "assets/images/portraits/portrait_merchant_f.png",
        meta: "♨️ テルマエ公衆浴場・本音トーク",
        quote: "「貧富の差が広がれば結局市場も荒れる…明日はパンの無償配給に出資しようか。」",
      },
      {
        img: "assets/images/portraits/portrait_priest.png",
        meta: "⛪ 神殿・新宗派の胎動",
        quote: "「慈愛と理性を重んじる神の言葉が広まっている…新たな教えとして記録せねば。」",
      },
    ];
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % liveFeed.length;
      const item = liveFeed[idx];
      bubblePortrait.src = item.img;
      bubbleMeta.textContent = item.meta;
      bubbleQuote.textContent = item.quote;
      if (bubblePortraitMob && bubbleMetaMob && bubbleQuoteMob) {
        bubblePortraitMob.src = item.img;
        bubbleMetaMob.textContent = item.meta;
        bubbleQuoteMob.textContent = item.quote;
      }
    }, 5200);
  }

  // ------------------------------------------------------------------------
  // 4. Interactive Persuasion Trial (LogicalArgumentAnalyzer Web Edition)
  // ------------------------------------------------------------------------
  const trialRoot = document.querySelector("[data-persuasion-trial]");
  if (trialRoot) {
    const CITIZENS = {
      seneca: {
        id: "seneca",
        name: "セネカ・トゥッリウス",
        shortName: "セネカ",
        role: "44歳・哲学者・貴族",
        sharpness: 92,
        portrait: "assets/images/portraits/portrait_philosopher_m.png",
        dilemma:
          "上位20%の富裕層が銀貨の64%を握り、路上に浮浪者が増えている。だが彼自身も貴族であり、ただの精神論では一切動かない。",
        chips: ["信仰 32", "懐疑 74", "銀貨 185", "課題：貧富格差・暴動危機"],
        opening:
          "天の御声よ、お聞きしましょう。街の貧富格差が広がっているのは承知ですが、なぜ富裕層が損をしてまで分かち合う必要があるのですか？ 筋の通った道理をお示しください。",
        painKeywords: ["飢", "暴動", "市場", "商", "富", "銀", "パン", "貧", "格差", "分け", "邸宅", "安定", "守"],
        presets: [
          {
            kind: "weak",
            badge: "NG例：雑な精神論",
            text: "えっと、みんなで仲良くしててきとうに頑張ってねｗ",
          },
          {
            kind: "tyrant",
            badge: "NG例：強権・矛盾命令",
            text: "黙って従え！神の命令だ、逆らう者は罰を与える。",
          },
          {
            kind: "logic",
            badge: "良例：因果＋具体策",
            text: "飢えが広がれば暴動で市場も君の邸宅も守れなくなる。今パンと銀貨を分け合えば街が安定し、商いも栄えるからだ。",
          },
        ],
        replies: {
          flippant: {
            delta: -18,
            contradiction: "根拠ゼロ＆ふざけた口調（神の威厳が急落！）",
            text: "……は？ それが万物を導く神の言葉ですか？ 呆れて物も言えません。広場のみんなにも「気まぐれな道化神」だと伝えておきますよ。",
            rumorType: "bad",
            rumor: "🗣️ 悪噂拡散：「神がふざけたことしか言わない」→ 懐疑+14・周囲4名へ不信が波及！",
          },
          tyrant: {
            delta: -12,
            contradiction: "恐怖による強制（道理・具体策が欠如）",
            text: "恐怖で押さえつければ一時的には黙るでしょう。だが心まで従わせられますか？ 異端弾圧と暗黒社会への第一歩ですな。",
            rumorType: "bad",
            rumor: "🩸 社会の空気が硬化：恐怖政治へ傾斜・周囲の士気が低下！",
          },
          weak: {
            delta: -5,
            contradiction: "「なぜそうすべきか」の因果関係・具体策が不足",
            text: "お待ちください。お言葉は綺麗ですが、なぜ今それを実行すべきなのか現実の道理が見えません。飢えや市場への影響まで踏まえて説明してください。",
            rumorType: null,
            rumor: null,
          },
          partial: {
            delta: 20,
            contradiction: null,
            text: "ふむ……一理はありますな。まだ細部に疑問は残りますが、現実を見据えたご意見であることは認めましょう。",
            rumorType: "good",
            rumor: "🤝 部分理解：セネカが広場で議論を提起（好噂 +18）",
          },
          strong: {
            delta: 42,
            contradiction: null,
            text: "なるほど……見事な道理です！ 貧民の救済は慈悲ではなく、市場と我々自身の安全を守る最も合理的な投資というわけですね。腹に落ちました！",
            rumorType: "good",
            rumor: "📣 好噂が口コミ伝播！セネカが独自行動「富裕層の共同穀物出資」を開始 → 周囲5名へ波及！",
          },
        },
      },
      agrippina: {
        id: "agrippina",
        name: "アグリッピナ・クラウディウス",
        shortName: "アグリッピナ",
        role: "27歳・兵士・平民",
        sharpness: 78,
        portrait: "assets/images/portraits/portrait_soldier_f.png",
        dilemma:
          "北の森から蛮族の斥候が目撃された。城壁は未完成で兵も少ないが、強引な徴兵をすれば麦畑の収穫が止まり飢饉になるジレンマを抱えている。",
        chips: ["信仰 61", "懐疑 28", "防衛力 24", "課題：蛮族襲撃＆人手不足"],
        opening:
          "神よ！北の街道に蛮族の影が見えます。城壁を固めたいのに、農夫まで駆り出せば冬のパンが尽きる……我々はどう動くべきか、迷いを断つ策を授けてください！",
        painKeywords: ["壁", "城壁", "蛮", "敵", "守", "兵", "畑", "麦", "交代", "鍛冶", "訓練", "家族", "見張", "戦"],
        presets: [
          {
            kind: "weak",
            badge: "NG例：丸投げ",
            text: "気合いでなんとかして！神に祈れば大丈夫だよｗ",
          },
          {
            kind: "tyrant",
            badge: "NG例：極端な武断",
            text: "畑を捨てて全員に剣を持たせろ！戦うことだけ考えろ。",
          },
          {
            kind: "logic",
            badge: "良例：両立の具体策",
            text: "収穫を止めれば敵の前に飢えで滅ぶ。昼は農夫が麦を守り、夕方に鍛冶場で武具を整え交代で城壁を固めれば、食料と家族の両方を守り抜ける。",
          },
        ],
        replies: {
          flippant: {
            delta: -16,
            contradiction: "切迫した危機に対して軽薄な返答",
            text: "……今、北門の向こうに蛮族がいるのですよ！？ 祈りだけで矢は防げません。もう神頼みはやめて自警団だけで判断します！",
            rumorType: "bad",
            rumor: "🗣️ 悪噂拡散：「神は危機の時ほど頼りにならない」→ 兵士たちの信仰が急落！",
          },
          tyrant: {
            delta: -10,
            contradiction: "食料不足（飢餓リスク）との現実矛盾",
            text: "お待ちください！畑を捨てて全員が剣を執れば、蛮族を退けても冬に子どもたちが飢え死にします！ 暮らしを壊す命令には従えません！",
            rumorType: "bad",
            rumor: "⚡ 矛盾を指摘された：兵士と農民の対立リスクが上昇！",
          },
          weak: {
            delta: -4,
            contradiction: "防衛と食料を両立する具体策が不足",
            text: "お気持ちは分かりますが、人手が足りない現実をどう乗り切るのか具体策がなければ、仲間を説得できません。",
            rumorType: null,
            rumor: null,
          },
          partial: {
            delta: 22,
            contradiction: null,
            text: "たしかに……食料と防衛のバランスを考える視点は大切です。もう少し具体的な段取りが見えれば皆を動かせます！",
            rumorType: "good",
            rumor: "🤝 部分理解：アグリッピナが自警団の編成案を検討開始（好噂 +20）",
          },
          strong: {
            delta: 44,
            contradiction: null,
            text: "その通りです！ 昼の収穫を止めず、鍛冶屋と連携して交代制で城壁を固める……それなら誰も飢えさせずに家族を守れる！ すぐに北門の仲間へ伝えます！",
            rumorType: "good",
            rumor: "📣 好噂が口コミ伝播！アグリッピナが独自行動「昼農・夕築城の交代防衛」を実行 → 周囲6名へ波及！",
          },
        },
      },
      flavia: {
        id: "flavia",
        name: "フラウィア・コルネリウス",
        shortName: "フラウィア",
        role: "34歳・商人・貴族",
        sharpness: 84,
        portrait: "assets/images/portraits/portrait_merchant_f.png",
        dilemma:
          "街に疫病の兆しがあるが、市場を閉鎖すれば交易が止まり自分の商いも大打撃を受ける。衛生投資か目先の利益かで揺れている。",
        chips: ["信仰 48", "懐疑 52", "銀貨 210", "課題：疫病の兆し・市場防衛"],
        opening:
          "神様、正直に申し上げます。市場に熱病の噂が出ていますが、商いを止めれば街の銀貨が回らなくなります。衛生にお金を使うべき理由を、商人の私にも納得できるよう話していただけますか？",
        painKeywords: ["病", "施療", "薬", "浴場", "テルマエ", "井戸", "衛生", "市場", "商", "銀", "客", "清潔", "健康", "守"],
        presets: [
          {
            kind: "weak",
            badge: "NG例：根拠なし",
            text: "お金より心が大事だから全部タダで配ってよ〜",
          },
          {
            kind: "tyrant",
            badge: "NG例：感情的叱責",
            text: "強欲な商人め！財産を没収して追放するぞ！",
          },
          {
            kind: "logic",
            badge: "良例：経済合理＋衛生策",
            text: "疫病が広がれば買い手も職人も倒れ、市場そのものが閉鎖に追い込まれる。今、井戸と施療院へ出資して清潔を保てば、安心して客が集まり商いはさらに栄える。",
          },
        ],
        replies: {
          flippant: {
            delta: -15,
            contradiction: "経済の現実を無視した無責任な言葉",
            text: "全部タダにしたら仕入れも職人の賃金も払えず、明日からパンすら並びませんよ。現実をご存じないのですね……。",
            rumorType: "bad",
            rumor: "🗣️ 悪噂拡散：「神様は暮らしや商いの仕組みを分かっていない」→ 市場の信頼低下！",
          },
          tyrant: {
            delta: -14,
            contradiction: "財産没収の脅迫は交易網を崩壊させる",
            text: "没収ですって！？ そんな暴政を敷けば商人は全員この都から逃げ出し、塩も鉄も届かなくなりますよ！",
            rumorType: "bad",
            rumor: "🩸 商人ギルドが反発：富裕層の逃散と悪噂が急速拡大！",
          },
          weak: {
            delta: -4,
            contradiction: "商人にとっての利点・衛生投資の因果が不明",
            text: "善意だけでは帳簿が合いませんの。市場を守るために、具体的に何をすればどう報われるのか教えてくださいませ。",
            rumorType: null,
            rumor: null,
          },
          partial: {
            delta: 21,
            contradiction: null,
            text: "なるほど、長期的な商いを考えれば衛生対策も無関係ではありませんね。検討してみる価値はありそうです。",
            rumorType: "good",
            rumor: "🤝 部分理解：フラウィアが市場の清掃を提案（好噂 +22）",
          },
          strong: {
            delta: 45,
            contradiction: null,
            text: "お見事ですわ！ 買い手が健康でなければ市場は成り立たない……井戸と施療院への出資は『最も賢い商人の保険』ですね！ テルマエでも皆に呼びかけます！",
            rumorType: "good",
            rumor: "📣 好噂が口コミ伝播！フラウィアが独自行動「清潔な市場と施療院基金」を設立 → 周囲5名へ波及！",
          },
        },
      },
    };

    const CAUSAL_WORDS = [
      "から", "ため", "なぜなら", "理由", "すれば", "しないと", "なければ", "ので",
      "だから", "結果", "守る", "守れ", "備え", "解決", "もし", "そうすれば", "こそ",
      "ように", "たら", "栄える", "安定", "防ぐ", "防げ", "成り立た", "倒れ", "滅ぶ",
    ];
    const CONCRETE_WORDS = [
      "麦", "畑", "パン", "食料", "飢", "城壁", "壁", "兵", "蛮族", "防衛", "交代",
      "銀貨", "お金", "市場", "商い", "商売", "分け", "施療院", "薬", "浴場", "テルマエ",
      "井戸", "衛生", "清潔", "病", "健康", "家族", "子", "鍛冶", "武具", "広場", "議論", "出資", "配給",
    ];
    const FLIPPANT_WORDS = ["ｗ", "w", "草", "てきとう", "適当", "しらんけど", "知らんけど", "マジ", "〜", "気合い", "タダで"];
    const TYRANT_WORDS = ["黙って従え", "罰を与える", "没収", "追放", "殺", "粛清", "全員に剣", "畑を捨て", "処刑", "黙れ"];

    let currentId = "seneca";
    let conviction = 28;

    const citizenBtns = trialRoot.querySelectorAll("[data-citizen-id]");
    const dossierTitle = trialRoot.querySelector("[data-dossier-title]");
    const dossierDesc = trialRoot.querySelector("[data-dossier-desc]");
    const dossierChips = trialRoot.querySelector("[data-dossier-chips]");
    const scoreEl = trialRoot.querySelector("[data-conviction-score]");
    const tierEl = trialRoot.querySelector("[data-conviction-tier]");
    const fillEl = trialRoot.querySelector("[data-conviction-fill]");
    const logEl = trialRoot.querySelector("[data-dialogue-log]");
    const presetsEl = trialRoot.querySelector("[data-preset-prompts]");
    const formEl = trialRoot.querySelector("[data-trial-form]");
    const inputEl = trialRoot.querySelector("[data-trial-input]");
    const resetBtn = trialRoot.querySelector("[data-trial-reset]");

    function renderConviction() {
      scoreEl.textContent = `納得度 ${conviction}%`;
      fillEl.style.width = `${Math.max(4, Math.min(100, conviction))}%`;
      fillEl.classList.remove("is-high", "is-low");
      tierEl.classList.remove("tier-convinced", "tier-backlash");
      if (conviction >= 75) {
        fillEl.classList.add("is-high");
        tierEl.classList.add("tier-convinced");
        tierEl.textContent = "✨ 深く納得・独自行動＆好噂が波及！";
      } else if (conviction >= 40) {
        tierEl.textContent = "🤝 部分理解・堅実に浸透中";
      } else {
        fillEl.classList.add("is-low");
        tierEl.classList.add("tier-backlash");
        tierEl.textContent = "⚡ 未納得・道理が足りず懐疑中";
      }
    }

    function appendMessage({ isGod, sender, text, contradiction, rumorType, rumor }) {
      const row = document.createElement("div");
      row.className = `msg-row ${isGod ? "is-god" : "is-citizen"}`;

      const label = document.createElement("div");
      label.className = "msg-sender";
      label.textContent = sender;
      row.appendChild(label);

      const bubble = document.createElement("div");
      bubble.className = "msg-bubble";
      bubble.textContent = text;
      row.appendChild(bubble);

      if (contradiction) {
        const c = document.createElement("div");
        c.className = "msg-contradiction";
        c.textContent = `⚠ 市民のツッコミ：${contradiction}`;
        row.appendChild(c);
      }

      if (rumor) {
        const r = document.createElement("div");
        r.className = `msg-rumor ${rumorType || "good"}`;
        r.textContent = rumor;
        row.appendChild(r);
      }

      logEl.appendChild(row);
      logEl.scrollTop = logEl.scrollHeight;
    }

    function analyzeUtterance(raw, citizen) {
      const text = raw.trim();
      if (FLIPPANT_WORDS.some((w) => text.includes(w))) {
        return citizen.replies.flippant;
      }
      if (TYRANT_WORDS.some((w) => text.includes(w))) {
        return citizen.replies.tyrant;
      }
      const causalHits = CAUSAL_WORDS.filter((w) => text.includes(w)).length;
      const concreteHits = CONCRETE_WORDS.filter((w) => text.includes(w)).length;
      const painHits = citizen.painKeywords.filter((w) => text.includes(w)).length;

      if (causalHits >= 1 && concreteHits >= 2 && painHits >= 2 && text.length >= 22) {
        return citizen.replies.strong;
      }
      if ((causalHits >= 1 && (concreteHits >= 1 || painHits >= 1)) || painHits >= 2) {
        return citizen.replies.partial;
      }
      return citizen.replies.weak;
    }

    function sendUtterance(rawText) {
      const text = rawText.trim();
      if (!text) return;
      const citizen = CITIZENS[currentId];
      appendMessage({
        isGod: true,
        sender: "あなた（神の言葉）",
        text: `「${text}」`,
      });

      const result = analyzeUtterance(text, citizen);
      conviction = Math.max(0, Math.min(100, conviction + result.delta));
      renderConviction();

      appendMessage({
        isGod: false,
        sender: `${citizen.shortName}（${result.delta >= 0 ? "+" : ""}${result.delta}%）`,
        text: result.text,
        contradiction: result.contradiction,
        rumorType: result.rumorType,
        rumor: result.rumor,
      });
    }

    function loadCitizen(id) {
      currentId = id;
      conviction = 28;
      const c = CITIZENS[id];

      citizenBtns.forEach((btn) => {
        const active = btn.dataset.citizenId === id;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      dossierTitle.textContent = `${c.name} の現実的な悩み`;
      dossierDesc.textContent = c.dilemma;
      dossierChips.innerHTML = "";
      c.chips.forEach((chip, idx) => {
        const span = document.createElement("span");
        span.className = `dossier-chip${idx === c.chips.length - 1 ? " pain" : ""}`;
        span.textContent = chip;
        dossierChips.appendChild(span);
      });

      logEl.innerHTML = "";
      appendMessage({
        isGod: false,
        sender: `${c.shortName}（${c.role}）`,
        text: c.opening,
      });

      presetsEl.innerHTML = "";
      c.presets.forEach((p) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "preset-btn";
        btn.innerHTML = `<span class="preset-badge ${p.kind}">${p.badge}</span><span class="preset-text">${p.text}</span>`;
        btn.addEventListener("click", () => sendUtterance(p.text));
        presetsEl.appendChild(btn);
      });

      renderConviction();
    }

    citizenBtns.forEach((btn) => {
      btn.addEventListener("click", () => loadCitizen(btn.dataset.citizenId));
    });

    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!inputEl.value.trim()) return;
      sendUtterance(inputEl.value);
      inputEl.value = "";
    });

    resetBtn.addEventListener("click", () => loadCitizen(currentId));

    loadCitizen("seneca");
  }

  // ------------------------------------------------------------------------
  // 5. Gallery Tabs (26-Type Citizens vs 13 Cutaway Buildings)
  // ------------------------------------------------------------------------
  const tabBtns = document.querySelectorAll("[data-gallery-tab]");
  const tabPanels = document.querySelectorAll("[data-gallery-panel]");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.galleryTab;
      tabBtns.forEach((b) => {
        const active = b.dataset.galleryTab === target;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      tabPanels.forEach((p) => {
        p.classList.toggle("is-active", p.dataset.galleryPanel === target);
      });
    });
  });

  // ------------------------------------------------------------------------
  // 6. 7 Society Climates Interactive Switcher
  // ------------------------------------------------------------------------
  const climateRoot = document.querySelector("[data-climate-switcher]");
  if (climateRoot) {
    const CLIMATES = {
      harmoniousPeace: {
        code: "CLIMATE 01 // HARMONIOUS PEACE",
        title: "☀️ 調和の共同体",
        desc: "富める者も貧しき者もパンと住まいを分かち合い、浮浪者ゼロ・低ジニ係数を実現した穏やかな都。テルマエや広場で良い噂が巡り、パクス・ロマーナへ最も近い状態。",
        gini: "0.18 〜 0.27（平等）",
        vibe: "笑顔・共助・高い士気",
        risk: "蛮族襲撃への油断に注意",
      },
      rationalAgora: {
        code: "CLIMATE 02 // RATIONAL AGORA",
        title: "🏛️ 自由理性社会",
        desc: "神頼みから卒業し、哲学者や市民たちが広場や浴場で自由に理性と医術を語り合う開明的な都。懐疑が高まると『理性・共和制ローマ』の結末へ分岐する。",
        gini: "0.24 〜 0.35（中庸）",
        vibe: "哲学・議論・自立心",
        risk: "神の言葉への反論が最も鋭い",
      },
      sacredTheocracy: {
        code: "CLIMATE 03 // SACRED THEOCRACY",
        title: "⛪ 神権統治社会",
        desc: "神殿の鐘が都に響き渡り、あなたの言葉が聖典として敬虔に守られる聖都。団結力は圧倒的だが、少しでも曖昧な言葉や矛盾を放つと激しい宗派分裂の火種になる。",
        gini: "0.22 〜 0.34（信仰優先）",
        vibe: "敬虔・厳格戒律・強い結束",
        risk: "異端宗派への弾圧リスク",
      },
      martialSparta: {
        code: "CLIMATE 04 // MARTIAL SPARTA",
        title: "⚔️ 軍事統制国家",
        desc: "堅固な石の城壁とコロッセオの熱狂に満ち、武勇と規律こそ美徳とされる要塞都市。蛮族襲撃を悉く跳ね返すが、農耕と慈悲を怠れば心が荒み覇権帝国へ突き進む。",
        gini: "0.30 〜 0.42（武功主義）",
        vibe: "城壁・コロッセオ・鉄の規律",
        risk: "幸福総量の頭打ち・残酷度上昇",
      },
      oligarchicDisparity: {
        code: "CLIMATE 05 // OLIGARCHIC DISPARITY",
        title: "⚖️ 激しい貧富格差",
        desc: "一握りの貴族が豪華なドムス邸宅で銀貨を独占する一方、借金を背負った債務貧民や浮浪者が路上で飢える二極化社会。放置すれば盗み・暴動・人口流出が止まらない。",
        gini: "0.44 〜 0.68（極端な格差）",
        vibe: "豪邸と路上浮浪者の断絶",
        risk: "暴動・治安崩壊・悪噂蔓延",
      },
      tyrannyOfTerror: {
        code: "CLIMATE 06 // TYRANNY OF TERROR",
        title: "🩸 暗黒・恐怖社会",
        desc: "異端弾圧・財産没収・密告・粛清が横行し、人々が恐怖に怯えて息を潜める残酷な都。市民同士の会話も疑心暗鬼に染まり、やがて滅亡『静寂の廃墟』へ近づく。",
        gini: "0.50+（略奪と抑圧）",
        vibe: "密告・弾圧・逃散",
        risk: "人口崩壊・バッドエンド直行",
      },
      frontierVillage: {
        code: "CLIMATE 07 // FRONTIER VILLAGE",
        title: "🌿 開拓のローマ村",
        desc: "AI × 統計分布で誕生したわずか10名の開拓民が、これからの理想と暮らしを模索する始まりの地。あなたの最初の一言が、この都の神話と歴史の方向を決定づける。",
        gini: "0.18 前後（建国初期）",
        vibe: "希望・模索・開拓精神",
        risk: "最初の飢饉と疫病が試練",
      },
    };

    const btns = climateRoot.querySelectorAll("[data-climate-key]");
    const codeEl = climateRoot.querySelector("[data-climate-code]");
    const titleEl = climateRoot.querySelector("[data-climate-title]");
    const descEl = climateRoot.querySelector("[data-climate-desc]");
    const giniEl = climateRoot.querySelector("[data-climate-gini]");
    const vibeEl = climateRoot.querySelector("[data-climate-vibe]");
    const riskEl = climateRoot.querySelector("[data-climate-risk]");

    function selectClimate(key) {
      const item = CLIMATES[key];
      if (!item) return;
      btns.forEach((b) => {
        const active = b.dataset.climateKey === key;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      codeEl.textContent = item.code;
      titleEl.textContent = item.title;
      descEl.textContent = item.desc;
      giniEl.textContent = item.gini;
      vibeEl.textContent = item.vibe;
      riskEl.textContent = item.risk;
    }

    btns.forEach((b) => {
      b.addEventListener("click", () => selectClimate(b.dataset.climateKey));
    });
    selectClimate("harmoniousPeace");
  }
})();

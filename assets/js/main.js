(function () {
  "use strict";

  /* ================= i18n ================= */
  // English lives in the HTML (default, SEO-friendly). Chinese is here.
  var ZH = {
    "meta.title": "智衍万物 EvoSeed AI｜以智能为种，衍无限万物",
    "meta.desc": "智衍万物 EvoSeed AI 正在打造新一代基因-蛋白-分子超对齐生命科学基座大模型：以蛋白靶点为起点，联合设计药物分子与制备方案。",

    "nav.vision": "愿景", "nav.tech": "核心技术", "nav.research": "研究成果", "nav.platform": "平台优势", "nav.products": "产品", "nav.contact": "联系我们",

    "hero.eyebrow": "生命科学基座大模型",
    "hero.title": "以智能为种，<br /><span class=\"grad\">衍无限万物。</span>",
    "hero.lead": "我们正在打造新一代<strong>基因-蛋白-分子超对齐生命科学基座大模型</strong>。以蛋白靶点为起点，联合设计药物分子与制备方案；对适合生物制造的候选，同步规划对应的细胞工厂。",
    "hero.cta1": "了解核心技术", "hero.cta2": "与我们合作",
    "pill.1": "全模态", "pill.2": "多尺度", "pill.3": "安全可控", "pill.4": "自进化",

    "stat.1": "名 AI 与生命科学研究人员", "stat.2": "篇 AI 领域顶会论文", "stat.3": "篇 CNS 正刊及子刊论文", "stat.4": "次谷歌学术引用",

    "vision.eyebrow": "模型愿景",
    "vision.title": "从筛选已有分子，到设计全新分子",
    "vision.sub": "如今的 AI 大多是在给定候选里排序。我们要扩大候选空间本身，并由同一个基座同步给出制造方案。",
    "vision.now.tag": "现状", "vision.now.title": "以虚拟细胞辅助筛选",
    "vision.now.q": "“已有这些分子，先试哪个？”",
    "vision.now.f1": "已有候选", "vision.now.f2": "筛选排序",
    "vision.now.note": "筛选范围由给定候选决定。",
    "vision.us.tag": "EvoSeed AI", "vision.us.title": "生成候选分子，<em>同时</em>给出制造方案",
    "vision.us.q": "“给定靶点，提出新分子，以及怎么把它造出来。”",
    "vision.us.f1": "目标功能", "vision.us.f2": "新分子 + 配套制造方案",
    "vision.us.a1": "从已有分子库之外提出新候选。",
    "vision.us.a2": "由同一个基座输出分子与制造方案。",
    "vision.ms1.k": "首期验收", "vision.ms1.v": "同等实验投入下，能否找到更多既满足目标、又可制备的候选，以湿实验结果验收。",
    "vision.ms2.k": "长期愿景", "vision.ms2.v": "只需用自然语言描述所需功能，一次提交，即可获得新分子与配套制造方案。",

    "tech.eyebrow": "核心技术",
    "tech.title": "基因-蛋白-分子超对齐",
    "tech.sub": "一个在统一空间中理解基因组、蛋白质与小分子的生成式基座大模型。首期聚焦药物研发：给定一个蛋白靶点，同时设计分子与制造方案。",
    "pl.in.k": "输入", "pl.in.v": "蛋白靶点<br />+ 期望功能",
    "pl.core.k": "超对齐生成式基座大模型",
    "pl.gene": "基因", "pl.protein": "蛋白", "pl.mol": "分子",
    "pl.o1.k": "设计", "pl.o1.v": "候选分子 + 合成路径",
    "pl.o2.k": "制造", "pl.o2.v": "为适合生物制造的候选规划细胞工厂",
    "pl.wet.k": "验证", "pl.wet.v": "计算优选后，对候选样品开展湿实验验证",
    "pl.loop": "↺ 湿实验结果回流训练：干湿闭环，驱动模型持续自进化。",
    "t1.from": "模态割裂", "t1.to": "全模态", "t1.p": "基因、蛋白与分子联合学习，而不是彼此割裂的单一模型。",
    "t2.from": "尺度脱节", "t2.to": "多尺度", "t2.p": "从序列到细胞再到功能，让分子设计与生产它的细胞保持一致。",
    "t3.from": "安全性脆弱", "t3.to": "安全可控", "t3.p": "内置模型行为审计，源自我们在基因组大模型后门攻防上的研究。",
    "t4.from": "提升依赖人工", "t4.to": "自进化", "t4.p": "数据、评测、智能体乃至训练方案都能自我进化，并由实验数据闭环驱动。",

    "res.eyebrow": "前期研究成果",
    "res.title": "支撑基座的十二项成果",
    "res.sub": "六项 AI for Science 原创突破，撑起多模态、多尺度、安全可信的生命科学基座；六项大模型研究，支撑下一代基座的递归自进化。",
    "gs.badge": "Nature Methods · 二审",
    "gs.title": "GenSyntax：首个原核生物全基因组基座大模型",
    "gs.p": "覆盖 4 类任务、8 项参评指标，全部位居第一，领先 OpenAI、Arc Institute、英伟达、剑桥大学等团队的参评模型。",
    "gs.k1": "参评指标均居首",
    "gs.k2": "约 1/10 预训练 token：自训 1.3B 模型在三项变异预测任务上领先 Evo 2 1B",
    "gs.tab1": "基因组片段排序", "gs.tab2": "基因功能注释",
    "gs.note.order": "5 片段排序准确率（%）",
    "gs.note.func": "四选一功能注释准确率（%）",
    "res.g1": "AI for Science 研究",
    "res.g2": "大模型自进化研究",
    "p1.v": "Nature Methods · 二审", "p1.t": "GenSyntax", "p1.d": "首个原核生物全基因组基座大模型，8 项参评指标均居首。",
    "p2.v": "Nature · 审稿中", "p2.t": "基因组大模型后门攻防框架", "p2.d": "首个识别隐蔽后门、审计并核验基因组大模型异常行为的框架。",
    "p3.v": "Nature Methods · 已投稿", "p3.t": "单细胞大模型衰老生物学基准", "p3.d": "250 万+ 细胞转录组、16 种模型、5 项任务：首个为衰老细胞识别选模型的基准。",
    "p4.v": "Nature Methods · 拟投稿", "p4.t": "AIVC-Eval", "p4.d": "虚拟细胞评测平台：42 个模型、39 个数据集、6 类任务，用同一套标准比较。",
    "p5.v": "Nature Methods · 拟投稿", "p5.t": "CellClaw", "p5.d": "虚拟细胞科研智能体，以来源于 77 篇科研论文的 121 项盲测核验其分析结论。",
    "p6.v": "Nature Methods · 拟投稿", "p6.t": "人类肠道微生物组多模态基座", "p6.d": "20 万+ 标准化样本，16S ↔ KO 双向生成；误差比各方向最优基线低 42% / 56%。",
    "q1.t": "指令微调数据进化", "q1.d": "仅用约 1% 数据微调，胜率比全量微调高 2.77 个百分点。",
    "q2.t": "多模态数据进化", "q2.d": "视觉理解准确率 56.0%，领先 Qwen-VL、VILA-1.5 与 MMEvol。",
    "q3.t": "模型知识进化", "q3.d": "首创「先遗忘、后学习」，知识更新可靠性领先 MEMIT 近 17 个百分点。",
    "q4.t": "评测自进化", "q4.d": "样本少 76%、耗时少 70%，与人类偏好榜相关系数升至 0.91。",
    "q5.t": "智能体自进化", "q5.d": "AgentCourt 法庭推理准确率 73%，领先 ChatLaw 与 GPT-4o-mini。",
    "q6.v": "2026 预印本", "q6.t": "训练方案自进化", "q6.d": "EvoTrainer 自动进化出的训练方案，在软件工程测试上超过 Qwen 内部人工方案与微软联合研究方案。",

    "prod.eyebrow": "产品路线",
    "prod.title": "一套基座，三条产品路线",
    "prod.sub": "首期聚焦与药企联合研发，从蛋白靶点一路走到候选分子样品。",
    "pr1.t": "分子生成", "pr1.d": "按目标提出候选分子与合成路线。", "pr1.f": "创新药 · 功能性原料 · 新材料",
    "pr2.t": "分子制造", "pr2.d": "制备可行性验证与研发级样品。", "pr2.f": "生物制造 · 发酵原料 · 生物基材料",
    "pr3.t": "分子筛选", "pr3.d": "候选优先级排序及实验验证依据。", "pr3.f": "药物发现 · 药物安全评估 · 功能原料评价",
    "eng.title": "合作方式",
    "eng1.t": "联合研发", "eng1.d": "研发费 + 里程碑付款",
    "eng2.t": "模型 API", "eng2.d": "按 Token 用量计费",
    "eng3.t": "知识产权授权", "eng3.d": "候选分子及相关制备成果许可",

    "plat.eyebrow": "核心能力",
    "plat.title": "算力、数据与自动化湿实验，全链条贯通",
    "w1.t": "科研实力", "w1.a": "名科研人员", "w1.b": "篇 AI 顶会论文", "w1.c": "篇 CNS 正刊及子刊论文",
    "w2.t": "规模化训练算力", "w2.a": "张 GPU，用于长期训练与推理", "w2.b": "阶段性集中预训练，每次约两个月",
    "w3.t": "模型训练经验", "w3.p": "全基因组基座 GenSyntax-8B、微生物组多模态基座，以及 BritLLM 系列、TypewriterLM-7.24B、Qwen3-Coder 系列等大语言模型预训练。",
    "w4.t": "高质量私有科研数据", "w4.p": "长期积累的非公开科研与实验数据，经领域专家整理、标注和质控，可直接用于模型训练与独立评测。",
    "fac.badge": "湿实验平台",
    "fac.title": "深圳合成生物全链条创新平台",
    "fac.p": "依托中国科学院深圳先进技术研究院合成生物学研究所——全球首个自动化、标准化、高通量的合成生物研究公共平台。先依托大设施高通量验证，再自建关键节点、回流实验数据。",
    "fac.1": "个自动化功能岛", "fac.2": "项标准化自动工艺", "fac.3": "年实验数据产出", "fac.4": "条累计记录，汇聚 100+ 公共数据库",

    "cta.eyebrow": "创造生命科学领域的 ChatGPT 时刻",
    "cta.title": "描述所需功能，AI 设计分子，并给出可验证的制备方案。",
    "loop.1": "设计分子", "loop.2": "规划制造", "loop.3": "样品验证", "loop.4": "实验回流",
    "cta.sub": "我们与药企、科研机构及产业伙伴合作，开展分子设计、制造与筛选。",
    "cta.btn": "联系我们",
    "cta.contact": "商务合作",
    "foot.tech": "核心技术", "foot.research": "研究成果", "foot.products": "产品", "foot.contact": "联系我们", "foot.rights": "保留所有权利。"
  };

  var CHART = {
    order: { noteKey: "gs.note.order", rows: [["GenSyntax", 72, 1], ["Bacformer", 69], ["Evo 2", 68], ["NT-v2", 66], ["gLM2", 65], ["GPT-5.4", 11]] },
    func:  { noteKey: "gs.note.func",  rows: [["GenSyntax", 95, 1], ["Bacformer", 93], ["Evo 2", 91], ["NT-v2", 90], ["gLM2", 89], ["GPT-5.4", 71]] }
  };

  var EN = {};
  var nodes = document.querySelectorAll("[data-i18n]");
  nodes.forEach(function (el) { EN[el.getAttribute("data-i18n")] = el.innerHTML; });
  EN["meta.title"] = document.title;
  var metaDesc = document.querySelector('meta[name="description"]');
  EN["meta.desc"] = metaDesc.getAttribute("content");
  EN["gs.note.func"] = "Accuracy (%) on 4-way gene function annotation";

  var lang = "en";
  function t(key) { return (lang === "zh" ? ZH[key] : EN[key]) || EN[key] || ""; }

  function setLang(next, persist) {
    lang = next === "zh" ? "zh" : "en";
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    nodes.forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var v = t(k);
      if (v) el.innerHTML = v;
    });
    document.title = t("meta.title");
    metaDesc.setAttribute("content", t("meta.desc"));
    document.querySelectorAll(".lang-toggle [data-lang]").forEach(function (s) {
      s.classList.toggle("on", s.getAttribute("data-lang") === lang);
    });
    if (persist) { try { localStorage.setItem("evoseed-lang", lang); } catch (e) {} }
    renderChart(currentChart, false);
  }

  /* ================= Chart ================= */
  var currentChart = "order";
  var barsEl = document.getElementById("bars");
  var noteEl = document.getElementById("chartNote");
  var chartSeen = false;

  function renderChart(key, animate) {
    currentChart = key;
    var data = CHART[key];
    barsEl.innerHTML = data.rows.map(function (r) {
      return '<div class="bar' + (r[2] ? " us" : "") + '"><span class="nm">' + r[0] +
        '</span><span class="track"><span class="fill" data-w="' + r[1] + '"></span></span><span class="val">' + r[1] + "</span></div>";
    }).join("");
    noteEl.setAttribute("data-i18n", data.noteKey);
    noteEl.innerHTML = t(data.noteKey);
    var fills = barsEl.querySelectorAll(".fill");
    var apply = function () { fills.forEach(function (f) { f.style.width = f.getAttribute("data-w") + "%"; }); };
    if (!chartSeen) return;
    if (animate) requestAnimationFrame(function () { requestAnimationFrame(apply); });
    else { fills.forEach(function (f) { f.style.transition = "none"; }); apply(); }
  }

  document.querySelectorAll(".chart-tabs button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".chart-tabs button").forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      renderChart(b.getAttribute("data-chart"), true);
    });
  });

  /* ================= Init language ================= */
  var initial = "en";
  var qp = new URLSearchParams(location.search).get("lang");
  if (qp === "zh" || qp === "en") initial = qp;
  else { try { initial = localStorage.getItem("evoseed-lang") || "en"; } catch (e) {} }
  setLang(initial, false);

  document.getElementById("langToggle").addEventListener("click", function () {
    setLang(lang === "en" ? "zh" : "en", true);
  });

  /* ================= Nav ================= */
  var nav = document.getElementById("nav");
  var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 20); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  document.getElementById("menuBtn").addEventListener("click", function () { nav.classList.toggle("open"); });
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("open"); });
  });

  var links = {};
  document.querySelectorAll(".nav-links a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && links[e.target.id]) {
        Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); });
        links[e.target.id].classList.add("active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section[id]").forEach(function (s) { spy.observe(s); });

  /* ================= Reveal + counters ================= */
  function countUp(el) {
    var target = +el.getAttribute("data-count");
    var suffix = el.getAttribute("data-suffix") || "";
    var start = performance.now(), dur = 1400;
    (function step(now) {
      var p = Math.min(1, (now - start) / dur);
      var v = Math.round(target * (1 - Math.pow(1 - p, 3)));
      el.textContent = v.toLocaleString("en-US") + suffix;
      if (p < 1) requestAnimationFrame(step);
    })(start);
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      var c = e.target.querySelector("[data-count]");
      if (c) countUp(c);
      if (e.target.classList.contains("feature") && !chartSeen) { chartSeen = true; renderChart(currentChart, true); }
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ================= Hero: DNA helix ================= */
  var canvas = document.getElementById("helix");
  var ctx = canvas.getContext("2d");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var W, H, dpr, particles = [], running = true, t0 = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = [];
    var n = Math.round((W * H) / 22000);
    for (var i = 0; i < n; i++) {
      particles.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.4 + .3, vy: -(Math.random() * .25 + .05), a: Math.random() * .5 + .15 });
    }
  }

  var COLORS = [[94, 234, 212], [129, 140, 248], [192, 132, 252]];
  function mix(p) {
    var i = Math.min(1, Math.floor(p * 2)), f = p * 2 - i;
    var a = COLORS[i], b = COLORS[i + 1];
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
  }

  function draw(time) {
    if (!running) return;
    var tt = reduce ? 0 : (time - t0) / 1000;
    ctx.clearRect(0, 0, W, H);

    // particles
    particles.forEach(function (p) {
      if (!reduce) { p.y += p.vy; if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; } }
      ctx.fillStyle = "rgba(180,190,255," + p.a + ")";
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
    });

    // helix: runs diagonally on the right side on desktop, faint on mobile
    var mobile = W < 860;
    var cx = mobile ? W * .82 : W * .76;
    var amp = mobile ? 38 : Math.min(110, W * .075);
    var steps = 46, top = -40, bottom = H + 40;
    var tilt = mobile ? 0 : 0.18;
    for (var i = 0; i < steps; i++) {
      var p = i / (steps - 1);
      var y = top + (bottom - top) * p;
      var phase = p * Math.PI * 4.2 + tt * .7;
      var xOff = (y - H / 2) * tilt;
      var s1 = Math.sin(phase), c1 = Math.cos(phase);
      var x1 = cx + xOff + s1 * amp, x2 = cx + xOff - s1 * amp;
      var z1 = (c1 + 1) / 2, z2 = 1 - z1;
      var col = mix(p);
      var alpha = mobile ? .35 : .9;

      if (i % 2 === 0) {
        ctx.strokeStyle = "rgba(" + col.join(",") + "," + (.12 * alpha + .1 * Math.abs(c1) * alpha) + ")";
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
      }
      [[x1, z1], [x2, z2]].forEach(function (pt) {
        var r = 2 + pt[1] * 3.2;
        ctx.fillStyle = "rgba(" + col.join(",") + "," + ((.25 + pt[1] * .75) * alpha) + ")";
        ctx.shadowColor = "rgba(" + col.join(",") + ",.8)";
        ctx.shadowBlur = pt[1] * 14;
        ctx.beginPath(); ctx.arc(pt[0], y, r, 0, 6.283); ctx.fill();
      });
      ctx.shadowBlur = 0;
    }
    if (!reduce) requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", function () { resize(); if (reduce) draw(0); });
  new IntersectionObserver(function (e) {
    var vis = e[0].isIntersecting;
    if (vis && !running) { running = true; requestAnimationFrame(draw); }
    else if (!vis) running = false;
  }).observe(canvas);
  requestAnimationFrame(function (now) { t0 = now; draw(now); });
})();

(() => {
  const BASE = "Assets/Videos/";
  const CLIPS = [
    "Granola.mp4",
    "Yogurt.mp4",
    "Compote.mp4",
    "Honey.mp4",
    "Cloud.mp4",
    "Berries.mp4",
    "Crunch.mp4",
  ].map((f) => BASE + f);

  const SVG = (p) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const ICONS = [
    SVG(
      '<path d="M5 13l2.5-2.5 3 .8.6 3-2.4 2.2-3-.6z"/><path d="M12.5 9l2.6-1.8 2.8 1.2.2 3-2.6 1.6-2.8-1.3z"/><path d="M11.5 16.5l2.4-1.6 2.6 1 .2 2.7-2.4 1.4-2.6-1.1z"/><path d="M7 6.5l1.8-1.2 2 .8-.1 2-1.9 1-1.9-.8z"/>',
    ),
    SVG(
      '<path d="M3.5 12h17a8.5 7 0 0 1-17 0z"/><path d="M8 12c0-2.6 1.8-4.4 4-4.4s2.3-2.1 2-3.1c2 .8 2.6 3 1.8 4.4 1.2.6 1.8 1.8 1.8 3.1"/>',
    ),
    SVG(
      '<path d="M12 12c.8 0 1.2.8.8 1.4-.6.9-2.1.6-2.4-.5-.4-1.6 1.2-3 2.8-2.7 2.2.4 3 3 2 4.8-1.3 2.4-4.8 2.6-6.6.8-2.2-2.2-1.7-6 .8-7.6 3-2 7.4-.8 8.8 2.5"/>',
    ),
    SVG(
      '<path d="M12 3.5c3.2 4.2 5.6 7.4 5.6 10.4a5.6 5.6 0 0 1-11.2 0c0-3 2.4-6.2 5.6-10.4z"/><path d="M9.4 14.6a2.7 2.7 0 0 0 2.4 2.6"/>',
    ),
    SVG(
      '<path d="M6.5 18h11a3.8 3.8 0 0 0 .6-7.5 5.2 5.2 0 0 0-10-1.2A4.4 4.4 0 0 0 6.5 18z"/>',
    ),
    SVG(
      '<path d="M12 8c-4 0-6.5 2-6.5 5 0 3.8 3.4 7.5 6.5 7.5s6.5-3.7 6.5-7.5c0-3-2.5-5-6.5-5z"/><path d="M12 8c-1.2-1.6-3-2.2-4.4-1.8M12 8c1.2-1.6 3-2.2 4.4-1.8M12 8V4.5"/><path d="M9.5 12.5v.6M14.5 12.5v.6M12 15v.6M10 17.2v.4M14 17.2v.4"/>',
    ),
    SVG(
      '<path d="M12 3.5l1.3 4.2 4.2 1.3-4.2 1.3L12 14.5l-1.3-4.2L6.5 9l4.2-1.3z"/><path d="M4.5 19h15"/>',
    ),
  ];
  const PLAY =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>';
  const PAUSE =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>';

  const STEPS = [
    {
      bar: "01 GRANOLA",
      name: "Granola",
      spec: "House-Made Granola · 60 Grams",
      btn: "Add Granola",
      add: 1.2,
      word: "the base",
      wc: "#b07a4a",
      dot: "#c9935a",
      y: 77.1,
      pv: "Granola",
    },
    {
      bar: "02 YOGURT",
      name: "Greek Yogurt",
      spec: "Greek Yogurt · 100 Grams",
      btn: "Spoon In Yogurt",
      add: 1.4,
      word: "greek yogurt",
      wc: "#c79aa8",
      dot: "#ffffff",
      y: 66.7,
      pv: "Greek yogurt",
    },
    {
      bar: "03 COMPOTE",
      name: "Berry Compote",
      spec: "Strawberry-Raspberry Compote · 80 Grams",
      btn: "Swirl In Compote",
      add: 1.1,
      word: "berry swirl",
      wc: "#b8405f",
      dot: "#b0244a",
      y: 53.5,
      pv: "Berry compote",
    },
    {
      bar: "04 HONEY",
      name: "Honey",
      spec: "Raw Wildflower Honey · 15 Grams",
      btn: "Drizzle Honey",
      add: 0.6,
      word: "honey",
      wc: "#c99545",
      dot: "#d6a24a",
      y: 45,
      pv: "Honey",
    },
    {
      bar: "05 CLOUD",
      name: "Yogurt Cloud",
      spec: "Whipped Greek Yogurt · 100 Grams",
      btn: "Top With Yogurt",
      add: 1.2,
      word: "cloud",
      wc: "#c79aa8",
      dot: "#ffffff",
      y: 35.6,
      pv: "Yogurt cloud",
    },
    {
      bar: "06 BERRIES",
      name: "Fresh Berries",
      spec: "Raspberries + Strawberries · 30 Grams",
      btn: "Top With Berries",
      add: 0.8,
      word: "fresh berries",
      wc: "#c2405e",
      dot: "#e2557c",
      y: 28.5,
      pv: "Fresh berries",
    },
    {
      bar: "07 FINISH",
      name: "The Crunch",
      spec: "Granola Crumble + Pistachio · 8 Grams",
      btn: "Scatter Crunch",
      add: 0.7,
      word: "the crunch",
      wc: "#b9894f",
      dot: "#9aae5a",
      y: 19.4,
      pv: "The crunch",
    },
  ];
  const FILL = [83.3, 72, 61, 47.5, 42, 34, 24, 19];
  const BASE_PRICE = 3.5;
  const END_T = 4.0;
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE = matchMedia("(hover:hover) and (pointer:fine)").matches;

  const $ = (id) => document.getElementById(id);
  const body = document.body;
  const stage = $("stage");
  const vstack = $("vstack");
  const word = $("word");
  const wordInner = $("wordInner");
  const jarHit = $("jarHit");

  let state = 0;
  let busy = false;
  let auto = false;
  let serving = false;
  let finished = false;
  let skipped = false;
  let priceShown = BASE_PRICE;
  let timers = [];
  let geo = {};
  let runId = 0;
  let watchdog = null;

  const T = (fn, ms) => {
    const t = setTimeout(fn, ms);
    timers.push(t);
    return t;
  };
  const fmt = (n) => n.toFixed(2);
  const priceHTML = (n) => `<sup>$</sup>${fmt(n)}`;
  const totalFor = (s) =>
    BASE_PRICE + STEPS.slice(0, s).reduce((a, x) => a + x.add, 0);

  /* Chained local MP4 clips */
  const videos = CLIPS.map((src) => {
    const v = document.createElement("video");
    v.muted = true;
    v.playsInline = true;
    v.preload = "auto";
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.src = src;
    vstack.appendChild(v);
    return v;
  });
  videos[0].classList.add("on");

  /* Header step bars */
  $("steps").innerHTML = STEPS.map(
    (s) =>
      `<div class="step"><div class="bar"><i></i></div><div class="lab">${s.bar}</div></div>`,
  ).join("");
  const stepEls = [...document.querySelectorAll(".step")];

  /* Stepper nodes */
  $("nodes").innerHTML = STEPS.map(
    (s, i) =>
      `<div class="node" data-i="${i}"><button type="button" class="c" aria-label="${s.btn}">${ICONS[i]}</button><div class="nl">${s.name}</div></div>`,
  ).join("");
  const nodes = [...document.querySelectorAll(".node")];
  nodes.forEach((n, i) =>
    n.querySelector(".c").addEventListener("click", () => {
      if (i === state) step();
    }),
  );

  /* Jar + crown silhouette mask (1280x720) */
  (function buildMask() {
    const c = document.createElement("canvas");
    c.width = 1280;
    c.height = 720;
    const x = c.getContext("2d");
    x.fillStyle = "#fff";
    x.fillRect(0, 0, 1280, 720);
    x.globalCompositeOperation = "destination-out";
    x.filter = "blur(3px)";
    x.fillStyle = "#000";
    x.beginPath();
    x.moveTo(528, 188);
    x.lineTo(739, 188);
    x.lineTo(741, 212);
    x.bezierCurveTo(756, 222, 760, 238, 760, 256);
    x.lineTo(760, 586);
    x.quadraticCurveTo(760, 600, 744, 601);
    x.lineTo(523, 601);
    x.quadraticCurveTo(507, 600, 507, 586);
    x.lineTo(507, 256);
    x.bezierCurveTo(507, 238, 511, 222, 526, 212);
    x.closePath();
    x.fill();
    x.beginPath();
    x.ellipse(633, 170, 118, 62, 0, 0, Math.PI * 2);
    x.fill();
    const url = `url(${c.toDataURL("image/png")})`;
    const m = $("wordMask");
    m.style.webkitMaskImage = url;
    m.style.maskImage = url;
  })();

  /* Responsive stage & overlay layout */
  function layout() {
    const W = innerWidth;
    const H = innerHeight;
    const portrait = W / H < 1;
    const uPx = Math.min(0.01 * W, 0.016 * H);
    const hdrBottom = document
      .querySelector("header")
      .getBoundingClientRect().bottom;
    let SW;
    let SH;
    let SX;
    let SY;
    let mask = "none";

    if (!portrait) {
      SW = Math.max(W, (H * 16) / 9);
      SW = Math.max(SW, W / (2 * 0.4945));
      SH = (SW * 9) / 16;
      if (SH > 1.12 * H) {
        SH = 1.12 * H;
        SW = (SH * 16) / 9;
        mask =
          "linear-gradient(to right,transparent 0%,#000 7%,#000 93%,transparent 100%)";
      }
      SX = W / 2 - SW * 0.4945;
      SY = Math.max(
        (H - SH) / 2,
        Math.max(60, 0.075 * H) - 0.085 * SH,
        hdrBottom + 22 - 0.102 * SH,
      );
    } else {
      SH = Math.min(0.66 * H, 1.2 * W);
      SW = (SH * 16) / 9;
      SX = W / 2 - SW * 0.4945;
      SY = Math.max(0.47 * H - 0.57 * SH, hdrBottom + 20 - 0.102 * SH);
      mask =
        "linear-gradient(to bottom,transparent 0%,#000 10%,#000 88%,transparent 100%)";
    }

    vstack.style.webkitMaskImage = mask;
    vstack.style.maskImage = mask;
    stage.style.width = SW + "px";
    stage.style.height = SH + "px";
    document.documentElement.style.setProperty("--sw", SW + "px");

    const jarLeft = SX + 0.396 * SW;
    const cx = SX + 0.4945 * SW;
    const cy = SY + 0.57 * SH;
    const edgeMin = W < 700 ? 58 : W < 1100 || H < 500 ? 86 : 130;
    const R =
      !portrait && (H < 500 || W < 1100)
        ? Math.min(
            Math.max(SW * (0.4945 - 0.396) * 3.3, 295),
            cx - Math.max(edgeMin, (W < 700 ? 5.5 : 8) * uPx),
          )
        : Math.min(SW * (0.4945 - 0.396) * 3.3, cx - Math.max(130, 9 * uPx));

    const layersEl = $("layers");
    if (!portrait) {
      const availRight = W - (SX + (0.52 + 0.158) * SW) - 14;
      const minLt = 0.092 * SW + 46; // always clear the 350 ml scale labels
      if (availRight < 200) {
        const lw = Math.max(minLt - 8, 0.146 * SW - (200 - availRight) * 0.45);
        const lt = Math.max(minLt, lw + 8);
        const lmax = Math.max(100, W - (SX + 0.52 * SW + lt) - 10);
        layersEl.style.setProperty("--lw", lw + "px");
        layersEl.style.setProperty("--lt", lt + "px");
        layersEl.style.setProperty("--lmax", lmax + "px");
        layersEl.style.setProperty("--lwrap", "normal");
      } else {
        ["--lw", "--lt", "--lmax", "--lwrap"].forEach((k) =>
          layersEl.style.removeProperty(k),
        );
      }
    }

    geo = {
      W,
      H,
      SW,
      SH,
      SX,
      SY,
      cx,
      cy,
      R,
      uPx,
      portrait,
      jarLeft,
      hdrBottom,
    };
    applyStageTransform();

    const al = $("arcLine");
    Object.assign(al.style, {
      width: 2 * R + "px",
      height: 2 * R + "px",
      left: cx - R + "px",
      top: cy - R + "px",
    });

    placeNodes();
    placeReceipt();
  }

  function applyStageTransform() {
    const { SX, SY, SW, SH, portrait } = geo;
    if (serving) {
      const k = portrait ? 1.35 : 1.55;
      const px = 0.4945 * SW;
      const py = 0.2 * SH;
      stage.style.transform = `translate(${SX + (1 - k) * px}px,${SY + (1 - k) * py}px) scale(${k})`;
      wordInner.style.transform = `scale(${1 / k})`;
    } else {
      stage.style.transform = `translate(${SX}px,${SY}px)`;
      wordInner.style.transform = "none";
    }
  }

  function placeNodes() {
    const { cx, cy, R, uPx, portrait, W, SY, SH, jarLeft } = geo;
    const hdr = Math.max(84, 7 * uPx);
    const pGap = portrait ? Math.max(40, Math.min(9 * uPx, (W - 36) / 5)) : 0;
    let ax = 0;
    let ay = 0;

    nodes.forEach((n, i) => {
      const d = i - state;
      let x;
      let y;
      if (portrait) {
        x = W / 2 + d * pGap;
        y = SY + 0.93 * SH;
      } else {
        const r = ((155 + d * 18) * Math.PI) / 180;
        x = cx + R * Math.cos(r);
        y = cy - R * Math.sin(r);
      }
      n.style.transform = `translate(${x}px,${y}px)`;
      const hide = d < -2 || d > 3 || (!portrait && y < hdr) || finished;
      n.style.opacity = hide ? 0 : d < 0 ? 0.5 : 1;
      n.style.pointerEvents = hide ? "none" : "auto";
      n.classList.toggle("active", d === 0);
      n.classList.toggle("past", d < 0);
      const btn = n.querySelector(".c");
      btn.tabIndex = d === 0 && !finished ? 0 : -1;
      if (d === 0) {
        ax = x;
        ay = y;
      }
    });

    const card = $("cardFx");
    if (state < 7 && !finished) {
      if (portrait) {
        card.style.maxWidth = "";
        const cardTop = ay + Math.max(24, 2.2 * uPx) + 12;
        Object.assign(card.style, {
          left: "5vw",
          right: "5vw",
          top: cardTop + "px",
        });
        const limit = $("steps").getBoundingClientRect().top - 12;
        const over = card.getBoundingClientRect().height + cardTop - limit;
        if (over > 0) {
          const minRowY = SY + (state === 6 ? 0.78 : 0.82) * SH;
          const lift = Math.min(over, Math.max(0, ay - minRowY));
          nodes.forEach((n, i) => {
            const d = i - state;
            n.style.transform = `translate(${W / 2 + d * pGap}px,${ay - lift}px)`;
          });
          card.style.top = cardTop - lift + "px";
        }
      } else {
        const cardLeft = ax + Math.max(48, 4.4 * uPx) / 2 + 1.6 * uPx;
        const avail = jarLeft - cardLeft - 14;
        card.style.maxWidth = avail < 235 ? Math.max(104, avail) + "px" : "";
        Object.assign(card.style, {
          left: cardLeft + "px",
          right: "auto",
          top: ay + "px",
        });
        const cardH = card.getBoundingClientRect().height;
        const pillRect = $("pill").getBoundingClientRect();
        const cardRight = cardLeft + card.getBoundingClientRect().width;
        const topFloor =
          cardRight > pillRect.left - 8
            ? Math.max(geo.hdrBottom, pillRect.bottom)
            : geo.hdrBottom;
        const minCenterY = topFloor + cardH / 2 + 8;
        if (ay < minCenterY) card.style.top = minCenterY + "px";
      }
    }
  }

  function placeReceipt() {
    const r = $("receipt");
    if (geo.portrait) {
      r.style.left = "";
      r.style.top = "";
      r.style.removeProperty("--rwidth");
      r.style.removeProperty("--rtop");
      return;
    }
    const left = Math.max(geo.W < 640 ? 12 : 24, geo.cx - geo.R - 7 * geo.uPx);
    const maxW = Math.min(310, Math.max(180, geo.jarLeft - left - 14));
    r.style.setProperty("--rwidth", (maxW < 310 ? maxW : 310) + "px");
    r.style.left = left + "px";
    const minTop = Math.max(geo.H < 560 ? 64 : 90, geo.hdrBottom + 10);
    const idealTop = Math.max(minTop, geo.cy - 210);
    const top =
      geo.H < 580
        ? Math.max(minTop, Math.min(idealTop, geo.H - 430))
        : idealTop;
    r.style.top = top + "px";
    r.style.setProperty("--rtop", top + "px");
  }

  /* UI state updates */
  function updateUI() {
    stepEls.forEach((el, i) => {
      el.classList.toggle("done", i < state);
      el.classList.toggle("current", i === state && state < 7 && !finished);
    });
    $("counter").textContent =
      String(Math.min(state + 1, 7)).padStart(2, "0") + "/07";
    $("pill").textContent =
      state === 0
        ? "Preview · Empty Jar"
        : "Preview · After " + STEPS[state - 1].pv;
    $("mlFill").style.height = ((83.3 - FILL[state]) / 67.3) * 100 + "%";

    if (state < 7) {
      const s = STEPS[state];
      $("cTitle").textContent = s.name;
      $("cSpec").textContent = s.spec;
      $("cBtnText").textContent = s.btn;
      $("cTag").textContent = "+ $" + fmt(s.add);
      $("cardFx").classList.toggle("last", state === 6);
      jarHit.setAttribute("aria-label", s.btn);
      jarHit.tabIndex = 0;
    } else {
      jarHit.tabIndex = -1;
    }
    placeNodes();
  }

  function addLayerRow(i) {
    document
      .querySelectorAll(".layer-row.newest")
      .forEach((r) => r.classList.remove("newest"));
    const s = STEPS[i];
    const row = document.createElement("div");
    row.className = "layer-row newest";
    row.style.top = s.y + "%";
    row.innerHTML = `<div class="layer-line"></div><div class="layer-text"><div class="layer-top"><span class="dot${s.dot === "#ffffff" ? " white" : ""}" style="background:${s.dot}"></span><span class="layer-name">${s.name}</span></div><div class="layer-spec">${s.spec}</div></div>`;
    $("layers").appendChild(row);
    row.offsetWidth;
    requestAnimationFrame(() => row.classList.add("in"));
  }

  let priceRAF;
  function countPrice(to) {
    cancelAnimationFrame(priceRAF);
    const from = priceShown;
    const dur = RM ? 1 : 650;
    let t0 = null;
    const tick = (now) => {
      if (t0 === null) t0 = now;
      const t = Math.max(0, Math.min(1, (now - t0) / dur));
      const e = 1 - Math.pow(1 - t, 3);
      priceShown = from + (to - from) * e;
      $("price").innerHTML = priceHTML(priceShown);
      if (t < 1) priceRAF = requestAnimationFrame(tick);
      else priceShown = to;
    };
    priceRAF = requestAnimationFrame(tick);
  }

  function setWord(text, color, enjoy) {
    word.textContent = text;
    word.style.color = color;
    word.classList.toggle("enjoy", !!enjoy);
  }

  /* Pour step choreography */
  function step() {
    if (busy || finished || serving || state > 6) return;
    busy = true;
    ringUpdate();
    const my = ++runId;
    const my0 = state;
    const i = state;
    const s = STEPS[i];
    const clip = videos[i];
    const prev = i > 0 ? videos[i - 1] : null;

    const jumpEnd = () => {
      if (my !== runId) return;
      try {
        clip.currentTime = END_T;
      } catch (e) {}
      clip.pause();
      clip.classList.add("on");
      videos.forEach((v, j) => {
        if (j !== i) v.classList.remove("on");
      });
      runId++;
      complete(i);
    };

    clearTimeout(watchdog);
    watchdog = setTimeout(() => {
      if (my === runId && busy && state === my0) jumpEnd();
    }, 7000);

    if (videos[i + 1] && videos[i + 1].readyState < 2) videos[i + 1].load();
    if (RM) return jumpEnd();

    setWord(s.word, s.wc);
    body.classList.add("pour");
    ringUpdate();
    word.classList.add("show");

    T(() => {
      if (my !== runId) return;
      clip.playbackRate = 1.6;
      try {
        clip.currentTime = 0;
      } catch (e) {}
      if (prev) {
        clip.classList.add("xfade");
        clip.style.zIndex = 2;
        prev.style.zIndex = 1;
        requestAnimationFrame(() => clip.classList.add("on"));
        T(() => {
          prev.classList.remove("on");
          clip.classList.remove("xfade");
          clip.style.zIndex = "";
          prev.style.zIndex = "";
        }, 360);
      } else {
        clip.classList.add("on");
      }

      const p = clip.play();
      if (p && p.catch) p.catch(() => jumpEnd());

      let done = false;
      const check = () => {
        if (done) return;
        if (my !== runId) {
          done = true;
          return;
        }
        if (clip.currentTime >= END_T || clip.ended) {
          done = true;
          clip.pause();
          runId++;
          if (clip.currentTime > END_T) {
            try {
              clip.currentTime = END_T;
            } catch (e) {}
          }
          complete(i);
          return;
        }
        if ("requestVideoFrameCallback" in clip)
          clip.requestVideoFrameCallback(check);
        else requestAnimationFrame(check);
      };
      if ("requestVideoFrameCallback" in clip)
        clip.requestVideoFrameCallback(check);
      requestAnimationFrame(function raf() {
        if (!done) {
          check();
          if (!done) requestAnimationFrame(raf);
        }
      });
    }, 260);
  }

  function complete(i) {
    clearTimeout(watchdog);
    state = i + 1;
    word.classList.remove("show");
    addLayerRow(i);
    updateUI();
    countPrice(totalFor(state));

    if (state === 7) {
      finished = true;
      hideArc();
      T(() => body.classList.remove("pour"), RM ? 0 : 180);
      T(showReceipt, RM ? 0 : 430);
      return;
    }

    T(
      () => {
        body.classList.remove("pour");
        ringUpdate();
        T(
          () => {
            busy = false;
            ringUpdate();
            if (auto) T(step, 700);
          },
          RM ? 0 : 650,
        );
      },
      RM ? 0 : 180,
    );
  }

  function hideArc() {
    $("arcFx").classList.add("hidden-fx");
    $("cardFx").classList.add("hidden-fx");
    placeNodes();
  }

  function finishNoCrunch() {
    if (busy || state !== 6) return;
    busy = true;
    finished = true;
    skipped = true;
    jarHit.tabIndex = -1;
    stepEls[6].classList.remove("current");
    hideArc();
    T(showReceipt, RM ? 0 : 250);
  }

  function showReceipt() {
    setAuto(false);
    const n = skipped ? 6 : 7;
    const total = totalFor(n);
    $("rlist").innerHTML =
      `<div class="rrow"><span>Mason Jar</span><span class="m">350 ML</span></div><div class="rrow"><span>Base</span><span>$${fmt(BASE_PRICE)}</span></div>` +
      STEPS.slice(0, n)
        .map(
          (s) =>
            `<div class="rrow"><span>${s.name}</span><span>+ $${fmt(s.add)}</span></div>`,
        )
        .join("");
    $("rtotal").innerHTML = priceHTML(total);
    const r = $("receipt");
    r.classList.remove("serving");
    r.style.height = "";
    placeReceipt();
    r.classList.add("show");
    body.classList.add("receipt-on");
    busy = false;
  }

  function placeOrder() {
    if (serving) return;
    const r = $("receipt");
    const h0 = r.offsetHeight;
    const cs = getComputedStyle(r);
    r.style.height = h0 + "px";
    r.classList.add("serving");
    const h1 =
      $("paneServe").scrollHeight +
      parseFloat(cs.paddingTop) +
      parseFloat(cs.paddingBottom);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        r.style.height = h1 + "px";
      }),
    );

    setWord("enjoy", "#c47a90", true);
    word.classList.add("show");
    $("layers").classList.add("hidden-fx");
    $("scaleFx").classList.add("hidden-fx");
    $("pillFx").classList.add("hidden-fx");

    T(() => {
      serving = true;
      stage.style.transition = "transform 1.6s cubic-bezier(.65,0,.25,1)";
      wordInner.classList.add("push");
      applyStageTransform();
    }, 350);
  }

  function reset() {
    timers.forEach(clearTimeout);
    timers = [];
    runId++;
    clearTimeout(watchdog);
    body.classList.remove("receipt-on", "pour");
    busy = false;
    finished = false;
    skipped = false;
    const wasServing = serving;
    serving = false;
    stage.style.transition = wasServing ? "transform 1.1s var(--ease)" : "";
    wordInner.classList.remove("push");
    applyStageTransform();

    const r = $("receipt");
    r.classList.remove("show");
    T(() => {
      r.classList.remove("serving");
      r.style.height = "";
    }, 600);
    word.classList.remove("show");

    ["arcFx", "cardFx", "layers", "scaleFx", "pillFx"].forEach((id) =>
      $(id).classList.remove("hidden-fx"),
    );
    $("layers").innerHTML = "";
    videos.forEach((v) => {
      v.pause();
      v.classList.remove("on", "xfade");
      v.style.zIndex = "";
    });
    try {
      videos[0].currentTime = 0;
    } catch (e) {}
    videos[0].classList.add("on");

    state = 0;
    updateUI();
    countPrice(BASE_PRICE);
    ringUpdate();
  }

  /* Autoplay & controls */
  function setAuto(on) {
    auto = on;
    const p = $("play");
    p.innerHTML = on ? PAUSE : PLAY;
    p.setAttribute("aria-label", on ? "Pause autoplay" : "Autoplay");
  }

  $("play").addEventListener("click", () => {
    if (finished || serving) {
      reset();
      setAuto(true);
      T(step, 1200);
      return;
    }
    setAuto(!auto);
    if (auto && !busy) step();
  });
  $("reset").addEventListener("click", () => {
    setAuto(false);
    reset();
  });
  $("cBtn").addEventListener("click", step);
  jarHit.addEventListener("click", step);
  jarHit.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      step();
    }
  });
  $("skip").addEventListener("click", () => {
    setAuto(false);
    finishNoCrunch();
  });
  $("order").addEventListener("click", placeOrder);
  $("another").addEventListener("click", () => {
    setAuto(false);
    reset();
  });

  /* Follower cursor ring */
  const ring = $("ring");
  let mx = innerWidth / 2;
  let my = innerHeight / 2;
  let rx = mx;
  let ry = my;
  let overJar = false;
  let ringSeen = false;

  if (FINE) {
    addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!ringSeen) {
        ringSeen = true;
        rx = mx;
        ry = my;
        ring.classList.add("vis");
      }
    });
    jarHit.addEventListener("mouseenter", () => {
      overJar = true;
      ringUpdate();
    });
    jarHit.addEventListener("mouseleave", () => {
      overJar = false;
      ringUpdate();
    });
    (function loop() {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      requestAnimationFrame(loop);
    })();
  } else {
    ring.remove();
  }

  function ringUpdate() {
    if (!FINE) return;
    const on =
      overJar &&
      state < 7 &&
      !busy &&
      !finished &&
      !body.classList.contains("pour");
    ring.classList.toggle("big", on);
    ring.style.backgroundColor = on
      ? STEPS[state].dot === "#ffffff"
        ? "#fbf3f5"
        : STEPS[state].dot
      : "transparent";
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && auto) setAuto(false);
  });

  /* Init */
  $("price").innerHTML = priceHTML(BASE_PRICE);
  setAuto(false);
  document.querySelector(".arc-layer").classList.add("notrans");
  layout();
  updateUI();
  requestAnimationFrame(() =>
    requestAnimationFrame(() =>
      document.querySelector(".arc-layer").classList.remove("notrans"),
    ),
  );

  let rzRAF;
  const onResize = () => {
    cancelAnimationFrame(rzRAF);
    rzRAF = requestAnimationFrame(() => {
      const a = document.querySelector(".arc-layer");
      a.classList.add("notrans");
      stage.style.transition = "";
      layout();
      requestAnimationFrame(() => a.classList.remove("notrans"));
    });
  };
  addEventListener("resize", onResize);
  addEventListener("orientationchange", onResize);
  if (window.visualViewport)
    visualViewport.addEventListener("resize", onResize);

  let revealed = false;
  const reveal = () => {
    if (revealed) return;
    revealed = true;
    body.classList.add("loaded");
    setTimeout(() => body.classList.add("ready"), 1700);
  };
  const v0 = videos[0];
  const park = () => {
    try {
      v0.currentTime = 0;
    } catch (e) {}
    v0.pause();
    reveal();
  };
  if (v0.readyState >= 2) park();
  else v0.addEventListener("loadeddata", park, { once: true });
  setTimeout(reveal, 1500);
})();

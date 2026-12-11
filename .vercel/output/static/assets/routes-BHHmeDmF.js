import{n as e,r as t,t as n}from"./index-B8I9fuEp.js";var r=t(e()),i=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Clockbridge</title>
<!--
  Clockbridge — tell the time in English.

  Modes
    Explore: drag the hour and minute hands. The English phrase updates
    immediately. Hands snap to 5-minute marks unless 1-minute mode is on.
    Hear it (speech), show/hide digital, and +5 / −5 (plus hours).
    Learn: eight short lessons, in English or in Russian (EN / RU).
    Same clocks, one check each. After every quiz or set-clock answer,
    a note explains the phrase in the language you picked.
    Theme: the moon / sun button switches light and dark.
    Quiz: the main game. A phrase is shown (or, on Expert, a digital time
    or a phrase to match to digits). Pick the right clock or answer.
    A cat walks a bridge — one plank per round. Three lives. A miss
    highlights the correct clock and costs a life. The run ends only at
    0 lives, or after the last round.
    Set clock: read a phrase, move the hands, then check.

  Random 20
    The pool is every unique time for the level and the past/to filter.
    Medium + all times is 12 hours × 12 five-minute marks = 144.
    Easy is o’clock, quarter past, half past, quarter to (48).
    Hard and Expert are every minute (720). Past / To drop the other side.
    Each new game Fisher–Yates shuffles that whole pool and keeps the
    first 20 (or the whole pool if it is smaller than 20 — no repeats).
    Those 20 are then reordered so neighbours differ in hour and in
    past/to. Nothing is a fixed list. Play again draws again.
-->
<style>
  :root {
    --bg: #f3ecdf;
    --bg-2: #fffaf3;
    --ink: #1c2830;
    --muted: #44555f;
    --line: #e3d4bc;
    --terra: #c6532d;
    --terra-ink: #fff7f2;
    --green: #1f7a4d;
    --green-soft: #e5f6ec;
    --red: #a33b32;
    --red-soft: #fdeceb;
    --gold: #e0a106;
    --terra-soft: #fff1e8;
    --shadow: 0 10px 28px rgba(48, 32, 16, 0.08);
    --glow-a: #ffe7c4;
    --glow-b: #d7efe8;
    --tab-bg: rgba(255, 250, 243, 0.72);
    --radius: 18px;
    --sans: "Avenir Next", "Segoe UI", "Gill Sans", "Trebuchet MS", sans-serif;
    --display: "Iowan Old Style", Palatino, "Palatino Linotype", Georgia, serif;
    color-scheme: light;
  }

  html[data-theme="dark"] {
    --bg: #12171b;
    --bg-2: #1c242b;
    --ink: #f6f1e8;
    --muted: #b7c2c9;
    --line: #3d4a54;
    --terra: #e4845c;
    --terra-ink: #1c110e;
    --green: #8ed4ad;
    --green-soft: #173328;
    --red: #f0a8a2;
    --red-soft: #3c2422;
    --gold: #f0c14a;
    --terra-soft: #3a261e;
    --shadow: 0 10px 28px rgba(0, 0, 0, 0.4);
    --glow-a: #3a2a22;
    --glow-b: #16302c;
    --tab-bg: rgba(28, 36, 43, 0.92);
    color-scheme: dark;
  }

  * { box-sizing: border-box; }
  html, body { height: 100%; }
  body {
    margin: 0;
    color: var(--ink);
    background:
      radial-gradient(900px 420px at 0% -10%, var(--glow-a) 0%, transparent 55%),
      radial-gradient(700px 380px at 100% 0%, var(--glow-b) 0%, transparent 50%),
      var(--bg);
    font-family: var(--sans);
    font-size: 16px;
    line-height: 1.45;
    -webkit-font-smoothing: antialiased;
  }
  button, input { font: inherit; color: inherit; }
  button { cursor: pointer; }
  button:disabled { cursor: default; opacity: 0.5; }
  :focus-visible {
    outline: 3px solid var(--ink);
    outline-offset: 2px;
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  .app {
    max-width: 1040px;
    margin: 0 auto;
    padding: 12px 14px calc(18px + env(safe-area-inset-bottom));
  }

  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .brand { display: flex; align-items: center; gap: 10px; min-width: 0; }
  .logo-mark { width: 36px; height: 36px; flex: none; }
  .word {
    margin: 0;
    font-family: var(--display);
    font-size: 1.35rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1;
  }
  .tag { margin: 2px 0 0; color: var(--muted); font-size: 0.82rem; font-weight: 700; }
  .top-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; justify-content: flex-end; }
  .best { margin: 0; font-weight: 800; font-variant-numeric: tabular-nums; font-size: 0.92rem; }
  .lang-switch {
    display: flex;
    border: 2px solid var(--line);
    border-radius: 999px;
    overflow: hidden;
    background: var(--bg-2);
  }
  .lang-switch button {
    min-height: 44px;
    min-width: 44px;
    padding: 0 10px;
    border: 0;
    background: transparent;
    font-weight: 800;
    letter-spacing: 0.04em;
  }
  .lang-switch button.on { background: var(--ink); color: var(--bg-2); }
  .icon-btn {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 2px solid var(--line);
    background: var(--bg-2);
    display: grid;
    place-items: center;
    color: var(--ink);
  }
  .icon-btn[aria-pressed="true"] { background: var(--ink); color: var(--bg-2); border-color: var(--ink); }

  .tabs {
    display: flex;
    gap: 6px;
    margin: 12px 0;
    padding: 4px;
    background: var(--tab-bg);
    border: 1px solid var(--line);
    border-radius: 999px;
    overflow-x: auto;
  }
  .tab {
    flex: 1 0 auto;
    min-height: 44px;
    border: 0;
    border-radius: 999px;
    background: transparent;
    font-weight: 800;
    font-size: 0.92rem;
    padding: 0 12px;
    white-space: nowrap;
  }
  .tab[aria-selected="true"] { background: var(--ink); color: var(--bg-2); }

  .phrase {
    margin: 0;
    font-family: var(--display);
    font-weight: 700;
    font-size: clamp(1.7rem, 4.4vw, 2.7rem);
    line-height: 1.12;
    letter-spacing: -0.02em;
    text-wrap: balance;
  }
  .its, .lead, .note, .blurb, .tip, .keys, .bestline { margin: 0; }
  .its { color: var(--muted); font-size: 1.05rem; }
  .lead { font-size: 1.02rem; }
  .note, .blurb, .tip, .keys, .bestline { color: var(--muted); font-size: 0.92rem; }
  .eyebrow {
    margin: 0 0 4px;
    font-size: 0.75rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--terra);
  }
  .digital-read, .peek-digital {
    margin: 8px 0 0;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    font-size: 1.4rem;
    letter-spacing: 0.04em;
  }
  .digital-hero {
    margin: 0;
    display: inline-block;
    background: #142028;
    color: #d7f7cb;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    font-size: clamp(2.2rem, 7vw, 3.4rem);
    letter-spacing: 0.04em;
    padding: 6px 16px 8px;
    border-radius: 16px;
  }

  .setup-grid { display: grid; gap: 16px; }
  .setup-copy { display: grid; gap: 8px; align-content: start; }
  .panel {
    background: var(--bg-2);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    padding: 14px;
    display: grid;
    gap: 10px;
  }
  .field { display: grid; gap: 6px; }
  .field-label { font-size: 0.75rem; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); }
  .chips { display: flex; flex-wrap: wrap; gap: 8px; }
  .chip, .btn {
    min-height: 44px;
    border-radius: 999px;
    border: 2px solid var(--line);
    background: var(--bg-2);
    font-weight: 800;
    padding: 8px 14px;
  }
  .chip.on, .btn.on, .seg .btn.on {
    background: var(--ink);
    color: var(--bg-2);
    border-color: var(--ink);
  }
  .btn.primary {
    background: var(--terra);
    border-color: var(--terra);
    color: var(--terra-ink);
  }
  .btn.xl { min-height: 52px; padding: 0 22px; font-size: 1.05rem; }
  .check {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 800;
    min-height: 44px;
  }
  .check input { width: 1.15rem; height: 1.15rem; accent-color: var(--terra); }

  .explore, .end, .prompt { display: grid; gap: 8px; justify-items: center; text-align: center; }
  .prompt { margin-bottom: 8px; }
  .clock-wrap { width: min(320px, 78vw); margin: 4px auto; }
  .tip { text-align: center; }

  .stepper, .row { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; width: 100%; }
  .stepper .btn { min-width: 64px; }

  .seg { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
  .faces {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
  }
  .face-btn {
    display: grid;
    gap: 4px;
    justify-items: center;
    min-height: 44px;
    padding: 8px 4px 6px;
    border-radius: 14px;
    border: 2px solid var(--line);
    background: var(--bg-2);
    font-weight: 800;
    font-size: 0.72rem;
  }
  .face-btn.on { border-color: var(--ink); box-shadow: inset 0 0 0 1px var(--ink); }
  .face-btn .clock { width: 100%; max-width: 88px; }

  .hud {
    display: grid;
    grid-template-columns: auto 1fr auto auto;
    gap: 8px;
    align-items: center;
  }
  .round, .score, .streak { margin: 0; font-weight: 800; font-variant-numeric: tabular-nums; }
  .round { text-align: center; }
  .score { position: relative; text-align: right; }
  .streak { color: var(--terra); min-width: 4.5rem; text-align: right; font-size: 0.85rem; }
  .float {
    position: absolute;
    right: 0;
    top: -0.2rem;
    color: var(--green);
    font-size: 0.85rem;
    animation: floatup 0.8s ease forwards;
    pointer-events: none;
  }
  .hearts { display: flex; gap: 2px; }
  .heart { width: 22px; height: 22px; }
  .heart path { fill: transparent; stroke: var(--red); stroke-width: 1.6; }
  .heart.on path { fill: var(--red); }

  .bridge { position: relative; height: 92px; margin: 6px 0 10px; }
  .water {
    position: absolute;
    left: 0; right: 0; top: 40px;
    height: 46px;
    border-radius: 16px;
    background: linear-gradient(180deg, #b7e0ea, #3d8ea3);
    overflow: hidden;
  }
  .water::after {
    content: "";
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(90deg, transparent 0 14px, rgba(255, 255, 255, 0.28) 14px 24px);
    animation: drift 8s linear infinite;
  }
  .rail {
    position: absolute;
    left: 6px; right: 6px; top: 48px;
    height: 26px;
    z-index: 1;
    display: flex;
    gap: 2px;
    padding: 4px;
    border-radius: 8px;
    background: #8d5a32;
    box-shadow: inset 0 2px 0 #c48955, 0 3px 0 #5c3a1e;
  }
  .plank {
    flex: 1;
    border-radius: 2px;
    background: #e6c088;
    box-shadow: inset 0 -2px 0 rgba(80, 40, 10, 0.25);
  }
  .plank.ok { background: #7dcaa0; }
  .plank.bad { background: #e7a19a; }
  .plank.now { box-shadow: inset 0 0 0 2px var(--ink); }
  .cat {
    position: absolute;
    top: 0;
    width: 64px;
    height: 50px;
    z-index: 2;
    transition: left 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  .cat-svg { width: 64px; height: 50px; display: block; }
  .cat.hop { animation: hop 0.5s ease; }
  .cat.shake { animation: shake 0.45s ease; }
  .cat.slip { animation: slip 0.7s ease forwards; }

  .choices, .phrase-grid, .digi-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    width: 100%;
  }
  .choices.wide { grid-template-columns: 1fr 1fr; }
  .choice {
    position: relative;
    border: 3px solid transparent;
    background: var(--bg-2);
    border-radius: 16px;
    box-shadow: var(--shadow);
    padding: 18px 8px 8px;
    min-height: 44px;
    text-align: center;
  }
  .choice .clock { width: min(100%, 220px); margin: 0 auto; }
  .idx {
    position: absolute;
    top: 6px;
    left: 8px;
    font-size: 0.78rem;
    font-weight: 800;
    color: var(--muted);
  }
  .phrase-choice {
    font-family: var(--display);
    font-size: clamp(1.05rem, 2.4vw, 1.35rem);
    text-align: left;
    padding: 12px 14px 12px 32px;
    line-height: 1.25;
  }
  .lcd {
    background: #142028;
    color: #d7f7cb;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    font-size: clamp(1.5rem, 4vw, 2.1rem);
    letter-spacing: 0.04em;
    min-height: 84px;
    padding-top: 22px;
  }
  .choice.correct { border-color: var(--green); background: var(--green-soft); }
  .lcd.correct { background: #142028; border-color: #7dcaa0; }
  .choice.wrong { border-color: var(--red); background: var(--red-soft); animation: shake 0.4s ease; }
  .lcd.wrong { background: #142028; }
  .choice.dim { opacity: 0.45; }
  .choices.locked { pointer-events: none; }

  .feedback {
    margin: 10px 0 0;
    text-align: center;
    font-weight: 800;
  }
  .feedback.good { color: var(--green); }
  .feedback.bad { color: var(--red); }
  .ribbon { margin: 0 0 6px; text-align: center; color: var(--green); font-weight: 800; }

  .end { gap: 8px; padding-bottom: 8px; }
  .score-big {
    margin: 0;
    font-family: var(--display);
    font-size: clamp(2.4rem, 6vw, 3.4rem);
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    line-height: 1;
  }
  .stars { display: flex; gap: 6px; }
  .star { width: 42px; height: 42px; }
  .star path { fill: transparent; stroke: var(--gold); stroke-width: 1.4; }
  .star.on path { fill: var(--gold); }
  .star.on { animation: pop 0.35s ease both; }

  .gloss {
    margin: 4px 0 0;
    text-align: center;
    font-size: 0.95rem;
  }
  .lesson { display: grid; gap: 12px; min-width: 0; }
  .lesson-head { display: grid; gap: 6px; }
  .lesson-title {
    margin: 0;
    font-family: var(--display);
    font-weight: 700;
    font-size: clamp(1.45rem, 3.6vw, 2.05rem);
    line-height: 1.15;
    letter-spacing: -0.02em;
    text-wrap: balance;
  }
  .rule {
    margin: 0;
    padding: 10px 12px;
    border-left: 3px solid var(--terra);
    background: var(--terra-soft);
    border-radius: 0 12px 12px 0;
    font-weight: 800;
  }
  .pips { display: flex; flex-wrap: wrap; gap: 2px; }
  .pip {
    min-width: 36px;
    min-height: 44px;
    padding: 0 4px;
    border: 0;
    border-radius: 999px;
    background: transparent;
    color: var(--muted);
    font-weight: 800;
    font-variant-numeric: tabular-nums;
  }
  .pip.on { background: var(--ink); color: var(--bg-2); }
  .examples {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  }
  .example {
    background: var(--bg-2);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    padding: 10px 10px 12px;
    display: grid;
    justify-items: center;
    align-content: start;
    gap: 4px;
    text-align: center;
  }
  .example .clock { width: min(148px, 46vw); }
  .example .digital-read { margin: 0; font-size: 1.05rem; }
  .en-phrase {
    margin: 0;
    font-family: var(--display);
    font-weight: 700;
    font-size: 1.12rem;
    line-height: 1.2;
  }
  .ru-gloss { margin: 0; color: var(--muted); font-size: 0.92rem; }
  .example-hint { margin: 0; color: var(--muted); font-size: 0.82rem; }
  .ladder {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    min-width: 0;
    max-width: 100%;
    padding-bottom: 2px;
  }
  .ladder-btn {
    flex: none;
    min-height: 44px;
    border-radius: 999px;
    border: 2px solid var(--line);
    background: var(--bg-2);
    font-weight: 800;
    font-size: 0.82rem;
    padding: 8px 12px;
  }
  .ask { display: grid; gap: 8px; }
  .check-q { margin: 0; font-weight: 800; }
  .ask-opt {
    text-align: left;
    border-radius: 14px;
    min-height: 48px;
    border: 2px solid var(--line);
    background: var(--bg-2);
    font-weight: 800;
    padding: 10px 14px;
  }
  .ask-opt.good { border-color: var(--green); background: var(--green-soft); }
  .ask-opt.bad { border-color: var(--red); background: var(--red-soft); }
  .why { margin: 0; font-weight: 700; }
  .why.good { color: var(--green); }
  .why.bad { color: var(--red); }
  .lesson-nav { display: flex; gap: 8px; }
  .lesson-nav .btn { flex: 1; }

  .help { margin-top: 16px; color: var(--muted); }
  .help summary { font-weight: 800; cursor: pointer; min-height: 44px; display: flex; align-items: center; color: var(--ink); }
  .help-body { display: grid; gap: 8px; padding-bottom: 8px; }
  .help-body p { margin: 0; }
  kbd {
    font-family: var(--sans);
    font-weight: 800;
    font-size: 0.75rem;
    border: 1px solid var(--line);
    border-bottom-width: 2px;
    border-radius: 6px;
    padding: 0 5px;
    background: var(--bg-2);
    color: var(--ink);
  }

  .clock { width: 100%; height: auto; display: block; touch-action: none; user-select: none; }
  .clock.interactive { cursor: grab; }
  .clock.animate .hand { transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1); }
  .num {
    font-family: var(--sans);
    font-weight: 800;
    text-anchor: middle;
    dominant-baseline: central;
  }
  .hand line { stroke-linecap: round; }
  .clock.school .bezel { fill: #2a333b; }
  .clock.school .face { fill: #fffaf3; }
  .clock.school .num { fill: #1c2830; stroke: none; }
  .clock.school .tick, .clock.school .hline, .clock.school .mline { stroke: #1c2830; }
  .clock.school .dot { fill: #1c2830; }
  .clock.school .pin { fill: #c6532d; }
  .clock.school .pin-dot { fill: #fffaf3; }
  .clock.sunny .bezel { fill: #e07a3d; }
  .clock.sunny .face { fill: #ffe7a8; }
  .clock.sunny .ring { stroke: #fffaf3; }
  .clock.sunny .num { fill: #7a3014; stroke: none; }
  .clock.sunny .tick, .clock.sunny .hline, .clock.sunny .mline { stroke: #7a3014; }
  .clock.sunny .dot { fill: #e07a3d; }
  .clock.sunny .pin { fill: #fffaf3; }
  .clock.sunny .pin-dot { fill: #c6532d; }
  .clock.night .bezel { fill: #0e1622; }
  .clock.night .face { fill: #1a2940; }
  .clock.night .num { fill: #f6e7b4; stroke: none; }
  .clock.night .tick, .clock.night .hline, .clock.night .mline { stroke: #f3d78a; }
  .clock.night .dot { fill: #f3d78a; }
  .clock.night .pin { fill: #c6532d; }
  .clock.night .pin-dot { fill: #f6e7b4; }
  .clock.station .bezel { fill: #1f6b56; }
  .clock.station .face { fill: #e7f6f1; }
  .clock.station .num { fill: #143d32; stroke: none; }
  .clock.station .tick, .clock.station .hline, .clock.station .mline { stroke: #143d32; }
  .clock.station .dot { fill: #143d32; }
  .clock.station .pin { fill: #f4fbf8; }
  .clock.station .pin-dot { fill: #c6532d; }
  .ring { fill: none; }

  @media (min-width: 800px) {
    .app { padding: 20px 24px 32px; }
    .setup-grid { grid-template-columns: 1.05fr 0.95fr; align-items: start; }
    .choices.wide { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .choice .clock { max-width: 200px; }
  }
  @media (max-width: 720px) {
    .btn.xl { width: 100%; }
    .tab { font-size: 0.78rem; padding: 0 8px; }
    .hud { grid-template-columns: auto 1fr auto; }
    .top .best { display: none; }
    .streak { grid-column: 1 / -1; text-align: left; min-height: 0; }
    .streak:empty { display: none; }
  }
  @media (hover: hover) {
    .btn:hover:not(:disabled), .chip:hover, .tab:hover, .face-btn:hover, .ladder-btn:hover, .pip:hover { transform: translateY(-1px); }
    .choice:hover:not(:disabled) { transform: translateY(-2px); }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation: none !important;
      transition: none !important;
    }
  }
  @keyframes drift { to { transform: translateX(-48px); } }
  @keyframes hop {
    0% { transform: translateY(0); }
    40% { transform: translateY(-10px); }
    100% { transform: translateY(0); }
  }
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }
  @keyframes slip {
    to { transform: translateY(26px) rotate(16deg); opacity: 0.75; }
  }
  @keyframes pop {
    from { transform: scale(0.4); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
  }
  @keyframes floatup {
    from { transform: translateY(6px); opacity: 0; }
    30% { opacity: 1; }
    to { transform: translateY(-16px); opacity: 0; }
  }
</style>
</head>
<body>
<div id="app"></div>
<div id="live" class="sr-only" aria-live="polite"></div>
<script>
(function () {
  "use strict";

  var APOS = "\\u2019";
  var KEY = "clockbridge-v1";
  var GOAL = 20;
  var HOUR_NAMES = ["twelve", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven"];
  var ONES = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  var LEVELS = [
    { id: "easy", name: "Easy", blurb: "O\\u2019clock, quarter past, half past, and quarter to." },
    { id: "medium", name: "Medium", blurb: "Every five minutes \\u2014 past, half, and to." },
    { id: "hard", name: "Hard", blurb: "Any exact minute." },
    { id: "expert", name: "Expert", blurb: "Phrases, analog clocks, and digital times." }
  ];
  var SIDE_OPTS = [
    { id: "all", name: "All times" },
    { id: "past", name: "Past only" },
    { id: "to", name: "To only" }
  ];
  var FACE_LIST = [
    { id: "school", name: "School" },
    { id: "sunny", name: "Sunny" },
    { id: "night", name: "Night" },
    { id: "station", name: "Station" }
  ];

  var timer = 0;
  var drag = null;
  var audioCtx = null;
  var lastAnnounce = "";

  function loadSave() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return { best: {}, settings: null };
      var data = JSON.parse(raw);
      return {
        best: data && data.best && typeof data.best === "object" ? data.best : {},
        settings: data && data.settings ? data.settings : null
      };
    } catch (err) {
      return { best: {}, settings: null };
    }
  }

  var saved = loadSave();
  var settings = saved.settings || {};
  var state = {
    mode: "quiz",
    difficulty: LEVELS.some(function (l) { return l.id === settings.difficulty; }) ? settings.difficulty : "medium",
    side: SIDE_OPTS.some(function (s) { return s.id === settings.side; }) ? settings.side : "all",
    hear: settings.hear !== false,
    muted: !!settings.muted,
    face: FACE_LIST.some(function (f) { return f.id === settings.face; }) ? settings.face : "school",
    snap: settings.snap === 1 ? 1 : 5,
    showDigital: !!settings.showDigital,
    lang: settings.lang === "ru" ? "ru" : "en",
    theme: settings.theme === "dark" ? "dark" : "light",
    time: { h: 10, m: 10 },
    lesson: 0,
    lessonPick: null,
    game: null
  };

  function currentSettings() {
    return {
      difficulty: state.difficulty,
      side: state.side,
      hear: state.hear,
      muted: state.muted,
      face: state.face,
      snap: state.snap,
      showDigital: state.showDigital,
      lang: state.lang,
      theme: state.theme
    };
  }

  function persist(bestOverride) {
    var data = loadSave();
    try {
      localStorage.setItem(KEY, JSON.stringify({
        version: 1,
        best: bestOverride || data.best,
        settings: currentSettings()
      }));
    } catch (err) { /* private mode / quota */ }
  }

  function saveSettings() { persist(null); }

  function recordScore(kind, difficulty, side, score) {
    var data = loadSave();
    var k = kind + "|" + difficulty + "|" + side;
    var prev = Number(data.best[k]) || 0;
    var isBest = score > prev;
    if (isBest) data.best[k] = score;
    persist(data.best);
    return { best: Math.max(prev, score), isBest: isBest };
  }

  function bestFor(kind) {
    var data = loadSave();
    return Number(data.best[kind + "|" + state.difficulty + "|" + state.side]) || 0;
  }

  function hourName(h) { return HOUR_NAMES[h % 12]; }
  function nextHourName(h) { return HOUR_NAMES[(h % 12 + 1) % 12]; }

  function numWord(n) {
    if (n < 20) return ONES[n];
    var tens = Math.floor(n / 10) === 2 ? "twenty" : "thirty";
    var ones = n % 10;
    return ones ? tens + "-" + ONES[ones] : tens;
  }

  function phraseBare(h, m) {
    var H = hourName(h);
    var N = nextHourName(h);
    if (m === 0) return H + " o" + APOS + "clock";
    if (m === 15) return "quarter past " + H;
    if (m === 30) return "half past " + H;
    if (m === 45) return "quarter to " + N;
    if (m === 5) return "five past " + H;
    if (m === 10) return "ten past " + H;
    if (m === 20) return "twenty past " + H;
    if (m === 25) return "twenty-five past " + H;
    if (m === 35) return "twenty-five to " + N;
    if (m === 40) return "twenty to " + N;
    if (m === 50) return "ten to " + N;
    if (m === 55) return "five to " + N;
    if (m < 30) {
      return numWord(m) + (m === 1 ? " minute" : " minutes") + " past " + H;
    }
    var left = 60 - m;
    return numWord(left) + (left === 1 ? " minute" : " minutes") + " to " + N;
  }

  function spokenFrom(h, m) {
    return ("It's " + phraseBare(h, m) + ".").replaceAll(APOS, "'");
  }

  function digitalSpoken(h, m) {
    var hour = hourName(h);
    if (m === 0) return hour + " o'clock";
    if (m < 10) return hour + " oh " + numWord(m);
    return hour + " " + numWord(m);
  }

  function formatDigital(h, m) {
    return h + ":" + String(m).padStart(2, "0");
  }

  var ORD_GEN = ["двенадцатого", "первого", "второго", "третьего", "четвёртого", "пятого", "шестого", "седьмого", "восьмого", "девятого", "десятого", "одиннадцатого"];
  var NEXT_NOM = ["час", "два", "три", "четыре", "пять", "шесть", "семь", "восемь", "девять", "десять", "одиннадцать", "двенадцать"];

  function nextOrd(h) { return ORD_GEN[(h % 12 + 1) % 12]; }
  function nextNom(h) { return NEXT_NOM[h % 12]; }

  function oclockRu(h) {
    var hr = h % 12;
    if (hr === 0) return "двенадцать часов ровно";
    if (hr === 1) return "час ровно";
    var nom = ["", "", "два", "три", "четыре", "пять", "шесть", "семь", "восемь", "девять", "десять", "одиннадцать"];
    if (hr >= 2 && hr <= 4) return nom[hr] + " часа ровно";
    return nom[hr] + " часов ровно";
  }

  function minuteTail(n) {
    var n10 = n % 10;
    var n100 = n % 100;
    if (n10 === 1 && n100 !== 11) return "минута";
    if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return "минуты";
    return "минут";
  }

  function afterRu(m) {
    if (m === 1) return "одна минута";
    if (m === 21) return "двадцать одна минута";
    if (m === 2) return "две минуты";
    if (m === 3) return "три минуты";
    if (m === 4) return "четыре минуты";
    if (m === 22) return "двадцать две минуты";
    if (m === 23) return "двадцать три минуты";
    if (m === 24) return "двадцать четыре минуты";
    return m + " " + minuteTail(m);
  }

  function toRu(left) {
    if (left === 15) return "без четверти";
    if (left === 1) return "без одной минуты";
    if (left === 21) return "без двадцати одной минуты";
    if (left === 5) return "без пяти";
    if (left === 10) return "без десяти";
    if (left === 20) return "без двадцати";
    if (left === 25) return "без двадцати пяти";
    if (left === 29) return "без двадцати девяти";
    if (left % 10 === 1 && left % 100 !== 11) return "без " + left + " минуты";
    return "без " + left + " минут";
  }

  function meaningRu(h, m) {
    if (m === 0) return oclockRu(h);
    if (m === 15) return "четверть " + nextOrd(h);
    if (m === 30) return "половина " + nextOrd(h);
    if (m === 45) return "без четверти " + nextNom(h);
    if (m < 30) {
      if (m === 5) return "пять минут " + nextOrd(h);
      if (m === 10) return "десять минут " + nextOrd(h);
      if (m === 20) return "двадцать минут " + nextOrd(h);
      if (m === 25) return "двадцать пять минут " + nextOrd(h);
      return afterRu(m) + " " + nextOrd(h);
    }
    return toRu(60 - m) + " " + nextNom(h);
  }

  function explainRu(h, m) {
    var line = phraseBare(h, m) + " \\u2014 " + formatDigital(h, m) + ", " + meaningRu(h, m) + ". ";
    if (m === 0) return line + "Ноль минут: название часа и o\\u2019clock.";
    if (m === 15) return line + "15 минут \\u2014 это quarter past и тот же час.";
    if (m === 30) return line + "Half past \\u2014 половина того же часа, не следующего.";
    if (m === 45) return line + "45 минут \\u2014 это quarter to следующего часа.";
    if (m < 30) {
      if (m === 1 || (m % 5 !== 0)) return line + "Минут меньше 30, число некруглое: minute или minutes + past и этот час.";
      return line + "Минут меньше 30: считаем past от текущего часа.";
    }
    if ((60 - m) === 1 || (60 - m) % 5 !== 0) return line + "Считаем, сколько осталось до следующего часа, и говорим minutes to.";
    return line + "Минут больше 30: считаем, сколько осталось to до следующего часа.";
  }

  function explainEn(h, m) {
    var line = phraseBare(h, m) + " is " + formatDigital(h, m) + ". ";
    if (m === 0) return line + "No minutes: say the hour, then o\\u2019clock.";
    if (m === 15) return line + "Fifteen minutes is quarter past the same hour.";
    if (m === 30) return line + "Half past stays on this hour, not the next one.";
    if (m === 45) return line + "Forty-five minutes is quarter to the next hour.";
    if (m < 30) {
      if (m === 1 || m % 5 !== 0) return line + "Under 30, and not a five-minute mark: say the number, minute or minutes, then past and this hour.";
      return line + "Under 30 minutes: count past this hour.";
    }
    if ((60 - m) === 1 || (60 - m) % 5 !== 0) return line + "Count what is left until the next hour, then say minutes to.";
    return line + "Over 30 minutes: count how many are left to the next hour.";
  }

  function explain(h, m) {
    return state.lang === "ru" ? explainRu(h, m) : explainEn(h, m);
  }

  function meaningEn(h, m) {
    var H = hourName(h);
    var N = nextHourName(h);
    if (m === 0) return "exactly " + H;
    if (m === 15) return "15 minutes after " + H;
    if (m === 30) return "30 minutes after " + H;
    if (m === 45) return "15 minutes before " + N;
    if (m < 30) return m + (m === 1 ? " minute" : " minutes") + " after " + H;
    var left = 60 - m;
    return left + (left === 1 ? " minute" : " minutes") + " before " + N;
  }

  var LESSONS = [
    {
      title: "Две стрелки",
      paras: [
        "На английских часах две стрелки. Короткая показывает час, длинная \\u2014 минуты. Полный круг длинной стрелки \\u2014 это 60 минут и один час.",
        "Цифра на циферблате работает и для часов, и для минут. 1 \\u2014 это 5 минут, 2 \\u2014 10, 3 \\u2014 15, 6 \\u2014 30, 9 \\u2014 45, 12 \\u2014 ноль."
      ],
      rule: "Сначала длинная стрелка (минуты), потом короткая (час). Час не меняется, пока длинная не дойдёт до 12.",
      examples: [
        { h: 3, m: 0, hint: "Длинная на 12 \\u2014 минут нет. Короткой смотрим час: три." },
        { h: 3, m: 20, hint: "Длинная на цифре 4: 4 \\u00d7 5 = 20. Короткая уже чуть ушла от тройки, но час ещё три." }
      ],
      ask: "Сколько минут, если длинная стрелка на цифре 4?",
      options: ["4 минуты", "20 минут", "40 минут"],
      answer: 1,
      why: "Каждая цифра \\u2014 это 5 минут. 4 \\u00d7 5 = 20, поэтому на цифре 4 всегда двадцать минут.",
      en: {
        title: "The two hands",
        paras: [
          "An English clock has two hands. The short one is the hour. The long one is the minutes. One full turn of the long hand is 60 minutes, and one hour.",
          "Each number is also a five-minute mark. 1 is 5 minutes, 2 is 10, 3 is 15, 6 is 30, 9 is 45, and 12 is zero."
        ],
        rule: "Read the long hand first, then the short hand. The hour does not change until the long hand reaches 12.",
        hints: [
          "The long hand is on 12, so there are no minutes. The short hand says three.",
          "The long hand is on 4: 4 \\u00d7 5 = 20. The short hand has crept forward, but the hour is still three."
        ],
        ask: "How many minutes is the long hand on the number 4?",
        options: ["4 minutes", "20 minutes", "40 minutes"],
        why: "Each number is 5 minutes. 4 \\u00d7 5 = 20, so the number 4 is always twenty minutes."
      }
    },
    {
      title: "Ровно час \\u2014 o\\u2019clock",
      paras: [
        "Если минут ноль, говорят название часа и o\\u2019clock. Это сжатое of the clock \\u2014 «по часам».",
        "It\\u2019s three o\\u2019clock значит «сейчас ровно три». Часы во множественном числе не добавляют: не three hours."
      ],
      rule: "0 минут \\u2192 час + o\\u2019clock. It\\u2019s seven o\\u2019clock.",
      examples: [
        { h: 1, m: 0, hint: "Один час говорят one, не a." },
        { h: 7, m: 0, hint: "Семь часов ровно." },
        { h: 12, m: 0, hint: "Полночь и полдень звучат одинаково: twelve o\\u2019clock." }
      ],
      ask: "Как сказать 9:00?",
      options: ["nine o\\u2019clock", "nine hours", "o\\u2019clock nine"],
      answer: 0,
      why: "Сначала час, потом o\\u2019clock: nine o\\u2019clock. It\\u2019s nine o\\u2019clock \\u2014 девять часов ровно.",
      en: {
        title: "On the hour \\u2014 o\\u2019clock",
        paras: [
          "When there are no minutes, say the hour and o\\u2019clock. It is short for of the clock.",
          "It\\u2019s three o\\u2019clock means exactly three. Do not add hours: not three hours."
        ],
        rule: "0 minutes \\u2192 hour + o\\u2019clock. It\\u2019s seven o\\u2019clock.",
        hints: [
          "One o\\u2019clock uses one, not a.",
          "Exactly seven.",
          "Midnight and noon both sound the same: twelve o\\u2019clock."
        ],
        ask: "How do you say 9:00?",
        options: ["nine o\\u2019clock", "nine hours", "o\\u2019clock nine"],
        why: "Hour first, then o\\u2019clock: nine o\\u2019clock. It\\u2019s nine o\\u2019clock is exactly nine."
      }
    },
    {
      title: "После часа \\u2014 past",
      paras: [
        "Пока прошло не больше 30 минут, время читают от текущего часа. Схема: сколько минут + past + час.",
        "Короткие слова вместо чисел: 5 \\u2014 five, 10 \\u2014 ten, 20 \\u2014 twenty, 25 \\u2014 twenty-five. Слово minutes обычно опускают."
      ],
      rule: "минуты + past + этот час. Five past three = 3:05.",
      ladder: { h: 6, minutes: [5, 10, 20, 25] },
      examples: [
        { h: 6, m: 5, hint: "Пять минут седьмого." },
        { h: 6, m: 10, hint: "Ten past \\u2014 десять минут после шести." },
        { h: 6, m: 25, hint: "Twenty-five пишется через дефис." }
      ],
      ask: "Что значит ten past six?",
      options: ["6:10", "10:06", "6:50"],
      answer: 0,
      why: "Ten \\u2014 десять минут, past six \\u2014 после шести. Это 6:10, десять минут седьмого.",
      en: {
        title: "After the hour \\u2014 past",
        paras: [
          "Up to 30 minutes, read from the current hour: how many minutes + past + the hour.",
          "Use the short words: 5 is five, 10 is ten, 20 is twenty, 25 is twenty-five. You usually drop the word minutes."
        ],
        rule: "minutes + past + this hour. Five past three = 3:05.",
        hints: [
          "Five minutes after six.",
          "Ten past means ten minutes after six.",
          "Twenty-five is written with a hyphen."
        ],
        ask: "What does ten past six mean?",
        options: ["6:10", "10:06", "6:50"],
        why: "Ten is ten minutes, past six is after six. That is 6:10."
      }
    },
    {
      title: "Четверть и половина",
      paras: [
        "Пятнадцать минут \\u2014 четверть часа, по-английски quarter. Тридцать минут \\u2014 половина, half.",
        "Half past three \\u2014 это всё ещё три часа, 3:30, а не четыре. Час не перескакивает."
      ],
      rule: "quarter past = :15. half past = :30 того же часа.",
      ladder: { h: 8, minutes: [15, 30] },
      examples: [
        { h: 8, m: 15, hint: "Четверть девятого. Не fifteen past, хотя так тоже поймут." },
        { h: 8, m: 30, hint: "Половина девятого. Час в фразе \\u2014 eight, не nine." }
      ],
      ask: "Half past two \\u2014 это\\u2026",
      options: ["2:30", "3:30", "2:15"],
      answer: 0,
      why: "Half past всегда про текущий час. Half past two \\u2014 половина третьего, 2:30, а не три тридцать.",
      en: {
        title: "Quarter and half",
        paras: [
          "Fifteen minutes is a quarter of an hour: quarter. Thirty minutes is half.",
          "Half past three is still three o\\u2019clock, 3:30, not four. The hour does not jump."
        ],
        rule: "quarter past = :15. half past = :30 of the same hour.",
        hints: [
          "A quarter after eight. Fifteen past is understood, but quarter past is the usual phrase.",
          "Half an hour after eight. The hour in the phrase is eight, not nine."
        ],
        ask: "Half past two is\\u2026",
        options: ["2:30", "3:30", "2:15"],
        why: "Half past stays on the same hour. Half past two is 2:30, not half past three."
      }
    },
    {
      title: "До следующего часа \\u2014 to",
      paras: [
        "После 30 минут считают, сколько осталось до следующего часа. Схема: сколько осталось + to + следующий час.",
        "3:40 \\u2014 до четырёх осталось 20 минут: twenty to four. 3:35 \\u2014 twenty-five to four. 3:50 \\u2014 ten to four. 3:55 \\u2014 five to four.",
        "Короткая стрелка уже ближе к следующему часу. Минуты всё равно «до» него."
      ],
      rule: "остаток + to + следующий час. Twenty to four = 3:40.",
      ladder: { h: 7, minutes: [35, 40, 50, 55] },
      examples: [
        { h: 5, m: 40, hint: "Без двадцати шесть." },
        { h: 5, m: 35, hint: "До шести осталось 25 минут." },
        { h: 11, m: 50, hint: "Десять минут до двенадцати." }
      ],
      ask: "Twenty to seven \\u2014 это\\u2026",
      options: ["6:40", "7:20", "7:40"],
      answer: 0,
      why: "To seven значит «до семи». Двадцать минут до семи \\u2014 это 6:40, без двадцати семь.",
      en: {
        title: "Before the next hour \\u2014 to",
        paras: [
          "After 30 minutes, count what is left until the next hour: minutes left + to + the next hour.",
          "3:40 is twenty minutes before four: twenty to four. 3:35 is twenty-five to four. 3:50 is ten to four. 3:55 is five to four.",
          "The short hand is already nearer the next hour. The minutes are still to that hour."
        ],
        rule: "minutes left + to + the next hour. Twenty to four = 3:40.",
        hints: [
          "Twenty minutes before six.",
          "Twenty-five minutes before six.",
          "Ten minutes before twelve."
        ],
        ask: "Twenty to seven is\\u2026",
        options: ["6:40", "7:20", "7:40"],
        why: "To seven means before seven. Twenty minutes before seven is 6:40."
      }
    },
    {
      title: "Quarter to и переход через 12",
      paras: [
        "Сорок пять минут \\u2014 четверть до следующего часа: quarter to. Quarter to four = 3:45, без четверти четыре.",
        "После двенадцати идёт не thirteen, а one. Quarter to one = 12:45. Five past twelve = 12:05. Five to twelve = 11:55."
      ],
      rule: "quarter to + следующий час = :45. Через 12 следующий час \\u2014 one.",
      examples: [
        { h: 2, m: 45, hint: "Без четверти три." },
        { h: 12, m: 45, hint: "Следующий час \\u2014 one, не thirteen." },
        { h: 11, m: 55, hint: "Пять минут до двенадцати, не до одиннадцати." }
      ],
      ask: "Quarter to one \\u2014 это\\u2026",
      options: ["12:45", "1:45", "1:15"],
      answer: 0,
      why: "One \\u2014 час, который сейчас наступит после двенадцати. Без четверти час = 12:45.",
      en: {
        title: "Quarter to, and past twelve",
        paras: [
          "Forty-five minutes is a quarter before the next hour: quarter to. Quarter to four is 3:45.",
          "After twelve comes one, not thirteen. Quarter to one is 12:45. Five past twelve is 12:05. Five to twelve is 11:55."
        ],
        rule: "quarter to + the next hour = :45. After 12, the next hour is one.",
        hints: [
          "A quarter before three.",
          "The next hour is one, not thirteen.",
          "Five minutes before twelve, not before eleven."
        ],
        ask: "Quarter to one is\\u2026",
        options: ["12:45", "1:45", "1:15"],
        why: "One is the hour that comes after twelve. A quarter before that hour is 12:45."
      }
    },
    {
      title: "Фраза целиком \\u2014 It\\u2019s",
      paras: [
        "Полная фраза начинается с It\\u2019s \\u2014 сокращение it is, «сейчас». It\\u2019s half past six. It\\u2019s five to twelve.",
        "В викторине фраза бывает и без It\\u2019s: смысл тот же. Апостроф в It\\u2019s и в o\\u2019clock \\u2014 это пропущенные буквы, не отдельное слово."
      ],
      rule: "It\\u2019s + время. It\\u2019s = it is.",
      examples: [
        { h: 4, m: 30, hint: "It\\u2019s half past four." },
        { h: 11, m: 55, hint: "It\\u2019s five to twelve." },
        { h: 8, m: 15, hint: "It\\u2019s quarter past eight." }
      ],
      ask: "Как правильно сказать 4:30?",
      options: ["It\\u2019s half past four", "It\\u2019s half to four", "It\\u2019s four and a half"],
      answer: 0,
      why: "Половина \\u2014 это half past и тот же час. Half to не говорят. It\\u2019s half past four \\u2014 половина пятого.",
      en: {
        title: "The full phrase \\u2014 It\\u2019s",
        paras: [
          "A full sentence starts with It\\u2019s, short for it is. It\\u2019s half past six. It\\u2019s five to twelve.",
          "In the quiz the phrase may drop It\\u2019s. The meaning stays the same. The apostrophe marks missing letters, in It\\u2019s and in o\\u2019clock."
        ],
        rule: "It\\u2019s + the time. It\\u2019s = it is.",
        hints: [
          "It\\u2019s half past four.",
          "It\\u2019s five to twelve.",
          "It\\u2019s quarter past eight."
        ],
        ask: "What is the right way to say 4:30?",
        options: ["It\\u2019s half past four", "It\\u2019s half to four", "It\\u2019s four and a half"],
        why: "Half an hour is half past the same hour. Nobody says half to. It\\u2019s half past four is 4:30."
      }
    },
    {
      title: "Любая минута и ловушки",
      paras: [
        "Если минута не круглая, число говорят целиком и возвращают minute или minutes. Одна минута \\u2014 minute, две и больше \\u2014 minutes.",
        "One minute past one = 1:01. Twenty-one minutes past two = 2:21. Twenty-nine minutes to five = 4:31. One minute to two = 1:59.",
        "Ловушки: half past не перескакивает час; to берёт следующий час; на :45 и :50 короткая стрелка уже почти на следующем числе. o\\u2019clock \\u2014 только когда минут ноль. На Easy и Medium в игре только ровные отметки, Hard спрашивает любую минуту."
      ],
      rule: "1 \\u2192 minute. 2 и больше \\u2192 minutes. Схема past / to та же.",
      examples: [
        { h: 1, m: 1, hint: "Одна минута \\u2014 minute, без -s." },
        { h: 2, m: 21, hint: "Twenty-one minutes, с -s." },
        { h: 4, m: 31, hint: "До пяти осталось 29 минут, поэтому to five." }
      ],
      ask: "One minute to two \\u2014 это\\u2026",
      options: ["1:59", "2:01", "1:01"],
      answer: 0,
      why: "To two \\u2014 до двух осталась одна минута. Это 1:59. 2:01 было бы one minute past two, а 1:01 \\u2014 one minute past one.",
      en: {
        title: "Any minute, and the traps",
        paras: [
          "If the minute is not a five-minute mark, say the full number and put minute or minutes back. One minute uses minute. Two or more use minutes.",
          "One minute past one is 1:01. Twenty-one minutes past two is 2:21. Twenty-nine minutes to five is 4:31. One minute to two is 1:59.",
          "Traps: half past does not jump the hour; to uses the next hour; at :45 and :50 the short hand is already near the next number. o\\u2019clock is only for zero minutes. Easy and Medium use the marks. Hard asks any minute."
        ],
        rule: "1 \\u2192 minute. 2 or more \\u2192 minutes. Past and to work the same way.",
        hints: [
          "One minute, so minute, with no -s.",
          "Twenty-one minutes, with -s.",
          "29 minutes are left before five, so to five."
        ],
        ask: "One minute to two is\\u2026",
        options: ["1:59", "2:01", "1:01"],
        why: "To two means one minute is left before two. That is 1:59. 2:01 would be one minute past two, and 1:01 is one minute past one."
      }
    }
  ];


  function formatScore(n) {
    return Math.round(n).toLocaleString("en-GB");
  }

  function addMinutes(h, m, delta) {
    var total = (h % 12) * 60 + m + delta;
    total %= 720;
    if (total < 0) total += 720;
    var hh = Math.floor(total / 60);
    return { h: hh === 0 ? 12 : hh, m: total % 60 };
  }

  function minutesFor(difficulty) {
    var list = [];
    var i;
    if (difficulty === "easy") return [0, 15, 30, 45];
    if (difficulty === "medium") {
      for (i = 0; i < 60; i += 5) list.push(i);
      return list;
    }
    for (i = 0; i < 60; i++) list.push(i);
    return list;
  }

  function buildPool(difficulty, side) {
    var minutes = minutesFor(difficulty).filter(function (m) {
      if (side === "past") return m >= 1 && m <= 30;
      if (side === "to") return m >= 31 && m <= 59;
      return true;
    });
    var pool = [];
    var h;
    var i;
    for (h = 1; h <= 12; h++) {
      for (i = 0; i < minutes.length; i++) pool.push({ h: h, m: minutes[i] });
    }
    return pool;
  }

  function shuffle(arr) {
    var a = arr.slice();
    var i;
    var j;
    for (i = a.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function sideOf(m) {
    if (m === 0) return "hour";
    if (m <= 30) return "past";
    return "to";
  }

  function circHour(a, b) {
    var d = Math.abs(a - b);
    return Math.min(d, 12 - d);
  }

  function timeKey(t) { return t.h + ":" + t.m; }

  /* Shuffle the full pool, cut 20, then spread similar times apart. */
  function selectGameTimes(pool, count) {
    var copy = shuffle(pool).slice(0, Math.min(count, pool.length)).map(function (t) {
      return { h: t.h, m: t.m };
    });
    if (copy.length <= 2) return copy;
    var remain = shuffle(copy);
    var out = [remain.pop()];
    while (remain.length) {
      var prev = out[out.length - 1];
      var prev2 = out.length > 1 ? out[out.length - 2] : null;
      var bestI = 0;
      var best = -Infinity;
      var i;
      for (i = 0; i < remain.length; i++) {
        var t = remain[i];
        var score = circHour(prev.h, t.h) * 4 + Math.min(Math.abs(prev.m - t.m), 30) / 5;
        if (sideOf(prev.m) === sideOf(t.m)) score -= 3.2;
        if (prev2 && sideOf(prev2.m) === sideOf(prev.m) && sideOf(prev.m) === sideOf(t.m)) score -= 3;
        if (circHour(prev.h, t.h) === 0) score -= 5;
        if (prev.m === t.m) score -= 2;
        score += Math.random() * 0.35;
        if (score > best) { best = score; bestI = i; }
      }
      out.push(remain.splice(bestI, 1)[0]);
    }
    return out;
  }

  function assignTypes(rounds, difficulty) {
    if (difficulty !== "expert") {
      return rounds.map(function (t) { return { h: t.h, m: t.m, type: "analog" }; });
    }
    var n = rounds.length;
    var nPhrase = Math.max(1, Math.round(n * 0.25));
    var nDigital = Math.max(1, Math.round(n * 0.25));
    var nAnalog = n - nPhrase - nDigital;
    if (nAnalog < 1) nAnalog = 1;
    var types = [];
    function push(type, count) {
      var i;
      for (i = 0; i < count; i++) types.push(type);
    }
    push("analog", nAnalog);
    push("to-phrase", nPhrase);
    push("to-digital", nDigital);
    while (types.length < n) types.push("analog");
    while (types.length > n) types.pop();
    types = shuffle(types);
    var pass;
    var i;
    for (pass = 0; pass < 6; pass++) {
      for (i = 2; i < types.length; i++) {
        if (types[i] === types[i - 1] && types[i] === types[i - 2]) {
          var j = -1;
          var k;
          for (k = i + 1; k < types.length; k++) {
            if (types[k] !== types[i]) { j = k; break; }
          }
          if (j > -1) {
            var tmp = types[i];
            types[i] = types[j];
            types[j] = tmp;
          }
        }
      }
    }
    return rounds.map(function (t, idx) {
      return { h: t.h, m: t.m, type: types[idx] || "analog" };
    });
  }

  function onGrid(m, grid) {
    if (grid === "easy") return m === 0 || m === 15 || m === 30 || m === 45;
    if (grid === "medium") return m % 5 === 0;
    return m >= 0 && m < 60;
  }

  function gridFor(difficulty) {
    if (difficulty === "easy") return "easy";
    if (difficulty === "medium") return "medium";
    return "hard";
  }

  function mirrors(t) {
    var prev = t.h === 1 ? 12 : t.h - 1;
    var next = t.h === 12 ? 1 : t.h + 1;
    if (t.m === 0) {
      return [
        { h: t.h, m: 15 },
        { h: prev, m: 45 },
        { h: t.h, m: 30 },
        { h: next, m: 0 },
        { h: prev, m: 0 }
      ];
    }
    if (t.m <= 30) {
      var toMin = (60 - t.m) % 60;
      return [
        { h: prev, m: toMin },
        { h: t.h, m: toMin },
        { h: next, m: t.m },
        { h: prev, m: t.m }
      ];
    }
    var x = 60 - t.m;
    return [
      { h: next, m: x },
      { h: t.h, m: x },
      { h: prev, m: t.m },
      { h: next, m: t.m }
    ];
  }

  function makeOptions(correct, n, difficulty) {
    var grid = gridFor(difficulty);
    var seen = {};
    seen[timeKey(correct)] = true;
    var out = [];
    function push(t) {
      if (!t || out.length >= n - 1) return;
      if (!onGrid(t.m, grid)) return;
      var k = timeKey(t);
      if (seen[k]) return;
      seen[k] = true;
      out.push({ h: t.h, m: t.m });
    }
    var deltas = [1, -1, 5, -5, 10, -10, 15, -15, 30, 60, -60];
    var i;
    for (i = 0; i < deltas.length; i++) push(addMinutes(correct.h, correct.m, deltas[i]));
    var mir = mirrors(correct);
    for (i = 0; i < mir.length; i++) push(mir[i]);
    var pool = shuffle(buildPool(grid, "all"));
    for (i = 0; i < pool.length && out.length < n - 1; i++) push(pool[i]);
    var options = [{ h: correct.h, m: correct.m }].concat(out.slice(0, n - 1));
    return shuffle(options);
  }

  function hourAngle(t) { return (t.h % 12) * 30 + t.m * 0.5; }
  function minuteAngle(t) { return t.m * 6; }

  function polar(deg, r) {
    var a = (deg * Math.PI) / 180;
    return { x: 100 + Math.sin(a) * r, y: 100 - Math.cos(a) * r };
  }

  function angDist(a, b) {
    var d = Math.abs(a - b) % 360;
    return Math.min(d, 360 - d);
  }

  function clockSVG(time, face, interactive) {
    var ha = hourAngle(time).toFixed(2);
    var ma = minuteAngle(time).toFixed(2);
    var hourW = face === "sunny" ? 8 : face === "night" ? 3.4 : 6;
    var minW = face === "sunny" ? 5.2 : face === "night" ? 2.3 : 3.8;
    var nums = "";
    var n;
    for (n = 0; n < 12; n++) {
      var label = n === 0 ? 12 : n;
      var p = polar(n * 30, 64);
      nums += '<text class="num" x="' + p.x.toFixed(1) + '" y="' + p.y.toFixed(1) + '" font-size="16">' + label + "</text>";
    }
    var marks = "";
    var i;
    for (i = 0; i < 60; i++) {
      var major = i % 5 === 0;
      if (!major && (face === "sunny" || face === "night")) {
        var d = polar(i * 6, 88);
        var rad = face === "night" ? 0.85 : 1.45;
        marks += '<circle class="dot" cx="' + d.x.toFixed(1) + '" cy="' + d.y.toFixed(1) + '" r="' + rad + '"/>';
        continue;
      }
      var outer = polar(i * 6, 92);
      var inner = polar(i * 6, major ? (face === "station" ? 76 : 81) : 87);
      var sw = major ? (face === "station" ? 3.4 : 2.6) : 1.3;
      marks += '<line class="tick' + (major ? " major" : "") + '" x1="' + inner.x.toFixed(1) + '" y1="' + inner.y.toFixed(1) + '" x2="' + outer.x.toFixed(1) + '" y2="' + outer.y.toFixed(1) + '" stroke-width="' + sw + '"/>';
    }
    var idAttr = interactive ? ' id="play-clock" data-interactive="true"' : "";
    return '<svg' + idAttr + ' class="clock ' + face + (interactive ? " interactive" : "") + '" viewBox="0 0 200 200" aria-hidden="true">' +
      '<circle class="bezel" cx="100" cy="100" r="97"/>' +
      '<circle class="face" cx="100" cy="100" r="86"/>' +
      (face === "sunny" ? '<circle class="ring" cx="100" cy="100" r="90" stroke-width="3"/>' : "") +
      marks + nums +
      '<g class="hand hour" style="transform: rotate(' + ha + 'deg); transform-origin: 100px 100px"><line class="hline" x1="100" y1="112" x2="100" y2="56" stroke-width="' + hourW + '"/></g>' +
      '<g class="hand minute" style="transform: rotate(' + ma + 'deg); transform-origin: 100px 100px"><line class="mline" x1="100" y1="118" x2="100" y2="34" stroke-width="' + minW + '"/></g>' +
      '<circle class="pin" cx="100" cy="100" r="5"/>' +
      '<circle class="pin-dot" cx="100" cy="100" r="2.1"/>' +
      "</svg>";
  }

  function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return "&#" + c.charCodeAt(0) + ";";
    });
  }

  function catSVG() {
    return '<svg class="cat-svg" viewBox="0 0 72 52" aria-hidden="true">' +
      '<path d="M16 32c-8 2-13-7-8-12" fill="none" stroke="#c6532d" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="34" cy="33" rx="16" ry="10" fill="#f0a36b"/>' +
      '<circle cx="50" cy="24" r="11" fill="#f0a36b"/>' +
      '<path d="M42 18 L44 7 L50 16" fill="#e07a3d"/>' +
      '<path d="M52 16 L57 7 L60 18" fill="#e07a3d"/>' +
      '<path d="M44.2 16.5 L45 11 L48 15.5" fill="#f6d2b3"/>' +
      '<path d="M53.5 15.5 L55.2 11 L57.2 16.2" fill="#f6d2b3"/>' +
      '<circle cx="54" cy="23.5" r="1.5" fill="#1c2830"/>' +
      '<circle cx="59" cy="26" r="1.15" fill="#a33b32"/>' +
      '<path d="M24 40 v8M33 41 v8M42 40 v7" fill="none" stroke="#e07a3d" stroke-width="3.2" stroke-linecap="round"/>' +
      "</svg>";
  }

  function bridgeHTML(total, answered, results, mood) {
    var n = total || GOAL;
    var ratio = n === 0 ? 0 : answered / n;
    var left = "calc(" + (ratio * 100) + "% - " + (ratio * 64) + "px)";
    var planks = "";
    var i;
    for (i = 0; i < n; i++) {
      var cls = "plank";
      if (i < results.length) cls += results[i] ? " ok" : " bad";
      else if (i === answered && answered < n) cls += " now";
      planks += '<span class="' + cls + '"></span>';
    }
    return '<div class="bridge" aria-hidden="true"><div class="water"></div><div class="rail">' + planks +
      '</div><div class="cat ' + (mood || "") + '" style="left:' + left + '">' + catSVG() + "</div></div>";
  }

  function heartsHTML(lives) {
    var html = '<div class="hearts" aria-label="' + lives + ' lives left">';
    var i;
    for (i = 0; i < 3; i++) {
      html += '<svg class="heart' + (i < lives ? " on" : "") + '" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-6.8-4.2-6.8-8.6A3.7 3.7 0 0 1 12 9.2a3.7 3.7 0 0 1 6.8 2.7c0 4.4-6.8 8.6-6.8 8.6z"/></svg>';
    }
    return html + "</div>";
  }

  function starsHTML(n) {
    var html = '<div class="stars" role="img" aria-label="' + n + ' out of 3 stars">';
    var i;
    for (i = 0; i < 3; i++) {
      html += '<svg class="star' + (i < n ? " on" : "") + '" style="animation-delay:' + (i * 90) + 'ms" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 16.8 6.6 19.4l1-6.1L3.2 9l6.1-.9L12 2.6z"/></svg>';
    }
    return html + "</div>";
  }

  function logoMark() {
    return '<svg class="logo-mark" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" fill="#fffaf3" stroke="#1c2830" stroke-width="2"/><line x1="18" y1="18" x2="18" y2="9" stroke="#1c2830" stroke-width="2.2" stroke-linecap="round"/><line x1="18" y1="18" x2="25" y2="21" stroke="#c6532d" stroke-width="2.2" stroke-linecap="round"/></svg>';
  }

  function soundIcon(muted) {
    if (muted) {
      return '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M4 10h3l4-4v12l-4-4H4zM16 10l4 4M20 10l-4 4"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M4 10h3l4-4v12l-4-4H4zM16.5 9.5a3.5 3.5 0 0 1 0 5M18.8 7.2a6.5 6.5 0 0 1 0 9.6"/></svg>';
  }

  function poolNote(size) {
    if (size < GOAL) return "This mix has " + size + " different times, so you will see each one once.";
    return size + " different times in the pool. Each game draws a new random " + GOAL + " \\u2014 never a fixed list.";
  }

  function themeIcon(dark) {
    if (dark) {
      return '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 2.6v2.2M12 19.2v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.6 12h2.2M19.2 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M15.2 3.1a8.4 8.4 0 1 0 5.6 14.6A8.1 8.1 0 0 1 15.2 3.1z"/></svg>';
  }

  function isRu() { return state.lang === "ru"; }

  function lessonAt(i) {
    var raw = LESSONS[i];
    if (!raw) return null;
    if (isRu() || !raw.en) return raw;
    var en = raw.en;
    return {
      title: en.title,
      paras: en.paras,
      rule: en.rule,
      ladder: raw.ladder,
      examples: raw.examples.map(function (ex, idx) {
        return { h: ex.h, m: ex.m, hint: en.hints[idx] || "" };
      }),
      ask: en.ask,
      options: en.options,
      answer: raw.answer,
      why: en.why
    };
  }

  function headerHTML() {
    var kind = state.mode === "set" ? "set" : "quiz";
    var best = bestFor(kind);
    var learnLabel = isRu() ? "Урок" : "Learn";
    var tag = isRu() && state.mode === "learn" ? "Уроки на русском" : "Tell the time in English";
    var dark = state.theme === "dark";
    return '<header class="top"><div class="brand">' + logoMark() +
      '<div><p class="word">Clockbridge</p><p class="tag">' + tag + "</p></div></div>" +
      '<div class="top-actions"><p class="best">Best ' + (best > 0 ? formatScore(best) : "\\u2014") + "</p>" +
      '<div class="lang-switch" role="group" aria-label="Lesson language">' +
      '<button type="button" data-action="lang" data-lang="en" aria-pressed="' + (!isRu()) + '"' + (isRu() ? "" : ' class="on"') + ' aria-label="Lessons in English">EN</button>' +
      '<button type="button" data-action="lang" data-lang="ru" aria-pressed="' + isRu() + '"' + (isRu() ? ' class="on"' : "") + ' aria-label="Обучение на русском">RU</button></div>' +
      '<button type="button" class="icon-btn" data-action="theme" aria-pressed="' + dark + '" aria-label="' + (dark ? "Switch to light theme" : "Switch to dark theme") + '">' + themeIcon(dark) + "</button>" +
      '<button type="button" class="icon-btn" data-action="toggle-mute" aria-pressed="' + state.muted + '" aria-label="' + (state.muted ? "Unmute sounds" : "Mute sounds") + '">' + soundIcon(state.muted) + "</button></div></header>" +
      '<div class="tabs" role="tablist">' +
      [["learn", learnLabel], ["explore", "Explore"], ["quiz", "Quiz"], ["set", "Set clock"]].map(function (pair) {
        return '<button type="button" class="tab" role="tab" aria-selected="' + (state.mode === pair[0]) + '" data-action="mode" data-mode="' + pair[0] + '">' + pair[1] + "</button>";
      }).join("") +
      "</div>";
  }

  function chipsHTML(items, current, action, attr) {
    return '<div class="chips">' + items.map(function (item) {
      return '<button type="button" class="chip' + (item.id === current ? " on" : "") + '" data-action="' + action + '" data-' + attr + '="' + item.id + '" aria-pressed="' + (item.id === current) + '">' + item.name + "</button>";
    }).join("") + "</div>";
  }

  function setupHTML(kind) {
    var pool = buildPool(state.difficulty, state.side);
    var rounds = Math.min(GOAL, pool.length);
    var level = LEVELS.filter(function (l) { return l.id === state.difficulty; })[0];
    var title = kind === "quiz" ? "Help the cat across" : "Set the clock";
    var lead = kind === "quiz"
      ? "Read the English time and tap the matching clock."
      : "Read the phrase, then move the hands to match it.";
    return bridgeHTML(rounds, 0, [], "") +
      '<div class="setup-grid"><div class="setup-copy"><h2 class="phrase">' + title + "</h2>" +
      '<p class="lead">' + lead + " " + rounds + " rounds. Three lives.</p>" +
      '<p class="note">' + escapeHTML(poolNote(pool.length)) + "</p></div>" +
      '<div class="panel"><div class="field"><p class="field-label">Level</p>' + chipsHTML(LEVELS, state.difficulty, "difficulty", "difficulty") +
      '<p class="blurb">' + escapeHTML(level.blurb) + "</p></div>" +
      '<div class="field"><p class="field-label">Practice</p>' + chipsHTML(SIDE_OPTS, state.side, "side", "side") +
      '<p class="blurb">' + (state.side === "all" ? "O\\u2019clock, past, and to." : state.side === "past" ? "Minutes after the hour, including half past. O\\u2019clock stays in All times." : "Minutes before the next hour. O\\u2019clock stays in All times.") + "</p></div>" +
      '<label class="check"><input type="checkbox" data-action="toggle-hear"' + (state.hear ? " checked" : "") + "/> Say each phrase</label>" +
      '<p class="bestline">Best this level \\u00b7 ' + (bestFor(kind) > 0 ? formatScore(bestFor(kind)) : "\\u2014") + "</p>" +
      '<button type="button" class="btn primary xl" data-action="start" data-kind="' + kind + '"' + (rounds ? "" : " disabled") + ">Start \\u00b7 " + rounds + " rounds</button></div></div>";
  }

  function currentSnap() {
    if (state.mode === "explore") return state.snap;
    if (state.difficulty === "hard" || state.difficulty === "expert") return 1;
    return 5;
  }

  function stepperHTML() {
    var fine = currentSnap() === 1;
    return '<div class="stepper">' +
      '<button type="button" class="btn" data-action="nudge" data-by="-5" aria-label="Back five minutes">\\u22125</button>' +
      (fine ? '<button type="button" class="btn" data-action="nudge" data-by="-1" aria-label="Back one minute">\\u22121</button>' : "") +
      '<button type="button" class="btn" data-action="hour" data-by="-1">\\u22121 hour</button>' +
      '<button type="button" class="btn" data-action="hour" data-by="1">+1 hour</button>' +
      (fine ? '<button type="button" class="btn" data-action="nudge" data-by="1" aria-label="Forward one minute">+1</button>' : "") +
      '<button type="button" class="btn" data-action="nudge" data-by="5" aria-label="Forward five minutes">+5</button>' +
      "</div>";
  }

  function facePickerHTML() {
    return '<div class="faces" role="group" aria-label="Clock faces">' + FACE_LIST.map(function (f) {
      return '<button type="button" class="face-btn' + (state.face === f.id ? " on" : "") + '" data-action="face" data-face="' + f.id + '" aria-pressed="' + (state.face === f.id) + '">' +
        clockSVG({ h: 10, m: 10 }, f.id, false) + "<span>" + f.name + "</span></button>";
    }).join("") + "</div>";
  }

  function exploreHTML() {
    var bare = phraseBare(state.time.h, state.time.m);
    return '<div class="explore"><p class="eyebrow">Drag a hand</p>' +
      '<h2 id="live-phrase" class="phrase">' + escapeHTML(bare) + "</h2>" +
      '<p id="live-its" class="its">It' + APOS + "s " + escapeHTML(bare) + ".</p>" +
      (state.showDigital ? '<p id="live-digital" class="digital-read">' + formatDigital(state.time.h, state.time.m) + "</p>" : "") +
      '<div class="clock-wrap">' + clockSVG(state.time, state.face, true) + "</div>" +
      '<p class="tip">The long hand is minutes. The short hand is the hour.</p>' +
      stepperHTML() +
      '<div class="row"><button type="button" class="btn" data-action="speak">Hear it</button>' +
      '<button type="button" class="btn" data-action="toggle-digital" aria-pressed="' + state.showDigital + '">' + (state.showDigital ? "Hide digital" : "Show digital") + "</button></div>" +
      '<div class="seg" role="group" aria-label="Minute snap">' +
      '<button type="button" class="btn' + (state.snap === 5 ? " on" : "") + '" data-action="snap" data-snap="5">5 minutes</button>' +
      '<button type="button" class="btn' + (state.snap === 1 ? " on" : "") + '" data-action="snap" data-snap="1">1 minute</button></div>' +
      facePickerHTML() +
      '<p class="keys">Arrows move the clock \\u00b7 <kbd>S</kbd> hears it \\u00b7 <kbd>D</kbd> toggles digital</p></div>';
  }

  function choiceClass(round, i) {
    if (!state.game || !state.game.feedback) return "";
    var opt = round.options[i];
    var correct = opt.h === round.h && opt.m === round.m;
    if (correct) return "correct";
    if (round.picked === i) return "wrong";
    return "dim";
  }

  function optionsHTML(round) {
    var locked = state.game.feedback ? " locked" : "";
    if (round.type === "to-phrase") {
      return '<div class="phrase-grid' + locked + '" role="group" aria-label="Phrases">' + round.options.map(function (t, i) {
        return '<button type="button" class="choice phrase-choice ' + choiceClass(round, i) + '" data-action="pick" data-i="' + i + '"><span class="idx">' + (i + 1) + "</span>" + escapeHTML(phraseBare(t.h, t.m)) + "</button>";
      }).join("") + "</div>";
    }
    if (round.type === "to-digital") {
      return '<div class="digi-grid' + locked + '" role="group" aria-label="Digital times">' + round.options.map(function (t, i) {
        return '<button type="button" class="choice lcd ' + choiceClass(round, i) + '" data-action="pick" data-i="' + i + '"><span class="idx">' + (i + 1) + "</span>" + formatDigital(t.h, t.m) + "</button>";
      }).join("") + "</div>";
    }
    var wide = round.options.length > 4 ? " wide" : "";
    return '<div class="choices' + wide + locked + '" role="group" aria-label="Clocks">' + round.options.map(function (t, i) {
      return '<button type="button" class="choice ' + choiceClass(round, i) + '" data-action="pick" data-i="' + i + '"><span class="idx">' + (i + 1) + "</span>" + clockSVG(t, round.face, false) + "</button>";
    }).join("") + "</div>";
  }

  function missLine(round) {
    if (round.type === "to-digital") return "Not quite. It is " + formatDigital(round.h, round.m) + ".";
    return "Not quite. It is " + round.bare + ".";
  }

  function quizPlayHTML() {
    var game = state.game;
    var round = game.rounds[game.index];
    var shown = round.useIts ? "It" + APOS + "s " + round.bare : round.bare;
    var prompt;
    if (round.type === "to-phrase") {
      prompt = '<p class="eyebrow">Which phrase matches?</p><p class="digital-hero">' + formatDigital(round.h, round.m) + "</p>";
    } else if (round.type === "to-digital") {
      prompt = '<p class="eyebrow">Which digital time matches?</p><h2 class="phrase">' + escapeHTML(shown) + "</h2>";
    } else {
      prompt = '<p class="eyebrow">Which clock matches?</p><h2 class="phrase">' + escapeHTML(shown) + "</h2>";
    }
    var fb = game.feedback
      ? '<p class="feedback ' + (game.feedback.ok ? "good" : "bad") + '">' + escapeHTML(game.feedback.ok ? "Yes \\u2014 that\\u2019s the one." : missLine(round)) + "</p>" +
        '<p class="gloss">' + escapeHTML(explain(round.h, round.m)) + "</p>"
      : '<p class="keys">Keys <kbd>1</kbd>\\u2013<kbd>' + round.options.length + "</kbd> to answer \\u00b7 <kbd>S</kbd> to hear</p>";
    return '<div class="hud">' + heartsHTML(game.lives) +
      '<p class="round">' + (game.index + 1) + " / " + game.rounds.length + "</p>" +
      '<p class="score">Score <strong>' + formatScore(game.score) + "</strong>" + (game.float ? '<span class="float">+' + game.float + "</span>" : "") + "</p>" +
      '<p class="streak">' + (game.streak >= 2 ? game.streak + " in a row" : "") + "</p></div>" +
      bridgeHTML(game.rounds.length, game.results.length, game.results, game.mood) +
      (game.banner ? '<p class="ribbon">' + escapeHTML(game.banner) + "</p>" : "") +
      '<div class="prompt">' + prompt + '<button type="button" class="btn" data-action="speak">Hear it</button></div>' +
      optionsHTML(round) + fb;
  }

  function setPlayHTML() {
    var game = state.game;
    var round = game.rounds[game.index];
    var shown = round.useIts ? "It" + APOS + "s " + round.bare : round.bare;
    var fb = game.feedback
      ? '<p class="feedback ' + (game.feedback.ok ? "good" : "bad") + '">' + escapeHTML(game.feedback.ok ? "Yes \\u2014 the hands match." : "Not quite. The clock moves to " + round.bare + ".") + "</p>" +
        '<p class="gloss">' + escapeHTML(explain(round.h, round.m)) + "</p>"
      : '<p class="keys">Arrows set the hands \\u00b7 <kbd>Enter</kbd> checks \\u00b7 <kbd>S</kbd> hears it</p>';
    return '<div class="hud">' + heartsHTML(game.lives) +
      '<p class="round">' + (game.index + 1) + " / " + game.rounds.length + "</p>" +
      '<p class="score">Score <strong>' + formatScore(game.score) + "</strong>" + (game.float ? '<span class="float">+' + game.float + "</span>" : "") + "</p>" +
      '<p class="streak">' + (game.streak >= 2 ? game.streak + " in a row" : "") + "</p></div>" +
      bridgeHTML(game.rounds.length, game.results.length, game.results, game.mood) +
      (game.banner ? '<p class="ribbon">' + escapeHTML(game.banner) + "</p>" : "") +
      '<div class="explore"><p class="eyebrow">Set the hands</p><h2 class="phrase">' + escapeHTML(shown) + "</h2>" +
      (round.peeked ? '<p class="peek-digital">' + formatDigital(round.h, round.m) + "</p>" : "") +
      '<div class="clock-wrap">' + clockSVG(state.time, FACE_LIST[game.index % FACE_LIST.length].id, !game.feedback) + "</div>" +
      stepperHTML() +
      '<div class="row"><button type="button" class="btn primary" data-action="check">Check</button>' +
      '<button type="button" class="btn" data-action="peek"' + (round.peeked ? " disabled" : "") + ">Show digital \\u00b7 half points</button>" +
      '<button type="button" class="btn" data-action="speak">Hear it</button></div>' +
      fb + "</div>";
  }

  function endHTML() {
    var game = state.game;
    var won = game.reason === "clear";
    var againN = game.rounds.length;
    return bridgeHTML(game.rounds.length, game.results.length, game.results, won ? "hop" : "slip") +
      '<div class="end">' + starsHTML(game.stars) +
      '<h2 class="phrase">' + (won ? "The cat crossed the bridge" : "Out of lives") + "</h2>" +
      '<p class="score-big">' + formatScore(game.score) + "</p>" +
      '<p class="lead">' + game.correct + " of " + game.answered + " correct \\u00b7 best streak " + game.bestStreak + "</p>" +
      '<p class="note">' + (game.isBest ? "New best for this level." : "Best this level \\u00b7 " + (game.best > 0 ? formatScore(game.best) : "\\u2014")) + "</p>" +
      '<p class="lead">' + (won ? "Play again for a different random set." : "A miss showed the right clock. A new game draws new times.") + "</p>" +
      '<div class="row"><button type="button" class="btn primary xl" data-action="again">Play a new ' + againN + '</button>' +
      '<button type="button" class="btn" data-action="to-setup">Change level</button></div></div>';
  }

  function helpHTML() {
    if (state.game && state.game.status === "play") return "";
    return '<details class="help"><summary>How to play</summary><div class="help-body">' +
      (isRu()
        ? "<p><strong>Урок</strong> \\u2014 восемь коротких объяснений на русском: стрелки, o\\u2019clock, past, quarter и half, to, переход через 12, фраза It\\u2019s и точные минуты. Кнопка RU включает это обучение. EN \\u2014 те же уроки полностью по-английски.</p>"
        : "<p><strong>Learn</strong> \\u2014 eight short lessons in English: the hands, o\\u2019clock, past, quarter and half, to, past twelve, It\\u2019s, and exact minutes. Each lesson ends with one check. RU switches the same lessons, and the notes after each answer, into Russian.</p>") +
      "<p><strong>Explore</strong> \\u2014 drag the hands. They snap every five minutes unless you choose one-minute mode. The phrase changes as you drag.</p>" +
      "<p><strong>Quiz</strong> \\u2014 up to 20 rounds. Medium uses all 144 five-minute times (12 hours \\u00d7 12 marks). Each game shuffles that pool and deals a new 20, then spreads similar times apart. Three lives. A wrong tap shows the right clock and costs one life. After every answer a short note explains the phrase. You only stop early if lives hit zero.</p>" +
      "<p><strong>Set clock</strong> \\u2014 move the hands to the phrase, then check. Digital is a hint and halves the points.</p>" +
      "<p><strong>Phrases</strong> \\u2014 five past, ten past, quarter past, twenty past, twenty-five past, half past, then twenty-five to, twenty to, quarter to, ten to, five to, and o" + APOS + "clock. Hard adds \\u201cone minute past\\u201d and the rest.</p>" +
      "<p><strong>Keys</strong> \\u2014 arrows move a clock, <kbd>S</kbd> speaks, <kbd>1</kbd>\\u2013<kbd>6</kbd> answer, <kbd>Enter</kbd> checks hands you set, <kbd>D</kbd> toggles digital in Explore.</p>" +
      "</div></details>";
  }

  function exampleCard(ex) {
    return '<article class="example">' +
      clockSVG({ h: ex.h, m: ex.m }, "school", false) +
      '<p class="en-phrase">' + escapeHTML(phraseBare(ex.h, ex.m)) + "</p>" +
      '<p class="digital-read">' + formatDigital(ex.h, ex.m) + "</p>" +
      '<p class="ru-gloss">' + escapeHTML(isRu() ? meaningRu(ex.h, ex.m) : meaningEn(ex.h, ex.m)) + "</p>" +
      (ex.hint ? '<p class="example-hint">' + escapeHTML(ex.hint) + "</p>" : "") +
      '<button type="button" class="btn" data-action="speak-time" data-h="' + ex.h + '" data-m="' + ex.m + '">' + (isRu() ? "Слушать" : "Listen") + "</button>" +
      "</article>";
  }

  function ladderHTML(ladder) {
    if (!ladder) return "";
    return '<div class="ladder" aria-label="' + (isRu() ? "Цепочка фраз" : "Phrase chain") + '">' + ladder.minutes.map(function (m) {
      return '<button type="button" class="ladder-btn" data-action="speak-time" data-h="' + ladder.h + '" data-m="' + m + '">' + escapeHTML(phraseBare(ladder.h, m)) + "</button>";
    }).join("") + "</div>";
  }

  function checkHTML(lesson) {
    var picked = state.lessonPick;
    var answered = picked !== null && picked !== undefined;
    var opts = lesson.options.map(function (text, i) {
      var cls = "ask-opt";
      if (answered) {
        if (i === lesson.answer) cls += " good";
        else if (i === picked) cls += " bad";
      }
      return '<button type="button" class="' + cls + '"' + (answered ? " disabled" : "") + ' data-action="lesson-pick" data-i="' + i + '">' + escapeHTML(text) + "</button>";
    }).join("");
    var why = "";
    if (answered) {
      var ok = picked === lesson.answer;
      why = '<p class="why ' + (ok ? "good" : "bad") + '">' + escapeHTML((ok ? (isRu() ? "Верно. " : "Correct. ") : (isRu() ? "Не совсем. " : "Not quite. ")) + lesson.why) + "</p>";
    }
    return '<div class="panel ask"><p class="field-label">' + (isRu() ? "Проверка" : "Check") + "</p><p class=\\"check-q\\">" + escapeHTML(lesson.ask) + "</p>" + opts + why + "</div>";
  }

  function learnHTML() {
    var lesson = lessonAt(state.lesson) || lessonAt(0);
    var last = state.lesson >= LESSONS.length - 1;
    var pips = LESSONS.map(function (item, i) {
      var title = lessonAt(i).title;
      var label = (isRu() ? "Урок " : "Lesson ") + (i + 1) + ": " + title;
      return '<button type="button" class="pip' + (i === state.lesson ? " on" : "") + '" data-action="lesson-go" data-i="' + i + '" aria-current="' + (i === state.lesson) + '" aria-label="' + escapeHTML(label) + '">' + (i + 1) + "</button>";
    }).join("");
    var paras = lesson.paras.map(function (p) { return '<p class="lead">' + escapeHTML(p) + "</p>"; }).join("");
    var nav = '<div class="lesson-nav">' +
      '<button type="button" class="btn" data-action="lesson-step" data-by="-1"' + (state.lesson === 0 ? " disabled" : "") + ">" + (isRu() ? "Назад" : "Back") + "</button>" +
      (last
        ? '<button type="button" class="btn primary" data-action="mode" data-mode="quiz">' + (isRu() ? "К викторине" : "Play the quiz") + "</button>"
        : '<button type="button" class="btn primary" data-action="lesson-step" data-by="1">' + (isRu() ? "Дальше" : "Next") + "</button>") +
      "</div>";
    var done = last
      ? '<div class="row"><button type="button" class="btn" data-action="mode" data-mode="explore">' + (isRu() ? "Открыть часы" : "Open the clock") + "</button></div>"
      : "";
    return '<section class="lesson" lang="' + (isRu() ? "ru" : "en") + '">' +
      '<div class="pips" role="group" aria-label="' + (isRu() ? "Уроки" : "Lessons") + '">' + pips + "</div>" +
      '<div class="lesson-head"><p class="eyebrow">' + (isRu() ? "Урок " : "Lesson ") + (state.lesson + 1) + (isRu() ? " из " : " of ") + LESSONS.length + "</p>" +
      '<h2 class="lesson-title">' + escapeHTML(lesson.title) + "</h2></div>" +
      paras +
      '<p class="rule">' + escapeHTML(lesson.rule) + "</p>" +
      ladderHTML(lesson.ladder) +
      '<div class="examples">' + lesson.examples.map(exampleCard).join("") + "</div>" +
      checkHTML(lesson) +
      nav + done +
      "</section>";
  }

  function stageHTML() {
    if (state.mode === "learn") return learnHTML();
    if (state.mode === "explore") return exploreHTML();
    if (!state.game || state.game.status === "setup") return setupHTML(state.mode === "set" ? "set" : "quiz");
    if (state.game.status === "end") return endHTML();
    if (state.game.kind === "set") return setPlayHTML();
    return quizPlayHTML();
  }

  function screenName() {
    if (state.mode === "learn") return "learn-" + state.lesson;
    if (state.mode === "explore") return "explore";
    if (!state.game) return state.mode + "-setup";
    return state.mode + "-" + state.game.status;
  }

  function render() {
    document.documentElement.dataset.theme = state.theme === "dark" ? "dark" : "light";
    document.documentElement.lang = isRu() ? "ru" : "en";
    var app = document.getElementById("app");
    app.innerHTML = '<div class="app" data-screen="' + screenName() + '">' + headerHTML() + stageHTML() + helpHTML() + "</div>";
  }

  function announce(text) {
    if (!text || text === lastAnnounce) return;
    lastAnnounce = text;
    var live = document.getElementById("live");
    if (!live) return;
    live.textContent = "";
    void live.offsetWidth;
    live.textContent = text;
  }

  function later(fn, ms) {
    clearTimeout(timer);
    timer = setTimeout(function () {
      timer = 0;
      fn();
    }, ms);
  }

  function unlockAudio() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === "suspended") audioCtx.resume();
  }

  function tone(freq, when, dur, type, gain) {
    if (!audioCtx || state.muted) return;
    var o = audioCtx.createOscillator();
    var g = audioCtx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, when);
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(gain, when + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    o.connect(g);
    g.connect(audioCtx.destination);
    o.start(when);
    o.stop(when + dur + 0.02);
  }

  function sfxCorrect() {
    if (!audioCtx || state.muted) return;
    var t = audioCtx.currentTime;
    tone(523.25, t, 0.12, "sine", 0.05);
    tone(659.25, t + 0.09, 0.14, "sine", 0.05);
    tone(783.99, t + 0.17, 0.18, "sine", 0.04);
  }
  function sfxWrong() {
    if (!audioCtx || state.muted) return;
    var t = audioCtx.currentTime;
    tone(196, t, 0.16, "triangle", 0.04);
    tone(155, t + 0.1, 0.22, "triangle", 0.035);
  }
  function sfxWin() {
    if (!audioCtx || state.muted) return;
    var t = audioCtx.currentTime;
    tone(523, t, 0.14, "sine", 0.05);
    tone(659, t + 0.12, 0.14, "sine", 0.05);
    tone(784, t + 0.24, 0.16, "sine", 0.05);
    tone(1046, t + 0.36, 0.28, "sine", 0.045);
  }
  function sfxFail() {
    if (!audioCtx || state.muted) return;
    var t = audioCtx.currentTime;
    tone(311, t, 0.16, "sine", 0.04);
    tone(233, t + 0.14, 0.28, "sine", 0.035);
  }

  function speak(text, force) {
    if (!text) return;
    if (!force && !state.hear) return;
    var synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB";
    u.rate = 0.92;
    var voices = synth.getVoices();
    var preferred = null;
    var i;
    for (i = 0; i < voices.length; i++) {
      if (/en-GB/i.test(voices[i].lang) && /UK|English|Female|Hazel|Libby/i.test(voices[i].name)) { preferred = voices[i]; break; }
    }
    if (!preferred) {
      for (i = 0; i < voices.length; i++) {
        if (/en-GB/i.test(voices[i].lang)) { preferred = voices[i]; break; }
      }
    }
    if (!preferred) {
      for (i = 0; i < voices.length; i++) {
        if (/^en/i.test(voices[i].lang)) { preferred = voices[i]; break; }
      }
    }
    if (preferred) u.voice = preferred;
    synth.speak(u);
  }

  function syncPlayClock(animate) {
    var clock = document.getElementById("play-clock");
    if (!clock) return false;
    clock.classList.toggle("animate", !!animate);
    var hour = clock.querySelector(".hour");
    var minute = clock.querySelector(".minute");
    if (hour) hour.style.transform = "rotate(" + hourAngle(state.time) + "deg)";
    if (minute) minute.style.transform = "rotate(" + minuteAngle(state.time) + "deg)";
    if (state.mode === "explore") {
      var bare = phraseBare(state.time.h, state.time.m);
      var p = document.getElementById("live-phrase");
      var its = document.getElementById("live-its");
      var dig = document.getElementById("live-digital");
      if (p) p.textContent = bare;
      if (its) its.textContent = "It" + APOS + "s " + bare + ".";
      if (dig) dig.textContent = formatDigital(state.time.h, state.time.m);
    }
    return true;
  }

  function pointerAngle(svg, e) {
    var rect = svg.getBoundingClientRect();
    var cx = rect.left + rect.width / 2;
    var cy = rect.top + rect.height / 2;
    var dx = e.clientX - cx;
    var dy = e.clientY - cy;
    var deg = Math.atan2(dx, -dy) * 180 / Math.PI;
    if (deg < 0) deg += 360;
    return { ang: deg, radius: Math.hypot(dx, dy) / (rect.width / 2) };
  }

  function pickHand(info, time) {
    var dH = angDist(info.ang, hourAngle(time));
    var dM = angDist(info.ang, minuteAngle(time));
    if (info.radius > 0.68) return "minute";
    if (info.radius < 0.26) return "hour";
    if (dH + 10 < dM) return "hour";
    return "minute";
  }

  function applyDrag(ang) {
    if (!drag) return;
    if (drag.kind === "minute") {
      var step = currentSnap();
      var m = ang / 6;
      if (step === 5) m = Math.round(m / 5) * 5;
      else m = Math.round(m);
      if (m === 60) m = 0;
      m = ((m % 60) + 60) % 60;
      var h = state.time.h;
      if (drag.lastMin >= 40 && m <= 20) h = h === 12 ? 1 : h + 1;
      else if (drag.lastMin <= 20 && m >= 40) h = h === 1 ? 12 : h - 1;
      state.time = { h: h, m: m };
      drag.lastMin = m;
    } else {
      var hr = Math.round(ang / 30) % 12;
      state.time = { h: hr === 0 ? 12 : hr, m: state.time.m };
    }
    syncPlayClock(false);
  }

  function nudge(by) {
    if (state.game && state.game.feedback) return;
    state.time = addMinutes(state.time.h, state.time.m, by);
    if (!syncPlayClock(true)) render();
    if (state.mode === "explore") announce(phraseBare(state.time.h, state.time.m));
  }

  function nudgeHour(by) {
    if (state.game && state.game.feedback) return;
    var h = state.time.h + by;
    if (h > 12) h = 1;
    if (h < 1) h = 12;
    state.time = { h: h, m: state.time.m };
    if (!syncPlayClock(true)) render();
    if (state.mode === "explore") announce(phraseBare(state.time.h, state.time.m));
  }

  function setSnap(n) {
    state.snap = n === 1 ? 1 : 5;
    if (state.snap === 5) {
      var rounded = Math.round(state.time.m / 5) * 5;
      state.time = addMinutes(state.time.h, state.time.m, rounded - state.time.m);
    }
    saveSettings();
    render();
  }

  function optionCount(type) {
    if (type !== "analog") return 4;
    if (state.difficulty === "easy") return 4;
    return window.matchMedia("(min-width: 860px)").matches ? 6 : 4;
  }

  function decoy(answer) {
    var pool = buildPool(gridFor(state.difficulty), "all").filter(function (t) {
      return t.h !== answer.h || t.m !== answer.m;
    });
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function questionSpeech(round) {
    if (round.type === "to-phrase") return digitalSpoken(round.h, round.m);
    return spokenFrom(round.h, round.m);
  }

  function beginRound() {
    var game = state.game;
    var round = game.rounds[game.index];
    round.bare = phraseBare(round.h, round.m);
    round.useIts = Math.random() < 0.5;
    round.spoken = questionSpeech(round);
    round.peeked = false;
    round.picked = -1;
    if (game.kind === "quiz") {
      round.face = FACE_LIST[game.index % FACE_LIST.length].id;
      round.options = makeOptions(round, optionCount(round.type), state.difficulty);
    } else {
      state.time = decoy(round);
    }
    round.started = performance.now();
    render();
    var said = round.type === "to-phrase"
      ? "Digital time " + formatDigital(round.h, round.m) + ". Choose the phrase."
      : round.type === "to-digital"
        ? round.bare + ". Choose the digital time."
        : round.bare + ".";
    announce(said);
    if (state.hear) speak(round.spoken, false);
  }

  function startGame(kind, againBanner) {
    unlockAudio();
    clearTimeout(timer);
    window.speechSynthesis && window.speechSynthesis.cancel();
    var pool = buildPool(state.difficulty, state.side);
    var picked = selectGameTimes(pool, GOAL);
    var rounds = kind === "set"
      ? picked.map(function (t) { return { h: t.h, m: t.m, type: "set" }; })
      : assignTypes(picked, state.difficulty);
    state.mode = kind;
    state.game = {
      kind: kind,
      rounds: rounds,
      index: 0,
      lives: 3,
      score: 0,
      streak: 0,
      bestStreak: 0,
      correct: 0,
      answered: 0,
      results: [],
      status: "play",
      feedback: null,
      mood: "",
      float: 0,
      reason: null,
      stars: 0,
      best: 0,
      isBest: false,
      banner: rounds.length < GOAL ? "All " + rounds.length + " times in this mix" : (againBanner || "")
    };
    beginRound();
  }

  function award(elapsed, streak, peeked) {
    var speed = Math.max(0, Math.round(90 - elapsed / 100));
    var bonus = Math.max(0, Math.min(streak, 8) - 1) * 15;
    var pts = 100 + speed + bonus;
    if (peeked) pts = Math.round(pts / 2);
    return pts;
  }

  function register(ok, round) {
    var game = state.game;
    var elapsed = performance.now() - round.started;
    game.answered += 1;
    game.results.push(!!ok);
    game.banner = "";
    if (ok) {
      game.streak += 1;
      if (game.streak > game.bestStreak) game.bestStreak = game.streak;
      game.correct += 1;
      var pts = award(elapsed, game.streak, round.peeked);
      round.pts = pts;
      game.score += pts;
      game.float = pts;
      sfxCorrect();
    } else {
      game.streak = 0;
      round.pts = 0;
      game.float = 0;
      game.lives -= 1;
      sfxWrong();
    }
  }

  function advance(ok) {
    var game = state.game;
    var done = game.lives <= 0 || game.answered >= game.rounds.length;
    later(function () {
      if (!state.game || state.game !== game) return;
      game.feedback = null;
      game.mood = "";
      game.float = 0;
      if (done) endGame();
      else {
        game.index += 1;
        beginRound();
      }
    }, ok ? 780 : 1400);
  }

  function onPick(i) {
    var game = state.game;
    if (!game || game.status !== "play" || game.feedback || game.kind !== "quiz") return;
    var round = game.rounds[game.index];
    var choice = round.options[i];
    if (!choice) return;
    var ok = choice.h === round.h && choice.m === round.m;
    round.picked = i;
    register(ok, round);
    game.feedback = { ok: ok };
    game.mood = ok ? "hop" : "shake";
    render();
    announce(ok ? "Correct." : "Not quite. " + round.bare + ".");
    advance(ok);
  }

  function checkSet() {
    var game = state.game;
    if (!game || game.status !== "play" || game.feedback || game.kind !== "set") return;
    var round = game.rounds[game.index];
    var ok = state.time.h === round.h && state.time.m === round.m;
    register(ok, round);
    game.feedback = { ok: ok };
    game.mood = ok ? "hop" : "shake";
    render();
    announce(ok ? "Correct." : "Not quite. " + round.bare + ".");
    if (!ok) {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          state.time = { h: round.h, m: round.m };
          syncPlayClock(true);
        });
      });
    }
    advance(ok);
  }

  function computeStars(game) {
    var played = Math.max(1, game.answered);
    var acc = game.correct / played;
    var finished = game.lives > 0 && game.answered >= game.rounds.length;
    if (finished && acc >= 0.9) return 3;
    if (finished && acc >= 0.6) return 2;
    if (!finished && game.correct >= 12 && acc >= 0.75) return 2;
    return 1;
  }

  function endGame() {
    var game = state.game;
    if (!game) return;
    game.status = "end";
    game.feedback = null;
    game.float = 0;
    game.reason = game.lives <= 0 ? "fail" : "clear";
    game.stars = computeStars(game);
    var rec = recordScore(game.kind, state.difficulty, state.side, game.score);
    game.best = rec.best;
    game.isBest = rec.isBest;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (game.reason === "clear") sfxWin();
    else sfxFail();
    render();
    announce((game.reason === "clear" ? "Finished. " : "Out of lives. ") + "Score " + game.score + ". " + game.stars + " stars.");
  }

  function setMode(mode) {
    if (mode !== "explore" && mode !== "quiz" && mode !== "set" && mode !== "learn") return;
    clearTimeout(timer);
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    state.mode = mode;
    state.game = null;
    render();
  }

  function currentSpeech() {
    if (state.mode === "learn") {
      var lesson = LESSONS[state.lesson];
      if (!lesson || !lesson.examples.length) return "";
      return lesson.examples.map(function (ex) { return spokenFrom(ex.h, ex.m); }).join(" ");
    }
    if (state.mode === "explore") return spokenFrom(state.time.h, state.time.m);
    if (state.game && state.game.status === "play") return state.game.rounds[state.game.index].spoken;
    return "";
  }

  function stepLesson(by) {
    var next = state.lesson + by;
    if (next < 0 || next >= LESSONS.length) return;
    state.lesson = next;
    state.lessonPick = null;
    render();
    announce(lessonAt(next).title);
  }

  function onAction(action, el) {
    if (action === "mode") { setMode(el.dataset.mode); return; }
    if (action === "difficulty") {
      if (state.game && state.game.status === "play") return;
      state.difficulty = el.dataset.difficulty;
      saveSettings();
      render();
      return;
    }
    if (action === "side") {
      if (state.game && state.game.status === "play") return;
      state.side = el.dataset.side;
      saveSettings();
      render();
      return;
    }
    if (action === "toggle-hear") {
      state.hear = !!el.checked;
      saveSettings();
      return;
    }
    if (action === "toggle-mute") {
      unlockAudio();
      state.muted = !state.muted;
      saveSettings();
      render();
      return;
    }
    if (action === "theme") {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveSettings();
      render();
      return;
    }
    if (action === "lang") {
      state.lang = el.dataset.lang === "ru" ? "ru" : "en";
      state.lessonPick = null;
      saveSettings();
      render();
      return;
    }
    if (action === "toggle-digital") {
      state.showDigital = !state.showDigital;
      saveSettings();
      render();
      return;
    }
    if (action === "snap") { setSnap(Number(el.dataset.snap)); return; }
    if (action === "face") {
      state.face = el.dataset.face;
      saveSettings();
      render();
      return;
    }
    if (action === "nudge") { nudge(Number(el.dataset.by)); return; }
    if (action === "hour") { nudgeHour(Number(el.dataset.by)); return; }
    if (action === "speak") {
      unlockAudio();
      speak(currentSpeech(), true);
      return;
    }
    if (action === "speak-time") {
      unlockAudio();
      speak(spokenFrom(Number(el.dataset.h), Number(el.dataset.m)), true);
      return;
    }
    if (action === "lesson-step") { stepLesson(Number(el.dataset.by)); return; }
    if (action === "lesson-go") {
      var idx = Number(el.dataset.i);
      if (idx < 0 || idx >= LESSONS.length || idx === state.lesson) return;
      state.lesson = idx;
      state.lessonPick = null;
      render();
      announce(lessonAt(idx).title);
      return;
    }
    if (action === "lesson-pick") {
      if (state.mode !== "learn" || state.lessonPick !== null) return;
      var lesson = lessonAt(state.lesson);
      var pick = Number(el.dataset.i);
      if (!lesson || pick < 0 || pick >= lesson.options.length) return;
      state.lessonPick = pick;
      unlockAudio();
      if (pick === lesson.answer) sfxCorrect();
      else sfxWrong();
      render();
      announce((pick === lesson.answer ? (isRu() ? "Верно. " : "Correct. ") : (isRu() ? "Не совсем. " : "Not quite. ")) + lesson.why);
      return;
    }
    if (action === "start") { startGame(el.dataset.kind === "set" ? "set" : "quiz"); return; }
    if (action === "pick") { onPick(Number(el.dataset.i)); return; }
    if (action === "check") { unlockAudio(); checkSet(); return; }
    if (action === "peek") {
      var game = state.game;
      if (!game || game.feedback || game.kind !== "set") return;
      game.rounds[game.index].peeked = true;
      render();
      return;
    }
    if (action === "again") {
      var kind = state.game && state.game.kind === "set" ? "set" : "quiz";
      startGame(kind, "New random 20");
      return;
    }
    if (action === "to-setup") {
      var back = state.game && state.game.kind === "set" ? "set" : "quiz";
      state.mode = back;
      state.game = null;
      render();
    }
  }

  document.addEventListener("pointerdown", function (e) {
    unlockAudio();
    var svg = e.target.closest && e.target.closest("#play-clock");
    if (!svg || svg.dataset.interactive !== "true") return;
    if (state.game && state.game.feedback) return;
    var info = pointerAngle(svg, e);
    drag = { kind: pickHand(info, state.time), lastMin: state.time.m, pointerId: e.pointerId };
    svg.setPointerCapture(e.pointerId);
    svg.classList.remove("animate");
    applyDrag(info.ang);
    e.preventDefault();
  });

  document.addEventListener("pointermove", function (e) {
    if (!drag || e.pointerId !== drag.pointerId) return;
    var svg = document.getElementById("play-clock");
    if (!svg) return;
    applyDrag(pointerAngle(svg, e).ang);
  });

  function endDrag(e) {
    if (!drag || (e && e.pointerId !== drag.pointerId)) return;
    drag = null;
    if (state.mode === "explore") announce(phraseBare(state.time.h, state.time.m));
  }
  document.addEventListener("pointerup", endDrag);
  document.addEventListener("pointercancel", endDrag);

  document.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("[data-action]");
    if (!el) return;
    onAction(el.dataset.action, el);
  });

  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target && e.target.closest && e.target.closest("input, textarea")) return;
    var game = state.game;
    var key = e.key;
    if (key === "s" || key === "S") {
      var speech = currentSpeech();
      if (speech) {
        e.preventDefault();
        speak(speech, true);
      }
      return;
    }
    if ((key === "d" || key === "D") && state.mode === "explore") {
      e.preventDefault();
      state.showDigital = !state.showDigital;
      saveSettings();
      render();
      return;
    }
    if (state.mode === "learn" && (key === "ArrowLeft" || key === "ArrowRight")) {
      e.preventDefault();
      stepLesson(key === "ArrowRight" ? 1 : -1);
      return;
    }
    var setting = state.mode === "explore" || (game && game.kind === "set" && game.status === "play" && !game.feedback);
    if (setting && (key === "ArrowLeft" || key === "ArrowRight" || key === "ArrowUp" || key === "ArrowDown")) {
      e.preventDefault();
      if (key === "ArrowLeft") nudge(-currentSnap());
      else if (key === "ArrowRight") nudge(currentSnap());
      else if (key === "ArrowUp") nudgeHour(1);
      else nudgeHour(-1);
      return;
    }
    if (game && game.kind === "quiz" && game.status === "play" && !game.feedback && /^[1-6]$/.test(key)) {
      var idx = Number(key) - 1;
      if (game.rounds[game.index].options[idx]) {
        e.preventDefault();
        onPick(idx);
      }
      return;
    }
    if (key === "Enter" && game && game.kind === "set" && game.status === "play" && !game.feedback) {
      if (e.target && e.target.closest && e.target.closest("button")) return;
      e.preventDefault();
      checkSet();
    }
  });

  if (window.speechSynthesis) {
    window.speechSynthesis.addEventListener("voiceschanged", function () {});
  }

  function selfCheck() {
    var cases = [
      [12, 0, "twelve o" + APOS + "clock"],
      [3, 0, "three o" + APOS + "clock"],
      [3, 5, "five past three"],
      [3, 10, "ten past three"],
      [3, 15, "quarter past three"],
      [3, 20, "twenty past three"],
      [3, 25, "twenty-five past three"],
      [3, 30, "half past three"],
      [3, 35, "twenty-five to four"],
      [3, 40, "twenty to four"],
      [3, 45, "quarter to four"],
      [3, 50, "ten to four"],
      [3, 55, "five to four"],
      [12, 45, "quarter to one"],
      [11, 55, "five to twelve"],
      [12, 5, "five past twelve"],
      [1, 1, "one minute past one"],
      [1, 59, "one minute to two"],
      [2, 21, "twenty-one minutes past two"],
      [4, 31, "twenty-nine minutes to five"],
      [6, 15, "quarter past six"]
    ];
    var i;
    for (i = 0; i < cases.length; i++) {
      var got = phraseBare(cases[i][0], cases[i][1]);
      if (got !== cases[i][2]) console.error("phrase", cases[i], got);
    }
    var sizes = {
      "easy|all": 48,
      "easy|past": 24,
      "easy|to": 12,
      "medium|all": 144,
      "medium|past": 72,
      "medium|to": 60,
      "hard|all": 720,
      "hard|past": 360,
      "hard|to": 348,
      "expert|all": 720
    };
    Object.keys(sizes).forEach(function (k) {
      var parts = k.split("|");
      var pool = buildPool(parts[0], parts[1]);
      if (pool.length !== sizes[k]) console.error("pool", k, pool.length);
      var seen = {};
      pool.forEach(function (t) { seen[timeKey(t)] = true; });
      if (Object.keys(seen).length !== pool.length) console.error("dup pool", k);
    });
    var med = buildPool("medium", "all").map(function (t) { return phraseBare(t.h, t.m); });
    if (new Set(med).size !== 144) console.error("medium phrase collision", new Set(med).size);
    var hardP = buildPool("hard", "all").map(function (t) { return phraseBare(t.h, t.m); });
    if (new Set(hardP).size !== 720) console.error("hard phrase collision", new Set(hardP).size);
    var back = addMinutes(12, 0, -1);
    if (back.h !== 11 || back.m !== 59) console.error("addMinutes back", back);
    var fwd = addMinutes(11, 59, 1);
    if (fwd.h !== 12 || fwd.m !== 0) console.error("addMinutes fwd", fwd);
    var a = selectGameTimes(buildPool("medium", "all"), 20);
    var b = selectGameTimes(buildPool("medium", "all"), 20);
    if (a.length !== 20 || new Set(a.map(timeKey)).size !== 20) console.error("select a", a.length);
    if (a.map(timeKey).join(",") === b.map(timeKey).join(",")) console.error("two games identical");
    var typed = assignTypes(a, "expert");
    var kinds = {};
    typed.forEach(function (t) { kinds[t.type] = true; });
    if (!kinds.analog || !kinds["to-phrase"] || !kinds["to-digital"]) console.error("types", kinds);
    var opts = makeOptions({ h: 3, m: 10 }, 6, "medium");
    if (opts.length !== 6 || new Set(opts.map(timeKey)).size !== 6) console.error("options", opts);
    if (!opts.some(function (t) { return t.h === 3 && t.m === 10; })) console.error("missing correct");
    if (opts.some(function (t) { return t.m % 5 !== 0; })) console.error("off grid");
    var easyOpts = makeOptions({ h: 4, m: 45 }, 4, "easy");
    if (easyOpts.length !== 4 || easyOpts.some(function (t) { return !onGrid(t.m, "easy"); })) console.error("easy options", easyOpts);
    var ruCases = [
      [3, 0, "три часа ровно"],
      [1, 0, "час ровно"],
      [2, 0, "два часа ровно"],
      [5, 0, "пять часов ровно"],
      [12, 0, "двенадцать часов ровно"],
      [3, 5, "пять минут четвёртого"],
      [3, 15, "четверть четвёртого"],
      [3, 30, "половина четвёртого"],
      [3, 40, "без двадцати четыре"],
      [3, 45, "без четверти четыре"],
      [3, 55, "без пяти четыре"],
      [12, 45, "без четверти час"],
      [12, 5, "пять минут первого"],
      [11, 55, "без пяти двенадцать"],
      [2, 30, "половина третьего"],
      [1, 1, "одна минута второго"],
      [1, 59, "без одной минуты два"],
      [4, 31, "без двадцати девяти пять"]
    ];
    ruCases.forEach(function (row) {
      var ru = meaningRu(row[0], row[1]);
      if (ru !== row[2]) console.error("ru", row, ru);
    });
    if (LESSONS.length !== 8) console.error("lessons", LESSONS.length);
    LESSONS.forEach(function (lesson) {
      if (lesson.answer < 0 || lesson.answer >= lesson.options.length) console.error("lesson answer", lesson.title);
      if (!lesson.examples.length) console.error("lesson examples", lesson.title);
      if (!lesson.en || lesson.en.options.length !== lesson.options.length) console.error("lesson en options", lesson.title);
      if (!lesson.en || lesson.en.hints.length !== lesson.examples.length) console.error("lesson en hints", lesson.title);
      if (lesson.en.answer !== undefined) console.error("answer should stay shared", lesson.title);
    });
    if (!explainRu(3, 15).length || !explainEn(3, 15).length) console.error("explain");
    if (meaningEn(3, 20) !== "20 minutes after three") console.error("meaningEn", meaningEn(3, 20));
  }

  selfCheck();
  render();

  window.Clockbridge = {
    phraseBare: phraseBare,
    meaningRu: meaningRu,
    explainRu: explainRu,
    explainEn: explainEn,
    buildPool: buildPool,
    selectGameTimes: selectGameTimes,
    makeOptions: makeOptions,
    formatDigital: formatDigital,
    state: state
  };
})();
<\/script>
</body>
</html>
`,a=n();function o(){let e=(0,r.useRef)(null);return(0,r.useEffect)(()=>{let t=e.current;if(!t)return;let n=()=>t.contentWindow?.focus();return t.addEventListener(`load`,n),n(),()=>t.removeEventListener(`load`,n)},[]),(0,a.jsxs)(`main`,{className:`game-frame`,children:[(0,a.jsx)(`h1`,{className:`sr-only`,children:`Clockbridge — tell the time in English, with lessons in Russian`}),(0,a.jsx)(`iframe`,{ref:e,title:`Clockbridge — telling the time`,srcDoc:i,className:`game-iframe`})]})}export{o as component};
# Pulse Agency Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive, self-contained one-page site for the creative agency «Пульс» in the approved cyber-editorial art direction.

**Architecture:** Use one standalone `index.html` document so the site opens without a build step or external assets. Keep visual tokens and responsive rules in its `<style>` block; keep progressive enhancements in its small `<script>` block. Use a Node built-in test file to protect required content, motion safeguards and interactions from accidental removal.

**Tech Stack:** Semantic HTML5, CSS3, vanilla JavaScript, Node.js built-in test runner.

## Global Constraints

- Do not modify files under `sources/`; they are synced reference material.
- Use no required network dependencies, package installation, or external images.
- Preserve the approved tokens: `#F5F2EF`, `#111111`, `#A990F8`, `#DFFF00`, `#101010`.
- Support keyboard focus and `prefers-reduced-motion`.
- Preserve smooth anchor navigation and use all primary CTA controls to reach `#contacts`.
- This workspace is not a Git repository; do not add commit steps.

---

## File structure

| File | Responsibility |
| --- | --- |
| `index.html` | Complete page markup, visual system, responsive styles and page interaction. |
| `tests/site.test.mjs` | Static contract tests for page content, accessibility hooks, visual tokens and motion behaviour. |

### Task 1: Define the semantic page and test contract

**Files:**
- Create: `tests/site.test.mjs`
- Create: `index.html`

**Interfaces:**
- Consumes: no runtime data or external assets.
- Produces: a browser-openable `index.html` with anchors `#home`, `#services`, `#projects`, `#approach`, and `#contacts`.

- [ ] **Step 1: Write the failing semantic-content test**

Create `tests/site.test.mjs`:

```js
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

let html = '';
try {
  html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
} catch {}

test('the page exposes the approved Pulse agency sections', () => {
  for (const id of ['home', 'services', 'projects', 'approach', 'contacts']) {
    assert.match(html, new RegExp(`id=["']${id}["']`));
  }
  assert.match(html, /МАРКЕТИНГ,\s*КОТОРЫЙ\s*ДВИГАЕТ/);
  assert.match(html, /ПУЛЬС/);
  assert.match(html, /aria-label=["']Основная навигация["']/);
});
```

- [ ] **Step 2: Run the test and verify that it fails**

Run: `node --test tests/site.test.mjs`

Expected: FAIL in `the page exposes the approved Pulse agency sections` because the document content is absent.

- [ ] **Step 3: Implement the semantic page skeleton and actual agency copy**

Create `index.html` with this document structure. Keep every `id` and link target exactly as shown; later tasks fill the named visual containers instead of changing the anchors.

```html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Пульс — креативное агентство стратегии, дизайна и роста." />
    <title>Пульс — маркетинг, который двигает бренды</title>
  </head>
  <body>
    <a class="skip-link" href="#main">К содержанию</a>
    <aside class="rail" aria-label="Навигация по сайту">
      <a class="brand" href="#home" aria-label="Пульс — на главную"><span class="brand-mark">≋</span>ПУЛЬС<br />АГЕНТСТВО</a>
      <nav aria-label="Основная навигация">
        <a href="#home">Главная</a><a href="#services">Услуги</a><a href="#projects">Проекты</a><a href="#approach">Подход</a><a href="#contacts">Контакты</a>
      </nav>
      <a class="rail-cta" href="#contacts">Давайте<br />обсудим <span>↗</span></a>
    </aside>
    <main id="main">
      <section class="hero panel" id="home" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="eyebrow">МАРКЕТИНГ · СТРАТЕГИЯ · РОСТ <i></i></p>
          <h1 id="hero-title">МАРКЕТИНГ,<br />КОТОРЫЙ<br />ДВИГАЕТ<br />БРЕНДЫ <em>ВПЕРЁД</em></h1>
          <p class="intro">Соединяем стратегию, креатив и технологии, чтобы строить бренды, увеличивать продажи и усиливать вашу репутацию.</p>
          <a class="circle-link" href="#contacts"><span>↗</span>Обсудить проект</a>
        </div>
        <div class="orb-stage" aria-hidden="true"><div class="orb orb-violet"></div><div class="orb orb-lime"></div><div class="orb orb-black"></div><div class="orb-glint"></div><span class="orb-note note-a">↗</span><span class="orb-note note-b">✳</span></div>
        <dl class="stats"><div><dt>120+</dt><dd>клиентов</dd></div><div><dt>8+</dt><dd>лет опыта</dd></div><div><dt>250%</dt><dd>средний рост</dd></div></dl>
      </section>
      <section class="services panel" id="services" aria-labelledby="services-title">
        <div class="section-heading"><p class="eyebrow">01 — УСЛУГИ</p><h2 id="services-title">ЧТО МЫ<br />ДЕЛАЕМ</h2></div>
        <ul class="service-list"><li><b>Бренд-стратегия</b><span>Позиционирование, ценности, исследования.</span></li><li><b>Диджитал-маркетинг</b><span>Performance, SEO, реклама, аналитика.</span></li><li><b>Социальные сети</b><span>Контент-стратегии, SMM, инфлюенс.</span></li><li><b>Креатив и дизайн</b><span>Визуальные концепции и кампании.</span></li><li><b>Аналитика и CRO</b><span>Тесты, гипотезы и рост конверсии.</span></li></ul>
        <a class="text-link" href="#contacts">Все услуги <span>↗</span></a>
      </section>
      <section class="studio panel" aria-labelledby="studio-title"><div class="studio-image" role="img" aria-label="Команда Пульса в студии"></div><div class="studio-copy"><p class="eyebrow">02 — НАША СТУДИЯ</p><h2 id="studio-title">ПРОСТРАНСТВО<br />ДЛЯ СИЛЬНЫХ ИДЕЙ</h2><a class="text-link" href="#contacts">Посмотреть студию <span>↗</span></a></div></section>
      <section class="projects panel" id="projects" aria-labelledby="projects-title"><div class="project-intro"><p class="eyebrow">03 — ИЗБРАННЫЕ ПРОЕКТЫ</p><h2 id="projects-title">КЕЙСЫ,<br />КОТОРЫЕ ГОВОРЯТ<br />ЗА НАС</h2><p>Решения, которые соединяют идею и результат.</p></div><div class="project-grid"><article class="project-card card-one"><span>ФИНТЕХ-БРЕНД</span><h3>РЕБРЕНДИНГ</h3><p>Стратегия, айдентика</p></article><article class="project-card card-two"><span>D2C ПРОДУКТ</span><h3>ЗАПУСК РОСТА</h3><p>Performance-маркетинг</p></article><article class="project-card card-three"><span>SAAS ПЛАТФОРМА</span><h3>ВЫХОД НА РЫНОК</h3><p>Стратегия, реклама</p></article></div></section>
      <section class="approach panel" id="approach" aria-labelledby="approach-title"><div class="approach-heading"><p class="eyebrow">04 — НАШ ПОДХОД</p><h2 id="approach-title">ПРОЦЕСС,<br />КОТОРЫЙ ДАЁТ<br />РЕЗУЛЬТАТ</h2><a class="text-link lime-link" href="#contacts">Как мы работаем <span>↗</span></a></div><ol class="rings"><li><b>01</b><strong>Исследуем</strong><span>Анализируем рынок, аудиторию и данные.</span></li><li><b>02</b><strong>Стратегируем</strong><span>Формируем цели и план действий.</span></li><li><b>03</b><strong>Создаём</strong><span>Разрабатываем креатив и контент.</span></li><li><b>04</b><strong>Масштабируем</strong><span>Усиливаем результат.</span></li></ol></section>
      <section class="trust panel" aria-labelledby="trust-title"><p class="eyebrow">05 — НАМ ДОВЕРЯЮТ</p><h2 id="trust-title">СИЛЬНЫЕ БРЕНДЫ.<br />РЕАЛЬНЫЕ РЕЗУЛЬТАТЫ.</h2><ul aria-label="Клиенты"><li>NIKE</li><li>Red Bull</li><li>SAMSUNG</li><li>monzo</li><li>NOTION</li><li>airbnb</li></ul></section>
      <section class="contacts panel" id="contacts" aria-labelledby="contacts-title"><div class="contact-copy"><p class="eyebrow">06 — ДАВАЙТЕ РАБОТАТЬ ВМЕСТЕ</p><h2 id="contacts-title">ГОТОВЫ СОЗДАТЬ<br /><em>ЧТО-ТО ВАЖНОЕ?</em></h2><p>Расскажите о вашем проекте — найдём лучшее решение вместе.</p><a class="circle-link" href="mailto:hello@pulseagency.ru"><span>↗</span>Написать нам</a></div><div class="contact-photo" role="img" aria-label="Команда обсуждает новый проект"></div><address><a href="mailto:hello@pulseagency.ru">hello@pulseagency.ru</a><a href="tel:+74951234567">+7 (495) 123-45-67</a><p>Москва, ул. Тверская, 12</p></address></section>
    </main>
    <footer><a class="brand" href="#home"><span class="brand-mark">≋</span>ПУЛЬС<br />АГЕНТСТВО</a><p>© 2026 ПУЛЬС АГЕНТСТВО. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</p><a href="#home">Наверх ↗</a></footer>
  </body>
</html>
```

- [ ] **Step 4: Run the semantic test and verify it passes**

Run: `node --test tests/site.test.mjs`

Expected: PASS with `1` passing test.

### Task 2: Implement the editorial visual system and responsive layout

**Files:**
- Modify: `tests/site.test.mjs`
- Modify: `index.html`

**Interfaces:**
- Consumes: semantic section classes and anchors from Task 1.
- Produces: visible layout classes `.panel`, `.orb-stage`, `.rings`, and a mobile layout below `900px`.

- [ ] **Step 1: Extend the test with visual and accessibility contracts**

Append this test to `tests/site.test.mjs`:

```js
test('the page retains the approved palette and motion safety rules', () => {
  for (const token of ['#F5F2EF', '#111111', '#A990F8', '#DFFF00', '#101010']) {
    assert.match(html, new RegExp(token, 'i'));
  }
  assert.match(html, /@media\s*\(max-width:\s*900px\)/);
  assert.match(html, /prefers-reduced-motion:\s*reduce/);
  assert.match(html, /class=["'][^"']*orb-stage/);
  assert.match(html, /class=["'][^"']*skip-link/);
});
```

- [ ] **Step 2: Run the extended test and verify that it fails**

Run: `node --test tests/site.test.mjs`

Expected: FAIL in `the page retains the approved palette and motion safety rules` because the document has no visual system yet.

- [ ] **Step 3: Add the complete visual system in a `<style>` block before `</head>`**

Use this CSS in the `<style>` block. It establishes the palette, poster typography, panel grid, CSS-built liquid orb, dark studio texture, case cards, real sequence rings and mobile reflow:

```css
:root { --paper:#F5F2EF; --ink:#111111; --violet:#A990F8; --acid:#DFFF00; --night:#101010; --line:rgba(17,17,17,.18); --sans:Arial, Helvetica, sans-serif; --display:Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif; }
* { box-sizing:border-box; } html { scroll-behavior:smooth; } body { margin:0; background:var(--paper); color:var(--ink); font-family:var(--sans); } a { color:inherit; text-decoration:none; } .skip-link { position:fixed; left:1rem; top:-4rem; z-index:20; background:var(--acid); padding:.8rem; font-weight:800; } .skip-link:focus { top:1rem; } :focus-visible { outline:3px solid var(--acid); outline-offset:4px; }
.rail { position:fixed; inset:0 auto 0 0; z-index:10; width:152px; display:flex; flex-direction:column; justify-content:space-between; border-right:1px solid var(--line); background:color-mix(in srgb,var(--paper) 92%,transparent); padding:28px 22px; } .brand { display:block; font-size:12px; font-weight:900; line-height:.88; letter-spacing:-.06em; } .brand-mark { display:inline-block; margin-right:6px; font-size:27px; line-height:0; transform:rotate(-17deg); } .rail nav { display:grid; gap:17px; margin-top:auto; margin-bottom:auto; font-size:10px; font-weight:800; text-transform:uppercase; } .rail nav a { transition:color .2s ease,transform .2s ease; } .rail nav a:hover { color:#7257d6; transform:translateX(3px); } .rail-cta { margin:0 -22px -28px; padding:20px 22px; background:var(--night); color:white; font-size:11px; font-weight:900; text-transform:uppercase; } .rail-cta span { float:right; color:var(--acid); font-size:18px; }
main { margin-left:152px; overflow:hidden; } .panel { position:relative; border-bottom:1px solid var(--line); } .eyebrow { margin:0; font-size:10px; font-weight:900; letter-spacing:.02em; } .eyebrow i { display:inline-block; width:7px; height:7px; margin-left:5px; border-radius:50%; background:var(--violet); } h1,h2,h3 { margin:0; font-family:var(--display); font-weight:400; line-height:.84; letter-spacing:-.045em; text-transform:uppercase; } h1 { max-width:6ch; font-size:clamp(4.8rem,8.1vw,8.9rem); } h1 em,h2 em { color:var(--violet); font-style:normal; } h2 { font-size:clamp(3.2rem,5vw,5.7rem); } .intro { max-width:250px; margin:25px 0 0; font-size:12px; line-height:1.45; } .circle-link { display:inline-flex; align-items:center; gap:10px; margin-top:27px; font-size:11px; font-weight:900; text-transform:uppercase; } .circle-link span { display:grid; width:41px; height:41px; place-items:center; border-radius:50%; background:var(--ink); color:#fff; font-size:19px; transition:transform .25s ease,background .25s ease; } .circle-link:hover span { transform:rotate(45deg); background:#7257d6; } .text-link { display:inline-flex; gap:12px; align-items:center; font-size:10px; font-weight:900; text-transform:uppercase; } .text-link span { font-size:19px; } 
.hero { min-height:770px; display:grid; grid-template-columns:minmax(305px,35%) 1fr; grid-template-rows:1fr auto; padding:32px 32px 30px; } .hero-copy { position:relative; z-index:2; } .orb-stage { position:absolute; inset:5% 6% 12% 28%; display:grid; place-items:center; isolation:isolate; } .orb { position:absolute; width:min(34vw,460px); aspect-ratio:1; border-radius:47% 53% 58% 42% / 40% 38% 62% 60%; filter:blur(.2px); box-shadow:inset 23px 16px 30px rgba(255,255,255,.42), inset -28px -22px 40px rgba(0,0,0,.35), 18px 32px 48px rgba(17,17,17,.2); animation:drift 11s ease-in-out infinite alternate; } .orb-violet { z-index:1; transform:rotate(20deg) translate(-9%, -17%); background:radial-gradient(circle at 38% 24%,#eee8ff 0 5%,transparent 16%),radial-gradient(circle at 72% 70%,#6b4fc9 0 10%,transparent 31%),linear-gradient(135deg,#e8e0ff,#a990f8 52%,#6045bb); } .orb-lime { z-index:2; width:min(27vw,367px); transform:rotate(-38deg) translate(21%,17%); background:radial-gradient(circle at 34% 31%,#f6ffb8 0 7%,transparent 19%),linear-gradient(145deg,#ecff2e,#dfff00 36%,#a7bb00); mix-blend-mode:multiply; } .orb-black { z-index:3; width:min(25vw,340px); transform:rotate(48deg) translate(-2%,22%); background:radial-gradient(circle at 30% 20%,#585858,transparent 24%),linear-gradient(135deg,#555,#020202 57%,#4d4d4d); } .orb-glint { z-index:4; width:min(18vw,235px); aspect-ratio:1; border:3px solid rgba(255,255,255,.82); border-radius:57% 43% 52% 48%; transform:rotate(-28deg) translate(-18%,-32%); filter:blur(1px); } .orb-note { position:absolute; z-index:5; font-size:42px; font-weight:100; } .note-a { right:3%; bottom:22%; transform:rotate(-30deg); } .note-b { top:7%; right:22%; color:var(--acid); } .stats { z-index:3; grid-column:1/-1; display:flex; gap:clamp(25px,7vw,100px); margin:0; padding-top:25px; border-top:1px solid var(--line); } .stats div { display:grid; gap:4px; } .stats dt { font-size:24px; font-weight:400; } .stats dd { margin:0; font-size:9px; font-weight:900; text-transform:uppercase; }
.services { display:grid; grid-template-columns:37% 63%; min-height:520px; } .section-heading,.service-list { padding:34px 32px; } .section-heading { border-right:1px solid var(--line); } .section-heading h2 { margin-top:25px; } .service-list { display:grid; align-content:center; gap:18px; margin:0; list-style:none; } .service-list li { display:grid; grid-template-columns:205px minmax(0,1fr); gap:12px; align-items:baseline; } .service-list b { font-size:12px; text-transform:uppercase; } .service-list span { font-size:11px; color:#494949; } .services .text-link { position:absolute; bottom:32px; left:calc(37% + 32px); }
.studio { min-height:520px; display:grid; grid-template-columns:64% 36%; background:var(--night); color:#fff; } .studio-image,.contact-photo { min-height:320px; background:linear-gradient(135deg,rgba(8,8,8,.25),rgba(8,8,8,.78)),linear-gradient(145deg,#28223b 0 16%,#191919 16% 42%,#3c2855 43% 45%,#111 46% 100%); position:relative; overflow:hidden; } .studio-image::before,.contact-photo::before { content:''; position:absolute; inset:10% 12%; background:repeating-linear-gradient(90deg,transparent 0 48px,rgba(255,255,255,.06) 49px 50px),linear-gradient(180deg,transparent 0 47%,rgba(223,255,0,.6) 48% 49%,transparent 50%); transform:perspective(300px) rotateX(66deg); transform-origin:bottom; } .studio-copy { align-self:end; padding:32px; } .studio-copy h2 { margin:19px 0 25px; } .studio .text-link { color:var(--acid); }
.projects { display:grid; grid-template-columns:29% 1fr; gap:25px; padding:36px 32px; background:var(--violet); } .project-intro h2 { margin:21px 0; font-size:clamp(2.8rem,4vw,4.5rem); } .project-intro p:last-child { max-width:200px; font-size:11px; line-height:1.45; } .project-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:12px; align-self:center; } .project-card { position:relative; min-height:248px; display:flex; flex-direction:column; justify-content:flex-end; padding:17px; color:#fff; overflow:hidden; background:#111; } .project-card::before { content:''; position:absolute; inset:-15%; opacity:.9; } .card-one::before { background:radial-gradient(circle at 25% 35%,#b8b8b8 0 3%,transparent 4%),radial-gradient(circle at 70% 23%,#666 0 8%,transparent 9%),radial-gradient(circle at 58% 70%,#222 0 17%,transparent 18%),radial-gradient(circle at 30% 74%,#999 0 9%,transparent 10%); } .card-two::before { background:linear-gradient(110deg,transparent 0 35%,rgba(255,255,255,.43) 36% 44%,transparent 45%),radial-gradient(ellipse at 50% 45%,#bbb 0 23%,#161616 24% 40%,#080808 41%); filter:blur(5px); } .card-three::before { background:repeating-linear-gradient(144deg,transparent 0 15px,rgba(223,255,0,.65) 16px 17px,transparent 18px 34px),radial-gradient(circle at 55% 50%,#566200,transparent 43%); } .project-card > * { position:relative; z-index:1; } .project-card span,.project-card p { font-size:9px; font-weight:800; } .project-card h3 { margin:4px 0; font-size:23px; }
.approach { display:grid; grid-template-columns:37% 63%; min-height:470px; padding:36px 32px; background:var(--night); color:white; } .approach-heading h2 { margin:22px 0; font-size:clamp(3rem,4.4vw,5rem); } .lime-link { color:var(--acid); } .rings { display:grid; grid-template-columns:repeat(4,1fr); gap:9px; align-items:center; margin:0; padding:0; list-style:none; } .rings li { aspect-ratio:1; display:grid; place-content:center; padding:19px; border:4px double currentColor; border-radius:48% 52% 46% 54% / 53% 44% 56% 47%; color:#eee; text-align:center; transform:rotate(var(--turn,0deg)); } .rings li:nth-child(2){ color:var(--violet); --turn:8deg; } .rings li:nth-child(3){ color:var(--acid); --turn:-10deg; } .rings li:nth-child(4){ --turn:5deg; } .rings b,.rings strong,.rings span { display:block; } .rings b { margin-bottom:14px; font-size:10px; } .rings strong { color:#fff; font-size:10px; text-transform:uppercase; } .rings span { margin-top:6px; color:#aaa; font-size:8px; line-height:1.25; }
.trust { padding:38px 32px 30px; background:var(--acid); } .trust h2 { margin:20px 0 45px; } .trust ul { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:25px; margin:0; padding:0; list-style:none; font-size:20px; font-weight:900; } .trust li:nth-child(2) { font-style:italic; } .trust li:nth-child(4) { font-weight:400; } .trust li:nth-child(6) { font-weight:400; }
.contacts { display:grid; grid-template-columns:45% 30% 25%; align-items:stretch; background:var(--paper); } .contact-copy { padding:38px 32px; } .contact-copy h2 { margin:20px 0; font-size:clamp(3rem,4.7vw,5.6rem); } .contact-copy p { max-width:250px; font-size:12px; line-height:1.5; } .contact-photo { min-height:420px; } address { display:flex; flex-direction:column; gap:16px; padding:38px 28px; font-size:12px; font-style:normal; } address a { font-weight:800; } address p { margin:16px 0 0; line-height:1.5; } footer { display:flex; justify-content:space-between; align-items:center; gap:20px; margin-left:152px; padding:24px 32px; background:var(--night); color:#fff; font-size:9px; font-weight:800; text-transform:uppercase; } footer .brand { font-size:11px; } footer p { margin:0; color:#aaa; }
@keyframes drift { to { transform:translate(var(--shift-x,0),var(--shift-y,0)) rotate(12deg) scale(1.04); } } @media (prefers-reduced-motion:reduce) { *,*::before,*::after { animation-duration:.01ms!important; animation-iteration-count:1!important; scroll-behavior:auto!important; transition-duration:.01ms!important; } } @media (max-width:900px) { .rail { position:sticky; top:0; width:auto; height:68px; flex-direction:row; align-items:center; padding:16px 20px; border-right:0; border-bottom:1px solid var(--line); } .rail nav { display:none; } .rail-cta { margin:0; padding:11px 14px; font-size:9px; } .rail-cta br { display:none; } main,footer { margin-left:0; } .hero { min-height:730px; grid-template-columns:1fr; padding:28px 20px; } .orb-stage { inset:22% -11% 13% 8%; opacity:.9; } .orb { width:min(64vw,390px); } .orb-lime { width:min(55vw,330px); } .orb-black { width:min(50vw,300px); } .stats { gap:20px; } .services,.studio,.projects,.approach,.contacts { grid-template-columns:1fr; } .section-heading { border-right:0; border-bottom:1px solid var(--line); } .services .text-link { position:static; margin:0 32px 32px; } .studio { min-height:0; } .studio-image { min-height:300px; } .studio-copy { padding:28px 20px; } .projects { gap:25px; padding:30px 20px; } .project-grid { grid-template-columns:1fr; } .project-card { min-height:190px; } .approach { padding:30px 20px; } .rings { grid-template-columns:repeat(2,1fr); margin-top:32px; } .trust { padding:30px 20px; } .trust ul { justify-content:flex-start; } .contacts { grid-template-columns:1fr; } .contact-copy,address { padding:30px 20px; } .contact-photo { min-height:260px; } footer { align-items:flex-start; flex-direction:column; padding:24px 20px; } }
```

- [ ] **Step 4: Run the full static test suite and verify it passes**

Run: `node --test tests/site.test.mjs`

Expected: PASS with `2` passing tests.

### Task 3: Add progressive interaction and interaction tests

**Files:**
- Modify: `tests/site.test.mjs`
- Modify: `index.html`

**Interfaces:**
- Consumes: `.orb-stage`, `.orb` and anchor links from Tasks 1–2.
- Produces: cursor-responsive orb variables and unobtrusive reveal classes for panels.

- [ ] **Step 1: Add the failing interaction-source test**

Append this test to `tests/site.test.mjs`:

```js
test('the page includes the agreed progressive interactions', () => {
  assert.match(html, /new IntersectionObserver/);
  assert.match(html, /matchMedia\(['"]\(prefers-reduced-motion: reduce\)['"]\)/);
  assert.match(html, /orbStage\.addEventListener\(['"]pointermove['"]/);
  assert.match(html, /setProperty\(['"]--shift-x['"]/);
});
```

- [ ] **Step 2: Run the interaction test and verify that it fails**

Run: `node --test tests/site.test.mjs`

Expected: FAIL in `the page includes the agreed progressive interactions` because the document has no enhancement code yet.

- [ ] **Step 3: Add progressive enhancement code in a `<script>` block before `</body>`**

Use this code inside the new script block. It respects reduced-motion preferences, reveals sections only when JavaScript is available, and only responds to fine-pointer cursor movement:

```js
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const orbStage = document.querySelector('.orb-stage');

if (!reduceMotion && orbStage && window.matchMedia('(pointer: fine)').matches) {
  orbStage.addEventListener('pointermove', (event) => {
    const rect = orbStage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    orbStage.style.setProperty('--shift-x', `${x * 20}px`);
    orbStage.style.setProperty('--shift-y', `${y * 18}px`);
  });
  orbStage.addEventListener('pointerleave', () => {
    orbStage.style.setProperty('--shift-x', '0px');
    orbStage.style.setProperty('--shift-y', '0px');
  });
}

if (!reduceMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('has-js');
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.08 });
  document.querySelectorAll('.panel:not(.hero)').forEach((panel) => observer.observe(panel));
}
```

Append these rules immediately before the reduced-motion media query in the existing CSS:

```css
.has-js .panel:not(.hero) { opacity:0; transform:translateY(18px); transition:opacity .55s ease,transform .55s ease; }
.has-js .panel.is-visible { opacity:1; transform:translateY(0); }
```

- [ ] **Step 4: Run the full interaction test suite and verify it passes**

Run: `node --test tests/site.test.mjs`

Expected: PASS with `3` passing tests.

### Task 4: Verify the delivered page

**Files:**
- Verify: `index.html`
- Verify: `tests/site.test.mjs`

**Interfaces:**
- Consumes: the standalone page and the static contract tests from prior tasks.
- Produces: a verified, browser-openable delivery.

- [ ] **Step 1: Run all automated checks**

Run: `node --test tests/site.test.mjs`

Expected: PASS with `3` passing tests and `0` failures.

- [ ] **Step 2: Launch a local static server for browser inspection**

Run: `python3 -m http.server 4173`

Expected: server responds to `http://localhost:4173/` with the site content.

- [ ] **Step 3: Inspect two viewport widths and keyboard focus**

At 1440px wide, verify the fixed left rail, hero poster, organic orb and 30/40/30 editorial rhythm. At 390px wide, verify the compact rail, a single-column sequence, readable heading and non-overlapping CTAs. Tab from the document start: the skip link and each CTA should display the acid focus ring.

- [ ] **Step 4: Verify low-motion behaviour**

Enable reduced motion in the browser rendering environment. Reload the page and verify the orb does not drift and panels do not animate into view.

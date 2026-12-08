// node gen.mjs  -> writes the 8 pages on the taste kit (system.css, motion, moments)
import { writeFileSync } from "node:fs";

const P = id => `assets/img/photo-${id}`;
const pic = (id, alt, w = 1280, h = 853, extra = "") => `<img src="${P(id)}.webp" srcset="${P(id)}-500.webp 500w, ${P(id)}-960.webp 960w, ${P(id)}.webp 1280w" sizes="(max-width: 1023px) 100vw, 50vw" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async" data-source="stand-in" data-subject="stand-in"${extra}>`;
const one = (id, alt, w = 1280, h = 853) => `<img src="${P(id)}.webp" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async" data-source="stand-in" data-subject="stand-in">`;
const own = (f, alt, extra = "") => `<img src="assets/img/${f}" alt="${alt}" loading="lazy" decoding="async" data-source="client" data-subject="client"${extra}>`;
const arrow = `<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>`;

const svc = [
  ["tv-ctv-media-buying", "TV and CTV buying", "Linear, DRTV and streaming"],
  ["paid-social-advertising", "Paid social and influencer", "Meta, TikTok and creators"],
  ["digital-influencer-marketing", "Search and programmatic", "Google, display and audio"],
  ["data-research-attribution", "Research and attribution", "Audience data and measurement"],
];

const head = (title, desc, slug, moments = []) => `<!doctype html>
<html lang="en" data-type="service" data-radius="soft" data-buttons="solid" data-motion>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="assets/img/hero.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/img/logo-reverse.png">
<meta name="theme-color" content="#f3f1ea">
<meta name="site-kind" content="other"><meta name="page-type" content="service">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400..700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/system.css">
<link rel="stylesheet" href="assets/ui/cards.css">
<link rel="stylesheet" href="assets/motion/motion.css">
<link rel="stylesheet" href="assets/layout/layout.css">
<link rel="stylesheet" href="assets/icons/icon.css">
<style>
:root {
  --p-bg: #f3f1ea; --p-surface: #e9e6dc; --p-ink: #0a2a33; --p-muted: #3f5a64;
  --p-accent: #0c4152; --p-accent-ink: #f3f1ea; --p-action: #0c4152; --p-action-ink: #f3f1ea;
  --p-inv-bg: #0a2a33; --p-inv-surface: #1a363e; --p-inv-ink: #f3f1ea; --p-inv-muted: #949fa0;
  --p-inv-accent: #f3f1ea; --p-inv-accent-ink: #0a2a33; --p-inv-action: #f3f1ea; --p-inv-action-ink: #0a2a33;
  --font-display: "Hanken Grotesk", system-ui, sans-serif;
  --font-text: "Hanken Grotesk", system-ui, sans-serif;
  --display-weight: 500; --display-tracking: -0.03em; --display-tracking-xl: -0.038em;
}
</style>
<link rel="stylesheet" href="css/page.css?v=4">
<link rel="stylesheet" href="css/bold.css?v=14">
<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
${moments.length ? `<script>document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>
<link rel="modulepreload" href="assets/moments/moments.js"><link rel="modulepreload" href="assets/moments/lib.js">
${moments.map(m => `<link rel="modulepreload" href="assets/moments/${m}/moment.js">`).join("")}` : ""}
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "BB3 Advertising", url: "https://www.bb3advertising.com", email: "Hello@bb3advertising.com", founder: { "@type": "Person", name: "Ariel Brooks Benz" }, parentOrganization: { "@type": "Organization", name: "Megabite LLC" } })}</script>
</head>
<body>
<header class="nav">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">Skip to content</a>
    <a class="nav__logo" href="index.html"><img class="nav__img" src="assets/img/logo-reverse.png" alt="" width="44" height="32" style="height:32px;width:auto;filter:brightness(0)"><span>BB3 Advertising</span></a>
    <nav class="nav__links" aria-label="Main">
      <div class="nav__item">
        <a class="nav__link" href="tv-ctv-media-buying.html">Services <svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        <div class="nav__menu"><div class="wrap grid">
          <div class="menu-col span-6">${svc.slice(0, 2).map(([s, n, d]) => `<a href="${s}.html">${n}<span>${d}</span></a>`).join("")}</div>
          <div class="menu-col span-6">${svc.slice(2).map(([s, n, d]) => `<a href="${s}.html">${n}<span>${d}</span></a>`).join("")}</div>
        </div></div>
      </div>
      <div class="nav__item"><a class="nav__link" href="casestudies.html"${slug === "casestudies" ? ' aria-current="page"' : ""}>Results</a></div>
      <div class="nav__item"><a class="nav__link" href="ourwork.html"${slug === "ourwork" ? ' aria-current="page"' : ""}>Work</a></div>
      <div class="nav__item"><a class="nav__link" href="blog.html"${/^(blog|post)/.test(slug) ? ' aria-current="page"' : ""}>Blog</a></div>
      <div class="nav__item"><a class="nav__link" href="team.html"${slug === "team" ? ' aria-current="page"' : ""}>About</a></div>
    </nav>
    <div class="nav__actions"><a class="btn btn--primary" href="contact.html">Book an intro</a></div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menu"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
  </div>
</header>
<main id="top">`;

const foot = (closeH = "Book an intro", closeP = "Tell us about your brand and your monthly media budget.", closeHref = "contact.html", closeBtn = "Book an intro") => `</main>
<footer class="footer closing" id="contact" aria-labelledby="close-h">
  <div class="wrap">
    <div class="closing__cta close--type">
      <div class="section-head"><h2 id="close-h">${closeH}</h2><p>${closeP}</p></div>
      <a class="btn btn--primary btn--xl btn--wide" href="${closeHref}">${closeBtn}${arrow}</a>
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-4"><a class="nav__logo" href="index.html"><span>BB3 Advertising</span></a><p class="footer__lede">Independent media buying for challenger brands.</p></div>
        <div class="span-2 footer__col"><h3>Services</h3><ul>${svc.map(([s, n]) => `<li><a href="${s}.html">${n}</a></li>`).join("")}</ul></div>
        <div class="span-2 footer__col"><h3>Company</h3><ul><li><a href="casestudies.html">Results</a></li><li><a href="ourwork.html">Work</a></li><li><a href="blog.html">Blog</a></li><li><a href="team.html">About</a></li><li><a href="contact.html">Contact</a></li></ul></div>
        <div class="span-2 footer__col"><h3>Offices</h3><ul><li>Los Angeles</li><li>Atlanta</li><li>New York</li><li>London</li></ul></div>
        <div class="span-2 footer__col"><h3>Write</h3><ul><li><a href="mailto:Hello@bb3advertising.com">Email us</a></li></ul></div>
      </div>
      <div class="fw" aria-hidden="true">${[..."BB3"].map((l, i) => `<span class="fw__l" style="--i:${i}">${l}</span>`).join("")}</div>
      <div class="footer__legal">
        <span>© 2026 Megabite LLC. BB3 Advertising is a DBA of Megabite LLC.</span>
        <div class="socials"></div>
        <a class="credits" href="credits.html">Photographs via Wikimedia Commons</a>
      </div>
    </div>
  </div>
</footer>
<script type="module" src="assets/system.js"></script>
<script type="module" src="assets/motion/motion.js"></script>
<script type="module" src="assets/layout/layout.js"></script>
<script src="assets/vendor/motion.js" defer></script>
<script src="assets/flair.js?v=4" defer></script>
<script src="assets/bold.js?v=1" defer></script>
</body></html>`;

const hero = (h1, lead, img, alt, facts, extraBtn = "", href = "contact.html", label = "Book an intro", src = "client") => `
  <section class="hero hero--photo" data-enter data-calm="left" aria-labelledby="hero-h">
    <img class="hero__bg" src="assets/img/${img}" alt="${alt}" style="--ly-pos: 50% 50%; --ly-pos-phone: 70% 50%" fetchpriority="high" data-source="${src}" data-subject="${src}">
    <div class="wrap"><div class="hero-text">
      <div class="hero__text">
        <h1 id="hero-h">${h1}</h1>
        <p class="hero__lead">${lead}</p>
        <div class="btn-row"><a class="btn btn--primary" href="${href}">${label}${arrow}</a>${extraBtn}</div>
      </div>
      <dl class="hero__facts">${facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
    </div></div>
  </section>`;

const heroFacts = [["Recognition", "Inc. 5000 in 2024 and 2025"], ["Record", "14+ years of positive cash flow"], ["Offices", "Los Angeles, Atlanta, New York, London"]];

const boldHero = () => `
  <section class="bhero" aria-labelledby="hero-h">
    <canvas class="bhero__gl" aria-hidden="true"></canvas>
    <div class="bhero__in">
      <div>
        <p class="bhero__kicker">Independent media buying agency</p>
        <h1 id="hero-h">Media buying for challenger brands</h1>
        <p class="bhero__lead">BB3 plans, buys and measures TV, streaming and social media for brands up against bigger budgets.</p>
        <div class="btn-row"><a class="btn btn--primary" href="contact.html">Book an intro${arrow}</a><a class="btn btn--secondary" href="casestudies.html">See the results</a></div>
      </div>
      <figure class="bhero__card"><img src="assets/img/hero.jpg" alt="A television in a modern living space" fetchpriority="high"><figcaption class="bhero__badge"><span><b>Inc. 5000</b> in 2024 and 2025</span><span>Los Angeles · Atlanta · New York · London</span></figcaption></figure>
      <dl class="bhero__facts">${heroFacts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
    </div>
  </section>
  <div class="marq" aria-label="Brands we have bought media for"><div class="marq__track">${[0, 1].map(() => ["Life Alert", "Color Wow", "Murad", "Curlsmith", "Trifo", "Audien Hearing", "Lear Capital", "ClearUp", "InventHelp", "BrushGuard", "MicroGen", "YayYo", "Giving Machine"].map(n => `<span>${n}</span><i></i>`).join("")).join("")}</div></div>`;

const field = (id, label, type = "text", ac = "off", err = "Fill in this field.") => `<div class="field"><label for="${id}">${label}</label><input id="${id}" name="${id}" type="${type}" autocomplete="${ac}" required aria-describedby="${id}-err"><p class="field__error" id="${id}-err" hidden>${err}</p></div>`;

const faqItems = `
      <div class="faq__item"><h3>What is a media buying agency?</h3><p>It plans, negotiates, buys and optimizes paid advertising across TV, CTV, radio, digital, social and out-of-home. Strong ones use data and direct relationships with media owners to get better rates and placements.</p></div>
      <div class="faq__item"><h3>How are media agencies paid?</h3><p>Usually a percentage of media spend (10-15% traditional, 10-20% digital), a flat retainer ($5,000 to $50,000+ a month), or fees tied to ROAS or CPA.</p></div>
      <div class="faq__item"><h3>What is the 70/20/10 rule?</h3><p>70% on proven channels, 20% on emerging channels with early signals, 10% on experiments.</p></div>
      <div class="faq__item"><h3>Who are the Big 5 agencies?</h3><p>WPP (GroupM), Omnicom, Publicis, IPG and Dentsu. BB3 is an independent alternative built for ROAS-focused brands.</p></div>
`;

// ------------------------------------------------ home
const home = head("BB3 Advertising | TV, streaming and social media buying", "Independent media buying agency for challenger brands: TV, CTV, paid social, search and attribution. Inc. 5000 in 2024 and 2025.", "home", ["photo-chapters", "word-highlight"]) +
  boldHero() + `

  <section class="section" id="clients" aria-labelledby="clients-h">
    <div class="wrap grid grid--middle">
      <div class="span-6">
        <div class="section-head"><h2 id="clients-h">Brands we have bought media for</h2></div>
        <p class="names" aria-label="Client list">Life Alert, Color Wow, Murad, Curlsmith, Trifo, Audien Hearing, Lear Capital, ClearUp, InventHelp, BrushGuard, MicroGen, YayYo and Giving Machine.</p>
        <figure class="quote"><blockquote>I can’t say enough good things about Ariel and the impressive team at BB3. Over my career, I’ve had the opportunity to work with numerous influencer agencies, and they’re among the very best.</blockquote>
          <div class="person"><span><span class="person__name">Matt Konigsmark</span><span class="person__role">Chief Marketing Officer, Lear Capital</span></span></div></figure>
      </div>
      <div class="frame frame--photo frame--fill span-6 start-7">${own("screens.jpg", "A wall of streaming screens in blue light", ' class="frame__img"')}</div>
    </div>
  </section>

  <section class="section" id="channels" aria-labelledby="channels-h">
    <div class="wrap">
      <div class="section-head"><h2 id="channels-h">Media channels we buy</h2></div>
      <ul class="rows channels">
        <li><span class="rows__name"><a href="tv-ctv-media-buying.html">TV and DRTV</a></span><p>Linear, broadcast, cable and syndication in every major US market, with every post-buy reconciled.</p><span class="rows__value">Broadcast, cable, syndication</span></li>
        <li><span class="rows__name"><a href="tv-ctv-media-buying.html">CTV and OTT</a></span><p>Streaming buys with attribution back to web and offline conversions.</p><span class="rows__value icons"><img class="ic ic-40 ic-wide" src="assets/icons/roku.svg" alt="Roku" width="40" height="13"><img class="ic ic-40 ic-land" src="assets/icons/youtube.svg" alt="YouTube" width="40" height="29"><img class="ic ic-40 ic-tall" src="assets/icons/netflix.svg" alt="Netflix" width="20" height="40"></span></li>
        <li><span class="rows__name"><a href="paid-social-advertising.html">Paid social and influencer</a></span><p>Creative testing, audience strategy and creator campaigns, aimed at return on ad spend.</p><span class="rows__value icons"><img class="ic ic-40 ic-land" src="assets/icons/meta.svg" alt="Meta" width="40" height="27"><img class="ic ic-40 ic-ink" src="assets/icons/tiktok.svg" alt="TikTok" width="35" height="40"><img class="ic ic-40" src="assets/icons/snapchat.svg" alt="Snapchat" width="40" height="37"><img class="ic ic-40" src="assets/icons/pinterest.svg" alt="Pinterest" width="40" height="40"></span></li>
        <li><span class="rows__name"><a href="digital-influencer-marketing.html">Search and programmatic</a></span><p>Search, Performance Max, Shopping, display and audio, with tracking that feeds the platforms clean signal.</p><span class="rows__value icons"><img class="ic ic-40" src="assets/icons/google.svg" alt="Google" width="40" height="40"><img class="ic ic-40" src="assets/icons/spotify.svg" alt="Spotify" width="40" height="40"></span></li>
        <li><span class="rows__name"><a href="data-research-attribution.html">Research and attribution</a></span><p>Multi-touch attribution, media mix modeling and incrementality tests, plus the audience research behind every plan.</p><span class="rows__value">iSpot, Keen, Datorama</span></li>
      </ul>
    </div>
  </section>

  <section class="section" id="start" data-moment="photo-chapters" aria-labelledby="start-h">
    <div class="wrap mo-ph">
      <div class="mo-ph__head"><h2 id="start-h">How a media buy starts</h2><p>Three steps before a dollar moves.</p></div>
      <ol class="mo-ph__list">
        <li class="mo-ph__ch"><figure class="mo-ph__pic">${one("f58816981", "A man checking a phone beside an open laptop")}</figure><h3>Discovery call</h3><p>We learn your business and your goals first. Senior team members stay with you at every step.</p></li>
        <li class="mo-ph__ch"><figure class="mo-ph__pic">${own("data.jpg", "An analytics dashboard on a laptop")}</figure><h3>Diagnostics</h3><p>We research demographics, viewing patterns and audience fit on every platform, with third-party data and attribution partners.</p></li>
        <li class="mo-ph__ch"><figure class="mo-ph__pic">${one("f61684225", "A laptop on a tidy desk by a window")}</figure><h3>Onboarding</h3><p>We build the plan around results and not around a medium, then scale it profitably. The aim is a net revenue stream.</p></li>
      </ol>
    </div>
  </section>

  <section class="section section--ink" id="results" style="--hm: 2" aria-labelledby="results-h">
    <div class="wrap grid grid--middle">
      <div class="span-6">
        <div class="section-head"><h2 id="results-h">Customer results</h2></div>
        <dl class="stats">
          <div><dt class="t-stat">245%</dt><dd class="t-small">More foot traffic for a challenger furniture brand. Sales grew to $2m.</dd></div>
          <div><dt class="t-stat">196%</dt><dd class="t-small">Growth in profitable media buys for an e-commerce brand, at over $2.20 in sales per $1.</dd></div>
          <div><dt class="t-stat">76%</dt><dd class="t-small">Of orders came from new customers when an e-commerce brand moved into streaming.</dd></div>
          <div><dt class="t-stat">24%</dt><dd class="t-small">Market share gain in a year for a senior service that had worn out its media mix.</dd></div>
        </dl>
        <p><a class="link" href="casestudies.html">Read the case studies</a></p>
      </div>
      <div class="panel span-6 start-7" style="--p-h: 540px"><img class="frame__img" src="assets/img/photo-f61682752.webp" width="1280" height="848" alt="A laptop and a keyboard on a wooden desk" loading="lazy" decoding="async" data-source="stand-in" data-subject="stand-in"></div>
    </div>
  </section>

  <section class="section statement" id="independent" data-moment="word-highlight" aria-label="Independent">
    <div class="wrap">
      <p class="t-label">Independent</p>
      <p class="mo-wh__text">The big holding-company agencies control most of global media spend. BB3 was built for the brands they overlook: independent, led by senior people and measured on <strong>return</strong>.</p>
    </div>
  </section>

  <section class="section" id="terms" aria-labelledby="terms-h">
    <div class="wrap grid grid--middle">
      <div class="span-6">
        <div class="section-head"><h2 id="terms-h">What you get with an independent agency</h2></div>
        <ol class="rows pts">
          <li><span class="rows__name">Senior-level service</span><p>Every client works directly with senior strategists.</p></li>
          <li><span class="rows__name">Buying power, no bureaucracy</span><p>Holding-company-competitive rates, independent execution.</p></li>
          <li><span class="rows__name">Transparent fees</span><p>No hidden markups. You see the real media costs.</p></li>
          <li><span class="rows__name">Performance first</span><p>Every dollar is measured against ROAS, CAC and LTV.</p></li>
          <li><span class="rows__name">One funnel</span><p>TV, CTV, social, search, influencer and affiliate are planned and reported together.</p></li>
        </ol>
      </div>
      <div class="frame frame--photo frame--fill span-6 start-7">${pic("f61739578", "A laptop and lamp on a clean desk with stacked books", 1280, 853, ' class="frame__img"')}</div>
    </div>
  </section>

  <section class="section" id="people" aria-labelledby="people-h">
    <div class="wrap grid grid--middle">
      <div class="span-6">
        <div class="section-head"><h2 id="people-h">Team and offices</h2></div>
        <p class="t-lead">Ariel founded BB3 and has spent more than 14 years leading media teams across television, CTV, programmatic, social and digital.</p>
        <ul class="rows"><li><span class="rows__name">Los Angeles</span><span class="rows__value">US</span></li><li><span class="rows__name">Atlanta</span><span class="rows__value">US</span></li><li><span class="rows__name">New York</span><span class="rows__value">US</span></li><li><span class="rows__name">London</span><span class="rows__value">UK</span></li></ul>
        <p><a class="link" href="team.html">Meet the team</a></p>
      </div>
      <div class="panel span-6 start-7" style="--p-h: 540px"><img class="frame__img" src="assets/img/photo-f63306709.webp" width="1280" height="821" alt="Downtown Los Angeles skyscrapers under a blue sky" loading="lazy" decoding="async" data-source="stand-in" data-subject="stand-in"></div>
    </div>
  </section>

  <section class="section" id="faq" aria-labelledby="faq-h"><div class="wrap">
    <div class="section-head"><h2 id="faq-h">Questions we hear</h2></div><div class="faq">${faqItems}</div>
  </div></section>

  <section class="section" id="intro" aria-labelledby="intro-h">
    <div class="wrap grid grid--middle">
      <div class="span-6">
        <div class="section-head"><h2 id="intro-h">Become a client</h2><p>Tell us about your brand and your monthly media budget.</p></div>
        <p><a class="link" href="mailto:Hello@bb3advertising.com">Hello@bb3advertising.com</a><br>US +1 404 414 4186<br>UK +44 748 439 2486</p>
        <form class="form" action="mailto:Hello@bb3advertising.com" method="post" enctype="text/plain" data-endpoint="" data-sent="Your intro request is in." novalidate>
          ${field("name", "Name", "text", "name", "Write your name.")}
          ${field("email", "Email", "email", "email", "Write an email address with an @, like name@example.com.")}
          ${field("site", "Website", "url", "url", "Write your website address.")}
          ${field("budget", "Monthly media budget", "text", "off", "Write your estimated monthly media budget.")}
          ${field("services", "Services you are interested in", "text", "off", "Write which services interest you.")}
          <div class="btn-row"><button class="btn btn--primary" type="submit">Book an intro</button></div>
          <p class="form__status" role="status" data-form-status></p>
        </form>
      </div>
      <div class="panel span-6 start-7" style="--p-h: 620px">${pic("f67537455", "Two people shaking hands across a coffee table", 1280, 853, ' class="frame__img"')}</div>
    </div>
  </section>

` + foot();

// ------------------------------------------------ inner pages
const tags = t => t.length ? `<p class="plat">${t.join(", ")}.</p>` : "";
const ph = (f, alt, w = 1280, h = 853) => /^f\d/.test(f)
  ? `<img class="frame__img" src="assets/img/photo-${f}.webp" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async" data-source="stand-in" data-subject="stand-in">`
  : `<img class="frame__img" src="assets/img/${f}" alt="${alt}" loading="lazy" decoding="async" data-source="client" data-subject="client">`;
const sec = (id, h2, paras, t, img, alt, extra = "") => `
  <section class="section" id="${id}" aria-labelledby="${id}-h"><div class="wrap grid grid--middle">
    <div class="span-6"><div class="section-head"><h2 id="${id}-h">${h2}</h2></div>${paras.map(x => `<p>${x}</p>`).join("")}${tags(t)}${extra}</div>
    <div class="panel span-6 start-7" style="--p-h: 480px">${ph(img, alt)}</div>
  </div></section>`;
const stmt = (label, text) => `
  <section class="section statement" data-moment="word-highlight" aria-label="${label}"><div class="wrap"><p class="t-label">${label}</p><p class="mo-wh__text">${text}</p></div></section>`;
const inner = (slug, title, desc, h1, lead, img, alt, secs, statement) => head(`${title} | BB3 Advertising`, desc, slug, ["word-highlight"]) +
  hero(h1, lead, img, alt, heroFacts) + secs.join("") + statement + foot();

const A = { desk: ["f61739578", "A laptop and lamp on a clean desk with stacked books"], phone: ["f58816981", "A man checking a phone beside an open laptop"], tidy: ["f61684225", "A laptop on a tidy desk by a window"], keys: ["f61682752", "A laptop and a keyboard on a wooden desk"], sky: ["f63306709", "Downtown Los Angeles skyscrapers under a blue sky"], hand: ["f67537455", "Two people shaking hands across a coffee shop table"], screens: ["screens.jpg", "A wall of streaming screens in blue light"], data: ["data.jpg", "An analytics dashboard on a laptop"], tv: ["hero.jpg", "A television in a modern living space"] };
const S = (k, id, h2, paras, t) => sec(id, h2, paras, t, ...A[k]);

const pages = {
  index: home,
  "tv-ctv-media-buying": inner("tv-ctv-media-buying", "TV and CTV media buying", "TV, DRTV and connected TV media buying for performance brands.", "TV and CTV buying", "TV and CTV reach people in their living rooms. We buy linear across every major US market and streaming on 9 platforms.", "hero.jpg", A.tv[1], [
    S("screens", "tv", "TV and DRTV media buying", ["Linear, broadcast, cable, syndication and DRTV across every major US market. We negotiate rates, secure premium dayparts, run per-inquiry tests and reconcile every post-buy.", "New targeting and tracking let TV drive social engagement and direct response as well as awareness."], ["Broadcast", "Cable", "Syndication", "DRTV"]),
    S("tidy", "ctv", "CTV and OTT media buying", ["Full-funnel CTV that pairs the credibility of TV with digital targeting, on any connected device. Cross-device tracking sends viewers to your site or store.", "Contextual personas, third-party data segments and private marketplace deals on premium inventory, with attribution back to web and offline conversions."], ["Hulu", "YouTube TV", "Roku", "Samsung Ads", "Netflix Ads", "Disney+", "Paramount+", "Tubi", "Pluto"]),
  ].map((x, i) => x), stmt("TV and CTV", "TV is often the platform of choice for brand awareness, and new technology now makes it precise enough to drive social engagement and direct <strong>response</strong>.")),
  "paid-social-advertising": inner("paid-social-advertising", "Paid social and influencer marketing", "Paid social and influencer campaigns for challenger brands, planned for return on ad spend.", "Paid social and influencer buying", "Creators and paid social run as one system across 7 platforms, planned and reported against the same goal.", "screens.jpg", A.screens[1], [
    S("phone", "influencer", "Influencer campaign services", ["We handle every part of a creator campaign: strategy, creator sourcing, contracts, whitelisting, usage rights, management and performance reporting.", "We use tooling to screen out fake followers, and rank creators on a dynamic benchmark for the quality of their content and network."], []),
    S("keys", "social", "Paid social media buying", ["Strategy, creative testing and full-funnel campaign architecture for e-commerce stores, tech startups, gaming studios, fintech brands and subscription services.", "Targeting draws on interest and behavioural data and on first- and second-party customer lists."], ["Meta", "TikTok", "TikTok Shop", "Snapchat", "Pinterest", "X", "LinkedIn"]),
  ], stmt("Paid social", "As a BB3 client you get the paid social strategies and proprietary technology we use to accelerate <strong>return on ad spend</strong> for e-commerce stores, tech startups, gaming studios, fintech brands and subscription services.")),
  "digital-influencer-marketing": inner("digital-influencer-marketing", "Search, display and programmatic buying", "Paid search, display, programmatic, audio and affiliate buying for brands with limited budgets.", "Google and programmatic media buying", "4 buying services, one tracking setup: we keep costs low and build tracking first, so platform algorithms learn from the right conversions.", "data.jpg", A.data[1], [
    S("keys", "search", "Paid search media buying", ["We learn your business, competitors, audience and market before building a strategy. Conversion tracking and server-side pixels give the platforms clean signal.", "Pay-per-click campaigns aimed at business value, whether the goal is awareness or conversions."], ["Google Ads", "Performance Max", "Demand Gen", "YouTube", "Shopping", "Microsoft Ads"]),
    S("screens", "display", "Display and programmatic buying", ["Display works when the audience, the creative and the optimization are right. We buy it across display, video, audio and CTV inventory."], ["The Trade Desk", "DV360", "Amazon DSP"]),
    S("phone", "audio", "Radio, audio and affiliate services", ["Terrestrial, satellite, podcast and streaming audio, plus affiliate programs with network management, partner recruitment and CPA-based growth."], ["Spotify", "Pandora", "iHeart"]),
  ], stmt("Digital", "We help brands with limited resources reach their marketing goals by constantly gathering and analyzing data, so every <strong>decision</strong> rests on evidence.")),
  "data-research-attribution": inner("data-research-attribution", "Research and attribution", "Audience research, multi-touch attribution, media mix modeling and incrementality testing.", "Media research and attribution", "Every decision on a BB3 plan starts from data we collected and ends in data we can check.", "data.jpg", A.data[1], [
    S("desk", "research", "Audience research services", ["We invest in research tools and partner with leaders in third-party data and attribution. We study demographics, psychographics, viewing patterns and audience fit across every platform, so we reach your audience wherever they are watching."], []),
    S("tidy", "attribution", "Attribution and measurement services", ["Multi-touch attribution, media mix modeling and incrementality testing, with custom dashboards. Media data is collected and analyzed, and drives fact-based optimization."], ["iSpot", "Keen Decision Systems", "Datorama"]),
  ], stmt("Research", "We invest heavily in research tools and partner with the leaders in third-party data and attribution, so we have the best <strong>insights</strong> on our side.")),
};

const cs = [
  ["Increasing market share", "A leading service for senior citizens was winning fewer new clients as its media wore out.", "We formed partnerships on untapped media platforms and moved beyond the limited traditional mix. We targeted caregivers, an audience the client had left unreached.", "The station base grew and market share rose about 24% year over year. BB3 now books the client’s market share of media.", [["60,000+", "new leads in year one"], ["70+", "new networks and platforms"], ["~24%", "market share gain"]], "phone"],
  ["Driving online sales", "An e-commerce brand in a category many outlets avoid struggled to reach its audience.", "Research on first- and third-party data defined the audience. We used interest-based video, competitive research and tasteful creative to win station approvals, then went to national cable and OTT.", "Station approvals rose sharply, and profitable sales to new customers grew through untapped outlets.", [["196%", "growth in profitable media buys"], ["5 to 80+", "networks"], ["$2.20+", "in direct sales per $1"]], "keys"],
  ["OTT for e-commerce", "An e-commerce brand wanted to reach younger viewers that TV and social had not. High CPMs and entry costs are a barrier on streaming.", "Contextual targeting with in-market third-party segments, plus geolocation, networks and devices with strong visit rates. We excluded 36 months of past site visitors so the campaign reached only new people.", "Streaming became a new profitable revenue stream and brought in a new demographic. The brand was among the first D2C successes on OTT.", [["60,000+", "orders attributed by offer code"], ["$2M+", "in sales"], ["76%", "of orders from new customers"]], "tidy"],
  ["Financial services", "A lending challenger was new to TV and unsure how to move viewers from trusted providers.", "Three stop-animation creatives covered the pitfalls of existing providers. First- and third-party data pointed us to viewers most likely to need the service.", "Targeting viewers in the market for new loans lifted brand awareness and site visits. The company went on to launch other lending and credit services.", [["5,000+", "new leads in year one"], ["10+", "networks incl. CNN, USA, MTV"], ["30,000+", "in-market viewers reached"]], "desk"],
  ["CBD", "A CBD company wanted to be the first brand of its kind on national TV, with no CBD advertiser on air in the US.", "We defined the most compelling benefits with the client and built a creative that educated viewers and drove them to buy online.", "Top network approvals let the brand scale beyond social and digital, with a profitable new revenue stream.", [["60,000+", "site visits"], ["30,000+", "attributed orders"], ["$250,000+", "in directly attributed sales"]], "hand"],
  ["Drive to retail", "A challenger furniture brand wanted market share against big chains, and store traffic, on a modest budget.", "A 360 omni-channel campaign using social, email, radio, public relations and community outreach.", "The brand passed its break-even benchmark into profitability, and recognition grew along with sales.", [["245%", "more foot traffic"], ["$2m", "in sales"]], "sky"],
];
pages.casestudies = head("Results and case studies | BB3 Advertising", "Case studies from BB3 Advertising: TV, CTV, paid social and omnichannel campaigns for challenger brands.", "casestudies", ["word-highlight"]) +
  hero("Media buying client results", "Six client examples, with the figures BB3 reported for each.", "screens.jpg", A.screens[1], heroFacts) +
  cs.map((c, i) => `
  <section class="section" id="cs${i}" style="--hm: 2" aria-labelledby="cs${i}-h"><div class="wrap grid grid--middle">
    <div class="span-6"><p class="t-label">0${i + 1}</p><div class="section-head"><h2 id="cs${i}-h">Client example: ${c[0]}</h2></div>
      <dl class="case"><div><dt>Challenge</dt><dd>${c[1]}</dd></div><div><dt>Approach</dt><dd>${c[2]}</dd></div><div><dt>Result</dt><dd>${c[3]}</dd></div></dl>
      <dl class="stats stats--row">${c[4].map(f => `<div><dt class="t-stat">${f[0]}</dt><dd class="t-small">${f[1]}</dd></div>`).join("")}</dl></div>
    <div class="panel span-6 start-7" style="--p-h: 520px">${ph(...A[c[5]])}</div>
  </div></section>`).join("") +
  stmt("Case studies", "Every client is unique, and every campaign presents a new challenge. We thrive on finding ways to tackle these challenges to ensure we drive our client’s <strong>businesses</strong> forward.") + foot();

pages.team = head("About BB3 Advertising | Independent media buying", "BB3 Advertising is an independent media buying agency led by founder Ariel Brooks Benz, with offices in Los Angeles, Atlanta, New York and London.", "team", ["word-highlight"]) +
  hero("The media buyers behind BB3", "A flat team that stays close to its clients, with offices in Los Angeles, Atlanta, New York and London.", "hero.jpg", A.tv[1], heroFacts) +
  sec("founder", "Team: Ariel Brooks Benz, founder", ["Ariel founded BB3 and has spent more than 14 years leading teams of media experts across television, CTV, programmatic, social and digital."], [], ...A.sky) +
  sec("process", "Team and process", ["Our structure is flat, so everyone is heard. We work with flexible hours and put work-life balance first.", "We build long-term client relationships on trust and respect, and we push at what advertising can do."], [], ...A.desk) +
  `
  <section class="section" id="faq" style="--hm: 2" aria-labelledby="faq-h"><div class="wrap grid grid--middle">
    <div class="span-7"><div class="section-head"><h2 id="faq-h">FAQ: questions we hear</h2></div><div class="faq">
      <div class="faq__item"><h3>What is a media buying agency?</h3><p>It plans, negotiates, buys and optimizes paid advertising across TV, CTV, radio, digital, social and out-of-home. Strong ones use data and direct relationships with media owners to get better rates and placements.</p></div>
      <div class="faq__item"><h3>How are media agencies paid?</h3><p>Usually a percentage of media spend (10-15% traditional, 10-20% digital), a flat retainer ($5,000 to $50,000+ a month), or fees tied to ROAS or CPA.</p></div>
      <div class="faq__item"><h3>What is the 70/20/10 rule?</h3><p>70% on proven channels, 20% on emerging channels with early signals, 10% on experiments.</p></div>
      <div class="faq__item"><h3>Who are the Big 5 agencies?</h3><p>WPP (GroupM), Omnicom, Publicis, IPG and Dentsu. BB3 is an independent alternative built for ROAS-focused brands.</p></div>
    </div></div>
    <div class="panel span-5 start-8" style="--p-h: 480px">${ph(...A.hand)}</div>
  </div></section>` +
  stmt("About", "Our focus is on ensuring our clients stay ahead in a world that is always in <strong>beta</strong>.") + foot();

pages.contact = head("Book an intro | BB3 Advertising", "Book an intro with BB3 Advertising. Tell us your website, services and monthly media budget.", "contact") +
  hero("Book a media buying intro", "Tell us about your brand and your monthly media budget. Offices in Los Angeles, Atlanta, New York and London.", "photo-f67537455.webp", A.hand[1], heroFacts, "", "#intro", "Fill in the form", "stand-in") + `
  <section class="section" id="intro" style="--hm: 2" aria-labelledby="intro-h">
    <div class="wrap grid grid--middle">
      <div class="span-6">
        <div class="section-head"><h2 id="intro-h">Contact form</h2></div>
        <p><a class="link" href="mailto:Hello@bb3advertising.com">Hello@bb3advertising.com</a><br>US +1 404 414 4186<br>UK +44 748 439 2486</p>
        <form class="form" action="mailto:Hello@bb3advertising.com" method="post" enctype="text/plain" data-endpoint="" data-sent="Your intro request is in." novalidate>
          ${field("name", "Name", "text", "name", "Write your name.")}
          ${field("email", "Email", "email", "email", "Write an email address with an @, like name@example.com.")}
          ${field("site", "Website", "url", "url", "Write your website address.")}
          ${field("budget", "Monthly media budget", "text", "off", "Write your estimated monthly media budget.")}
          ${field("services", "Services you are interested in", "text", "off", "Write which services interest you.")}
          <div class="btn-row"><button class="btn btn--primary" type="submit">Book an intro</button></div>
          <p class="form__status" role="status" data-form-status></p>
        </form>
      </div>
      <div class="panel span-6 start-7" style="--p-h: 620px">${ph(...A.sky)}</div>
    </div>
  </section>
` + foot("Prefer to write?", "Send your website and monthly media budget to our inbox.", "mailto:Hello@bb3advertising.com", "Email us");

import { readFileSync } from "node:fs";
const cr = JSON.parse(readFileSync(new URL("../public/assets/img/credits.json", import.meta.url), "utf8")).photos.filter(x => ["f63306709","f67537455","f58816981","f61684225","f61682752","f61739578"].includes(x.id));
pages.credits = head("Photograph credits | BB3 Advertising", "Credits for the stand-in photographs on this site.", "credits") +
  hero("Photo credits for BB3 media buying", "Six photographs on this site come from Wikimedia Commons, each with its licence.", "data.jpg", A.data[1], heroFacts, "", "#list", "See the list") + `
  <section class="section" id="list" style="--hm: 2" aria-labelledby="cr-h"><div class="wrap grid grid--middle">
    <div class="span-6"><div class="section-head"><h2 id="cr-h">Photograph credits and licences</h2></div>
    <ul class="rows">${cr.map(c => `<li><span class="rows__name">${c.alt}</span><p>${c.by}, ${c.licence}, <a class="link" href="${c.page}">source</a></p></li>`).join("")}</ul></div>
    <div class="panel span-6 start-7" style="--p-h: 480px">${ph(...A.desk)}</div>
  </div></section>
` + foot();

pages.team = pages.team.replaceAll('--p-h: 480px', '--p-h: 600px').replaceAll('<div class="span-6">', '<div class="span-7">').replaceAll('class="panel span-6 start-7"', 'class="panel span-5 start-8"');

// ------------------------------------------------ blog, work, lear, posts (from scrape/)
import { readdirSync } from "node:fs";
const SC = new URL("../../scrape/pages/", import.meta.url);
const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rd = (d, f) => readFileSync(new URL(`${d}/${f}`, SC), "utf8");
const dirs = readdirSync(SC).filter(d => d.startsWith("post__"));
const slugsOf = c => new Set([...rd(`blog__categories__${c}`, "rendered.html").matchAll(/bb3advertising\.com\/post\/([^"\/?#]+)/g)].map(m => m[1]));
const cats = { tv: slugsOf("tv"), "influencer-marketing": slugsOf("influencer-marketing") };
const fmt = iso => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

const posts = dirs.map(d => {
  const slug = d.slice(6), pj = JSON.parse(rd(d, "page.json"));
  const ld = (pj.jsonld || []).map(x => typeof x === "string" ? JSON.parse(x) : x).flat().find(x => x && x["@type"] === "BlogPosting") || {};
  const lines = rd(d, "text.txt").split(/\r?\n/).map(l => l.trim());
  const au = ld.author?.name, bi = lines.indexOf("BOOK AN INTRO"), ai = lines.findIndex((l, i) => i > bi && l === au);
  const title = ai > 0 ? lines[ai - 1] : (ld.headline || pj.title), ti = ai > 0 ? ai - 1 : bi;
  const rm = lines.findIndex((l, i) => i > ti && /^\d+ min read$/.test(l));
  const end = lines.findIndex((l, i) => i > rm && /^\d+ views?$/.test(l));
  const body = lines.slice(rm + 1, end < 0 ? undefined : end).filter(l => l && !/^Updated:/.test(l) && !l.startsWith("#"));
  const blocks = []; let run = [];
  const isShort = l => l.length <= 100 && !/[.!]$/.test(l);
  const clean = t => t.replace(/^[^\p{L}\p{N}"'$(]+/u, "");
  const flush = nextLong => { if (run.length && run.length <= 2 && nextLong) run.forEach(x => blocks.push(`<h2>${esc(x)}</h2>`)); else if (run.length > 2) blocks.push(`<ul>${run.map(x => `<li>${esc(clean(x))}</li>`).join("")}</ul>`); else run.forEach(x => blocks.push(`<p>${esc(x)}</p>`)); run = []; };
  body.forEach(l => { if (/:$/.test(l) && l.length <= 100) { flush(true); blocks.push(`<h3>${esc(l.replace(/:$/, ""))}</h3>`); } else if (isShort(l)) run.push(l); else { flush(true); blocks.push(`<p>${esc(l)}</p>`); } });
  flush(false);
  // trailing run of short lines is the post's tag list, not content
  if (/^<ul>/.test(blocks.at(-1)) && (blocks.at(-1).match(/<li>/g) || []).length >= 6) blocks.pop();
  const firstP = body.find(l => !isShort(l)) || body[0] || "";
  const cat = cats.tv.has(slug) ? "TV" : cats["influencer-marketing"].has(slug) ? "Influencer marketing" : "Media buying";
  return { slug, title, author: ld.author?.name || "BB3 Advertising", date: ld.datePublished || "2020-01-01", read: lines[rm] || "", html: blocks.join("\n"), excerpt: firstP.length > 170 ? firstP.slice(0, 167).replace(/\s\S*$/, "") + "…" : firstP, cat };
}).sort((a, b) => b.date.localeCompare(a.date));

const heroFor = c => c === "TV" ? ["hero.jpg", A.tv[1]] : c === "Influencer marketing" ? ["screens.jpg", A.screens[1]] : ["data.jpg", A.data[1]];
const postRows = list => `<ul class="rows">${list.map(p => `<li><span class="rows__name"><a href="post-${p.slug}.html">${esc(p.title)}</a></span><p>${esc(p.excerpt)}</p><span class="rows__value">${fmt(p.date)}</span></li>`).join("")}</ul>`;
const listPage = (slug, title, desc, h1, lead, list, extra = "") => head(`${title} | BB3 Advertising`, desc, slug) +
  hero(h1, lead, "screens.jpg", A.screens[1], heroFacts, "", "#posts", "Read the posts") + `
  <section class="section" id="posts" aria-labelledby="posts-h"><div class="wrap">
    <div class="section-head"><h2 id="posts-h">${extra || "All posts"}</h2></div>
    <p class="filters"><a href="blog.html">All</a><a href="blog-tv.html">TV</a><a href="blog-influencer-marketing.html">Influencer marketing</a></p>
    ${postRows(list)}
  </div></section>` + foot();

pages.blog = listPage("blog", "Blog", "Articles on TV, CTV, influencer and paid social media buying from the BB3 Advertising team.", "Media buying notes", `${posts.length} articles on TV, streaming, influencer and paid social.`, posts,
  "All posts");
for (const [c, name] of [["tv", "TV"], ["influencer-marketing", "Influencer marketing"]]) {
  const l = posts.filter(p => cats[c].has(p.slug));
  pages[`blog-${c}`] = listPage(`blog-${c}`, `${name} articles`, `${name} articles from the BB3 Advertising team.`, `${name} articles`, `${l.length} articles on ${name.toLowerCase() === "tv" ? "TV" : name.toLowerCase()}.`, l, `${name} posts`);
}

for (const p of posts) {
  const [img, alt] = heroFor(p.cat), more = posts.filter(x => x.slug !== p.slug).slice(0, 3);
  pages[`post-${p.slug}`] = head(`${p.title} | BB3 Advertising`, p.excerpt, `post-${p.slug}`) +
    hero(esc(p.title), `${p.cat} · ${fmt(p.date)}`, img, alt, [["Author", p.author], ["Published", fmt(p.date)], ["Reading time", p.read.replace(" read", "")]], "", "blog.html", "All posts") + `
  <article class="section" aria-label="${esc(p.title)}"><div class="wrap"><div class="prose">
${p.html}
  </div></div></article>
  <section class="section" aria-labelledby="more-h"><div class="wrap"><div class="section-head"><h2 id="more-h">More posts</h2></div>${postRows(more)}</div></section>` + foot();
}

const spots = [["Mashup of recent campaigns", "01:00"], ["Color Wow", "00:52"], ["Lancer", "00:50"], ["Liquid Rubber", "00:38"], ["Morphiya", "00:36"], ["Trifo", "00:31"], ["Romy London", "00:38"], ["Elysium", "00:36"]];
pages.ourwork = head("Our work | BB3 Advertising client campaigns", "A look at the brands BB3 has helped scale through TV, CTV, paid social, influencer and omnichannel media buying.", "ourwork") +
  hero("Our work", "Every client is unique, and every campaign presents a new challenge. We thrive on finding ways to tackle these challenges to ensure we drive our client’s businesses forward.", "screens.jpg", A.screens[1], heroFacts, "", "#spots", "See the spots") + `
  <section class="section" id="spots" aria-labelledby="spots-h"><div class="wrap">
    <div class="section-head"><h2 id="spots-h">Recent campaigns</h2><p>TV spots BB3 has bought media for.</p></div>
    <ul class="rows">${spots.map(([n, t]) => `<li><span class="rows__name">${n}</span><span class="rows__value">${t}</span></li>`).join("")}</ul>
    <p><a class="link" href="lear.html">Read the Lear Capital story</a></p>
  </div></section>` + foot();

pages.lear = head("Lear Capital creator campaign | BB3 Advertising", "How BB3 planned and bought creator partnerships for Lear Capital that worked as awareness, education and acquisition at once.", "lear") +
  hero("Lear Capital", "Creator partnerships that worked at every stage of the funnel.", "screens.jpg", A.screens[1], heroFacts, "", "contact.html", "Book an intro") + `
  <section class="section" id="story" aria-labelledby="story-h"><div class="wrap"><div class="prose">
    <h2 id="story-h">The campaign</h2>
    <p>For Lear Capital, we challenged the long-held separation between brand and performance media. The team planned and bought creator partnerships that functioned simultaneously as awareness, education, and acquisition channels, eliminating the need for traditional lower-funnel media.</p>
    <p>Using emerging creator tools and platform-native formats, the campaign achieved unprecedented scale on YouTube and extended across major social platforms, proving that paid collaborations can deliver response at every stage of the funnel. This work exemplifies the future of planning and buying for modern performance marketing.</p>
    <p><a class="link" href="casestudies.html">More client results</a></p>
  </div></div></section>` + foot();

pages.agency = `<!doctype html><meta charset="utf-8"><title>About BB3 Advertising</title><meta http-equiv="refresh" content="0;url=team.html"><link rel="canonical" href="team.html"><a href="team.html">About BB3 Advertising</a>`;

// ---- Next.js content: root URLs, route links, body only
const route = f => {
  if (f === "index") return "/";
  if (f.startsWith("post-")) return `/post/${f.slice(5)}/`;
  if (f.startsWith("blog-")) return `/blog/categories/${f.slice(5)}/`;
  return `/${f}/`;
};
const fix = h => h
  .replace(/href="([a-z0-9-]+)\.html(#[^"]*)?"/g, (m, f, hash) => `href="${route(f)}${hash || ""}"`)
  .replace(/(["'\s,])((?:assets|css)\/)/g, "$1/$2");
const out = {};
for (const [k, v] of Object.entries(pages)) {
  if (k === "agency") continue;
  const get = re => (v.match(re) || [])[1] || "";
  const bodyStart = v.indexOf("<body>") + 6, bodyEnd = v.indexOf('<script type="module" src="assets/system.js">');
  out[k] = {
    path: route(k),
    title: get(/<title>([^<]*)<\/title>/).replace(/&amp;/g, "&"),
    description: get(/<meta name="description" content="([^"]*)"/),
    moments: v.includes("mo-js"),
    body: fix(v.slice(bodyStart, bodyEnd)),
  };
}
writeFileSync(new URL("../content/pages.json", import.meta.url), JSON.stringify(out));
console.log("content", Object.keys(out).length, "pages");

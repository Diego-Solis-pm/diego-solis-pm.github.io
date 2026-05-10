const escapeHtml = (unsafe) =>
  String(unsafe)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Inline **bold** — authored here; escapes non-bold segments */
function highlightToHtml(text) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts
    .map((part) =>
      part.startsWith("**") && part.endsWith("**")
        ? `<strong>${escapeHtml(part.slice(2, -2))}</strong>`
        : escapeHtml(part)
    )
    .join("");
}

const profile = {
  name: "Diego Solís",
  headline: "**Trip Experience PM**, Getaround · **Ops-grounded** · **measurable** outcomes.",
  shortBio:
    "**Head of Product** mentorship · **Trip Experience** squad · **Nebesta** AI (**~5% inbound fully contained**) · shipped **DailyLegend**.",
  linkedinUrl: "https://www.linkedin.com/in/diego-sol%C3%ADs-a8a01862/",
  githubUrl: "https://github.com/Diego-Solis-pm",
  cvUrl: "./assets/diego-solis-cv.pdf",
  footerText: `© ${new Date().getFullYear()} Diego Solís`,
};

const dailyLegendAppStoreUrl =
  "https://apps.apple.com/fr/app/dailylegend/id6762129713";

const heroFacts = ["Trip PM (~4 mo)", "Head of Product mentor", "DailyLegend live", "Nebesta AI · ~5%"];

const heroSnapshot = [
  { label: "Now", text: "**PM** · **Trip squad** · **Head of Product** mentorship" },
  { label: "Win", text: "**~5%** contacts **fully automated** (**Nebesta**)" },
  { label: "City", text: "**Paris**" },
  { label: "Lang", text: "**ES · EN · FR**" },
];

const dailyLegendKeywords = ["0→1 iOS", "App Store shipped", "PM artifact", "Post-launch iteration"];

const story = [
  {
    title: "**Ops scale** → PM",
    description:
      "CS lead → **Tools & Reporting** (**Zendesk/Intercom**, voice, KPIs)—Trip decisions stay rooted in feasibility.",
  },
  {
    title: "**Trip** squad · today",
    description:
      "**Head of Product mentorship** · **discovery + ship** · one foot in **Ops**.",
  },
  {
    title: "**Proof** you can tap",
    description: "**DailyLegend** · **NOE PM** ’25 · **Greenwich · UDD** · details in CV.",
  },
];

const strengths = [
  {
    title: "**Clarity → decisions**",
    blurb: "Frames, signals, stakeholder sync—readable artifacts fast.",
  },
  {
    title: "**Shipping in Ops reality**",
    blurb: "Escalations, QA with agents—rollouts survive contact centres.",
  },
  {
    title: "**Partner AI · metrics**",
    blurb: "**Nebesta** program → containment % you can cite.",
  },
  {
    title: "**Interview numbers**",
    blurb: "**CSAT** + **automation coverage**—not vibes alone.",
  },
];

const skillTags = ["Trip UX", "Roadmaps", "**Nebesta** AI", "Zendesk/Intercom", "Containment %", "Ops × PM"];

const experience = [
  {
    role: "Product Manager — Trip Experience",
    company: "Getaround",
    period: "2026 — Present (~4 mo.)",
    summary:
      "**Head of Product** mentorship · squad PM on **trip journey** bets · tethered to **Ops** realities.",
    highlights: [
      "**Roadmap & delivery** with design, eng, **Ops**, data.",
      "**Nebesta** AI CS — **~5%** of inbound contacts **resolved end-to-end** (no escalation).",
    ],
  },
  {
    role: "Operations Manager — Tools & Reporting",
    company: "Getaround",
    period: "2023 — early 2026",
    summary: "**Stack owner**: workflows, integrations, reporting—**10+ Ops teams**.",
    highlights: [
      "**Prioritisation** loops with Product · exec dashboards ops trust.",
      "Foundation for **Trip PM** pivot + **scaled AI containment**.",
    ],
  },
  {
    role: "Senior Customer Support Manager",
    company: "Getaround",
    period: "2020 — 2023",
    summary: "**Contact drivers → backlog** dialogues with Product + policy partners.",
    highlights: [],
  },
  {
    role: "Customer Care Associate",
    company: "Comdata",
    period: "2019 — 2020",
    summary: "**Frontline CS** funneling structured insight upwards.",
    highlights: [],
  },
];

const educationItems = [
  { bold: "NOE", detail: "**PM bootcamp** · Paris · **2025**" },
  { bold: "Greenwich", detail: "**Leadership** MSc · Sydney · **2017—2019**" },
  { bold: "UDD", detail: "**Business admin** · Santiago · **2009—2013**" },
];

const portfolioCards = [
  {
    name: "**DailyLegend**",
    description:
      "**0→1** consumer app · best artifact when recruiters ask **“what shipped?”**.",
    link: dailyLegendAppStoreUrl,
    tags: ["Spotlight ↑", "iOS"],
    linkLabel: "App Store",
  },
  {
    name: "**GitHub**",
    description: "Side repos—**velocity + collaboration signal** beside eng teammates.",
    link: profile.githubUrl,
    tags: ["Build"],
    linkLabel: "GitHub",
  },
];

const posts = [
  {
    title: "Post · 1",
    summary: "PM / Ops snippets.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7406979437738631168/",
  },
  {
    title: "Post · 2",
    summary: "Launches · lessons.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7457699836352659456/",
  },
];

function setRichText(id, text) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = highlightToHtml(text);
}

const setText = (id, text) => {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
};

const setLink = (id, url) => {
  const el = document.getElementById(id);
  if (el) el.href = url;
};

setText("logo-name", profile.name);
setRichText("headline", profile.headline);
setRichText("short-bio", profile.shortBio);
setText("footer-text", profile.footerText);

setLink("linkedin-header-link", profile.linkedinUrl);
setLink("github-header-link", profile.githubUrl);
setLink("linkedin-main-link", profile.linkedinUrl);
setLink("footer-linkedin", profile.linkedinUrl);
setLink("footer-github", profile.githubUrl);
setLink("footer-cv", profile.cvUrl);
setLink("dailylegend-cta-hero", dailyLegendAppStoreUrl);

const linkedInHandle = profile.linkedinUrl.replace(/\/$/, "").split("/").pop() || "";
setLink(
  "all-posts-link",
  linkedInHandle ? `https://www.linkedin.com/in/${linkedInHandle}/recent-activity/all/` : profile.linkedinUrl
);

const cvDownload = document.getElementById("cv-download");
if (cvDownload) cvDownload.href = profile.cvUrl;

const spotlightHtml = `
  <article class="spotlight-card">
    <p class="spotlight-kicker">${highlightToHtml("Featured · **fast scan**")}</p>
    <h2 id="spotlight-heading" class="spotlight-title">${highlightToHtml("**DailyLegend** · iOS")}</h2>
    <p class="spotlight-lead-strong">${highlightToHtml(
      "**Portfolio artifact** · **concept → ship → iterate** · pairs with **Trip PM** narrative."
    )}</p>
    <div class="chip-row" aria-label="Keywords">${dailyLegendKeywords
      .map((k) => `<span class="chip-keyword">${escapeHtml(k)}</span>`)
      .join("")}</div>
    <div class="spotlight-metrics" role="presentation">
      <div class="spotlight-metric">
        <strong>Live</strong>
        <span>${highlightToHtml("**App Store** · FR storefront")}</span>
      </div>
      <div class="spotlight-metric">
        <strong>Shows</strong>
        <span>${highlightToHtml("**0→1** judgement you can probe")}</span>
      </div>
    </div>
    <div class="spotlight-actions">
      <a class="btn btn-primary" href="${dailyLegendAppStoreUrl.replace(/"/g, "&quot;")}" target="_blank" rel="noreferrer">App Store</a>
      <a class="btn btn-secondary" href="#work">Portfolio strip</a>
    </div>
  </article>
  <p class="spotlight-caption">${highlightToHtml(
    "**One-liner:** **Trip PM** · **~5% Nebesta containment** · **DailyLegend shipped**."
  )}</p>`;

document.getElementById("dailylegend-root").innerHTML = spotlightHtml;

document.getElementById("hero-tags").innerHTML = heroFacts
  .map((t) => `<li>${escapeHtml(t)}</li>`)
  .join("");

document.getElementById("hero-snapshot").innerHTML = heroSnapshot
  .map(
    (row) =>
      `<div><dt>${escapeHtml(row.label)}</dt><dd>${highlightToHtml(row.text)}</dd></div>`
  )
  .join("");

document.getElementById("story-items").innerHTML = story
  .map((item, i) => {
    const titleHtml = highlightToHtml(item.title);
    const body = `<p>${highlightToHtml(item.description)}</p>`;
    return `
    <article class="story-card">
      <span class="story-step" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
      <h3>${titleHtml}</h3>
      ${body}
    </article>`;
  })
  .join("");

document.getElementById("strength-list").innerHTML = strengths
  .map(
    (s) =>
      `<div class="strength-item"><h3>${highlightToHtml(s.title)}</h3><p>${highlightToHtml(s.blurb)}</p></div>`
  )
  .join("");

document.getElementById("skill-chips").innerHTML = skillTags
  .map((tag) => `<li>${highlightToHtml(tag)}</li>`)
  .join("");

document.getElementById("timeline").innerHTML = experience
  .map(
    (job) => `
    <li class="timeline-item">
      <article class="timeline-card">
        <header>
          <h3 class="timeline-role">${escapeHtml(job.role)}</h3>
          <p class="timeline-company">${escapeHtml(job.company)}</p>
          <p class="timeline-period">${escapeHtml(job.period)}</p>
        </header>
        <p class="timeline-summary">${highlightToHtml(job.summary)}</p>
        ${
          job.highlights.length
            ? `<ul class="timeline-highlights">${job.highlights
                .map((h) => `<li>${highlightToHtml(h)}</li>`)
                .join("")}</ul>`
            : ""
        }
      </article>
    </li>`
  )
  .join("");

document.getElementById("education-list").innerHTML = educationItems
  .map(
    (e) => `
    <li>
      <span class="edu-bullet" aria-hidden="true"></span>
      <span><strong>${escapeHtml(e.bold)}</strong> — ${highlightToHtml(e.detail)}</span>
    </li>`
  )
  .join("");

document.getElementById("projects-list").innerHTML = portfolioCards
  .map(
    (project) => `
    <article class="project-card">
      <h3>${highlightToHtml(project.name)}</h3>
      <p>${highlightToHtml(project.description)}</p>
      <ul class="project-tags">${project.tags.map((t) => `<li>${highlightToHtml(t)}</li>`).join("")}</ul>
      <a href="${project.link.replace(/"/g, "&quot;")}" target="_blank" rel="noreferrer">${escapeHtml(
        project.linkLabel ?? "Visit"
      )}</a>
    </article>`
  )
  .join("");

document.getElementById("posts-list").innerHTML = posts
  .map((post, i) => {
    const suffix = posts.filter((p) => p.title === post.title).length > 1 ? ` (${i + 1})` : "";
    return `
    <article class="post-card">
      <h3>${escapeHtml(post.title)}${suffix}</h3>
      <p>${escapeHtml(post.summary)}</p>
      <a href="${post.url.replace(/"/g, "&quot;")}" target="_blank" rel="noreferrer">LinkedIn</a>
    </article>`;
  })
  .join("");

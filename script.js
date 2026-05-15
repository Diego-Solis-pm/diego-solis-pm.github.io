const escapeHtml = (unsafe) =>
  String(unsafe)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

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
  headline: "**Trip Experience PM** at **Getaround**.",
  shortBio:
    "**Head of Product** mentorship · **Nebesta** AI (**~5%** inbound fully contained) · shipped **DailyLegend**.",
  linkedinUrl: "https://www.linkedin.com/in/diego-sol%C3%ADs-a8a01862/",
  githubUrl: "https://github.com/Diego-Solis-pm",
  cvUrl: "./assets/diego-solis-cv.pdf",
  footerText: `© ${new Date().getFullYear()} Diego Solís`,
};

const dailyLegendAppStoreUrl =
  "https://apps.apple.com/fr/app/dailylegend/id6762129713";

const heroFacts = ["Trip PM", "Head of Product mentor", "DailyLegend live", "Nebesta · ~5%"];

const heroSnapshot = [
  { label: "Role", text: "**PM** · **Trip squad**" },
  { label: "Impact", text: "**~5%** fully automated (**Nebesta**)" },
  { label: "Location", text: "**Paris**" },
  { label: "Languages", text: "**ES · EN · FR**" },
];

const dailyLegendKeywords = ["0→1 iOS", "App Store", "PM proof", "Shipped"];

const story = [
  {
    title: "**Ops** → **PM**",
    description: "CS → **Tools & Reporting** (**Zendesk/Intercom**)—Trip bets stay feasible.",
  },
  {
    title: "**Trip squad** now",
    description: "**Head of Product** mentorship · **discovery + ship** · foot in **Ops**.",
  },
  {
    title: "**Proof**",
    description: "**DailyLegend** · **NOE PM** '25 · full story in CV.",
  },
];

const strengths = [
  { title: "**Clarity**", blurb: "Frames → decisions fast." },
  { title: "**Ops reality**", blurb: "Rollouts that survive contact centres." },
  { title: "**AI + vendors**", blurb: "**Nebesta** → cited containment %." },
  { title: "**Metrics**", blurb: "**CSAT** + automation coverage." },
];

const skillTags = ["Trip UX", "Roadmaps", "Nebesta AI", "Zendesk", "Containment", "Ops × PM"];

const experience = [
  {
    role: "Product Manager — Trip Experience",
    company: "Getaround",
    period: "2026 — Present",
    summary: "**Head of Product** mentorship · **trip journey** · tethered to **Ops**.",
    highlights: [
      "**Roadmap & delivery** with design, eng, **Ops**.",
      "**Nebesta** AI — **~5%** inbound **end-to-end** (no escalation).",
    ],
  },
  {
    role: "Operations Manager — Tools & Reporting",
    company: "Getaround",
    period: "2023 — 2026",
    summary: "**Stack owner** · **10+ Ops teams** · runway for **Trip PM** + **AI**.",
    highlights: [
      "Exec dashboards · **Product** prioritisation loops.",
    ],
  },
  {
    role: "Senior Customer Support Manager",
    company: "Getaround",
    period: "2020 — 2023",
    summary: "**Contact drivers** → **Product** backlog.",
    highlights: [],
  },
  {
    role: "Customer Care Associate",
    company: "Comdata",
    period: "2019 — 2020",
    summary: "**Frontline CS** → structured insight.",
    highlights: [],
  },
];

const educationItems = [
  { bold: "NOE", detail: "PM · Paris · **2025**" },
  { bold: "Greenwich", detail: "**2017—2019**" },
  { bold: "UDD", detail: "**2009—2013**" },
];

const portfolioCards = [
  {
    name: "GitHub",
    description: "Side builds · **eng collaboration** signal.",
    link: profile.githubUrl,
    linkLabel: "Open →",
  },
];

const posts = [
  {
    title: "Post 01",
    summary: "PM / Ops notes.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7406979437738631168/",
  },
  {
    title: "Post 02",
    summary: "Launches & lessons.",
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

document.getElementById("dailylegend-root").innerHTML = `
  <article class="featured-card">
    <div>
      <p class="featured-kicker">Featured</p>
      <h2 id="spotlight-heading" class="featured-title">${highlightToHtml("**DailyLegend**")}</h2>
      <p class="featured-desc">${highlightToHtml(
        "**iOS** · **concept → ship → iterate** — portfolio proof beside **Trip PM** work."
      )}</p>
      <div class="featured-chips">${dailyLegendKeywords
        .map((k) => `<span>${escapeHtml(k)}</span>`)
        .join("")}</div>
    </div>
    <div class="featured-cta">
      <p class="featured-metric"><strong>Live</strong> App Store</p>
      <a class="featured-link" href="${dailyLegendAppStoreUrl.replace(/"/g, "&quot;")}" target="_blank" rel="noreferrer">View listing →</a>
    </div>
  </article>`;

document.getElementById("hero-tags").innerHTML = heroFacts
  .map((t) => `<li>${escapeHtml(t)}</li>`)
  .join("");

document.getElementById("hero-snapshot").innerHTML = heroSnapshot
  .map(
    (row) => `
    <li>
      <span class="stat-label">${escapeHtml(row.label)}</span>
      <span class="stat-value">${highlightToHtml(row.text)}</span>
    </li>`
  )
  .join("");

document.getElementById("story-items").innerHTML = story
  .map(
    (item) => `
    <article class="about-card">
      <h3>${highlightToHtml(item.title)}</h3>
      <p>${highlightToHtml(item.description)}</p>
    </article>`
  )
  .join("");

document.getElementById("strength-list").innerHTML = strengths
  .map(
    (s) => `
    <div class="signal-item">
      <h4>${highlightToHtml(s.title)}</h4>
      <p>${highlightToHtml(s.blurb)}</p>
    </div>`
  )
  .join("");

document.getElementById("skill-chips").innerHTML = skillTags
  .map((tag) => `<li>${highlightToHtml(tag)}</li>`)
  .join("");

document.getElementById("timeline").innerHTML = experience
  .map(
    (job) => `
    <li class="exp-item">
      <div class="exp-meta">
        <span class="company">${escapeHtml(job.company)}</span>
        ${escapeHtml(job.period)}
      </div>
      <div class="exp-body">
        <h3 class="exp-role">${escapeHtml(job.role)}</h3>
        <p class="exp-summary">${highlightToHtml(job.summary)}</p>
        ${
          job.highlights.length
            ? `<ul class="exp-bullets">${job.highlights.map((h) => `<li>${highlightToHtml(h)}</li>`).join("")}</ul>`
            : ""
        }
      </div>
    </li>`
  )
  .join("");

document.getElementById("education-list").innerHTML = educationItems
  .map((e) => `<li><strong>${escapeHtml(e.bold)}</strong> ${highlightToHtml(e.detail)}</li>`)
  .join("");

document.getElementById("projects-list").innerHTML = portfolioCards
  .map(
    (project) => `
    <article class="work-card">
      <h3>${highlightToHtml(project.name)}</h3>
      <p>${highlightToHtml(project.description)}</p>
      <a href="${project.link.replace(/"/g, "&quot;")}" target="_blank" rel="noreferrer">${escapeHtml(
        project.linkLabel ?? "Open"
      )}</a>
    </article>`
  )
  .join("");

document.getElementById("posts-list").innerHTML = posts
  .map(
    (post) => `
    <article class="post-card">
      <h3>${escapeHtml(post.title)}</h3>
      <p>${escapeHtml(post.summary)}</p>
      <a href="${post.url.replace(/"/g, "&quot;")}" target="_blank" rel="noreferrer">Read →</a>
    </article>`
  )
  .join("");

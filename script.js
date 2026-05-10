const escapeHtml = (unsafe) =>
  String(unsafe)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const profile = {
  name: "Diego Solís",
  headline:
    "Operations & product-minded leader turning support tooling, data, and AI into scalable impact.",
  shortBio:
    "Based in Paris, I blend customer operations depth with product-style discovery—shipping improvements across Zendesk, Intercom, phone systems, and pragmatic AI while keeping KPIs honest and teams aligned.",
  linkedinUrl: "https://www.linkedin.com/in/diego-sol%C3%ADs-a8a01862/",
  githubUrl: "https://github.com/Diego-Solis-pm",
  cvUrl: "./assets/diego-solis-cv.pdf",
  footerText: `© ${new Date().getFullYear()} Diego Solís`,
};

/** Short chips under the headline */
const heroFacts = [
  "Tools & Reporting @ Getaround",
  "Zendesk ↔ Intercom migrations",
  "Automation & pragmatic AI",
  "Cross-functional ops + Product",
];

/** Right-hand “snapshot” column */
const heroSnapshot = [
  { label: "Now", text: "Operations Manager — Tools & Reporting at Getaround" },
  { label: "Strengths", text: "Workflow design, tooling, reporting, AI / no‑code efficiencies" },
  { label: "Based in", text: "Paris, France" },
  { label: "Languages", text: "Spanish (native) · English (fluent) · French (professional)" },
];

/** Story pillars */
const story = [
  {
    title: "From the front line to tools & reporting",
    description:
      "I progressed from Customer Care Associate (Comdata) to Senior Customer Support Manager—then Operations Manager, Tools & Reporting at Getaround. That path keeps empathy for customers and agents in every tooling decision.",
  },
  {
    title: "What I optimize for",
    description:
      "Smoother workflows, clearer reporting for leadership, and careful adoption of automation and AI—including no‑code—to deflect inbound volume responsibly while lifting CSAT and agent experience.",
  },
  {
    title: "Learning & trajectory",
    description:
      "I formalized PM practice at NOE Product Management School (Paris, 2025), building on postgraduate leadership studies (Greenwich, Sydney) and business administration at Universidad del Desarrollo (Santiago). Open to collaborators who value disciplined ops and sharp product instincts.",
  },
];

const strengths = [
  {
    title: "Operational scale with product taste",
    blurb:
      "I prioritize problems that unblock teams at scale—from migration planning (Zendesk ⇄ Intercom) to tightening workflows that touch tens of thousands of weekly contacts.",
  },
  {
    title: "Data that leaders actually use",
    blurb:
      "I translate operational reality into KPIs and reporting that drive decisions—not vanity charts—surfacing trends by geography, satisfaction, volume, and root causes.",
  },
  {
    title: "Collaboration across the org chart",
    blurb:
      "Comfortable aligning Product, CX, Legal, Finance, Marketing, QA, and account teams behind customer outcomes and pragmatic tradeoffs.",
  },
  {
    title: "Responsible AI & tooling",
    blurb:
      "I evaluate AI and automation with clear impact targets—including contact deflection, quality, CSAT—not hype.",
  },
];

const skillTags = [
  "Customer operations leadership",
  "Product discovery mindset",
  "Zendesk · Intercom",
  "Reporting & KPIs",
  "Workflow automation",
  "Voice / telephony stacks",
  "Cross-functional facilitation",
  "Product management toolkit",
];

const experience = [
  {
    role: "Operations Manager — Tools & Reporting",
    company: "Getaround",
    period: "2023 — Present",
    summary:
      "Own tooling, integrations, and reporting for high-volume Customer Operations—balancing agent experience with leadership visibility.",
    highlights: [
      "Partner closely with Product to prioritize initiatives that materially improve Operations workflows.",
      "Design automations & workflows across 10+ ops teams—reducing friction for agents and customers.",
      "Ship AI / no‑code solutions with measurable aims (e.g. contact deflection, CSAT lift) alongside traditional tooling.",
      "Operate large-scale workflows (examples from CV scope: tens of thousands of weekly contacts across channels including voice).",
    ],
  },
  {
    role: "Senior Customer Support Manager",
    company: "Getaround",
    period: "2020 — 2023",
    summary:
      "Led service performance with a focus on quality, scalability, and cross-functional improvement programs.",
    highlights: [
      "Analyzed contact drivers and satisfaction patterns to pinpoint operational improvements.",
      "Facilitated workshops that connected tools, policies, and processes across departments.",
      "Worked with stakeholders from Product through Account Management to improve the holistic user experience.",
    ],
  },
  {
    role: "Customer Care Associate",
    company: "Comdata",
    period: "2019 — 2020",
    summary:
      "Delivered attentive post-sales customer support while gathering insight that informs process and tooling decisions.",
    highlights: [
      "Daily follow-through with users and structured information capture for downstream analysis.",
    ],
  },
];

const educationItems = [
  {
    bold: "NOE Product Management School",
    detail: "Product management bootcamp · Paris · 2025",
  },
  {
    bold: "Greenwich Management College",
    detail: "Postgraduate — Leadership & management · Sydney · 2017 — 2019",
  },
  {
    bold: "Universidad del Desarrollo",
    detail: "Bachelor’s — Business administration · Santiago · 2009 — 2013",
  },
];

const projects = [
  {
    name: "DailyLegend",
    description:
      "iOS fitness app shipped to the App Store—end-to-end from concept to publication.",
    link: "https://apps.apple.com/fr/app/dailylegend/id6762129713",
    tags: ["iOS", "Product", "App Store"],
    linkLabel: "View on App Store",
  },
  {
    name: "GitHub",
    description:
      "Code, experiments, and side projects adjacent to operations and product work.",
    link: profile.githubUrl,
    tags: ["Engineering mindset", "Build in public"],
    linkLabel: "Open GitHub profile",
  },
];

const posts = [
  {
    title: "Featured LinkedIn post",
    summary: "Thoughts shared on LinkedIn—open for the full post and replies.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7406979437738631168/",
  },
  {
    title: "Featured LinkedIn post",
    summary: "Additional thread from recent activity.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7457699836352659456/",
  },
];

const setText = (id, text) => {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
};

const setLink = (id, url) => {
  const el = document.getElementById(id);
  if (el) el.href = url;
};

setText("logo-name", profile.name);
setText("headline", profile.headline);
setText("short-bio", profile.shortBio);
setText("footer-text", profile.footerText);

setLink("linkedin-header-link", profile.linkedinUrl);
setLink("github-header-link", profile.githubUrl);
setLink("linkedin-main-link", profile.linkedinUrl);
setLink("footer-linkedin", profile.linkedinUrl);
setLink("footer-github", profile.githubUrl);
setLink("footer-cv", profile.cvUrl);

const linkedInHandle = profile.linkedinUrl.replace(/\/$/, "").split("/").pop() || "";
setLink(
  "all-posts-link",
  linkedInHandle ? `https://www.linkedin.com/in/${linkedInHandle}/recent-activity/all/` : profile.linkedinUrl
);

const cvDownload = document.getElementById("cv-download");
if (cvDownload) cvDownload.href = profile.cvUrl;

document.getElementById("hero-tags").innerHTML = heroFacts
  .map((t) => `<li>${escapeHtml(t)}</li>`)
  .join("");

document.getElementById("hero-snapshot").innerHTML = heroSnapshot
  .map(
    (row) =>
      `<div><dt>${escapeHtml(row.label)}</dt><dd>${escapeHtml(row.text)}</dd></div>`
  )
  .join("");

document.getElementById("story-items").innerHTML = story
  .map(
    (item, i) => `
    <article class="story-card">
      <span class="story-step" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.description)}</p>
    </article>`
  )
  .join("");

document.getElementById("strength-list").innerHTML = strengths
  .map(
    (s) =>
      `<div class="strength-item"><h3>${escapeHtml(s.title)}</h3><p>${escapeHtml(s.blurb)}</p></div>`
  )
  .join("");

document.getElementById("skill-chips").innerHTML = skillTags
  .map((tag) => `<li>${escapeHtml(tag)}</li>`)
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
        <p class="timeline-summary">${escapeHtml(job.summary)}</p>
        <ul class="timeline-highlights">
          ${job.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </article>
    </li>`
  )
  .join("");

document.getElementById("education-list").innerHTML = educationItems
  .map(
    (e) => `
    <li>
      <span class="edu-bullet" aria-hidden="true"></span>
      <span><strong>${escapeHtml(e.bold)}</strong> — ${escapeHtml(e.detail)}</span>
    </li>`
  )
  .join("");

document.getElementById("projects-list").innerHTML = projects
  .map(
    (project) => `
    <article class="project-card">
      <h3>${escapeHtml(project.name)}</h3>
      <p>${escapeHtml(project.description)}</p>
      <ul class="project-tags">${project.tags.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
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
      <a href="${post.url.replace(/"/g, "&quot;")}" target="_blank" rel="noreferrer">Open on LinkedIn</a>
    </article>`;
  })
  .join("");

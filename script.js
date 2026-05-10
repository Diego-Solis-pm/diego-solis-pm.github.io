const escapeHtml = (unsafe) =>
  String(unsafe)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Inline **bold** for experience bullets — data is authored here, escape everything */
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
  headline:
    "Product manager shaping trip experience at Getaround—shipping with an operator’s eye for feasibility, risk, and service quality.",
  shortBio:
    "Trip Experience PM at Getaround, mentored by our Head of Product, in a role that stays tethered to Operations reality—so roadmap bets respect contact-centre feasibility. Previously I owned Tools & Reporting for Customer Ops (Zendesk ↔ Intercom, telephony, automations, reporting, pragmatic AI)—which now informs how I prioritize trip UX and rollout risk.",
  linkedinUrl: "https://www.linkedin.com/in/diego-sol%C3%ADs-a8a01862/",
  githubUrl: "https://github.com/Diego-Solis-pm",
  cvUrl: "./assets/diego-solis-cv.pdf",
  footerText: `© ${new Date().getFullYear()} Diego Solís`,
};

const dailyLegendAppStoreUrl =
  "https://apps.apple.com/fr/app/dailylegend/id6762129713";

const heroFacts = [
  "Product Manager · Trip Experience (Getaround)",
  "Mentorship from Head of Product",
  "Shipped DailyLegend on the App Store",
  "Ops-informed PM (+ Nebesta AI CS rollout)",
];

const heroSnapshot = [
  {
    label: "Now",
    text: "Product Manager — Trip Experience squad (~4 months)",
  },
  {
    label: "Highlighted impact",
    text: "Nebesta AI CS — ~5% of inbound contacts fully contained",
  },
  { label: "Based in", text: "Paris, France" },
  {
    label: "Languages",
    text: "Spanish · English · French (professional)",
  },
];

const dailyLegendSpotlight = {
  bullets: [
    "End-to-end ownership: framing the job-to-be-done, shaping flows, shipping to the App Store, iterating from feedback.",
    "Shows roadmap muscle on a constrained surface—tradeoffs, sequencing, polish, and launch readiness under uncertainty.",
    "Pairs well on applications with larger programs: Trip Experience ownership + measurable AI containment at Getaround.",
  ],
};

const story = [
  {
    title: "Operator instinct → product craft",
    description:
      "I grew via frontline and CS leadership into Operations Manager, Tools & Reporting at Getaround—migrations across Zendesk/Intercom, telephony, workflows, automation, and executive-ready reporting at real scale. That context is now a forcing function when I prioritize trip experience deliveries.",
  },
  {
    title: "Trip Experience PM today",
    description:
      "For ~four months I’ve been Product Manager on the Trip Experience squad, coached by our Head of Product. The mandate is textbook PM discovery and delivery—with a purposeful foot in Operations so we never optimise the roadmap in a vacuum away from agents and customers.",
  },
  {
    title: "Proof beyond the employer context",
    description:
      "NOE Product Management School (Paris, 2025) sharpened methodologies; Greenwich (Sydney) and UDD (Santiago) anchor stakeholder fluency. **DailyLegend** is my tangible 0→1 artifact recruiters can poke at while we discuss roadmap judgment.",
  },
];

const strengths = [
  {
    title: "Discovery that converts into decisions",
    blurb:
      "Clarify the problem space, articulate success signals early, synthesize inputs from Ops/Design/Eng, land crisp decisions—with notes hiring managers can audit.",
  },
  {
    title: "Execution that survives operations",
    blurb:
      "Rollouts include escalation logic, tooling adoption, QA with agents, integrations, and phased release—experience earned from owning CS platforms at volume.",
  },
  {
    title: "Partners & pragmatic AI programs",
    blurb:
      "Ran cross-company cycles with vendors (e.g. **Nebesta**) to embed AI-assisted customer service with governance, QA, measurable containment—not vanity demos.",
  },
  {
    title: "Metrics hiring teams can verify",
    blurb:
      "Pair qualitative intuition with KPI stories (containment %, funnel completion, servicing load, CS signals) so narratives stay anchored in outcomes.",
  },
];

const skillTags = [
  "Trip experience product management",
  "Roadmapping & prioritization",
  "Stakeholder & exec alignment",
  "Vendor-led AI deployments",
  "Zendesk · Intercom ecosystems",
  "Measurement & KPI instrumentation",
  "Operations ↔ Product partnership",
  "Shipped consumer app · DailyLegend",
];

const experience = [
  {
    role: "Product Manager — Trip Experience",
    company: "Getaround",
    period: "2026 — Present (~4 mo.)",
    summary:
      "PM for Trip Experience—including discovery, roadmap shaping, squad execution—with Head-of-Product mentorship and intentional connectivity back to Operational constraints.",
    highlights: [
      "Partner across design, engineering, operations, analytics, and business counterparts to translate traveler friction into prioritized releases.",
      "Lead with empathy for Ops reality: escalation paths, policy edge cases, tooling constraints, staffing impacts—integrated into specs and phased releases.",
      "Flagship Ops/Product initiative: collaborated with vendor **Nebesta** to launch AI-assisted customer-service capabilities; automation now resolves **around 5% of inbound contacts** **fully** (contained without human escalation).",
      "Use containment and quality KPIs—as well as traveler CSAT—to communicate impact to leadership and iterate responsibly.",
    ],
  },
  {
    role: "Operations Manager — Tools & Reporting",
    company: "Getaround",
    period: "2023 — early 2026",
    summary:
      "Owned Customer Operations tooling integrations, workflows, automation, telephony readiness, analytics, and stakeholder reporting—the foundation preceding the Trip Experience pivot.",
    highlights: [
      "Co-authored operational requirements alongside Product counterparts for tooling programs spanning 10+ CS teams.",
      "Delivered pragmatic automation stacks (including no-code pathways) aligning deflection ambitions with qualitative guardrails.",
      "Instrumented KPI views that leadership leaned on weekly; tightened collaboration with finance, CX, QA, partner teams.",
      "Created runway for Trip Experience roadmap work—including vendor-sponsored AI integrations that scaled past experiments into production containment.",
    ],
  },
  {
    role: "Senior Customer Support Manager",
    company: "Getaround",
    period: "2020 — 2023",
    summary:
      "Scaled qualitative programs, tooling uptake, analytics cadences, and cross-region consistency for Getaround renters and owners.",
    highlights: [
      "Diagnosed contact drivers continuously to reorder backlog conversations with Product and Policy owners.",
      "Facilitated cross-functional intensives marrying Marketing, Legal, Finance, Product, and Account teams behind customer-visible fixes.",
    ],
  },
  {
    role: "Customer Care Associate",
    company: "Comdata",
    period: "2019 — 2020",
    summary:
      "Delivered conscientious post-sales support while structuring intel that informed managers about recurring failure modes.",
    highlights: ["Maintained granular follow-through and surfaced insights that matured into tooling opportunities."],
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

const portfolioCards = [
  {
    name: "DailyLegend",
    description:
      "Highlighted above—a consumer app I took from ambiguity to App Store readiness. Useful when interviewers ask for “something you shipped end-to-end.”",
    link: dailyLegendAppStoreUrl,
    tags: ["End-to-end", "Portfolio centerpiece", "App Store live"],
    linkLabel: "View App Store listing",
  },
  {
    name: "GitHub",
    description:
      "Side builds and forks near ops/product tooling—a window into how I collaborate with engineers.",
    link: profile.githubUrl,
    tags: ["Experiments", "Technical collaboration"],
    linkLabel: "Open GitHub profile",
  },
];

const posts = [
  {
    title: "Featured LinkedIn post",
    summary: "Trip experience, tooling, AI, or broader PM reflections—tap through for nuance.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7406979437738631168/",
  },
  {
    title: "Featured LinkedIn post",
    summary: "Follow-up thread illustrating how I write about launches, tradeoffs, and lessons learned.",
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
    <p class="spotlight-kicker">Featured product • interview artifact</p>
    <h2 id="spotlight-heading" class="spotlight-title">DailyLegend — consumer app shipped start to finish</h2>
    <p class="spotlight-lead">${escapeHtml(
      "Fitness companion on iOS demonstrating how I frame a customer problem, scope releases, iterate from feedback, and carry a narrative through launch—parallel evidence to Trip Experience + AI containment milestones at Getaround."
    )}</p>
    <div class="spotlight-metrics" role="presentation">
      <div class="spotlight-metric">
        <strong>Live</strong>
        <span>Public App Store listing (FR storefront)</span>
      </div>
      <div class="spotlight-metric">
        <strong>Evidence</strong>
        <span>0→1 product craft you can inspect</span>
      </div>
    </div>
    <ul class="spotlight-bullets">${dailyLegendSpotlight.bullets
      .map((b) => `<li>${escapeHtml(b)}</li>`)
      .join("")}</ul>
    <div class="spotlight-actions">
      <a class="btn btn-primary" href="${dailyLegendAppStoreUrl.replace(/"/g, "&quot;")}" target="_blank" rel="noreferrer">${escapeHtml(
        "Open App Store listing"
      )}</a>
      <a class="btn btn-secondary" href="#work">${escapeHtml("See condensed portfolio strip")}</a>
    </div>
  </article>
  <p class="spotlight-caption">${escapeHtml(
    "Talking track for PM interviews: DailyLegend showcases taste + execution on a nimble footprint; Trip Experience showcases squad PM work; Nebesta / AI containment showcases vendor partnership with quantified containment (~5%)."
  )}</p>`;

document.getElementById("dailylegend-root").innerHTML = spotlightHtml;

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
  .map((item, i) => {
    const body = item.description.includes("**")
      ? `<p>${highlightToHtml(item.description)}</p>`
      : `<p>${escapeHtml(item.description)}</p>`;
    return `
    <article class="story-card">
      <span class="story-step" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
      <h3>${escapeHtml(item.title)}</h3>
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
          ${job.highlights.map((h) => `<li>${highlightToHtml(h)}</li>`).join("")}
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

document.getElementById("projects-list").innerHTML = portfolioCards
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

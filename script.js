const profile = {
  name: "Diego Solís",
  headline:
    "Operations & product-minded leader turning support tooling, data, and AI into scalable impact.",
  shortBio:
    "Based in Paris, I combine deep customer operations experience with a product mindset: discovery and delivery across Zendesk, Intercom, phone systems, and AI—aligning investments with business goals and measurable outcomes.",
  linkedinUrl: "https://www.linkedin.com/in/diego-sol%C3%ADs-a8a01862/",
  githubUrl: "https://github.com/Diego-Solis-pm",
  cvUrl: "./assets/diego-solis-cv.pdf",
  footerText: `© ${new Date().getFullYear()} Diego Solís`,
};

const story = [
  {
    title: "From the front line to tools & reporting",
    description:
      "I started in customer care (Comdata) and progressed at Getaround from Senior Customer Support Manager to Operations Manager, Tools & Reporting—scaling processes for teams handling very high inbound volume while staying close to user needs alongside Product.",
  },
  {
    title: "What drives my work today",
    description:
      "I prioritize cross-functional alignment, workflow optimization, automation, and pragmatic AI (including no-code) to reduce contact rate, lift CSAT, and give leadership clear KPI visibility—without losing empathy for agents and customers.",
  },
  {
    title: "Learning & what's next",
    description:
      "I strengthened my formal PM toolkit with NOE Product Management School (Paris), building on postgraduate leadership studies (Greenwich Management College, Sydney) and a business administration degree (Universidad del Desarrollo, Santiago). Open to collaborations where operations rigor meets product discovery.",
  },
];

const projects = [
  {
    name: "DailyLegend",
    description:
      "Personal fitness app published on the App Store—bringing product and execution from idea to shipped iOS release.",
    link: "https://apps.apple.com/fr/app/dailylegend/id6762129713",
    tags: ["iOS", "Product", "App Store"],
    linkLabel: "App Store",
  },
  {
    name: "GitHub",
    description:
      "Code and experiments—from side projects to tooling—that complement my operational and product practice.",
    link: profile.githubUrl,
    tags: ["Code", "Open source"],
    linkLabel: "View profile",
  },
];

const linkedinHighlights = [
  {
    label: "Current role",
    value:
      "Operations Manager — Tools & Reporting at Getaround (2023–present). Supporting scale across support tooling, workflows, integrations, reporting, and phone operations.",
  },
  {
    label: "Recent path",
    value:
      "Senior Customer Support Manager at Getaround (2020–2023). Customer Care Associate at Comdata (2019–2020).",
  },
  {
    label: "Education & certifications",
    value:
      "Product management bootcamp — NOE Product Management School, Paris (2025). Postgraduate leadership & management — Greenwich Management College, Sydney (2017–2019). Business administration — Universidad del Desarrollo, Santiago (2009–2013).",
  },
  {
    label: "Location & languages",
    value: "Paris, France. Spanish (native), English (fluent), French (professional).",
  },
];

const posts = [
  {
    title: "LinkedIn featured post",
    summary:
      "Update shared on LinkedIn—follow the link to read the full post in context.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7406979437738631168/",
    date: null,
  },
  {
    title: "LinkedIn featured post",
    summary:
      "Additional highlight from my recent activity—open on LinkedIn for the complete thread.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7457699836352659456/",
    date: null,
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
setText("all-posts-link", `All activity — ${profile.name}`);

setLink("linkedin-header-link", profile.linkedinUrl);
setLink("github-header-link", profile.githubUrl);
setLink("linkedin-main-link", profile.linkedinUrl);

const linkedInHandle = profile.linkedinUrl.replace(/\/$/, "").split("/").pop() || "";
setLink(
  "all-posts-link",
  linkedInHandle ? `https://www.linkedin.com/in/${linkedInHandle}/recent-activity/all/` : profile.linkedinUrl
);

const cvEl = document.getElementById("cv-download");
if (cvEl) {
  cvEl.href = profile.cvUrl;
}

document.getElementById("story-items").innerHTML = story
  .map(
    (item) =>
      `<article class="card"><h3>${item.title}</h3><p>${item.description}</p></article>`
  )
  .join("");

document.getElementById("projects-list").innerHTML = projects
  .map(
    (project) => `
      <article class="card">
        <h3>${project.name}</h3>
        <p>${project.description}</p>
        <a href="${project.link}" target="_blank" rel="noreferrer">${project.linkLabel ?? "Visit"}</a>
        <ul class="chips">${project.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>
      </article>
    `
  )
  .join("");

document.getElementById("linkedin-highlights").innerHTML = linkedinHighlights
  .map(
    (item) => `
      <article class="card">
        <h3>${item.label}</h3>
        <p>${item.value}</p>
      </article>
    `
  )
  .join("");

document.getElementById("posts-list").innerHTML = posts
  .map((post, i) => {
    const suffix = posts.filter((p) => p.title === post.title).length > 1 ? ` (${i + 1})` : "";
    const dateLine =
      post.date != null
        ? `<p><small>${new Date(post.date).toLocaleDateString()}</small></p>`
        : "";
    return `
      <article class="card">
        <h3>${post.title}${suffix}</h3>
        <p>${post.summary}</p>
        ${dateLine}
        <a href="${post.url}" target="_blank" rel="noreferrer">Read on LinkedIn</a>
      </article>
    `;
  })
  .join("");

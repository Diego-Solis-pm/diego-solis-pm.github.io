const escapeHtml = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function richText(text) {
  return String(text)
    .split(/(\*\*[^*]+\*\*)/g)
    .map((p) =>
      p.startsWith('**') && p.endsWith('**')
        ? `<strong>${escapeHtml(p.slice(2, -2))}</strong>`
        : escapeHtml(p)
    )
    .join('');
}

/* ─── Content ──────────────────────────────────────────── */

const profile = {
  name: 'Diego Solís',
  title: 'Product Manager',
  location: 'Paris, France',
  bio: '**Trip Experience PM** at **Getaround** — working at the intersection of ops and product. Shipped **0km mileage detection** flow to eliminate ~80 false-positive ops tasks per week. **Implemented with Nebesta**, an AI CS layer containing **15% of inbound** end-to-end. Shipped **DailyLegend** (live on the App Store). Previously ran Tools & Reporting for 10+ Ops teams across **EU and US**.',
  linkedinUrl: 'https://www.linkedin.com/in/diego-sol%C3%ADs-a8a01862/',
  githubUrl: 'https://github.com/Diego-Solis-pm',
  cvUrl: './assets/Diego-Solis-CV.pdf',
};

const introTags = ['Trip Squad PM', 'Paris', 'ES · EN · FR'];

const experience = [
  {
    company: 'Getaround',
    logo: 'assets/img/getaround.png',
    period: '2026 — Present',
    role: 'Product Manager — Trip Experience',
    summary: '**Head of Product** mentorship · driving the **trip journey** with design and eng · rooted in **Ops** reality.',
    highlights: [
      '**Roadmap & delivery** across trip start, in-trip, and return flows.',
      '**0km mileage detection** — shipped trigger logic and a manual reading toggle so the ops team can resolve faulty device reads without generating ~80 false-positive tasks per week.',
    ],
  },
  {
    company: 'Getaround',
    logo: 'assets/img/getaround.png',
    period: '2023 — 2026',
    role: 'Operations Manager — Tools & Reporting',
    summary: '**Stack owner** for **10+ Ops teams** · built dashboards and tooling that created the runway for the **Trip PM** transition.',
    highlights: [
      '**Nebesta** AI — **15%** of inbound CS handled end-to-end, no escalation.',
      'Exec reporting and **Product** prioritisation loops.',
      'Rolled out **Intercom**, **Zendesk**, and internal automation tooling across **EU and US**.',
    ],
  },
  {
    company: 'Getaround',
    logo: 'assets/img/getaround.png',
    period: '2020 — 2023',
    role: 'Senior Customer Support Manager',
    summary: 'Translated **contact drivers** into **Product** backlog. Managed CS quality across EU and US markets.',
    highlights: [],
  },
  {
    company: 'Comdata',
    logo: 'assets/img/comdata.jpeg',
    period: '2019 — 2020',
    role: 'Customer Care Associate',
    summary: '**Frontline CS** experience that became the foundation for ops and product decisions.',
    highlights: [],
  },
];

const education = [
  { year: '2025', school: 'NOE — Product Management School', degree: 'Product Management Bootcamp', detail: 'Paris, France' },
  { year: '2017 – 2019', school: 'University of Greenwich', degree: 'Management and Leadership', detail: 'Sydney, Australia' },
  { year: '2009 – 2013', school: 'Universidad del Desarrollo (UDD)', degree: 'Business and Administration', detail: 'Santiago, Chile' },
];

const skills = [
  {
    category: 'Product',
    tags: ['Roadmapping', 'Discovery', 'Trip UX', 'CSAT', 'User research', 'Prioritisation'],
  },
  {
    category: 'Tools',
    tags: ['Zendesk', 'Intercom', 'Notion', 'Amplitude', 'Figma', 'Google Sheets / Apps Script'],
  },
  {
    category: 'AI & Automation',
    tags: ['Nebesta AI', 'n8n', 'GPT-4o', 'Claude Code', 'Containment metrics', 'Workflow automation'],
  },
  {
    category: 'Languages',
    tags: ['Spanish (native)', 'English (fluent)', 'French (fluent)'],
  },
];

const projects = [
  {
    badge: 'iOS · Live on App Store',
    name: 'DailyLegend',
    description: '0→1 iOS app built with **SwiftUI**. Daily quote from an iconic legend — with a full bio pulled from **Wikipedia**, book recommendations and connections generated via **Claude API**, a weekly quiz challenge, and a 9am notification to start the day. Shipped solo to the **App Store** in 2026.',
    chips: ['SwiftUI', 'App Store', '0→1', 'Solo PM+Dev', 'Claude API'],
    linkLabel: 'View on App Store →',
    linkUrl: 'https://apps.apple.com/fr/app/dailylegend/id6762129713',
    screenshots: [
      { src: 'assets/img/dailylegend-1.png', alt: 'DailyLegend — Daily quote home screen' },
      { src: 'assets/img/dailylegend-2.png', alt: 'DailyLegend — Explore library with legend cards' },
      { src: 'assets/img/dailylegend-3.png', alt: 'DailyLegend — Legend detail with quote and biography' },
    ],
  },
  {
    badge: 'iOS · Live on App Store',
    name: 'Bump',
    description: '0→1 iOS pregnancy companion built with **SwiftUI** and **Swift 6**. Designed for couples — shared care logs, mood sync, appointments, kick counter, postpartum tracker, and birth plan, all synced in real time between partners via **CloudKit**. Shipped solo to the **App Store** in 2026.',
    chips: ['SwiftUI', 'App Store', '0→1', 'Solo PM+Dev', 'CloudKit Sync'],
    linkLabel: 'View on App Store →',
    linkUrl: 'https://apps.apple.com/app/bump/id6743704801',
    screenshots: [
      { src: 'assets/img/bump-1.png', alt: 'Bump — Welcome screen' },
      { src: 'assets/img/bump-2.png', alt: 'Bump — Journey onboarding' },
      { src: 'assets/img/bump-3.png', alt: 'Bump — Week tracker and profile' },
    ],
  },
  {
    badge: 'GitHub',
    name: 'Side Builds',
    description: 'Automation scripts, n8n workflows, and Apps Script tooling. Proof that PM work extends beyond the roadmap — into code.',
    chips: ['n8n', 'Apps Script', 'Automation', 'Intercom API'],
    linkLabel: 'View GitHub →',
    linkUrl: profile.githubUrl,
    screenshots: [],
  },
];

/* ─── Render helpers ───────────────────────────────────── */

const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
const setHtml = (id, val) => { const el = document.getElementById(id); if (el) el.innerHTML = val; };
const setHref = (id, url) => { const el = document.getElementById(id); if (el) el.href = url; };

setText('intro-name', profile.name);
setText('intro-title', `${profile.title} · ${profile.location}`);
setHtml('intro-bio', richText(profile.bio));
setText('footer-text', `© ${new Date().getFullYear()} ${profile.name}`);

[
  ['nav-linkedin', profile.linkedinUrl],
  ['nav-github', profile.githubUrl],
  ['intro-linkedin', profile.linkedinUrl],
  ['intro-github', profile.githubUrl],
  ['intro-cv', profile.cvUrl],
  ['footer-linkedin', profile.linkedinUrl],
  ['footer-github', profile.githubUrl],
  ['footer-cv', profile.cvUrl],
].forEach(([id, url]) => setHref(id, url));

setHtml(
  'intro-tags',
  introTags.map((t) => `<span>${escapeHtml(t)}</span>`).join('')
);

/* ─── Experience ───────────────────────────────────────── */
setHtml(
  'timeline',
  experience
    .map(
      (job) => `
      <li class="exp-item">
        <div class="exp-meta">
          <img class="exp-logo" src="${escapeHtml(job.logo)}" alt="${escapeHtml(job.company)} logo" width="40" height="40">
          <span class="exp-company">${escapeHtml(job.company)}</span>
          <span class="exp-period">${escapeHtml(job.period)}</span>
        </div>
        <div class="exp-body">
          <h3 class="exp-role">${escapeHtml(job.role)}</h3>
          <p class="exp-summary">${richText(job.summary)}</p>
          ${
            job.highlights.length
              ? `<ul class="exp-bullets">${job.highlights.map((h) => `<li>${richText(h)}</li>`).join('')}</ul>`
              : ''
          }
        </div>
      </li>`
    )
    .join('')
);

/* ─── Education ────────────────────────────────────────── */
setHtml(
  'education-list',
  education
    .map(
      (e) => `
      <li class="edu-item">
        <span class="edu-year">${escapeHtml(e.year)}</span>
        <div>
          <p class="edu-school">${escapeHtml(e.school)}</p>
          <p class="edu-degree">${escapeHtml(e.degree)}</p>
          <p class="edu-detail">${escapeHtml(e.detail)}</p>
        </div>
      </li>`
    )
    .join('')
);

/* ─── Skills ───────────────────────────────────────────── */
setHtml(
  'skills-grid',
  skills
    .map(
      (s) => `
      <div class="skill-row">
        <span class="skill-category">${escapeHtml(s.category)}</span>
        <div class="skill-tags">
          ${s.tags.map((t) => `<span class="skill-tag">${escapeHtml(t)}</span>`).join('')}
        </div>
      </div>`
    )
    .join('')
);

/* ─── Work / Projects ──────────────────────────────────── */
setHtml(
  'projects-list',
  projects
    .map(
      (p) => `
      <div class="project-item">
        <div class="project-meta">
          <span class="project-badge">${escapeHtml(p.badge)}</span>
        </div>
        <div class="project-body">
          <h3 class="project-name">${escapeHtml(p.name)}</h3>
          <p class="project-desc">${richText(p.description)}</p>
          <div class="project-chips">${p.chips.map((c) => `<span>${escapeHtml(c)}</span>`).join('')}</div>
          <a class="project-link" href="${escapeHtml(p.linkUrl)}" target="_blank" rel="noreferrer">${escapeHtml(p.linkLabel)}</a>
          ${
            p.screenshots.length
              ? `<div class="project-screens">${p.screenshots
                  .map(
                    (s) =>
                      `<img class="project-screen" src="${escapeHtml(s.src)}" alt="${escapeHtml(s.alt)}" loading="lazy">`
                  )
                  .join('')}</div>`
              : ''
          }
        </div>
      </div>`
    )
    .join('')
);

/* ─── Active nav on scroll ─────────────────────────────── */
const sections = ['about', 'experience', 'education', 'skills', 'work'];
const navAnchors = {};
sections.forEach((id) => {
  const a = document.querySelector(`.nav-links a[href="#${id}"]`);
  if (a) navAnchors[id] = a;
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        Object.values(navAnchors).forEach((a) => a.removeAttribute('data-active'));
        const a = navAnchors[entry.target.id];
        if (a) a.setAttribute('data-active', '');
      }
    });
  },
  { rootMargin: '-30% 0px -60% 0px' }
);

sections.forEach((id) => {
  const el = document.getElementById(id);
  if (el) observer.observe(el);
});

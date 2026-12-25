/* ════════════════════════════════════════════════════════════════════════
   PRINCE SIMBI — DONNÉES DU PORTFOLIO
   ────────────────────────────────────────────────────────────────────────
   👉 C'EST ICI QUE VOUS AJOUTEZ VOS PROJETS, COMPÉTENCES ET ENTRÉES DE JOURNAL.
   Copiez un bloc existant, modifiez-le, et il apparaîtra automatiquement
   sur le site. Aucune autre modification nécessaire !
   ════════════════════════════════════════════════════════════════════════ */

const PROJECTS = [
  {
    title: "Agent IA Immobilier",
    description: "Un assistant intelligent conçu pour aider les particuliers et professionnels de l'immobilier à qualifier les besoins, rechercher des biens pertinents et faciliter les premières étapes d'un projet immobilier.",
    category: "ia",
    categoryLabel: "Agent IA",
    emoji: "🏠",
    gradient: ["#f97316", "#22d3ee"],
    tech: ["Intelligence artificielle", "Automatisation", "Immobilier"],
    status: "En cours"
  },
  {
    title: "SiryxCleaner",
    description: [
      "SiryxCleaner est un logiciel Android et Windows qui permet le réel contrôle de l'appareil. C'est un nettoyeur performant et puissant qui offre gratuitement les mêmes fonctionnalités que celles des applis avancées mais payantes.",
      "Mon but avec SiryxCleaner n'est pas de concurrencer ces apps payantes, ou de gagner votre confiance, mais elle est de simplement vous aider car c'est le problème que j'ai souvent rencontré.",
      "Mon but avec ce projet, et tout les autres d'ailleurs, est de résoudre les problèmes et besoins que je rencontres et vous les partager pour aider aussi ceux qui ont les même problèmes ou besoins que moi."
    ],
    category: "application",
    categoryLabel: "Application Android & Windows",
    emoji: "🧹",
    gradient: ["#16a34a", "#22d3ee"],
    tech: ["Android", "Kotlin", "Java", "Jetpack Compose", "Material Design", "Gradle", "Intelligence artificielle", "GitHub"],
    downloadUrl: "https://github.com/PrinceSimbi-oss/projets-downloads/releases/download/v3.8/SiryxCleaner-v3_8.apk",
    downloadLabel: "Télécharger la version Android",
    status: "Publié"
  }
  /* ── AJOUTEZ VOS PROJETS ICI ──
  ,
  {
    title: "Nom de mon application",
    description: "Description courte et claire de ce que fait le projet et à qui il sert.",
    category: "application", // application | programme | site | ia
    categoryLabel: "Application",
    emoji: "📱",
    gradient: ["#7c3aed", "#ec4899"],
    tech: ["Python", "JavaScript"],
    downloadUrl: "https://github.com/PrinceSimbi-oss/mon-projet/releases/download/v1.0/mon-app.zip",
    codeUrl: "https://github.com/PrinceSimbi-oss/mon-projet",
    status: "Publié" // Publié | En cours | Bientôt
  }
  */
];

const SKILLS = [
  { icon: "🌐", name: "Développement Web", level: 45, levelLabel: "En progression", text: "HTML, CSS, JavaScript — je construis ce portfolio et j'apprends chaque jour." },
  { icon: "🐙", name: "Git & GitHub", level: 50, levelLabel: "En progression", text: "Versionnement, dépôts publics, publication de projets sur GitHub." },
  { icon: "🤖", name: "Intelligence Artificielle / ML DP", level: 55, levelLabel: "En progression", text: "Utiliser l'IA comme levier de création et d'apprentissage accéléré." },
  { icon: "🚀", name: "Déploiement (Vercel)", level: 40, levelLabel: "En progression", text: "Mettre mes sites et projets en ligne pour qu'ils soient accessibles à tous." },
  { icon: "🧠", name: "Développement personnel", level: 80, levelLabel: "Engagé au quotidien", text: "Discipline, mindset, apprentissage continu — le moteur de tout le reste." },
  { icon: "💼", name: "Entrepreneuriat", level: 35, levelLabel: "En construction", text: "Vision, monétisation des projets et indépendance financière." }
];

const JOURNAL_ENTRIES = [
  {
    date: "23 décembre 2026",
    title: "Lancement de mon portfolio officiel 🎉",
    text: "J'ai créé mon espace public : Prince Simbi Portfolio. Un site qui raconte qui je suis, mes projets, mes ambitions et ma mentalité. Chaque nouveau projet que je lancerai sera publié ici, téléchargeable et utilisable par tous. Ce n'est que le début."
  }
  /* ── AJOUTEZ VOS ENTRÉES DE JOURNAL ICI (copiez le bloc ci-dessus) ── */
];

/* ─── Rendu automatique (ne pas modifier sauf si vous savez coder) ─── */
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function safeExternalUrl(value) {
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol)) {
    throw new TypeError('Les liens de projet doivent utiliser HTTP ou HTTPS.');
  }
  return url.href;
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  grid.innerHTML = PROJECTS.map(p => `
    <article class="project-card reveal visible" data-category="${escapeHtml(p.category)}">
      <div class="project-visual" style="--p1:${p.gradient[0]};--p2:${p.gradient[1]}">
        <span class="project-emoji">${escapeHtml(p.emoji)}</span>
        <span class="project-badge">${escapeHtml(p.categoryLabel)}</span>
      </div>
      <div class="project-body">
        <h3>${escapeHtml(p.title)}</h3>
        <span class="project-status">${escapeHtml(p.status)}</span>
        <div class="project-description">${(Array.isArray(p.description) ? p.description : [p.description]).map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('')}</div>
        <div class="project-tech">${p.tech.map(t => `<span>${escapeHtml(t)}</span>`).join('')}</div>
        <div class="project-actions">
          ${p.downloadUrl ? `<a class="btn-download" href="${escapeHtml(safeExternalUrl(p.downloadUrl))}" target="_blank" rel="noopener">⬇ ${escapeHtml(p.downloadLabel || "Télécharger")}</a>` : ""}
          ${p.codeUrl ? `<a class="btn-code" href="${escapeHtml(safeExternalUrl(p.codeUrl))}" target="_blank" rel="noopener">⌨ Code source</a>` : ""}
        </div>
      </div>
    </article>`).join('');
}

function renderSkills() {
  const grid = document.getElementById('skillsGrid');
  if (!grid) return;
  grid.innerHTML = SKILLS.map(s => `
    <article class="skill-card reveal visible">
      <div class="skill-head">
        <span class="skill-icon">${s.icon}</span>
        <h3>${s.name}</h3>
      </div>
      <div class="skill-bar"><div class="skill-fill" data-level="${s.level}"></div></div>
      <span class="skill-level">${s.levelLabel} — ${s.level}%</span>
      <p>${s.text}</p>
    </article>`).join('');
  grid.querySelectorAll('.skill-fill').forEach(fill => {
    fill.style.width = `${fill.dataset.level}%`;
  });
}

function renderJournal() {
  const grid = document.getElementById('journalGrid');
  if (!grid) return;
  grid.innerHTML = JOURNAL_ENTRIES.map(j => `
    <article class="journal-card reveal visible">
      <span class="journal-date">${j.date}</span>
      <h3>${j.title}</h3>
      <p>${j.text}</p>
    </article>`).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  renderSkills();
  renderJournal();
});

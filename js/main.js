/* ════════════════════════════════════════════════════════════════
   PRINCE SIMBI — Interactions & animations du portfolio
   ════════════════════════════════════════════════════════════════ */

/* ─── Année automatique dans le footer ─── */
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

/* ─── Fond de particules animées ─── */
(function particles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, parts = [];
  const COLORS = ['124,58,237', '34,211,238', '167,139,250'];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    const count = Math.min(90, Math.floor(W * H / 22000));
    parts = Array.from({ length: count }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .45, vy: (Math.random() - .5) * .45,
      r: Math.random() * 2 + .6,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
      a: Math.random() * .5 + .15
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.c},${p.a})`;
      ctx.fill();
    }
    // Liaisons entre particules proches
    for (let i = 0; i < parts.length; i++) {
      for (let j = i + 1; j < parts.length; j++) {
        const dx = parts[i].x - parts[j].x, dy = parts[i].y - parts[j].y;
        const d = dx * dx + dy * dy;
        if (d < 14000) {
          ctx.beginPath();
          ctx.moveTo(parts[i].x, parts[i].y);
          ctx.lineTo(parts[j].x, parts[j].y);
          ctx.strokeStyle = `rgba(124,58,237,${(1 - d / 14000) * .18})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  draw();
})();

/* ─── Halo lumineux qui suit le curseur ─── */
(function cursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow || window.matchMedia('(pointer: coarse)').matches) return;
  let tx = innerWidth / 2, ty = innerHeight / 2, x = tx, y = ty;
  window.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; });
  (function follow() {
    x += (tx - x) * .08; y += (ty - y) * .08;
    glow.style.left = x + 'px'; glow.style.top = y + 'px';
    requestAnimationFrame(follow);
  })();
})();

/* ─── Machine à écrire (rôles défilants) ─── */
(function typer() {
  const el = document.getElementById('typed');
  if (!el) return;
  const words = [
    'Créateur de projets 🚀',
    'Développeur de modèle IA 💻',
    'Esprit entrepreneurial 💼',
    'Apprenant chaque jour 📚',
    'Bâtisseur d\'indépendance financière 💎'
  ];
  let wi = 0, ci = 0, deleting = false;
  function tick() {
    const word = words[wi];
    el.textContent = word.slice(0, ci);
    let delay = deleting ? 35 : 75;
    if (!deleting && ci === word.length) { delay = 1900; deleting = true; }
    else if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; delay = 350; }
    ci += deleting ? -1 : 1;
    setTimeout(tick, delay);
  }
  tick();
})();

/* ─── Compteurs animés du hero ─── */
(function counters() {
  const els = document.querySelectorAll('[data-count]');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, target = +el.dataset.count, start = performance.now();
      (function step(now) {
        const p = Math.min((now - start) / 1600, 1);
        el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target + (el.dataset.suffix ?? (target === 100 ? '%' : target === 365 ? '' : '+'));
      })(start);
      io.unobserve(el);
    });
  }, { threshold: .5 });
  els.forEach(el => io.observe(el));
})();

/* ─── Révélations au scroll + barres de compétences ─── */
(function revealOnScroll() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        e.target.querySelectorAll('.skill-fill').forEach(f => {
          f.style.width = f.dataset.level + '%';
        });
        io.unobserve(e.target);
      }
    });
  }, { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();

/* ─── Navigation : fond au scroll, menu mobile, lien actif ─── */
(function nav() {
  const header = document.getElementById('navbar');
  const burger = document.getElementById('burger');
  const links = document.getElementById('navLinks');
  const toTop = document.getElementById('backToTop');
  if (!header || !burger || !links) return;

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', scrollY > 30);
    if (toTop) toTop.classList.toggle('show', scrollY > 600);
  }, { passive: true });

  burger.addEventListener('click', () => {
    const open = burger.classList.toggle('open');
    links.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open');
    links.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));
  if (toTop) toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  const currentPage = document.body.dataset.page;
  links.querySelectorAll('[data-page]').forEach(link => {
    const current = link.dataset.page === currentPage;
    link.classList.toggle('active', current);
    if (current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
})();

/* ─── Filtres des projets ─── */
(function filters() {
  const btns = document.querySelectorAll('.filter-btn');
  btns.forEach(btn => btn.addEventListener('click', () => {
    btns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      const show = f === 'all' || card.dataset.category === f;
      card.classList.toggle('hidden', !show);
      if (show) {
        card.style.animation = 'none';
        void card.offsetWidth;
        card.style.animation = 'cardIn .5s ease both';
      }
    });
  }));
  const style = document.createElement('style');
  style.textContent = '@keyframes cardIn { from { opacity: 0; transform: translateY(20px) scale(.97); } to { opacity: 1; transform: none; } }';
  document.head.appendChild(style);
})();

/* ─── Formulaire de contact (ouvre l'app mail du visiteur) ─── */
(function contactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const status = document.getElementById('formStatus');
    const data = new FormData(form);
    const subject = encodeURIComponent('[Portfolio] ' + data.get('subject'));
    const body = encodeURIComponent(
      `Nom : ${data.get('name')}\nEmail : ${data.get('email')}\n\n${data.get('message')}`
    );
    status.className = 'form-status success';
    status.textContent = '✉️ Votre messagerie va s\'ouvrir avec le message pré-rempli. Merci !';
    window.location.href = `mailto:princesimbi.pro@gmail.com?subject=${subject}&body=${body}`;
  });
})();

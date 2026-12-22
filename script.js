/* Tony Duong — portfolio interactions & rendering (vanilla JS, no build). */
(function () {
  'use strict';

  /* ---------- i18n static strings (data-i18n) ---------- */
  var I18N = {
    fr: {
      'nav.nutshell': 'En bref', 'mode.rh': '👋 Vue simple', 'mode.tech': '⚙️ Vue technique',
      'nutshell.intro': "Pas besoin d'être développeur pour lire ce qui suit. Envie des détails techniques ? Bouton en haut à droite.",
      'nutshell.glossary': 'Le petit lexique (cliquez sur un mot)',
      'nav.about': 'Profil', 'nav.skills': 'Compétences', 'nav.experience': 'Expérience',
      'nav.projects': 'Projets', 'nav.education': 'Formation', 'nav.contact': 'Contact',
      'cta.projects': 'Voir les projets', 'cta.contact': 'Me contacter',
      'projects.more': 'Tout le code public sur', 'projects.repos': 'dépôts',
      'edu.degrees': 'Diplômes', 'edu.teaching': 'Enseignement', 'edu.languages': 'Langues',
      'contact.title': 'Construisons quelque chose.',
      'contact.sub': 'Disponible pour des projets fullstack, IA et Web3. Écris-moi.',
      'footer.built': 'Conçu & codé sur mesure', 'footer.source': 'Source'
    },
    en: {
      'nav.nutshell': 'In short', 'mode.rh': '👋 Simple view', 'mode.tech': '⚙️ Tech view',
      'nutshell.intro': "No need to be a developer to read this. Want the technical details? Button at the top right.",
      'nutshell.glossary': 'Tiny glossary (click a word)',
      'nav.about': 'About', 'nav.skills': 'Skills', 'nav.experience': 'Experience',
      'nav.projects': 'Projects', 'nav.education': 'Education', 'nav.contact': 'Contact',
      'cta.projects': 'View projects', 'cta.contact': 'Get in touch',
      'projects.more': 'All public code on', 'projects.repos': 'repos',
      'edu.degrees': 'Degrees', 'edu.teaching': 'Teaching', 'edu.languages': 'Languages',
      'contact.title': "Let's build something.",
      'contact.sub': 'Available for fullstack, AI and Web3 work. Drop me a line.',
      'footer.built': 'Custom designed & coded', 'footer.source': 'Source'
    }
  };

  var NAV = [
    { id: 'nutshell', key: 'nav.nutshell', idx: '00' },
    { id: 'about', key: 'nav.about', idx: '01' },
    { id: 'skills', key: 'nav.skills', idx: '02' },
    { id: 'experience', key: 'nav.experience', idx: '03' },
    { id: 'projects', key: 'nav.projects', idx: '04' },
    { id: 'education', key: 'nav.education', idx: '05' },
    { id: 'contact', key: 'nav.contact', idx: '06' }
  ];

  var ICONS = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.1-.76.41-1.27.74-1.56-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.42.36.8 1.08.8 2.18v3.23c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>'
  };

  // The blog and the Tony's Tech site, each in the portfolio's current language.
  var BLOG_URL = { fr: 'https://tonyduong-blog.vercel.app/fr/', en: 'https://tonyduong-blog.vercel.app/' };
  var COMPANY_URL = { fr: 'https://tonys-tech-ia.vercel.app/', en: 'https://tonys-tech-ia.vercel.app/en' };

  var DATA = null;
  var lang = localStorage.getItem('lang') || (navigator.language || 'fr').slice(0, 2);
  if (lang !== 'en') lang = 'fr';
  // 'simple' (default, for recruiters / non-tech readers) or 'tech'
  var mode = localStorage.getItem('mode') === 'tech' ? 'tech' : 'simple';
  function isTech() { return mode === 'tech'; }

  function t(field) { return field && typeof field === 'object' ? (field[lang] || field.fr) : field; }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function $(s) { return document.querySelector(s); }

  /* ---------- render everything ---------- */
  function render() {
    renderStaticI18n();
    renderNav();
    renderHero();
    renderNutshell();
    renderAbout();
    renderSkills();
    renderTimeline();
    renderFilters();
    renderProjects('all');
    renderEducation();
    renderContact();
    $('#year').textContent = '2026';
    document.documentElement.lang = lang;
    document.body.setAttribute('data-lang', lang);
    document.body.setAttribute('data-mode', mode);
    $('#mode-toggle').setAttribute('aria-pressed', isTech() ? 'true' : 'false');
  }

  function renderNutshell() {
    var n = DATA.nutshell;
    var cards = $('#nutshell-cards'); cards.innerHTML = ''; cards.classList.add('reveal-child');
    n.cards.forEach(function (c, i) {
      cards.appendChild(el('div', 'nut-card nut-' + i,
        '<span class="nut-emoji" aria-hidden="true">' + c.emoji + '</span><h3>' + t(c.title) + '</h3><p>' + t(c.text) + '</p>'));
    });
    var facts = $('#nutshell-facts'); facts.innerHTML = '';
    n.facts.forEach(function (f) { facts.appendChild(el('li', null, t(f))); });
    var terms = $('#glossary-terms'); terms.innerHTML = '';
    var def = $('#glossary-def'); def.textContent = '';
    n.glossary.forEach(function (g, i) {
      var b = el('button', 'term', g.term); b.type = 'button';
      b.addEventListener('click', function () {
        terms.querySelectorAll('.term').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        def.innerHTML = '<strong>' + g.term + '</strong> — ' + t(g.def);
      });
      terms.appendChild(b);
      if (i === 0) b.click();
    });
  }

  function renderStaticI18n() {
    document.querySelectorAll('[data-i18n]').forEach(function (n) {
      var s = I18N[lang][n.getAttribute('data-i18n')];
      if (s) n.textContent = s;
    });
  }

  function renderNav() {
    var nav = $('#nav'); nav.innerHTML = '';
    NAV.forEach(function (item) {
      var a = el('a', null, '<span class="idx">' + item.idx + '</span>' + I18N[lang][item.key]);
      a.href = '#' + item.id;
      a.setAttribute('data-scroll', '');
      a.dataset.target = item.id;
      nav.appendChild(a);
    });
  }

  function renderHero() {
    var p = DATA.profile;
    $('#hero-role').textContent = t(p.role);
    $('#hero-exp').textContent = t(p.experience);
    // split name -> last word gets the gradient
    var parts = p.name.split(' ');
    var last = parts.pop();
    $('#hero-name').innerHTML = parts.join(' ') + ' <span class="grad">' + last + '</span>';
    $('#hero-tagline').textContent = t(isTech() ? p.tagline : (p.plainTagline || p.tagline));
    var links = $('#hero-links'); links.innerHTML = '';
    var L = [
      { icon: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/tony-d' },
      { icon: 'github', label: 'GitHub', url: 'https://github.com/tonystechofficial' },
      { icon: 'pen', label: 'Blog', url: BLOG_URL[lang] },
      { icon: 'mail', label: p.email, url: 'mailto:' + p.email },
      { icon: 'phone', label: p.phone, url: 'tel:' + p.phone.replace(/\s/g, '') },
      { icon: 'pin', label: t(p.location), url: 'https://maps.google.com/?q=Bordeaux' }
    ];
    L.forEach(function (l) {
      var a = el('a', null, ICONS[l.icon] + '<span>' + l.label + '</span>');
      a.href = l.url;
      if (l.url.indexOf('http') === 0) { a.target = '_blank'; a.rel = 'noopener'; }
      links.appendChild(a);
    });
  }

  function renderAbout() {
    $('#about-text').textContent = t(DATA.about);
    var s = $('#stats'); s.innerHTML = ''; s.classList.add('reveal-child');
    DATA.stats.forEach(function (st) {
      s.appendChild(el('div', 'stat', '<div class="val">' + st.value + '</div><div class="lbl">' + t(st.label) + '</div>'));
    });
  }

  function renderSkills() {
    var g = $('#skills-grid'); g.innerHTML = ''; g.classList.add('reveal-child');
    DATA.skills.forEach(function (group) {
      var card = el('div', 'skill-card');
      card.appendChild(el('h3', null, t(group.category)));
      if (group.plain) card.appendChild(el('p', 'plain skill-plain', t(group.plain)));
      var chips = el('div', 'chips');
      group.items.forEach(function (it) { chips.appendChild(el('span', 'chip', it)); });
      card.appendChild(chips);
      g.appendChild(card);
    });
  }

  function renderTimeline() {
    var tl = $('#timeline'); tl.innerHTML = '';
    DATA.experience.forEach(function (job) {
      var item = el('div', 'tl-item reveal' + (job.current ? ' current' : ''));
      var head = el('div', 'tl-head');
      head.innerHTML = '<span class="tl-role">' + t(job.role) + '</span>' +
        '<span class="tl-company">' + job.company + '</span>' +
        (job.current ? '<span class="tl-badge">●</span>' : '') +
        '<span class="tl-period">' + t(job.period) + '</span>';
      item.appendChild(head);
      if (job.plain) item.appendChild(el('p', 'plain tl-plain', t(job.plain)));
      var ul = el('ul', 'tl-bullets');
      t(job.bullets).forEach(function (b) { ul.appendChild(el('li', null, b)); });
      item.appendChild(ul);
      var tags = el('div', 'tl-tags');
      job.tags.forEach(function (tg) { tags.appendChild(el('span', null, tg)); });
      item.appendChild(tags);
      tl.appendChild(item);
    });
  }

  function renderFilters() {
    var f = $('#filters'); f.innerHTML = '';
    DATA.projectFilters.forEach(function (flt, i) {
      var b = el('button', 'filter-btn' + (i === 0 ? ' active' : ''), t(flt.label));
      b.type = 'button';
      b.dataset.filter = flt.id;
      b.addEventListener('click', function () {
        f.querySelectorAll('.filter-btn').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        renderProjects(flt.id);
      });
      f.appendChild(b);
    });
  }

  function isLive(pr) {
    return !!(pr.links && pr.links.some(function (l) { return /live/i.test(t(l.label)); }));
  }

  // a project may belong to several families — e.g. a client mission that is also a mobile app
  function inCategory(pr, cat) {
    if (pr.category === cat) return true;
    return !!(pr.categories && pr.categories.indexOf(cat) !== -1);
  }

  function renderProjects(filter) {
    var g = $('#projects-grid'); g.innerHTML = '';
    // surface live work first, then flagships — keep original order otherwise
    var ordered = DATA.projects
      .map(function (pr, i) { return { pr: pr, i: i, rank: (isLive(pr) ? 2 : 0) + (pr.featured ? 1 : 0) }; })
      .sort(function (a, b) { return b.rank - a.rank || a.i - b.i; })
      .map(function (o) { return o.pr; });

    ordered.forEach(function (pr) {
      var live = isLive(pr);
      var match = filter === 'all' ||
        (filter === 'featured' ? pr.featured : filter === 'live' ? live : inCategory(pr, filter));
      if (!match) return;
      var card = el('div', 'project reveal' + (pr.featured ? ' featured' : '') + (live ? ' is-live' : ''));
      var top = el('div', 'project-top');
      var badge = live
        ? '<span class="project-live">● ' + (lang === 'fr' ? 'EN LIGNE' : 'LIVE') + '</span>'
        : (pr.featured ? '<span class="project-star">★ ' + (lang === 'fr' ? 'PHARE' : 'FLAGSHIP') + '</span>' : '');
      top.innerHTML = '<span class="project-name">' + pr.name + '</span>' + badge;
      card.appendChild(top);
      if (pr.tagline) card.appendChild(el('div', 'project-tagline', t(pr.tagline)));
      if (pr.plain) card.appendChild(el('p', 'plain project-plain', t(pr.plain)));
      card.appendChild(el('p', 'project-desc', t(pr.description)));
      var tags = el('div', 'project-tags');
      pr.tags.forEach(function (tg) { tags.appendChild(el('span', null, tg)); });
      card.appendChild(tags);
      if (pr.links && pr.links.length) {
        var lk = el('div', 'project-links');
        pr.links.forEach(function (l) {
          var isLive = /live/i.test(t(l.label));
          var a = el('a', isLive ? 'live' : null, t(l.label) + ' ' + ICONS.ext);
          a.href = l.url; a.target = '_blank'; a.rel = 'noopener';
          lk.appendChild(a);
        });
        card.appendChild(lk);
      }
      // Pastille lumineuse suivant le pointeur.
      //
      // getBoundingClientRect() force le navigateur à recalculer la mise en page
      // pour répondre. L'appeler à chaque `pointermove` imposait donc un calcul
      // synchrone à chaque déplacement du pointeur, sur la carte survolée — et ce
      // travail s'insère précisément entre le mouvement de la souris et l'affichage
      // de l'image suivante. C'est ce qui restait de latence une fois le lissage
      // du curseur supprimé.
      //
      // On mémorise la dernière position et on ne mesure/écrit qu'une fois par
      // image. La mesure reste dans la boucle d'animation pour rester juste après
      // un défilement, mais elle n'a plus lieu qu'au plus une fois par image.
      var spotQueued = false, spotX = 0, spotY = 0;
      card.addEventListener('pointermove', function (e) {
        spotX = e.clientX; spotY = e.clientY;
        if (spotQueued) return;
        spotQueued = true;
        requestAnimationFrame(function () {
          spotQueued = false;
          var r = card.getBoundingClientRect();
          card.style.setProperty('--mx', (spotX - r.left) + 'px');
          card.style.setProperty('--my', (spotY - r.top) + 'px');
        });
      }, { passive: true });
      if (pr.details) {
        var more = el('button', 'project-more', lang === 'fr' ? 'En savoir plus' : 'Read more');
        more.type = 'button';
        more.setAttribute('aria-haspopup', 'dialog');
        more.addEventListener('click', function () { openDetail(pr, more); });
        card.appendChild(more);
      }
      g.appendChild(card);
    });
    // dernière carte, quel que soit le filtre : tout le reste est sur GitHub
    var mp = DATA.moreProjects;
    if (mp) {
      var mc = el('a', 'project project-others reveal',
        '<span class="others-dots" aria-hidden="true">…</span><span class="project-name">' + t(mp.title) + '</span>' +
        '<span class="plain">' + t(mp.text) + '</span><span class="others-cta">' + t(mp.cta) + ' ' + ICONS.ext + '</span>');
      mc.href = mp.url; mc.target = '_blank'; mc.rel = 'noopener';
      g.appendChild(mc);
    }
    observeReveals();
  }

  /* ---------- project detail panel ----------
     Panneau latéral plutôt que page : la grille reste derrière, on ne perd pas
     le fil. Échap ferme, et le focus retourne au bouton d'ouverture — un
     panneau qui piège le clavier est inutilisable au clavier. */
  var pdBackdrop = null, pdOpener = null;

  function closeDetail() {
    if (!pdBackdrop) return;
    pdBackdrop.classList.remove('open');
    document.body.classList.remove('pd-open');
    dispatchEvent(new Event('bg:resume'));
    if (pdOpener) { pdOpener.focus(); pdOpener = null; }
  }

  function openDetail(pr, opener) {
    var d = pr.details;
    pdOpener = opener || null;

    if (!pdBackdrop) {
      pdBackdrop = el('div', 'pd-backdrop');
      pdBackdrop.addEventListener('click', function (e) { if (e.target === pdBackdrop) closeDetail(); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && pdBackdrop.classList.contains('open')) closeDetail();
      });
      document.body.appendChild(pdBackdrop);
    }

    var panel = el('div', 'pd-panel');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-label', pr.name);

    var close = el('button', 'pd-close', '✕');
    close.type = 'button';
    close.setAttribute('aria-label', lang === 'fr' ? 'Fermer' : 'Close');
    close.addEventListener('click', closeDetail);
    panel.appendChild(close);

    var cat = DATA.projectFilters.filter(function (f) { return f.id === pr.category; })[0];
    panel.appendChild(el('div', 'pd-kicker', cat ? t(cat.label) : pr.category));
    panel.appendChild(el('h3', 'pd-title', pr.name));
    if (d.role) panel.appendChild(el('div', 'pd-role', t(d.role)));

    if (d.metrics && d.metrics.length) {
      var mw = el('div', 'pd-metrics');
      d.metrics.forEach(function (m) {
        mw.appendChild(el('div', 'pd-metric', '<b>' + m.value + '</b><span>' + t(m.label) + '</span>'));
      });
      panel.appendChild(mw);
    }

    if (d.context) {
      panel.appendChild(el('h4', null, lang === 'fr' ? 'Contexte' : 'Context'));
      panel.appendChild(el('p', null, t(d.context)));
    }

    // Ce que le produit fait, avant ce que j'y ai fait : un recruteur veut
    // d'abord savoir de quoi on parle.
    if (d.features && d.features.length) {
      panel.appendChild(el('h4', null, lang === 'fr' ? 'Fonctionnalités' : 'Features'));
      var fl = el('ul', 'pd-list');
      d.features.forEach(function (f) { fl.appendChild(el('li', null, t(f))); });
      panel.appendChild(fl);
    }

    if (d.highlights && d.highlights.length) {
      panel.appendChild(el('h4', null, lang === 'fr' ? "Ce que j'ai fait" : 'What I did'));
      var ul = el('ul', 'pd-list');
      d.highlights.forEach(function (h) { ul.appendChild(el('li', null, t(h))); });
      panel.appendChild(ul);
    }

    if (d.stack && d.stack.length) {
      panel.appendChild(el('h4', null, 'Stack'));
      var sw = el('div', 'pd-stack');
      d.stack.forEach(function (s) { sw.appendChild(el('span', null, s)); });
      panel.appendChild(sw);
    }

    if (d.note) {
      var note = el('div', 'pd-note');
      note.appendChild(el('p', null, t(d.note)));
      panel.appendChild(note);
    }

    if (pr.links && pr.links.length) {
      var lw = el('div', 'pd-links');
      pr.links.forEach(function (l) {
        var a = el('a', null, t(l.label) + ' ' + ICONS.ext);
        a.href = l.url; a.target = '_blank'; a.rel = 'noopener';
        lw.appendChild(a);
      });
      panel.appendChild(lw);
    }

    pdBackdrop.innerHTML = '';
    pdBackdrop.appendChild(panel);
    pdBackdrop.classList.add('open');
    document.body.classList.add('pd-open');
    // Le voile applique un backdrop-filter plein écran. Tant que le fond 3D
    // s'anime derrière, le navigateur doit refloutter tout l'écran à chaque
    // image — et le curseur, composité dans la même passe, se met à traîner.
    // Fond figé = flou calculé une fois puis réutilisé.
    dispatchEvent(new Event('bg:pause'));
    close.focus();
  }

  function renderEducation() {
    var list = $('#education-list'); list.innerHTML = '';
    DATA.education.forEach(function (e) {
      list.appendChild(el('div', 'edu-item',
        '<h4>' + t(e.title) + '</h4><div class="school">' + e.school + '</div>' +
        '<div class="detail">' + t(e.detail) + '</div>'));
    });
    var teach = $('#teaching-list'); teach.innerHTML = '';
    t(DATA.teaching).forEach(function (line) { teach.appendChild(el('li', null, line)); });
    var langs = $('#languages-list'); langs.innerHTML = '';
    DATA.languages.forEach(function (l) {
      var item = el('div', 'lang-item',
        '<div class="lang-head"><span>' + t(l.name) + '</span><span class="lvl">' + t(l.level) + '</span></div>' +
        '<div class="lang-bar"><i data-w="' + l.value + '"></i></div>');
      langs.appendChild(item);
    });
  }

  function renderContact() {
    var p = DATA.profile;
    var c = $('#contact-actions'); c.innerHTML = '';
    var btns = [
      { cls: 'btn btn-primary', label: p.email, url: 'mailto:' + p.email, icon: 'mail' },
      { cls: 'btn btn-ghost', label: 'LinkedIn', url: 'https://www.linkedin.com/in/tony-d', icon: 'linkedin' },
      { cls: 'btn btn-ghost', label: 'GitHub', url: 'https://github.com/tonystechofficial', icon: 'github' },
      { cls: 'btn btn-ghost', label: 'Blog', url: BLOG_URL[lang], icon: 'pen' },
      { cls: 'btn btn-ghost', label: "Tony's Tech", url: COMPANY_URL[lang], icon: 'briefcase' },
      { cls: 'btn btn-ghost', label: p.phone, url: 'tel:' + p.phone.replace(/\s/g, ''), icon: 'phone' }
    ];
    btns.forEach(function (b) {
      var a = el('a', b.cls, ICONS[b.icon] + '<span>' + b.label + '</span>');
      a.href = b.url;
      if (b.url.indexOf('http') === 0) { a.target = '_blank'; a.rel = 'noopener'; }
      c.appendChild(a);
    });
  }

  /* ---------- reveal on scroll ---------- */
  var revealObs;
  function observeReveals() {
    if (!revealObs) {
      revealObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            // animate language bars when visible
            if (en.target.querySelectorAll) {
              en.target.querySelectorAll('.lang-bar i').forEach(function (i) {
                i.style.width = i.dataset.w + '%';
              });
            }
            revealObs.unobserve(en.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    }
    document.querySelectorAll('.reveal:not(.in), .reveal-child:not(.in)').forEach(function (n) {
      revealObs.observe(n);
    });
    // language bars live in education; observe the section to trigger fill
    var lb = $('#education');
    if (lb) revealObs.observe(lb);
  }

  /* ---------- scroll spy + progress + topbar ---------- */
  function initScroll() {
    var topbar = $('#topbar');
    var prog = $('#scroll-progress');
    var navLinks = function () { return document.querySelectorAll('#nav a'); };
    var sections = NAV.map(function (n) { return document.getElementById(n.id); });

    function onScroll() {
      var y = window.scrollY;
      topbar.classList.toggle('scrolled', y > 30);
      var h = document.documentElement.scrollHeight - innerHeight;
      prog.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
      var current = '';
      sections.forEach(function (s) {
        if (s && s.getBoundingClientRect().top <= innerHeight * 0.4) current = s.id;
      });
      navLinks().forEach(function (a) { a.classList.toggle('active', a.dataset.target === current); });
    }
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- smooth scroll for in-page links ---------- */
  function initSmoothScroll() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-scroll]');
      if (!a) return;
      var id = a.getAttribute('href');
      if (id && id.charAt(0) === '#' && id.length > 1) {
        var target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          closeMenu();
        }
      }
    });
  }

  /* ---------- mobile menu ---------- */
  function closeMenu() {
    $('#nav').classList.remove('open');
    $('#menu-toggle').setAttribute('aria-expanded', 'false');
  }
  function initMenu() {
    var btn = $('#menu-toggle');
    btn.addEventListener('click', function () {
      var open = $('#nav').classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* ---------- language toggle ---------- */
  function initMode() {
    $('#mode-toggle').addEventListener('click', function () {
      mode = isTech() ? 'simple' : 'tech';
      try { localStorage.setItem('mode', mode); } catch (e) { /* ignore */ }
      document.body.setAttribute('data-mode', mode);
      $('#mode-toggle').setAttribute('aria-pressed', isTech() ? 'true' : 'false');
      renderHero();
    });
  }

  function initLang() {
    $('#lang-toggle').addEventListener('click', function () {
      lang = lang === 'fr' ? 'en' : 'fr';
      localStorage.setItem('lang', lang);
      render();
      // re-mark already-visible reveals as in (avoid blank flash on re-render)
      requestAnimationFrame(function () {
        document.querySelectorAll('.reveal, .reveal-child').forEach(function (n) {
          var r = n.getBoundingClientRect();
          if (r.top < innerHeight && r.bottom > 0) {
            n.classList.add('in');
            if (n.querySelectorAll) n.querySelectorAll('.lang-bar i').forEach(function (i) { i.style.width = i.dataset.w + '%'; });
          }
        });
        observeReveals();
      });
    });
  }

  /* ---------- custom cursor ---------- */
  function initCursor() {
    if (matchMedia('(hover: none)').matches) return;
    var cur = $('#cursor');
    // POSITION ÉCRITE DIRECTEMENT — ni lissage, ni boucle d'animation.
    //
    // La version précédente interpolait vers le pointeur à 0.35 par image, dans une
    // boucle requestAnimationFrame permanente. Deux défauts, dont le premier était
    // visible : une interpolation exponentielle n'atteint JAMAIS sa cible, donc
    // l'anneau traînait en permanence derrière le pointeur, d'une distance
    // proportionnelle à la vitesse du geste. Le commentaire affirmait « suit le
    // pointeur de près » — à 0.35 il décroche dès qu'on bouge vite.
    //
    // Le second était invisible mais coûteux : la boucle tournait à 60 images par
    // seconde en permanence, pointeur immobile compris, et même onglet caché —
    // contrairement au fond 3D qui se met en pause sur `visibilitychange`.
    //
    // Écrire la transformation dans le gestionnaire supprime les deux : latence nulle
    // (le navigateur regroupe déjà les `pointermove` à une fois par image) et plus
    // aucun travail quand la souris ne bouge pas.
    addEventListener('pointermove', function (e) {
      cur.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)';
    }, { passive: true });
    document.addEventListener('pointerover', function (e) {
      if (e.target.closest('a, button, .chip, .stat, .project, .skill-card')) cur.classList.add('hover');
    });
    document.addEventListener('pointerout', function (e) {
      if (e.target.closest('a, button, .chip, .stat, .project, .skill-card')) cur.classList.remove('hover');
    });
  }

  /* ---------- live GitHub repo count (cache 24h, fallback statique) ---------- */
  function updateRepoCount() {
    var KEY = 'gh-repos-tonystechofficial';
    var TS_KEY = 'gh-repos-ts';
    var now = Date.now();
    function apply(n) {
      if (!n) return;
      var rc = document.getElementById('repo-count');
      if (rc) rc.textContent = String(n);
      document.querySelectorAll('#stats .stat').forEach(function (st) {
        var lbl = st.querySelector('.lbl');
        if (lbl && /dépôts|repositories/i.test(lbl.textContent)) {
          var v = st.querySelector('.val');
          if (v) v.textContent = String(n);
        }
      });
    }
    try {
      var cached = parseInt(localStorage.getItem(KEY), 10);
      var ts = parseInt(localStorage.getItem(TS_KEY), 10);
      if (cached && ts && (now - ts) < 86400000) { apply(cached); return; }
    } catch (e) { /* stockage indisponible : on tente le réseau */ }
    fetch('https://api.github.com/users/tonystechofficial')
      .then(function (r) { if (!r.ok) throw new Error('gh ' + r.status); return r.json(); })
      .then(function (u) {
        if (u && u.public_repos) {
          apply(u.public_repos);
          try {
            localStorage.setItem(KEY, String(u.public_repos));
            localStorage.setItem(TS_KEY, String(now));
          } catch (e) { /* ignore */ }
        }
      })
      .catch(function () { /* fallback statique conservé */ });
  }

  /* ---------- boot ---------- */
  function boot(data) {
    DATA = data;
    render();
    updateRepoCount();
    initScroll();
    initSmoothScroll();
    initMenu();
    initLang();
    initMode();
    // no custom cursor in the light theme: the native one is clearer
    observeReveals();
    // mark above-the-fold hero reveals immediately
    requestAnimationFrame(function () {
      document.querySelectorAll('.hero .reveal').forEach(function (n) { n.classList.add('in'); });
    });
  }

  fetch('data.json')
    .then(function (r) { return r.json(); })
    .then(boot)
    .catch(function (err) {
      console.error('Failed to load data.json', err);
      document.querySelector('main').insertAdjacentHTML('afterbegin',
        '<p style="padding:120px 20px;text-align:center;color:#8ba7a2">Impossible de charger les données. Lance le site via un serveur HTTP (pas en file://).</p>');
    });
})();

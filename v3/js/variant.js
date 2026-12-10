(function () {
  'use strict';

  const variant = document.documentElement.dataset.variant || 'v1';

  const labels = {
    de: {
      home: 'Start',
      projects: 'Forschung',
      related: 'Verwandte Projekte',
      previous: 'Vorheriges Projekt',
      next: 'Nächstes Projekt',
      explorer: 'Im Explorer öffnen',
      context: 'Kontext'
    },
    en: {
      home: 'Home',
      projects: 'Research',
      related: 'Related projects',
      previous: 'Previous project',
      next: 'Next project',
      explorer: 'Open in Explorer',
      context: 'Context'
    },
    fr: {
      home: 'Accueil',
      projects: 'Recherche',
      related: 'Projets liés',
      previous: 'Projet précédent',
      next: 'Projet suivant',
      explorer: 'Ouvrir dans l’explorateur',
      context: 'Contexte'
    }
  };

  function label(key) {
    return (labels[currentLang] || labels.de)[key];
  }

  function slugify(value) {
    return String(value)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function projectTitle(project) {
    return localized(project.title, project.id);
  }

  function projectMethods(project) {
    return (project.methods || []).map(method => humanizeMethod(method));
  }

  function projectTeam(project) {
    return (project.team || []).map(member => typeof member === 'string' ? member : member.name);
  }

  function overlap(left, right) {
    const set = new Set(left.map(value => String(value).toLocaleLowerCase(currentLang)));
    return right.filter(value => set.has(String(value).toLocaleLowerCase(currentLang))).length;
  }

  function relatedProjects(current, all, limit) {
    return all
      .filter(project => project.id !== current.id)
      .map(project => {
        const score = overlap(projectMethods(current), projectMethods(project)) * 2
          + overlap(projectTeam(current), projectTeam(project)) * 3;
        return { project, score };
      })
      .sort((a, b) => b.score - a.score
        || projectTitle(a.project).localeCompare(projectTitle(b.project), currentLang))
      .slice(0, limit || 3)
      .map(entry => entry.project);
  }

  function addBreadcrumbs(container, title) {
    if (container.querySelector('.variant-breadcrumbs')) return;
    const nav = document.createElement('nav');
    nav.className = 'variant-breadcrumbs';
    nav.setAttribute('aria-label', 'Breadcrumb');
    nav.innerHTML = `<a href="#home">${label('home')}</a><span aria-hidden="true">/</span><a href="#projects">${label('projects')}</a><span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(title)}</span>`;
    container.prepend(nav);
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', event => {
        event.preventDefault();
        navigateToPage(link.getAttribute('href').slice(1));
      });
    });
  }

  function addRelatedProjects(container, current) {
    const all = store.projects?.projects || [];
    const related = relatedProjects(current, all, 3);
    if (!related.length) return;

    const section = document.createElement('section');
    section.className = 'variant-related reveal';
    section.innerHTML = `
      <h2>${label('related')}</h2>
      <ul>
        ${related.map(project => `<li><a href="#project/${encodeURIComponent(project.id)}" data-related-id="${escapeHtml(project.id)}"><span>${escapeHtml(projectTitle(project))}</span><span aria-hidden="true">→</span></a></li>`).join('')}
      </ul>`;
    container.append(section);

    section.querySelectorAll('a[data-related-id]').forEach(link => {
      link.addEventListener('click', event => {
        event.preventDefault();
        navigateToPage('projects', link.dataset.relatedId);
      });
    });
  }

  function addPrevNext(container, current) {
    const all = [...(store.projects?.projects || [])]
      .sort((a, b) => projectTitle(a).localeCompare(projectTitle(b), currentLang));
    if (all.length < 2) return;
    const index = all.findIndex(project => project.id === current.id);
    if (index === -1) return;
    const previous = all[(index - 1 + all.length) % all.length];
    const next = all[(index + 1) % all.length];

    const nav = document.createElement('nav');
    nav.className = 'variant-prev-next reveal';
    nav.setAttribute('aria-label', label('context'));
    nav.innerHTML = `
      <a href="#project/${encodeURIComponent(previous.id)}" data-prev-id="${escapeHtml(previous.id)}">
        <span class="variant-prev-next-label">${label('previous')}</span>
        <span class="variant-prev-next-title">${escapeHtml(projectTitle(previous))}</span>
      </a>
      <a href="#project/${encodeURIComponent(next.id)}" data-next-id="${escapeHtml(next.id)}">
        <span class="variant-prev-next-label">${label('next')}</span>
        <span class="variant-prev-next-title">${escapeHtml(projectTitle(next))}</span>
      </a>`;
    container.append(nav);

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', event => {
        event.preventDefault();
        const id = link.dataset.prevId || link.dataset.nextId;
        navigateToPage('projects', id);
      });
    });
  }

  function addExplorerLink(container) {
    if (container.querySelector('.variant-explorer-link')) return;
    const link = document.createElement('a');
    link.className = 'variant-explorer-link';
    link.href = '#methods';
    link.textContent = `${label('explorer')} ↗`;
    link.addEventListener('click', event => {
      event.preventDefault();
      navigateToPage('methods');
    });
    container.append(link);
  }

  function addPersonAnchors(container) {
    container.querySelectorAll('[data-person-name]').forEach(card => {
      const name = card.dataset.personName;
      if (!name) return;
      card.id = `person-${slugify(name)}`;
      card.dataset.personKey = slugify(name);
      card.tabIndex = -1;
    });
  }

  function focusPersonAnchor() {
    if (currentView.page !== 'people' || !currentView.detail) return;
    const target = document.getElementById(`person-${slugify(currentView.detail)}`);
    if (!target) return;
    target.classList.add('is-anchor-target');
    target.scrollIntoView({ behavior: reduceMotion() ? 'instant' : 'smooth', block: 'center' });
    target.focus({ preventScroll: true });
  }

  function initSpotlight() {
    if (variant !== 'v3' || reduceMotion() || !window.matchMedia('(hover: hover)').matches) return;
    if (document.querySelector('.variant-spotlight')) return;
    const spotlight = document.createElement('div');
    spotlight.className = 'variant-spotlight';
    spotlight.setAttribute('aria-hidden', 'true');
    document.body.append(spotlight);

    let frame = null;
    let x = window.innerWidth * 0.5;
    let y = window.innerHeight * 0.35;
    const paint = () => {
      spotlight.style.setProperty('--spot-x', `${x}px`);
      spotlight.style.setProperty('--spot-y', `${y}px`);
      frame = null;
    };
    document.addEventListener('pointermove', event => {
      if (reduceMotion()) return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    }, { passive: true });
    paint();
  }

  function afterRender(main, pageName, detail) {
    document.body.classList.remove('is-loading');
    initSpotlight();

    if (pageName === 'projects' && detail) {
      const current = (store.projects?.projects || []).find(project => project.id === detail);
      if (current) {
        addBreadcrumbs(main, projectTitle(current));
        addRelatedProjects(main, current);
        addPrevNext(main, current);
        addExplorerLink(main);
      }
    }

    if (pageName === 'people') {
      addPersonAnchors(main);
      focusPersonAnchor();
    }
  }

  function setupMobileMenu() {
    const nav = document.querySelector('.nav-links');
    const button = document.querySelector('.mobile-menu-btn');
    if (!nav || !button) return;

    let lastFocused = null;
    const focusables = () => [...nav.querySelectorAll('a[href], button:not([disabled])')];

    const syncState = () => {
      const open = nav.classList.contains('is-open');
      if (open) {
        if (!lastFocused) lastFocused = button;
        document.body.style.overflow = 'hidden';
        const focusFirst = () => {
          if (!nav.classList.contains('is-open')) return;
          const items = focusables();
          if (items.length && !nav.contains(document.activeElement)) items[0].focus();
        };
        requestAnimationFrame(focusFirst);
        setTimeout(focusFirst, 280);
      } else {
        document.body.style.overflow = '';
        const target = lastFocused;
        lastFocused = null;
        if (target && document.contains(target)) {
          setTimeout(() => target.focus(), 0);
        }
      }
    };

    const onKeydown = event => {
      if (!nav.classList.contains('is-open') || event.key !== 'Tab') return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    new MutationObserver(syncState).observe(nav, { attributes: true, attributeFilter: ['class'] });
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => { lastFocused = null; });
    });
    document.addEventListener('keydown', onKeydown);
    window.addEventListener('resize', () => {
      if (window.innerWidth > 930 && nav.classList.contains('is-open')) button.click();
    });
  }

  window.addEventListener('hashchange', () => {
    const view = parseHash();
    if (view.page === currentView.page && view.detail === currentView.detail) return;
    renderPage(view.page, view.detail, false);
  });

  setupMobileMenu();

  window.SacedaVariant = { afterRender, variant };
})();

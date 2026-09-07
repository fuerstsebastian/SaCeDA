let currentLang = localStorage.getItem('saceda-lang') || 'de';
let currentView = { page: 'home', detail: null };
let pageCleanup = [];

const translations = {
    de: {
        nav_home: 'Start',
        nav_projects: 'Projekte',
        nav_people: 'Team',
        nav_competencies: 'Kompetenzen',
        nav_methods: 'Explorer',
        nav_teaching: 'Lehre',
        footer_claim: 'Digitale Archäologie vernetzt Forschung, Technologie und kulturelles Erbe.',
        footer_uni: 'Universität des Saarlandes',
        footer_lda: 'Landesdenkmalamt Saarland',
        menu_open: 'Menü öffnen',
        menu_close: 'Menü schließen',

        home_eyebrow: 'Saarland Center for Digital Archaeology',
        hero_line_one: 'Vergangenheit',
        hero_line_two: 'neu vernetzt.',
        hero_text: 'Wir verbinden archäologische Forschung mit digitalen Methoden – von der Datenerfassung über KI-gestützte Analyse bis zur virtuellen Rekonstruktion.',
        hero_projects: 'Projekte entdecken',
        hero_explorer: 'Explorer öffnen',
        hero_team: 'Team & Kompetenzen',
        hero_signal: 'Forschungsnetzwerk aktiv',
        stat_projects: 'Projekte',
        stat_people: 'Expert:innen',
        stat_methods: 'Methoden',
        scroll_hint: 'Forschungsraum erkunden',
        brief_kicker: 'Digitale Archäologie als Verbund',
        brief_title: 'Ein Forschungsraum zwischen Daten, Dingen und Deutungen.',
        brief_copy: 'SaCeDA bündelt Expertise aus Archäologie, Denkmalpflege und digitalen Geisteswissenschaften. Die Plattform macht sichtbar, wie Projekte, Personen und Methoden zusammenwirken.',
        lens_research: 'Forschung',
        lens_research_text: 'Archäologische Fragen werden mit transparenten, nachvollziehbaren digitalen Verfahren untersucht.',
        lens_technology: 'Methoden & Technologie',
        lens_technology_text: 'Von Geophysik und 3D-Digitalisierung bis zu Datenmodellierung, GIS und Netzwerkanalyse.',
        lens_network: 'Wissen im Netzwerk',
        lens_network_text: 'Kompetenzen, Projekte und Institutionen werden als lebendiger Forschungszusammenhang erfahrbar.',

        projects_kicker: 'Forschungsportfolio',
        page_projects: 'Projekte entdecken',
        intro_projects: 'Ein kuratierter Einblick in laufende und abgeschlossene Vorhaben – von Landschaftsarchäologie bis zu digitalen Sammlungen.',
        project_count: 'Forschungsprojekte',
        more_info: 'Projekt ansehen',
        projects_empty: 'Für diesen Filter sind aktuell keine Projekte sichtbar.',
        filter_all: 'Alle',
        filter_3d: '3D & Visualisierung',
        filter_spatial: 'Raum & Landschaft',
        filter_data: 'Daten & KI',
        filter_material: 'Material & Objekte',
        filter_institution: 'Institution',
        filter_all_institutions: 'Alle Institutionen',

        people_kicker: 'Expertise-Landschaft',
        page_people: 'Menschen hinter SaCeDA',
        intro_people: 'Ein interdisziplinäres Netzwerk aus Forschung, Denkmalpflege, Vermittlung und digitalen Methoden.',
        role_speaker: 'Sprecherin',
        role_vice: 'Stellvertretende Sprecher:in',
        profile: 'Profil öffnen ↗',

        competencies_kicker: 'Expertise im Verbund',
        page_competencies: 'Kompetenzen',
        intro_competencies: 'Die Kompetenzfelder von SaCeDA verbinden archäologische Fragestellungen mit digitalen Methoden. Wählen Sie ein Feld, um die Erläuterung sowie die zugehörigen Personen und Projekte zu entdecken.',
        competence_people: 'Verbundene Personen',
        competence_projects: 'Passende Projekte',
        competence_no_people: 'Derzeit keine direkte Personenzuordnung im Netzwerk.',
        competence_no_projects: 'Derzeit kein direkt verknüpftes Projekt mit eigener Detailseite.',

        methods_kicker: 'Interaktives Forschungsinstrument',
        page_methods: 'Kompetenzen im Netzwerk',
        intro_methods: 'Erkunden Sie, welche Personen über Projekte mit Methoden und Anwendungsfeldern verbunden sind. Ein Klick auf einen Knoten fokussiert sein direktes Umfeld.',
        explorer_hint: 'Knoten anklicken, ziehen oder zoomen',
        filter_people: 'Personen',
        filter_methods: 'Methoden & Felder',
        btn_all: 'Alle',
        btn_none: 'Keine',
        inspector_label: 'Aktiver Fokus',
        inspector_idle_title: 'Netzwerk erkunden',
        inspector_idle_text: 'Wählen Sie einen Knoten aus, um Beziehungen hervorzuheben.',
        application_fields: 'Anwendungsfelder',
        legend_person: 'Person',
        legend_method: 'Methode',
        legend_field: 'Anwendungsfeld',

        teaching_kicker: 'Lehre & Transfer',
        page_teaching: 'Digitale Methoden lernen',
        intro_teaching: 'Theorie, Werkzeuge und kritische Reflexion für die archäologische Praxis.',
        teaching_offer: 'Studienangebot',
        teaching_text: 'Unsere Lehrveranstaltungen vermitteln theoretische und praktische Kenntnisse im Umgang mit digitalen Methoden in der Archäologie. Studierende arbeiten mit realen Forschungsfragen, Daten und Werkzeugen.',
        teaching_aspect_one: 'Forschungsnahe Lehre',
        teaching_aspect_two: 'Praktische Methodenkompetenz',
        teaching_aspect_three: 'Kritische Datenreflexion',
        lsf_btn: 'Zum Vorlesungsverzeichnis ↗',

        detail_back: 'Zurück zu den Projekten',
        detail_kicker: 'Projekt im Fokus',
        detail_team: 'Projektbeteiligte',
        detail_methods: 'Angewandte Methoden',
        detail_partners: 'Partner & Förderung',
        detail_pubs: 'Publikationen & Materialien',
        missing_desc: 'Keine Beschreibung verfügbar.',
        missing_summary: 'Keine Zusammenfassung verfügbar.',
        photo_missing: 'Bild nicht verfügbar'
    },
    en: {
        nav_home: 'Home',
        nav_projects: 'Projects',
        nav_people: 'Team',
        nav_competencies: 'Expertise',
        nav_methods: 'Explorer',
        nav_teaching: 'Teaching',
        footer_claim: 'Digital archaeology connects research, technology and cultural heritage.',
        footer_uni: 'Saarland University',
        footer_lda: 'State Monuments Office Saarland',
        menu_open: 'Open menu',
        menu_close: 'Close menu',

        home_eyebrow: 'Saarland Center for Digital Archaeology',
        hero_line_one: 'Connecting the',
        hero_line_two: 'past anew.',
        hero_text: 'We connect archaeological research with digital methods – from data acquisition and AI-assisted analysis to virtual reconstruction.',
        hero_projects: 'Explore projects',
        hero_explorer: 'Open explorer',
        hero_team: 'Team & expertise',
        hero_signal: 'Research network active',
        stat_projects: 'Projects',
        stat_people: 'Experts',
        stat_methods: 'Methods',
        scroll_hint: 'Explore the research space',
        brief_kicker: 'Digital archaeology as a network',
        brief_title: 'A research space between data, objects and interpretation.',
        brief_copy: 'SaCeDA brings together expertise in archaeology, heritage management and the digital humanities. This platform reveals how projects, people and methods work together.',
        lens_research: 'Research',
        lens_research_text: 'Archaeological questions are examined through transparent and traceable digital practices.',
        lens_technology: 'Methods & technology',
        lens_technology_text: 'From geophysics and 3D digitisation to data modelling, GIS and network analysis.',
        lens_network: 'Networked knowledge',
        lens_network_text: 'Expertise, projects and institutions become an explorable research environment.',

        projects_kicker: 'Research portfolio',
        page_projects: 'Explore projects',
        intro_projects: 'A curated view of current and completed work – from landscape archaeology to digital collections.',
        project_count: 'research projects',
        more_info: 'View project',
        projects_empty: 'No projects are currently visible for this filter.',
        filter_all: 'All',
        filter_3d: '3D & visualisation',
        filter_spatial: 'Space & landscape',
        filter_data: 'Data & AI',
        filter_material: 'Material & objects',
        filter_institution: 'Institution',
        filter_all_institutions: 'All institutions',

        people_kicker: 'Expertise landscape',
        page_people: 'People behind SaCeDA',
        intro_people: 'An interdisciplinary network spanning research, heritage management, communication and digital methods.',
        role_speaker: 'Spokesperson',
        role_vice: 'Vice spokesperson',
        profile: 'Open profile ↗',

        competencies_kicker: 'Expertise in the network',
        page_competencies: 'Expertise',
        intro_competencies: 'SaCeDA’s areas of expertise connect archaeological questions with digital methods. Select an area to discover its explanation and the people and projects associated with it.',
        competence_people: 'Connected people',
        competence_projects: 'Related projects',
        competence_no_people: 'No direct person assignment is currently recorded in the network.',
        competence_no_projects: 'No directly connected project with its own detail page is currently available.',

        methods_kicker: 'Interactive research instrument',
        page_methods: 'Expertise in the network',
        intro_methods: 'Explore how people are connected to methods and application fields through projects. Select a node to focus on its immediate network.',
        explorer_hint: 'Select, drag or zoom nodes',
        filter_people: 'People',
        filter_methods: 'Methods & fields',
        btn_all: 'All',
        btn_none: 'None',
        inspector_label: 'Active focus',
        inspector_idle_title: 'Explore the network',
        inspector_idle_text: 'Select a node to highlight its relationships.',
        application_fields: 'Application fields',
        legend_person: 'Person',
        legend_method: 'Method',
        legend_field: 'Application field',

        teaching_kicker: 'Teaching & transfer',
        page_teaching: 'Learning digital methods',
        intro_teaching: 'Theory, tools and critical reflection for archaeological practice.',
        teaching_offer: 'Study programmes',
        teaching_text: 'Our courses provide theoretical and practical knowledge in digital methods for archaeology. Students work with real research questions, data and tools.',
        teaching_aspect_one: 'Research-led teaching',
        teaching_aspect_two: 'Practical methods training',
        teaching_aspect_three: 'Critical data literacy',
        lsf_btn: 'Open course catalogue ↗',

        detail_back: 'Back to projects',
        detail_kicker: 'Project focus',
        detail_team: 'Project team',
        detail_methods: 'Applied methods',
        detail_partners: 'Partners & funding',
        detail_pubs: 'Publications & resources',
        missing_desc: 'No description available.',
        missing_summary: 'No summary available.',
        photo_missing: 'Image unavailable'
    }
};

const store = { network: null, projects: { projects: [] }, links: {} };

function t(key) {
    return translations[currentLang][key] || key;
}

function escapeHtml(value = '') {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

function localized(value, fallback = '') {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
        return value[currentLang] || value.de || value.en || fallback;
    }
    return value || fallback;
}

function registerCleanup(callback) {
    pageCleanup.push(callback);
}

function clearPageEffects() {
    pageCleanup.forEach(callback => {
        try { callback(); } catch (error) { console.warn(error); }
    });
    pageCleanup = [];
    if (window.__sacedaGraphCleanup) {
        window.__sacedaGraphCleanup();
        window.__sacedaGraphCleanup = null;
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    document.documentElement.lang = currentLang;
    initAmbientLighting();
    await loadData();
    setupNavigation();
    updateStaticTexts();
    const hashView = parseHash();
    renderPage(hashView.page, hashView.detail, false);
});

async function loadData() {
    try {
        const [netRes, projRes, linkRes] = await Promise.all([
            fetch('data/network.json'),
            fetch('data/projects.json'),
            fetch('data/external-links.json')
        ]);
        if (!netRes.ok || !projRes.ok || !linkRes.ok) throw new Error('Data request failed');
        store.network = await netRes.json();
        store.projects = await projRes.json();
        store.links = await linkRes.json();
    } catch (error) {
        console.error('Fehler beim Laden der Daten', error);
    }
}

function setupNavigation() {
    document.querySelectorAll('.nav-links a[data-page]').forEach(link => {
        link.addEventListener('click', event => {
            event.preventDefault();
            navigateToPage(link.dataset.page);
        });
    });

    document.querySelector('.brand').addEventListener('click', () => navigateToPage('home'));
    document.getElementById('lang-toggle').addEventListener('click', toggleLanguage);

    const menuButton = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav-links');
    menuButton.addEventListener('click', () => {
        const expanded = menuButton.getAttribute('aria-expanded') === 'true';
        menuButton.setAttribute('aria-expanded', String(!expanded));
        menuButton.setAttribute('aria-label', expanded ? t('menu_open') : t('menu_close'));
        nav.classList.toggle('is-open', !expanded);
    });

    window.addEventListener('popstate', () => {
        const view = parseHash();
        renderPage(view.page, view.detail, false);
    });
}

function parseHash() {
    const raw = window.location.hash.replace(/^#/, '');
    if (raw.startsWith('project/')) return { page: 'projects', detail: raw.slice(8) };
    if (['home', 'projects', 'people', 'competencies', 'methods', 'teaching'].includes(raw)) return { page: raw, detail: null };
    return { page: 'home', detail: null };
}

function navigateToPage(page, detail = null) {
    const hash = detail ? `#project/${detail}` : `#${page}`;
    history.pushState({}, '', hash);
    renderPage(page, detail, true);
}

function toggleLanguage() {
    currentLang = currentLang === 'de' ? 'en' : 'de';
    localStorage.setItem('saceda-lang', currentLang);
    document.documentElement.lang = currentLang;
    updateStaticTexts();
    renderPage(currentView.page, currentView.detail, false);
}

function updateStaticTexts() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        element.textContent = t(element.dataset.i18n);
    });
    const langButton = document.getElementById('lang-toggle');
    langButton.textContent = currentLang === 'de' ? 'EN' : 'DE';
    langButton.setAttribute('aria-label', currentLang === 'de' ? 'Switch to English' : 'Zu Deutsch wechseln');
}

function setActiveNavigation(page) {
    document.querySelectorAll('.nav-links a[data-page]').forEach(link => {
        link.classList.toggle('active', link.dataset.page === page);
    });
    const nav = document.querySelector('.nav-links');
    const menuButton = document.querySelector('.mobile-menu-btn');
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', t('menu_open'));
}

function renderPage(pageName, detail = null, shouldScroll = true) {
    clearPageEffects();
    currentView = { page: pageName, detail };
    setActiveNavigation(pageName);
    if (!detail) document.title = 'SaCeDA – Saarland Center for Digital Archaeology';

    const main = document.getElementById('app-content');
    main.innerHTML = '';
    main.className = detail ? 'project-detail-shell' : '';

    if (pageName === 'home') {
        renderHome(main);
    } else {
        const container = document.createElement('div');
        container.className = 'container';
        main.appendChild(container);
        if (pageName === 'projects' && detail) renderProjectDetail(container, detail);
        else if (pageName === 'projects') renderProjectsList(container);
        else if (pageName === 'people') renderPeople(container);
        else if (pageName === 'competencies') renderCompetencies(container);
        else if (pageName === 'methods') renderMethods(container);
        else if (pageName === 'teaching') renderTeaching(container);
    }

    if (shouldScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
    window.requestAnimationFrame(() => {
        initRevealAnimations();
        initDepthInteractions();
    });
}

function initAmbientLighting() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    let frameId = null;
    let latestX = window.innerWidth * .72;
    let latestY = window.innerHeight * .28;

    const paint = () => {
        root.style.setProperty('--ambient-x', `${latestX}px`);
        root.style.setProperty('--ambient-y', `${latestY}px`);
        frameId = null;
    };

    document.addEventListener('pointermove', event => {
        latestX = event.clientX;
        latestY = event.clientY;
        if (!frameId) frameId = requestAnimationFrame(paint);
    }, { passive: true });
}

function initDepthInteractions() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(hover: hover)').matches) return;
    const surfaces = [...document.querySelectorAll('.project-card, .lens-card, .person-card-wide, .teaching-aspect, .fact-panel, .detail-image')];

    surfaces.forEach(surface => {
        surface.classList.add('depth-reactive');
        const onMove = event => {
            const rect = surface.getBoundingClientRect();
            const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
            const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
            surface.style.setProperty('--light-x', `${x * 100}%`);
            surface.style.setProperty('--light-y', `${y * 100}%`);
            surface.style.setProperty('--tilt-x', `${(x - .5) * 6}deg`);
            surface.style.setProperty('--tilt-y', `${(.5 - y) * 5}deg`);
            surface.style.transform = `perspective(1050px) translateY(-8px) rotateX(${(.5 - y) * 5}deg) rotateY(${(x - .5) * 6}deg)`;
        };
        const onLeave = () => {
            surface.style.setProperty('--light-x', '50%');
            surface.style.setProperty('--light-y', '50%');
            surface.style.setProperty('--tilt-x', '0deg');
            surface.style.setProperty('--tilt-y', '0deg');
            surface.style.removeProperty('transform');
        };
        surface.addEventListener('pointermove', onMove, { passive: true });
        surface.addEventListener('pointerleave', onLeave, { passive: true });
        registerCleanup(() => {
            surface.removeEventListener('pointermove', onMove);
            surface.removeEventListener('pointerleave', onLeave);
        });
    });
}

function initRevealAnimations() {
    const items = [...document.querySelectorAll('.reveal')];
    if (!items.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        items.forEach(item => item.classList.add('is-visible'));
        return;
    }
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: .14 });
    items.forEach((item, index) => {
        item.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
        observer.observe(item);
    });
    registerCleanup(() => observer.disconnect());
}

function bindPageLinks(root = document) {
    root.querySelectorAll('[data-page-link]').forEach(link => {
        link.addEventListener('click', event => {
            event.preventDefault();
            navigateToPage(link.dataset.pageLink);
        });
    });
}

function getNetworkCounts() {
    const nodes = store.network?.nodes || [];
    return {
        projects: store.projects.projects?.length || 0,
        people: nodes.filter(node => node.attributes.role === 'Person').length,
        methods: nodes.filter(node => ['Method', 'Application Field'].includes(node.attributes.role)).length
    };
}

function renderHome(container) {
    const counts = getNetworkCounts();
    container.innerHTML = `
        <section class="hero-section" aria-labelledby="hero-heading">
            <canvas id="hero-canvas" aria-hidden="true"></canvas>
            <div class="hero-depth-field" aria-hidden="true">
                <div class="hero-depth-haze"></div>
                <div class="hero-depth-grid"></div>
                <div class="hero-depth-contours"></div>
                <div class="hero-orbit hero-orbit-far"></div>
                <div class="hero-orbit hero-orbit-mid"></div>
                <div class="hero-orbit hero-orbit-near"></div>
                <div class="hero-depth-scan"></div>
            </div>
            <div class="hero-inner">
                <div class="hero-content reveal">
                    <span class="eyebrow">${t('home_eyebrow')}</span>
                    <h1 class="hero-title" id="hero-heading">
                        <span>${t('hero_line_one')}</span>
                        <span class="accent-word">${t('hero_line_two')}</span>
                    </h1>
                    <p class="hero-text">${t('hero_text')}</p>
                    <div class="hero-actions">
                        <a class="primary-btn" href="#projects" data-page-link="projects">${t('hero_projects')} <span aria-hidden="true">↗</span></a>
                        <a class="secondary-btn" href="#methods" data-page-link="methods">${t('hero_explorer')} <span aria-hidden="true">◎</span></a>
                        <a class="hero-tertiary" href="#people" data-page-link="people">${t('hero_team')} →</a>
                    </div>
                </div>
            </div>
            <aside class="hero-signal" aria-label="${t('hero_signal')}">
                <div class="signal-head"><span>${t('hero_signal')}</span><span class="live-dot" aria-hidden="true"></span></div>
                <div class="signal-stats">
                    <div><strong>${counts.projects}</strong><span>${t('stat_projects')}</span></div>
                    <div><strong>${counts.people}</strong><span>${t('stat_people')}</span></div>
                    <div><strong>${counts.methods}</strong><span>${t('stat_methods')}</span></div>
                </div>
            </aside>
            <div class="hero-scroll" aria-hidden="true">${t('scroll_hint')}</div>
        </section>

        <section class="home-brief" aria-labelledby="brief-heading">
            <div class="home-brief-head reveal">
                <div>
                    <span class="page-kicker">${t('brief_kicker')}</span>
                    <h2 id="brief-heading">${t('brief_title')}</h2>
                </div>
                <p class="home-brief-copy">${t('brief_copy')}</p>
            </div>
            <div class="research-lenses">
                <article class="lens-card reveal">
                    <span class="lens-index">01 — FIELD</span>
                    <h3>${t('lens_research')}</h3>
                    <p>${t('lens_research_text')}</p>
                </article>
                <article class="lens-card reveal">
                    <span class="lens-index">02 — METHOD</span>
                    <h3>${t('lens_technology')}</h3>
                    <p>${t('lens_technology_text')}</p>
                </article>
                <article class="lens-card reveal">
                    <span class="lens-index">03 — NETWORK</span>
                    <h3>${t('lens_network')}</h3>
                    <p>${t('lens_network_text')}</p>
                </article>
            </div>
        </section>`;
    bindPageLinks(container);
    initHeroAnimation();
}

function initHeroAnimation() {
    const canvas = document.getElementById('hero-canvas');
    const section = canvas?.closest('.hero-section');
    if (!canvas || !section) return;
    const context = canvas.getContext('2d');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let frameId = null;
    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let cameraX = 0;
    let cameraY = 0;
    let lastTime = 0;
    let points = [];

    const createPoint = (index, atFarPlane = false) => ({
        x: (Math.random() - .5) * 2.25,
        y: (Math.random() - .5) * 2,
        z: atFarPlane ? 1.02 + Math.random() * .1 : .05 + Math.random() * 1.04,
        speed: .000025 + Math.random() * .000045,
        size: index % 14 === 0 ? 2.35 : .65 + Math.random() * 1.05,
        hub: index % 14 === 0,
        phase: Math.random() * Math.PI * 2
    });

    const resize = () => {
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        width = section.clientWidth;
        height = section.clientHeight;
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        const count = width < 700 ? 46 : width < 1100 ? 78 : 108;
        points = Array.from({ length: count }, (_, index) => createPoint(index));
    };

    const onPointerMove = event => {
        const rect = section.getBoundingClientRect();
        pointerTargetX = (event.clientX - rect.left - rect.width / 2) / rect.width;
        pointerTargetY = (event.clientY - rect.top - rect.height / 2) / rect.height;
        section.style.setProperty('--depth-x', `${pointerTargetX * -22}px`);
        section.style.setProperty('--depth-y', `${pointerTargetY * -16}px`);
        section.style.setProperty('--signal-x', `${pointerTargetX * 12}px`);
        section.style.setProperty('--signal-y', `${pointerTargetY * 8}px`);
    };

    const onPointerLeave = () => {
        pointerTargetX = 0;
        pointerTargetY = 0;
        section.style.setProperty('--depth-x', '0px');
        section.style.setProperty('--depth-y', '0px');
        section.style.setProperty('--signal-x', '0px');
        section.style.setProperty('--signal-y', '0px');
    };

    const draw = time => {
        context.clearRect(0, 0, width, height);
        const delta = lastTime ? Math.min(time - lastTime, 32) : 16;
        lastTime = time;
        cameraX += (pointerTargetX - cameraX) * .045;
        cameraY += (pointerTargetY - cameraY) * .045;

        const vanishX = width * (width < 700 ? .68 : .74);
        const vanishY = height * .47;
        const projected = points.map((point, index) => {
            if (!reducedMotion) {
                point.z -= point.speed * delta;
                if (point.z < .025) points[index] = Object.assign(point, createPoint(index, true));
            }
            const depth = 1 - Math.min(point.z, 1);
            const scale = .28 + Math.pow(Math.max(0, depth), 1.72) * 2.05;
            return {
                point,
                depth,
                x: vanishX + point.x * width * .48 * scale + cameraX * (10 + depth * 70),
                y: vanishY + point.y * height * .48 * scale + cameraY * (8 + depth * 48),
                radius: point.size * (.5 + scale * .72),
                alpha: .12 + depth * .78
            };
        });

        projected.forEach((current, index) => {
            for (let otherIndex = index + 1; otherIndex < projected.length; otherIndex += 1) {
                const other = projected[otherIndex];
                const depthGap = Math.abs(current.point.z - other.point.z);
                if (depthGap > .17) continue;
                const distance = Math.hypot(current.x - other.x, current.y - other.y);
                const reach = 126 + Math.min(current.depth, other.depth) * 102;
                if (distance >= reach) continue;

                const visibility = (1 - distance / reach) * Math.min(current.alpha, other.alpha);
                const pulse = .72 + Math.sin(time / 820 + current.point.phase) * .28;
                context.beginPath();
                context.moveTo(current.x, current.y);
                context.lineTo(other.x, other.y);
                context.strokeStyle = `rgba(70, 205, 239, ${visibility * (.19 + pulse * .22)})`;
                context.lineWidth = .55 + Math.min(current.depth, other.depth) * .8;
                context.stroke();

                if ((index * 11 + otherIndex) % 43 === 0 && visibility > .055) {
                    const travel = (time / 2400 + (index + otherIndex) / projected.length) % 1;
                    const pulseX = current.x + (other.x - current.x) * travel;
                    const pulseY = current.y + (other.y - current.y) * travel;
                    context.beginPath();
                    context.arc(pulseX, pulseY, 1.25 + visibility * 2, 0, Math.PI * 2);
                    context.fillStyle = `rgba(123, 250, 232, ${Math.min(.9, visibility * 4)})`;
                    context.fill();
                }
            }
        });

        projected.forEach(({ point, depth, x, y, radius, alpha }) => {
            if (depth > .58) {
                context.beginPath();
                context.moveTo(x, y);
                context.lineTo(x + (x - vanishX) * (.012 + depth * .012), y + (y - vanishY) * (.012 + depth * .012));
                context.strokeStyle = `rgba(91, 224, 244, ${(depth - .58) * .38})`;
                context.lineWidth = Math.max(.5, radius * .42);
                context.stroke();
            }

            const glow = .68 + Math.sin(time / 760 + point.phase) * .24;
            if (point.hub) {
                context.beginPath();
                context.arc(x, y, radius * 3.1 + Math.sin(time / 900 + point.phase) * 1.4, 0, Math.PI * 2);
                context.strokeStyle = `rgba(95, 243, 223, ${alpha * .26})`;
                context.lineWidth = .8;
                context.stroke();
                context.shadowColor = 'rgba(95, 243, 223, .75)';
                context.shadowBlur = 15 + depth * 16;
            } else {
                context.shadowBlur = depth > .55 ? 7 : 0;
                context.shadowColor = 'rgba(74, 199, 244, .65)';
            }
            context.beginPath();
            context.arc(x, y, Math.max(.55, radius), 0, Math.PI * 2);
            context.fillStyle = point.hub
                ? `rgba(111, 248, 226, ${Math.min(1, alpha * glow + .12)})`
                : `rgba(101, 207, 247, ${alpha * (.62 + glow * .3)})`;
            context.fill();
            context.shadowBlur = 0;
        });

        if (!reducedMotion) frameId = requestAnimationFrame(draw);
    };

    resize();
    if (!reducedMotion) {
        section.addEventListener('pointermove', onPointerMove, { passive: true });
        section.addEventListener('pointerleave', onPointerLeave, { passive: true });
    }
    window.addEventListener('resize', resize);
    draw(0);
    registerCleanup(() => {
        if (frameId) cancelAnimationFrame(frameId);
        section.removeEventListener('pointermove', onPointerMove);
        section.removeEventListener('pointerleave', onPointerLeave);
        window.removeEventListener('resize', resize);
    });
}

function humanizeMethod(method) {
    const known = {
        DataAcquisition: currentLang === 'de' ? 'Datenerfassung' : 'Data acquisition',
        SpatialDataAcquisition: currentLang === 'de' ? 'Räumliche Datenerfassung' : 'Spatial data acquisition',
        ObjectAndMaterial: currentLang === 'de' ? 'Objekt & Material' : 'Object & material',
        MaterialAnalysis: currentLang === 'de' ? 'Materialanalyse' : 'Material analysis',
        ComputationalArchaeology: currentLang === 'de' ? 'Computational Archaeology' : 'Computational archaeology',
        SpatialAnalysisGIS: currentLang === 'de' ? 'Raumanalyse & GIS' : 'Spatial analysis & GIS',
        GeophysicalSurvey: currentLang === 'de' ? 'Geophysik' : 'Geophysical survey',
        RemoteSensingAndAerialPhotogrammetry: currentLang === 'de' ? 'Fernerkundung & Photogrammetrie' : 'Remote sensing & photogrammetry',
        '3DDigitizationObject': currentLang === 'de' ? '3D-Digitalisierung' : '3D digitisation',
        '3DReconstructionAndVisualization': currentLang === 'de' ? '3D-Rekonstruktion' : '3D reconstruction',
        ArtificialIntelligenceAI: currentLang === 'de' ? 'Künstliche Intelligenz' : 'Artificial intelligence',
        NetworkAnalysisSNA: currentLang === 'de' ? 'Netzwerkanalyse' : 'Network analysis',
        DatabasesAndRepositories: currentLang === 'de' ? 'Datenbanken' : 'Databases',
        DataModellingAndOntologies: currentLang === 'de' ? 'Datenmodellierung' : 'Data modelling',
        VisualizationAndCommunication: currentLang === 'de' ? 'Visualisierung' : 'Visualisation',
        DigitalCartographyAndWebGIS: currentLang === 'de' ? 'Digitale Kartographie' : 'Digital cartography',
        ResearchDataManagementRDM: currentLang === 'de' ? 'Forschungsdatenmanagement' : 'Research data management'
    };
    if (known[method]) return known[method];
    return String(method)
        .replace(/([a-z])([A-Z0-9])/g, '$1 $2')
        .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')
        .replace(/And/g, '&')
        .trim();
}

function localizeCompetenceLabel(label) {
    if (currentLang !== 'de') return label;
    const labels = {
        'Visualization & Communication': 'Visualisierung & Vermittlung',
        'Spatial Data Acquisition': 'Räumliche Datenerfassung',
        'Object & Material Data Acquisition': 'Objekt- & Materialerfassung',
        'Research Data Management (RDM)': 'Forschungsdatenmanagement',
        '3D Modelling & Reconstruction': '3D-Modellierung & Rekonstruktion',
        'Methodological Reflection': 'Methodenreflexion',
        'Other Acquisition Methods': 'Weitere Erfassungsmethoden',
        'Computational Archaeology (Analysis)': 'Computational Archaeology',
        'Data Management & Modelling': 'Datenmanagement & Modellierung',
        'Spatial Analysis (GIS)': 'Raumanalyse (GIS)',
        'Data Acquisition': 'Datenerfassung',
        'Cultural Heritage Studies': 'Kulturerbeforschung',
        'Landscape Archaeology': 'Landschaftsarchäologie',
        'Building Archaeology': 'Bauforschung'
    };
    return labels[label] || label;
}

function projectDisplayMethods(project) {
    const generic = new Set(['DataAcquisition', 'ComputationalArchaeology', 'DataManagementAndModelling', 'DatabasesAndRepositories']);
    const methods = (project.methods || []).filter(method => !generic.has(method));
    return (methods.length ? methods : project.methods || []).slice(0, 2);
}

function projectImage(project, index = 0) {
    return `images/projects/${project.id}/${project.id}_${index + 1}.jpg`;
}

function projectCardImage(project) {
    return `images/projects/${project.id}/${project.id}_card.webp`;
}

function bindImageFallbacks(root = document) {
    root.querySelectorAll('img[data-image-fallback]').forEach(image => {
        image.addEventListener('error', () => {
            if (!image.dataset.triedPng && /\.jpg(?:$|\?)/i.test(image.src)) {
                image.dataset.triedPng = 'true';
                image.src = image.src.replace(/\.jpg(?=$|\?)/i, '.png');
                return;
            }
            image.style.display = 'none';
            image.parentElement?.classList.add('is-missing');
            const fallback = image.parentElement?.querySelector('.image-fallback');
            if (fallback) fallback.style.display = 'grid';
        });
    });
}

function projectFilterDefinitions() {
    return [
        { id: 'all', label: t('filter_all'), test: () => true },
        { id: '3d', label: t('filter_3d'), test: value => /3d|visualization|digitization/i.test(value) },
        { id: 'spatial', label: t('filter_spatial'), test: value => /spatial|geophysical|remote|cartography/i.test(value) },
        { id: 'data', label: t('filter_data'), test: value => /computational|data|artificial|network|quantitative/i.test(value) },
        { id: 'material', label: t('filter_material'), test: value => /material|object/i.test(value) }
    ];
}

function projectInstitutions(project) {
    const nodes = store.network?.nodes || [];
    const edges = store.network?.edges || [];
    const peopleByName = new Map(nodes
        .filter(node => node.attributes.role === 'Person')
        .map(node => [node.attributes.label, node]));
    const institutionsByKey = new Map(nodes
        .filter(node => node.attributes.role === 'Institution')
        .map(node => [node.key, node.attributes.label]));
    const institutionNames = new Set();

    (project.team || []).forEach(member => {
        const name = typeof member === 'string' ? member : member.name;
        const person = peopleByName.get(name);
        if (!person) return;
        edges.forEach(edge => {
            const relatedKey = edge.source === person.key ? edge.target : edge.target === person.key ? edge.source : null;
            const institution = institutionsByKey.get(relatedKey);
            if (institution) institutionNames.add(institution);
        });
    });

    return [...institutionNames].sort((a, b) => a.localeCompare(b, currentLang));
}

function renderProjectsList(container) {
    const projects = [...(store.projects.projects || [])].sort((a, b) => localized(a.title, a.id).localeCompare(localized(b.title, b.id), currentLang));
    const filters = projectFilterDefinitions();
    const institutions = [...new Set(projects.flatMap(project => projectInstitutions(project)))].sort((a, b) => a.localeCompare(b, currentLang));

    container.innerHTML = `
        <header class="page-header reveal">
            <span class="page-kicker">${t('projects_kicker')}</span>
            <h1 class="page-title">${t('page_projects')}</h1>
            <p class="section-intro">${t('intro_projects')}</p>
        </header>
        <div class="project-toolbar reveal">
            <span class="project-count"><strong id="visible-project-count">${projects.length}</strong> ${t('project_count')}</span>
            <div class="project-filter-controls">
                <div class="project-filters" role="group" aria-label="Projektfilter">
                    ${filters.map((filter, index) => `<button class="filter-chip${index === 0 ? ' active' : ''}" type="button" data-project-filter="${filter.id}" aria-pressed="${index === 0}">${filter.label}</button>`).join('')}
                </div>
                <label class="institution-filter">
                    <span>${t('filter_institution')}</span>
                    <select id="project-institution-filter">
                        <option value="">${t('filter_all_institutions')}</option>
                        ${institutions.map(institution => `<option value="${escapeHtml(institution)}">${escapeHtml(institution)}</option>`).join('')}
                    </select>
                </label>
            </div>
        </div>
        <div class="projects-grid" id="projects-grid">
            ${projects.map((project, index) => {
                const title = localized(project.title, project.id);
                const summary = localized(project.summary, t('missing_summary'));
                const methodValue = (project.methods || []).join(' ');
                const institutionValue = projectInstitutions(project).join('|');
                return `
                    <article class="project-card reveal" role="button" tabindex="0" data-project-id="${escapeHtml(project.id)}" data-project-methods="${escapeHtml(methodValue)}" data-project-institutions="${escapeHtml(institutionValue)}" aria-label="${escapeHtml(title)}">
                        <div class="project-media">
                            <img src="${escapeHtml(projectCardImage(project))}" alt="" loading="lazy" data-image-fallback>
                            <span class="project-sequence">PROJECT ${String(index + 1).padStart(2, '0')}</span>
                        </div>
                        <div class="card-body">
                            <div class="project-tags">${projectDisplayMethods(project).map(method => `<span class="project-tag">${escapeHtml(humanizeMethod(method))}</span>`).join('')}</div>
                            <h2 class="card-title">${escapeHtml(title)}</h2>
                            <p class="card-summary">${escapeHtml(summary)}</p>
                            <div class="card-link">${t('more_info')}</div>
                        </div>
                    </article>`;
            }).join('')}
        </div>
        <p id="projects-empty" class="section-intro" hidden>${t('projects_empty')}</p>`;

    container.querySelectorAll('.project-card').forEach(card => {
        const openProject = () => navigateToPage('projects', card.dataset.projectId);
        card.addEventListener('click', openProject);
        card.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openProject();
            }
        });
    });
    bindImageFallbacks(container);

    let activeMethodFilter = filters[0];
    const institutionSelect = container.querySelector('#project-institution-filter');
    const applyProjectFilters = () => {
        const selectedInstitution = institutionSelect.value;
        let visible = 0;
        container.querySelectorAll('.project-card').forEach(card => {
            const matchesMethod = activeMethodFilter.test(card.dataset.projectMethods || '');
            const projectInstitutions = (card.dataset.projectInstitutions || '').split('|').filter(Boolean);
            const matchesInstitution = !selectedInstitution || projectInstitutions.includes(selectedInstitution);
            const isVisible = matchesMethod && matchesInstitution;
            card.classList.toggle('is-filtered-out', !isVisible);
            if (isVisible) visible += 1;
        });
        document.getElementById('visible-project-count').textContent = visible;
        document.getElementById('projects-empty').hidden = visible !== 0;
    };

    container.querySelectorAll('[data-project-filter]').forEach(button => {
        button.addEventListener('click', () => {
            activeMethodFilter = filters.find(filter => filter.id === button.dataset.projectFilter);
            container.querySelectorAll('[data-project-filter]').forEach(chip => {
                const isActive = chip === button;
                chip.classList.toggle('active', isActive);
                chip.setAttribute('aria-pressed', String(isActive));
            });
            applyProjectFilters();
        });
    });
    institutionSelect.addEventListener('change', applyProjectFilters);
}

function renderProjectDetail(container, projectId) {
    const project = (store.projects.projects || []).find(item => item.id === projectId);
    if (!project) {
        renderProjectsList(container);
        return;
    }

    const title = localized(project.title, project.id);
    const summary = localized(project.summary, t('missing_summary'));
    const description = localized(project.description, t('missing_desc'));
    const partners = localized(project.partners, '');
    const publications = localized(project.publications, []) || [];
    const methods = project.methods || [];
    const team = project.team || [];
    const galleryImages = [projectImage(project), projectImage(project, 1)];

    const teamLinks = team.map(member => {
        const name = typeof member === 'string' ? member : member.name;
        const url = typeof member === 'object' && member.url ? member.url : store.links[name];
        return url ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(name)}</a>` : escapeHtml(name);
    }).join(', ');

    container.innerHTML = `
        <button type="button" class="back-btn reveal" id="detail-back">← ${t('detail_back')}</button>
        <article class="project-detail-hero reveal">
            <img src="${escapeHtml(projectImage(project))}" alt="" data-image-fallback>
            <div class="project-detail-hero-content">
                <span class="page-kicker">${t('detail_kicker')}</span>
                <h1 class="project-detail-title">${escapeHtml(title)}</h1>
                <p class="project-abstract">${escapeHtml(summary)}</p>
            </div>
        </article>
        <div class="detail-grid">
            <section class="detail-panel reveal">
                <div class="detail-description">${description}</div>
                ${galleryImages.length ? `<div class="detail-gallery">${galleryImages.map((image, index) => `
                    <figure class="detail-image">
                        <img src="${escapeHtml(image)}" alt="${escapeHtml(title)} – ${index + 1}" loading="lazy" data-image-fallback>
                        <div class="image-fallback">${t('photo_missing')}</div>
                    </figure>`).join('')}</div>` : ''}
                ${publications.length ? `<div class="publications-panel">
                    <h3>${t('detail_pubs')}</h3>
                    <ul>${publications.map(publication => `<li>${publication}</li>`).join('')}</ul>
                </div>` : ''}
            </section>
            <aside class="detail-sidebar reveal">
                ${teamLinks ? `<section class="fact-panel"><h3>${t('detail_team')}</h3><div class="team-links">${teamLinks}</div></section>` : ''}
                ${methods.length ? `<section class="fact-panel"><h3>${t('detail_methods')}</h3><div class="method-tags">${methods.map(method => `<span class="method-tag">${escapeHtml(humanizeMethod(method))}</span>`).join('')}</div></section>` : ''}
                ${partners ? `<section class="fact-panel"><h3>${t('detail_partners')}</h3><p>${partners}</p></section>` : ''}
            </aside>
        </div>`;

    document.title = `${title} – SaCeDA`;
    document.getElementById('detail-back').addEventListener('click', () => navigateToPage('projects'));
    bindImageFallbacks(container);
}

function personCompetencies(person) {
    if (!store.network) return [];
    const nodes = store.network.nodes;
    const edges = store.network.edges;
    const projectIds = new Set();
    edges.forEach(edge => {
        if (edge.source === person.key) projectIds.add(edge.target);
        if (edge.target === person.key) projectIds.add(edge.source);
    });
    const projectNodeIds = new Set(nodes.filter(node => node.attributes.role === 'Project' && projectIds.has(node.key)).map(node => node.key));
    const competenceIds = new Set();
    edges.forEach(edge => {
        if (projectNodeIds.has(edge.source)) competenceIds.add(edge.target);
        if (projectNodeIds.has(edge.target)) competenceIds.add(edge.source);
    });
    return nodes
        .filter(node => competenceIds.has(node.key) && ['Method', 'Application Field'].includes(node.attributes.role))
        .sort((a, b) => (Number(a.attributes.rang) || 9) - (Number(b.attributes.rang) || 9))
        .filter((node, index, list) => list.findIndex(item => item.attributes.label === node.attributes.label) === index)
        .slice(0, 3)
        .map(node => localizeCompetenceLabel(node.attributes.label));
}

function renderPeople(container) {
    const institutions = store.network?.nodes.filter(node => node.attributes.role === 'Institution') || [];
    const people = store.network?.nodes.filter(node => node.attributes.role === 'Person') || [];
    const edges = store.network?.edges || [];

    const columns = institutions.map(institution => {
        const institutionName = institution.attributes.label;
        let members = people.filter(person => edges.some(edge =>
            (edge.target === institution.key && edge.source === person.key) ||
            (edge.source === institution.key && edge.target === person.key)
        ));

        if (institutionName === 'UdS | VFG') {
            members = members.filter(person => !['Steve Bödecker', 'Simon Matzerath'].includes(person.attributes.label));
        }

        const leaderScore = name => {
            if (name === 'Sabine Hornung' && institutionName === 'UdS | VFG') return 100;
            if (name === 'Katharina Meinecke' && institutionName.includes('Klassische')) return 100;
            if (name === 'Simon Matzerath' && institutionName.includes('Landesdenkmalamt')) return 100;
            return 0;
        };
        const lastName = person => person.attributes.label.trim().split(/\s+/).pop();
        members.sort((a, b) => leaderScore(b.attributes.label) - leaderScore(a.attributes.label)
            || lastName(a).localeCompare(lastName(b), currentLang)
            || a.attributes.label.localeCompare(b.attributes.label, currentLang));
        return { institutionName, members };
    }).filter(column => column.members.length);

    container.innerHTML = `
        <header class="page-header reveal">
            <span class="page-kicker">${t('people_kicker')}</span>
            <h1 class="page-title">${t('page_people')}</h1>
            <p class="section-intro">${t('intro_people')}</p>
        </header>
        <div class="team-columns-wrapper">
            ${columns.map(column => `<section class="team-column reveal">
                <h2>${escapeHtml(column.institutionName)}</h2>
                ${column.members.map(person => {
                    const name = person.attributes.label;
                    const url = store.links[name];
                    const lastName = name.split(' ').pop();
                    const initials = name.split(' ').map(part => part[0]).join('');
                    let role = '';
                    if (name === 'Sabine Hornung' && column.institutionName === 'UdS | VFG') role = t('role_speaker');
                    if (name === 'Katharina Meinecke' && column.institutionName.includes('Klassische')) role = t('role_vice');
                    if (name === 'Simon Matzerath' && column.institutionName.includes('Landesdenkmalamt')) role = t('role_vice');
                    const competencies = personCompetencies(person);
                    const tag = url ? 'a' : 'div';
                    const href = url ? ` href="${escapeHtml(url)}" target="_blank" rel="noopener"` : '';
                    return `<${tag}${href} class="person-card-wide">
                        <img src="images/heads/${escapeHtml(lastName)}.jpg" class="pc-img" alt="${escapeHtml(name)}" data-fallback-initials="${escapeHtml(initials)}">
                        <div class="pc-info">
                            ${role ? `<div class="pc-role">${role}</div>` : ''}
                            <h3>${escapeHtml(name)}</h3>
                            <div class="person-tags">${competencies.map(item => `<span class="person-tag">${escapeHtml(item)}</span>`).join('')}</div>
                            ${url ? `<span class="pc-link">${t('profile')}</span>` : ''}
                        </div>
                    </${tag}>`;
                }).join('')}
            </section>`).join('')}
        </div>`;

    container.querySelectorAll('.pc-img').forEach(image => {
        image.addEventListener('error', () => {
            if (image.src.endsWith('.jpg')) {
                image.src = image.src.replace(/\.jpg$/, '.png');
                return;
            }
            const fallback = document.createElement('div');
            fallback.className = 'pc-img';
            fallback.textContent = image.dataset.fallbackInitials;
            image.replaceWith(fallback);
        });
    });
}

const competenceDefinitions = [
    {
        id: 'immersive', icon: '◌', networkLabels: ['Immersive Technologies (VR/AR)'],
        title: { de: 'Immersive Technologien (AR/VR)', en: 'Immersive Technologies (AR/VR)' },
        text: {
            de: 'Immersive Technologien wie Augmented Reality (AR) und Virtual Reality (VR) ermöglichen es, archäologische Orte und Objekte digital zu erleben. Sie helfen dabei, vergangene Räume, Bauwerke oder Nutzungsszenarien anschaulich zu rekonstruieren. So unterstützen sie sowohl Forschung als auch Vermittlung archäologischer Inhalte.',
            en: 'Immersive technologies such as Augmented Reality (AR) and Virtual Reality (VR) allow users to experience archaeological sites and objects digitally. They make it possible to visualize past spaces, buildings, or activities in an intuitive way. This supports both archaeological research and public engagement.'
        }
    },
    {
        id: '3d', icon: '◇', networkLabels: ['3D Modelling & Reconstruction'],
        title: { de: '3D-Rekonstruktion / Modellierung', en: '3D Reconstruction / Modelling' },
        text: {
            de: '3D-Rekonstruktion und -Modellierung werden genutzt, um archäologische Funde, Befunde oder ganze Landschaften digital nachzubilden. Sie basieren auf Messdaten, Fotos oder Grabungsdokumentationen und machen komplexe Strukturen besser verständlich. Dadurch können Hypothesen überprüft und Ergebnisse anschaulich präsentiert werden.',
            en: '3D reconstruction and modeling are used to digitally recreate archaeological objects, features, or entire landscapes. They are based on measurement data, photographs, or excavation records and help to better understand complex structures. This allows researchers to test hypotheses and present results clearly.'
        }
    },
    {
        id: 'rdm', icon: '▤', networkLabels: ['Research Data Management (RDM)'],
        title: { de: 'Digitales Forschungsdatenmanagement (FDM)', en: 'Digital Research Data Management (RDM)' },
        text: {
            de: 'Digitales Forschungsdatenmanagement (FDM) befasst sich mit dem strukturierten Umgang mit digitalen Daten in der archäologischen Forschung. Dazu gehören das Speichern, Dokumentieren, Sichern und langfristige Zugänglichmachen von Forschungsdaten. Gutes FDM sorgt dafür, dass Daten nachvollziehbar, nachnutzbar und dauerhaft verfügbar bleiben.',
            en: 'Digital Research Data Management (RDM) focuses on the structured handling of digital data in archaeological research. This includes storing, documenting, preserving, and providing long-term access to research data. Good RDM ensures that data remain transparent, reusable, and sustainably available.'
        }
    },
    {
        id: 'object-material', icon: '◫', networkLabels: ['Object & Material Data Acquisition'],
        title: { de: 'Objekt- und Materialdatenerfassung', en: 'Object and Material Data Acquisition' },
        text: {
            de: 'Die digitale Erfassung von Objekten und Materialien umfasst Verfahren wie 3D-Digitalisierung und bildgebende Dokumentationstechniken. Sie ermöglicht eine detailgetreue Aufnahme archäologischer Funde und schafft die Grundlage für weiterführende Analysen und langfristige Archivierung. Gleichzeitig erlauben die digitalen Ergebnisse eine ortsunabhängige Nachnutzung und den institutionsübergreifenden Austausch.',
            en: 'Digital object and material data acquisition encompasses methods such as 3D digitization and imaging techniques. It enables detailed recording of archaeological finds and provides the foundation for further analysis and long-term archiving. At the same time, the digital results allow for location-independent reuse and cross-institutional exchange.'
        }
    },
    {
        id: 'ai', icon: '✦', networkLabels: ['Artificial Intelligence (AI)', 'Predictive Modelling & Machine Learning'],
        title: { de: 'Künstliche Intelligenz (KI) und Machine Learning', en: 'Artificial Intelligence (AI) and Machine Learning (ML)' },
        text: {
            de: 'Künstliche Intelligenz und maschinelles Lernen ermöglichen die automatisierte Analyse großer archäologischer Datenbestände. Sie unterstützen etwa die Erkennung von Mustern, die Klassifikation von Funden oder die Auswertung räumlicher Daten. Dadurch lassen sich Zusammenhänge aufdecken, die mit herkömmlichen Methoden nur schwer erkennbar wären.',
            en: 'Artificial Intelligence and Machine Learning enable the automated analysis of large archaeological datasets. They support tasks such as pattern recognition, artifact classification, or spatial data analysis. This makes it possible to uncover connections that would be difficult to detect using conventional methods.'
        }
    },
    {
        id: 'theory', icon: '◐', networkLabels: ['Theory & Reflection', 'Methodological Reflection', 'Theory of Digital Archaeology'],
        title: { de: 'Theorie und Reflexion', en: 'Theory and Reflection' },
        text: {
            de: 'Die kritische Methodenreflexion setzt sich damit auseinander, wie digitale Technologien die archäologische Arbeit verändern und archäologische Erkenntnisprozesse prägen. Dabei gilt es zu hinterfragen, welche sozialen, ethischen, kulturellen und wissenschaftspolitischen Aspekte bei deren Anwendung und Entwicklung zu berücksichtigen sind und welche theoretischen Rahmungen für ihren Einsatz benötigt werden.',
            en: 'Critical methodological reflection discusses how digital technologies are transforming archaeological work and how they shape archaeological knowledge production. In doing so, it is important to examine which social, ethical, and cultural aspects, as well as issues related to science policy, need to be taken into account in their application and development and to reflect on theoretical frameworks required for their use.'
        }
    },
    {
        id: 'spatial-data', icon: '⌖', networkLabels: ['Spatial Data Acquisition', 'Geophysical Survey', 'Remote Sensing & Aerial Photogrammetry', 'Terrestrial Survey & 3D Scanning'],
        title: { de: 'Räumliche Datenerfassung', en: 'Spatial Data Acquisition' },
        text: {
            de: 'In der landschaftsarchäologischen Forschung spielt die Gewinnung und Verarbeitung raumbezogener Daten eine zentrale Rolle. Remote Sensing, etwa LiDAR-Scans oder digitale Luftbilder, kann die Entwicklung ganzer Kulturlandschaften widerspiegeln. Mit geophysikalischen Prospektionsverfahren wie Geomagnetik, Georadar, Geoelektrik und der Einmessung von Einzelfunden lassen sich zudem Einblicke in Fundstellen gewinnen, die obertägig nicht mehr erhalten sind.',
            en: 'In landscape archaeology, the collection and processing of spatial data play a key role. Remote sensing, such as LiDAR scans or digital aerial photography, can reflect the development of entire cultural landscapes. Geophysical and archaeological survey methods including magnetometry, ground-penetrating radar, electrical resistivity, and single-find recording also provide insights into sites that are no longer visible above ground.'
        }
    },
    {
        id: 'gis', icon: '▦', networkLabels: ['Spatial Analysis (GIS)', 'Visibility & Path Analysis', 'Proximity & Density Analysis', 'Digital Cartography & WebGIS'],
        title: { de: 'Räumliche Analyse (GIS)', en: 'Spatial Analysis (GIS)' },
        text: {
            de: 'Geographische Informationssysteme ermöglichen das Verschneiden unterschiedlicher Arten von raumbezogenen Daten, etwa zu archäologischen Fundstellen, Naturraum, Infrastruktur oder Erosion. Über den Aufbau größerer Datensätze ist eine Analyse ganzer Kulturlandschaften möglich. Vergleiche von Lageparametern, Sichtfeldanalysen, das Modellieren territorialer Gliederungen beziehungsweise Wirtschaftsmuster oder Predictive Modelling sind nur einige der archäologisch relevanten Analysemethoden.',
            en: 'Geographic Information Systems (GIS) enable the blending of different types of spatial data, for example on archaeological sites, natural environment, infrastructure, or erosion. By compiling larger datasets, it is possible to analyse entire cultural landscapes. Comparisons of location parameters, viewshed analyses, the modelling of territories, site catchments, and predictive modelling are only some of the archaeological applications.'
        }
    },
    {
        id: 'simulation-statistics', icon: '∑', networkLabels: ['Computer Simulations', 'Quantitative Analysis & Statistics', 'Bayesian Modelling', 'Agent-Based Modelling (ABM)'],
        title: { de: 'Computersimulationen und Statistik', en: 'Computer Simulations & Statistics' },
        text: {
            de: 'Computersimulationen und statistische Verfahren helfen dabei, archäologische Prozesse, Verteilungen und Variationen systematisch zu untersuchen. Sie werden etwa genutzt, um Hypothesen zu Siedlungs- und Mobilitätsdynamiken, zur Nutzung von Landschaften oder zu Beziehungen zwischen Fundgruppen transparent zu prüfen. Je nach Fragestellung reichen die Ansätze von deskriptiver und multivariater Statistik über räumliche Modellierungen bis zu agentenbasierten Simulationen. Entscheidend ist dabei die Verbindung von Modell, archäologischem Kontext und Unsicherheit: Ergebnisse machen Annahmen nachvollziehbar und eröffnen Vergleichsräume, ersetzen aber nicht die fachliche Interpretation der Quellen.',
            en: 'Computer simulations and statistical methods help investigate archaeological processes, distributions, and variation systematically. They can be used to examine hypotheses about settlement and mobility dynamics, landscape use, or relationships among groups of finds in a transparent way. Depending on the question, approaches range from descriptive and multivariate statistics to spatial modelling and agent-based simulation. Their value lies in connecting models, archaeological context, and uncertainty: results make assumptions explicit and open up spaces for comparison, but do not replace source-based interpretation.'
        }
    },
    {
        id: 'sna', icon: '⟐', networkLabels: ['Network Analysis (SNA)'],
        title: { de: 'Netzwerkanalyse (SNA)', en: 'Network Analysis (SNA)' },
        text: {
            de: 'Die Soziale Netzwerkanalyse macht Beziehungsstrukturen zwischen Menschen, Orten, Objekten und Wissensbeständen sichtbar. In der Archäologie können beispielsweise gemeinsame Merkmale von Fundstücken, technische Traditionen, räumliche Nähe, Austauschwege oder die Überlieferung von Sammlungen als Netzwerke untersucht werden. Ausgehend von klar definierten Knoten und Beziehungen lassen sich Gruppen, Vermittlungspositionen und Muster von Verbindung oder Trennung erkunden. Die Methode unterstützt damit den Vergleich komplexer Datenbestände und die Entwicklung überprüfbarer Fragen zu Produktion, Mobilität, Kommunikation und kulturellem Transfer.',
            en: 'Social Network Analysis makes relational structures among people, places, objects, and bodies of knowledge visible. In archaeology, shared characteristics of finds, technical traditions, spatial proximity, exchange routes, or the transmission of collections can be examined as networks. Starting from clearly defined nodes and relationships, the method can explore groups, brokerage positions, and patterns of connection or separation. It thus supports the comparison of complex datasets and the development of testable questions about production, mobility, communication, and cultural transfer.'
        }
    },
    {
        id: 'outreach', icon: '↗', networkLabels: ['Science Communication & Public Outreach'],
        title: { de: 'Wissenschaftskommunikation und Public Outreach', en: 'Science Communication & Public Outreach' },
        text: {
            de: 'Archäologie lebt vom Austausch zwischen Forschung und Gesellschaft. Wissenschaftskommunikation und Public Outreach machen aktuelle Erkenntnisse, Methoden und Fragestellungen für unterschiedliche Zielgruppen zugänglich und fördern den Dialog über den Wert des kulturellen Erbes. Digitale Medien, interaktive Formate und partizipative Ansätze eröffnen neue Möglichkeiten der Vermittlung. Gleichzeitig liefern lokales Wissen, ehrenamtliches Engagement, neue Perspektiven und gesellschaftliche Diskussionen wichtige Impulse für Forschung, Interpretation und den nachhaltigen Umgang mit unserem kulturellen Erbe.',
            en: 'Archaeology thrives on the exchange between research and society. Science communication and public outreach make current findings, methods, and research questions accessible to diverse audiences and foster dialogue about the value of cultural heritage. Digital media, interactive formats, and participatory approaches create new opportunities for engagement. At the same time, local knowledge, voluntary engagement, new perspectives, and public debate provide important impulses for research, interpretation, and the sustainable stewardship of shared cultural heritage.'
        }
    }
];

const networkProjectRoutes = {
    'Celtic Gold': 'celtic-gold-followup',
    'Coral Trade': 'coraltrade',
    'Citizen Science and Geographical Information Systems': 'citizen-science-gis',
    'Kulturlandschaftsgenese östl. civitas treverorum': 'humans-and-environment-hunnenring',
    'Mensch & Umwelt': 'humans-and-environment-hunnenring',
    'Nachlass Mortillet': 'mortillet-estate-digital-indexing',
    'Roman Fort of Hermeskeil': 'hermeskeil-military-camp',
    'Inwertsetzung Monumentalgrabhügel Oberlöstern': 'oberloestern-visualization-tourism',
    'Squad Team Geophysical Survey': 'squad-team-geophysical-survey',
    'Vom Gipsabguss zur Punktwolke': 'vom-gipsabguss-zur-punktwolke',
    'Cultural Landscape Reborn - Laser Scan Survey and Modelling': 'cultural-landscape-laserscan',
    'DigiGlue': 'digiglue-wall-painting',
    'Digital Methods in Building Archaeology': 'digital-methods-building-archaeology',
    'Roman Relief Art in the Digital Age': 'roman-relief-art-digital-age',
    'Science Communication and Public Outreach': 'science-communication-public-outreach'
};

function competenceConnections(definition) {
    const nodes = store.network?.nodes || [];
    const edges = store.network?.edges || [];
    const nodeById = new Map(nodes.map(node => [node.key, node]));
    const methodIds = new Set(nodes
        .filter(node => definition.networkLabels.includes(node.attributes.label))
        .map(node => node.key));
    const projectIds = new Set();

    edges.forEach(edge => {
        const source = nodeById.get(edge.source);
        const target = nodeById.get(edge.target);
        if (methodIds.has(edge.source) && target?.attributes.role === 'Project') projectIds.add(edge.target);
        if (methodIds.has(edge.target) && source?.attributes.role === 'Project') projectIds.add(edge.source);
    });

    const personIds = new Set();
    edges.forEach(edge => {
        const source = nodeById.get(edge.source);
        const target = nodeById.get(edge.target);
        if (projectIds.has(edge.source) && target?.attributes.role === 'Person') personIds.add(edge.target);
        if (projectIds.has(edge.target) && source?.attributes.role === 'Person') personIds.add(edge.source);
    });

    const byLabel = (a, b) => {
        const lastName = node => node.attributes.label.trim().split(/\s+/).pop();
        return lastName(a).localeCompare(lastName(b), currentLang)
            || a.attributes.label.localeCompare(b.attributes.label, currentLang);
    };
    return {
        people: [...personIds].map(id => nodeById.get(id)).filter(Boolean).sort(byLabel),
        projects: [...projectIds].map(id => nodeById.get(id)).filter(Boolean).sort(byLabel)
    };
}

function competenceProjectRoute(projectNode) {
    const label = projectNode.attributes.label;
    if (networkProjectRoutes[label]) return networkProjectRoutes[label];
    const project = (store.projects.projects || []).find(item =>
        item.title?.de === label || item.title?.en === label || item.id === label
    );
    return project?.id || null;
}

function renderCompetencies(container) {
    const personLinks = people => people.length
        ? people.map(person => {
            const name = person.attributes.label;
            const url = store.links[name];
            return url
                ? `<a class="competence-link competence-person-link" href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(name)} <span aria-hidden="true">↗</span></a>`
                : `<a class="competence-link competence-person-link" href="#people" data-page-link="people">${escapeHtml(name)}</a>`;
        }).join('')
        : `<p class="competence-empty">${t('competence_no_people')}</p>`;
    const projectLinks = projects => projects.length
        ? projects.map(project => {
            const route = competenceProjectRoute(project);
            const label = project.attributes.label;
            return route
                ? `<a class="competence-link competence-project-link" href="#project/${escapeHtml(route)}" data-competence-project="${escapeHtml(route)}">${escapeHtml(label)} <span aria-hidden="true">→</span></a>`
                : `<a class="competence-link competence-project-link" href="#projects" data-page-link="projects">${escapeHtml(label)} <span aria-hidden="true">→</span></a>`;
        }).join('')
        : `<p class="competence-empty">${t('competence_no_projects')}</p>`;

    const orderedCompetencies = [...competenceDefinitions].sort((a, b) =>
        localized(a.title).localeCompare(localized(b.title), currentLang)
    );
    let selectedCompetenceId = orderedCompetencies[0]?.id;

    const detailMarkup = competence => {
        const index = orderedCompetencies.findIndex(item => item.id === competence.id) + 1;
        const connections = competenceConnections(competence);
        return `<div class="competence-display-inner">
            <div class="competence-display-heading">
                <span class="competence-symbol" aria-hidden="true">${competence.icon}</span>
                <div><span class="competence-index">${String(index).padStart(2, '0')} / ${String(orderedCompetencies.length).padStart(2, '0')}</span><h2>${escapeHtml(localized(competence.title))}</h2></div>
            </div>
            <p class="competence-copy">${escapeHtml(localized(competence.text))}</p>
            <div class="competence-connections">
                <section><h3>${t('competence_people')}</h3><div class="competence-links">${personLinks(connections.people)}</div></section>
                <section><h3>${t('competence_projects')}</h3><div class="competence-links">${projectLinks(connections.projects)}</div></section>
            </div>
        </div>`;
    };

    container.innerHTML = `
        <header class="page-header reveal">
            <span class="page-kicker">${t('competencies_kicker')}</span>
            <h1 class="page-title">${t('page_competencies')}</h1>
            <p class="section-intro">${t('intro_competencies')}</p>
        </header>
        <section class="competence-browser reveal" aria-label="${escapeHtml(t('page_competencies'))}">
            <nav class="competence-nav" aria-label="${escapeHtml(t('page_competencies'))}">
                ${orderedCompetencies.map(competence => `<button type="button" class="competence-nav-item" data-competence-id="${competence.id}" aria-current="false"><span class="competence-nav-symbol" aria-hidden="true">${competence.icon}</span><span>${escapeHtml(localized(competence.title))}</span></button>`).join('')}
            </nav>
            <article class="competence-display" aria-live="polite"></article>
        </section>`;

    bindPageLinks(container);
    const display = container.querySelector('.competence-display');
    const bindDetailLinks = () => {
        display.querySelectorAll('[data-page-link]').forEach(link => {
            link.addEventListener('click', event => {
                event.preventDefault();
                navigateToPage(link.dataset.pageLink);
            });
        });
        display.querySelectorAll('[data-competence-project]').forEach(link => {
            link.addEventListener('click', event => {
                event.preventDefault();
                navigateToPage('projects', link.dataset.competenceProject);
            });
        });
    };
    const renderDetail = (animate = false) => {
        const competence = orderedCompetencies.find(item => item.id === selectedCompetenceId);
        if (!competence) return;
        const paintDetail = () => {
            display.innerHTML = detailMarkup(competence);
            display.classList.remove('is-leaving', 'is-changing');
            window.requestAnimationFrame(() => display.classList.add('is-changing'));
            bindDetailLinks();
        };
        if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            display.classList.add('is-leaving');
            window.setTimeout(paintDetail, 180);
        } else {
            paintDetail();
        }
        container.querySelectorAll('.competence-nav-item').forEach(button => {
            const isActive = button.dataset.competenceId === selectedCompetenceId;
            button.classList.toggle('is-active', isActive);
            button.setAttribute('aria-current', String(isActive));
        });
    };
    renderDetail();
    container.querySelectorAll('.competence-nav-item').forEach(button => {
        button.addEventListener('click', () => {
            if (button.dataset.competenceId === selectedCompetenceId) return;
            selectedCompetenceId = button.dataset.competenceId;
            renderDetail(true);
        });
    });
}

function renderMethods(container) {
    container.innerHTML = `
        <header class="page-header reveal">
            <div class="explorer-intro-row">
                <div>
                    <span class="page-kicker">${t('methods_kicker')}</span>
                    <h1 class="page-title">${t('page_methods')}</h1>
                </div>
                <span class="explorer-hint">${t('explorer_hint')}</span>
            </div>
            <p class="section-intro">${t('intro_methods')}</p>
        </header>
        <div class="methods-wrapper reveal">
            <aside class="methods-sidebar">
                <div class="sidebar-header"><h3>${t('filter_methods')}</h3></div>
                <div class="sidebar-controls">
                    <button class="control-btn" type="button" data-graph-action="all-methods">${t('btn_all')}</button>
                    <button class="control-btn" type="button" data-graph-action="none-methods">${t('btn_none')}</button>
                </div>
                <div class="sidebar-list" id="filter-methods-list"></div>
            </aside>
            <div class="methods-stage">
                <div id="methods-canvas-container" aria-label="Interaktives Kompetenznetzwerk"></div>
                <div class="graph-legend" aria-hidden="true">
                    <span class="legend-item"><i class="legend-dot person"></i>${t('legend_person')}</span>
                    <span class="legend-item"><i class="legend-dot method"></i>${t('legend_method')}</span>
                    <span class="legend-item"><i class="legend-dot field"></i>${t('legend_field')}</span>
                </div>
            </div>
            <aside class="methods-sidebar right">
                <div class="graph-inspector" id="graph-inspector">
                    <span class="inspector-label">${t('inspector_label')}</span>
                    <strong>${t('inspector_idle_title')}</strong>
                    <p>${t('inspector_idle_text')}</p>
                </div>
                <div class="sidebar-header"><h3>${t('filter_people')}</h3></div>
                <div class="sidebar-controls">
                    <button class="control-btn" type="button" data-graph-action="all-people">${t('btn_all')}</button>
                    <button class="control-btn" type="button" data-graph-action="none-people">${t('btn_none')}</button>
                </div>
                <div class="sidebar-list" id="filter-people-list"></div>
            </aside>
        </div>`;

    if (window.initCompetenceGraph && store.network) {
        window.initCompetenceGraph(store.network, 'methods-canvas-container', {
            applicationFieldsLabel: t('application_fields'),
            inspectorLabel: t('inspector_label'),
            inspectorIdleTitle: t('inspector_idle_title'),
            inspectorIdleText: t('inspector_idle_text'),
            roles: {
                Person: t('legend_person'),
                Method: t('legend_method'),
                'Application Field': t('legend_field')
            }
        });
    }
}

function renderTeaching(container) {
    container.innerHTML = `
        <header class="page-header reveal">
            <span class="page-kicker">${t('teaching_kicker')}</span>
            <h1 class="page-title">${t('page_teaching')}</h1>
            <p class="section-intro">${t('intro_teaching')}</p>
        </header>
        <section class="teaching-panel reveal">
            <div class="teaching-copy">
                <span class="card-kicker">${t('teaching_offer')}</span>
                <h2>${t('page_teaching')}</h2>
                <p>${t('teaching_text')}</p>
                <a class="primary-btn" href="https://www.lsf.uni-saarland.de/" target="_blank" rel="noopener">${t('lsf_btn')}</a>
            </div>
            <div class="teaching-aspects" aria-label="Schwerpunkte">
                <div class="teaching-aspect"><span>01</span>${t('teaching_aspect_one')}</div>
                <div class="teaching-aspect"><span>02</span>${t('teaching_aspect_two')}</div>
                <div class="teaching-aspect"><span>03</span>${t('teaching_aspect_three')}</div>
            </div>
        </section>`;
}

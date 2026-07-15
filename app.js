let currentLang = localStorage.getItem('saceda-lang') || 'de';
let currentView = { page: 'home', detail: null };
let pageCleanup = [];

const translations = {
    de: {
        nav_home: 'Start',
        nav_projects: 'Projekte',
        nav_people: 'Team',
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

        people_kicker: 'Expertise-Landschaft',
        page_people: 'Menschen hinter SaCeDA',
        intro_people: 'Ein interdisziplinäres Netzwerk aus Forschung, Denkmalpflege, Vermittlung und digitalen Methoden.',
        role_speaker: 'Sprecherin',
        role_vice: 'Stellvertretende Sprecher:in',
        profile: 'Profil öffnen ↗',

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

        people_kicker: 'Expertise landscape',
        page_people: 'People behind SaCeDA',
        intro_people: 'An interdisciplinary network spanning research, heritage management, communication and digital methods.',
        role_speaker: 'Spokesperson',
        role_vice: 'Vice spokesperson',
        profile: 'Open profile ↗',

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
    if (['home', 'projects', 'people', 'methods', 'teaching'].includes(raw)) return { page: raw, detail: null };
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

function renderProjectsList(container) {
    const projects = [...(store.projects.projects || [])].sort((a, b) => localized(a.title, a.id).localeCompare(localized(b.title, b.id), currentLang));
    const filters = projectFilterDefinitions();

    container.innerHTML = `
        <header class="page-header reveal">
            <span class="page-kicker">${t('projects_kicker')}</span>
            <h1 class="page-title">${t('page_projects')}</h1>
            <p class="section-intro">${t('intro_projects')}</p>
        </header>
        <div class="project-toolbar reveal">
            <span class="project-count"><strong id="visible-project-count">${projects.length}</strong> ${t('project_count')}</span>
            <div class="project-filters" role="group" aria-label="Projektfilter">
                ${filters.map((filter, index) => `<button class="filter-chip${index === 0 ? ' active' : ''}" type="button" data-project-filter="${filter.id}" aria-pressed="${index === 0}">${filter.label}</button>`).join('')}
            </div>
        </div>
        <div class="projects-grid" id="projects-grid">
            ${projects.map((project, index) => {
                const title = localized(project.title, project.id);
                const summary = localized(project.summary, t('missing_summary'));
                const methodValue = (project.methods || []).join(' ');
                return `
                    <article class="project-card reveal" role="button" tabindex="0" data-project-id="${escapeHtml(project.id)}" data-project-methods="${escapeHtml(methodValue)}" aria-label="${escapeHtml(title)}">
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

    container.querySelectorAll('[data-project-filter]').forEach(button => {
        button.addEventListener('click', () => {
            const definition = filters.find(filter => filter.id === button.dataset.projectFilter);
            let visible = 0;
            container.querySelectorAll('.project-card').forEach(card => {
                const matches = definition.test(card.dataset.projectMethods || '');
                card.classList.toggle('is-filtered-out', !matches);
                if (matches) visible += 1;
            });
            container.querySelectorAll('[data-project-filter]').forEach(chip => {
                const isActive = chip === button;
                chip.classList.toggle('active', isActive);
                chip.setAttribute('aria-pressed', String(isActive));
            });
            document.getElementById('visible-project-count').textContent = visible;
            document.getElementById('projects-empty').hidden = visible !== 0;
        });
    });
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
        members.sort((a, b) => leaderScore(b.attributes.label) - leaderScore(a.attributes.label) || a.attributes.label.localeCompare(b.attributes.label));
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

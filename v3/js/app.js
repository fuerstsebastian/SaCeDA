/* r2-patched */
function languageFromUrl() {
    const language = new URLSearchParams(location.search).get('lang');
    return ['de', 'en', 'fr'].includes(language) ? language : 'de';
}
let currentLang = languageFromUrl();
let currentView = { page: 'home', detail: null };
let pageCleanup = [];
let pageRenderId = 0;
let projectFilterState = { id: null, institution: '', search: '' };
let motionPaused = false;
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
function reduceMotion() { return motionPaused || motionPreference.matches; }

const translations = {
    de: {
        nav_home: 'Start',
        nav_projects: 'Forschung',
        nav_people: 'Team',
        nav_competencies: 'Kompetenzen',
        nav_methods: 'Explorer',
        nav_teaching: 'Lehre',
        footer_claim: 'Digitale Archäologie vernetzt Forschung, Technologie und kulturelles Erbe.',
        footer_uni: 'Universität des Saarlandes',
        footer_lda: 'Landesdenkmalamt Saarland',
        menu_open: 'Menü öffnen',
        menu_close: 'Menü schließen',
        skip_to_content: 'Zum Inhalt springen',
        navigation_label: 'Hauptnavigation',
        home_label: 'SACEDA Startseite',
        methods_network_label: 'Interaktives Kompetenznetzwerk',

        home_eyebrow: 'Saarland Center for Digital Archaeology',
        hero_line_one: 'Vergangenheit',
        hero_line_two: 'neu vernetzt.',
        hero_text: 'Wir verbinden archäologische Forschung mit digitalen Methoden – von der Datenerfassung über KI-gestützte Analyse bis zur virtuellen Rekonstruktion.',
        hero_projects: 'Forschung entdecken',
        hero_explorer: 'Explorer öffnen',
        hero_team: 'Team & Kompetenzen',
        hero_signal: 'Forschungsnetzwerk aktiv',
        stat_projects: 'Projekte',
        stat_people: 'Expert:innen',
        stat_methods: 'Methoden',
        scroll_hint: 'Forschungsraum erkunden',
        brief_kicker: 'Digitale Archäologie als Verbund',
        brief_title: 'Ein Forschungsraum zwischen Daten, Dingen und Deutungen.',
        brief_copy: 'SACEDA bündelt Expertise aus Archäologie, Denkmalpflege und digitalen Geisteswissenschaften. Die Plattform macht sichtbar, wie Projekte, Personen und Methoden zusammenwirken.',
        lens_research: 'Forschung',
        lens_research_text: 'Archäologische Fragen werden mit transparenten, nachvollziehbaren digitalen Verfahren untersucht.',
        lens_technology: 'Methoden & Technologie',
        lens_technology_text: 'Von Geophysik und 3D-Digitalisierung bis zu Datenmodellierung, GIS und Netzwerkanalyse.',
        lens_network: 'Wissen im Netzwerk',
        lens_network_text: 'Kompetenzen, Projekte und Institutionen werden als lebendiger Forschungszusammenhang erfahrbar.',

        projects_kicker: 'Forschungsportfolio',
        page_projects: 'Forschung & Projekte',
        intro_projects: 'Ein kuratierter Einblick in laufende und abgeschlossene Vorhaben – von Landschaftsarchäologie bis zu digitalen Sammlungen.',
        project_count: 'Forschungsprojekte',
        more_info: 'Projekt ansehen',
        projects_empty: 'Für diesen Filter sind aktuell keine Projekte sichtbar.',
        filter_all: 'Alle',
        filter_3d: '3D & Visualisierung',
        filter_spatial: 'Raum & Landschaft',
        filter_data: 'Daten & KI',
        filter_material: 'Material & Objekte',
        filter_communication: 'Vermittlung & Theorie',
        filter_institution: 'Institution',
        filter_all_institutions: 'Alle Institutionen',

        people_kicker: 'Expertise-Landschaft',
        team_associated: 'Assoziierte',
        page_people: 'Menschen hinter SACEDA',
        intro_people: 'Ein interdisziplinäres Netzwerk aus Forschung, Denkmalpflege, Vermittlung und digitalen Methoden.',
        role_speaker: 'Sprecherin',
        role_vice: 'Stellvertretende Sprecher:in',
        profile: 'Profil öffnen ↗',

        competencies_kicker: 'Expertise im Verbund',
        page_competencies: 'Kompetenzen',
        intro_competencies: 'Die Kompetenzfelder von SACEDA verbinden archäologische Fragestellungen mit digitalen Methoden. Wählen Sie ein Feld, um die Erläuterung sowie die zugehörigen Personen und Projekte zu entdecken.',
        competence_people: 'Verbundene Personen',
        competence_projects: 'Passende Projekte',
        competence_no_people: 'Derzeit keine direkte Personenzuordnung im Netzwerk.',
        competence_no_projects: 'Derzeit kein direkt verknüpftes Projekt mit eigener Detailseite.',

        methods_kicker: 'Interaktives Forschungsinstrument',
        page_methods: 'Kompetenzen im Netzwerk',
        intro_methods: 'Erkunden Sie, wie Kompetenzen, Projekte und Personen im Forschungsverbund zusammenwirken.',
        explorer_hint: 'Knoten anklicken, ziehen oder zoomen',
        filter_people: 'Personen',
        filter_methods: 'Kompetenzen',
        show_people: 'Personen einblenden',
        hide_people: 'Personen ausblenden',
        toggle_people_filter: 'Personen filtern',
        hide_people_filter: 'Personenfilter schließen',
        show_all_subcategories: 'Alle Unterkategorien einblenden',
        hide_all_subcategories: 'Alle Unterkategorien ausblenden',
        subcategories: 'Unterkompetenzen',
        inspector_label: 'Aktiver Fokus',
        inspector_idle_title: 'Netzwerk erkunden',
        inspector_idle_text: 'Wählen Sie einen Knoten aus, um Beziehungen hervorzuheben.',
        application_fields: 'Anwendungsfelder',
        legend_person: 'Person',
        legend_method: 'Kompetenz',
        legend_field: 'Anwendungsfeld',
        legend_project: 'Projekte',
        role_project: 'Projekt',

        teaching_kicker: 'Lehre & Transfer',
        page_teaching: 'Digitale Methoden lernen',
        intro_teaching: 'Theorie, Werkzeuge und kritische Reflexion für die archäologische Praxis.',
        teaching_offer: 'Studienangebot',
        teaching_text: 'Unsere Lehrveranstaltungen vermitteln theoretische und praktische Kenntnisse im Umgang mit digitalen Methoden in der Archäologie. Studierende arbeiten mit realen Forschungsfragen, Daten und Werkzeugen.',
        teaching_aspect_one: 'Forschungsnahe Lehre',
        teaching_aspect_two: 'Praktische Methodenkompetenz',
        teaching_aspect_three: 'Kritische Datenreflexion',
        teaching_gis: 'GIS-Lehre',
        teaching_gis_text: 'Emelie Hene und Nicolas Nunold vermitteln im Institut für Vor- und Frühgeschichte praktische GIS-Kompetenzen – von der Datenerfassung bis zur räumlichen Analyse.',
        teaching_gis_link: 'Zum Team',
        lsf_btn: 'Zum Vorlesungsverzeichnis ↗',

        detail_back: 'Zurück zur Forschung',
        detail_kicker: 'Projekt im Fokus',
        detail_team: 'Projektbeteiligte',
        detail_methods: 'Angewandte Methoden',
        detail_partners: 'Partner & Förderung',
        detail_pubs: 'Publikationen & Materialien',
        missing_desc: 'Keine Beschreibung verfügbar.',
        missing_summary: 'Keine Zusammenfassung verfügbar.',
        photo_missing: 'Bild nicht verfügbar',
        graph_show_projects: 'Projekte einblenden',
        graph_hide_projects: 'Projekte ausblenden',
        graph_clear_focus: 'Fokus aufheben',
        graph_connections_one: 'direkte Verbindung',
        graph_connections_many: 'direkte Verbindungen',
        graph_open_project: 'Projekt öffnen',
        graph_expertise_overview: 'Kompetenzübersicht'
    },
    en: {
        nav_home: 'Home',
        nav_projects: 'Research',
        nav_people: 'Team',
        nav_competencies: 'Expertise',
        nav_methods: 'Explorer',
        nav_teaching: 'Teaching',
        footer_claim: 'Digital archaeology connects research, technology and cultural heritage.',
        footer_uni: 'Saarland University',
        footer_lda: 'State Monuments Office Saarland',
        menu_open: 'Open menu',
        menu_close: 'Close menu',
        skip_to_content: 'Skip to content',
        navigation_label: 'Primary navigation',
        home_label: 'SACEDA home page',
        methods_network_label: 'Interactive expertise network',

        home_eyebrow: 'Saarland Center for Digital Archaeology',
        hero_line_one: 'Connecting the',
        hero_line_two: 'past anew.',
        hero_text: 'We connect archaeological research with digital methods – from data acquisition and AI-assisted analysis to virtual reconstruction.',
        hero_projects: 'Explore research',
        hero_explorer: 'Open explorer',
        hero_team: 'Team & expertise',
        hero_signal: 'Research network active',
        stat_projects: 'Projects',
        stat_people: 'Experts',
        stat_methods: 'Methods',
        scroll_hint: 'Explore the research space',
        brief_kicker: 'Digital archaeology as a network',
        brief_title: 'A research space between data, objects and interpretation.',
        brief_copy: 'SACEDA brings together expertise in archaeology, heritage management and the digital humanities. This platform reveals how projects, people and methods work together.',
        lens_research: 'Research',
        lens_research_text: 'Archaeological questions are examined through transparent and traceable digital practices.',
        lens_technology: 'Methods & technology',
        lens_technology_text: 'From geophysics and 3D digitisation to data modelling, GIS and network analysis.',
        lens_network: 'Networked knowledge',
        lens_network_text: 'Expertise, projects and institutions become an explorable research environment.',

        projects_kicker: 'Research portfolio',
        page_projects: 'Research & projects',
        intro_projects: 'A curated view of current and completed work – from landscape archaeology to digital collections.',
        project_count: 'research projects',
        more_info: 'View project',
        projects_empty: 'No projects are currently visible for this filter.',
        filter_all: 'All',
        filter_3d: '3D & visualisation',
        filter_spatial: 'Space & landscape',
        filter_data: 'Data & AI',
        filter_material: 'Material & objects',
        filter_communication: 'Outreach & Theory',
        filter_institution: 'Institution',
        filter_all_institutions: 'All institutions',

        people_kicker: 'Expertise landscape',
        team_associated: 'Associated',
        page_people: 'People behind SACEDA',
        intro_people: 'An interdisciplinary network spanning research, heritage management, communication and digital methods.',
        role_speaker: 'Spokesperson',
        role_vice: 'Vice spokesperson',
        profile: 'Open profile ↗',

        competencies_kicker: 'Expertise in the network',
        page_competencies: 'Expertise',
        intro_competencies: 'SACEDA’s areas of expertise connect archaeological questions with digital methods. Select an area to discover its explanation and the people and projects associated with it.',
        competence_people: 'Connected people',
        competence_projects: 'Related projects',
        competence_no_people: 'No direct person assignment is currently recorded in the network.',
        competence_no_projects: 'No directly connected project with its own detail page is currently available.',

        methods_kicker: 'Interactive research instrument',
        page_methods: 'Expertise in the network',
        intro_methods: 'Explore how expertise, projects and people work together across the research network.',
        explorer_hint: 'Select, drag or zoom nodes',
        filter_people: 'People',
        filter_methods: 'Expertise',
        show_people: 'Show people',
        hide_people: 'Hide people',
        toggle_people_filter: 'Filter people',
        hide_people_filter: 'Close people filter',
        show_all_subcategories: 'Show all subcategories',
        hide_all_subcategories: 'Hide all subcategories',
        subcategories: 'Subcategories',
        inspector_label: 'Active focus',
        inspector_idle_title: 'Explore the network',
        inspector_idle_text: 'Select a node to highlight its relationships.',
        application_fields: 'Application fields',
        legend_person: 'Person',
        legend_method: 'Expertise',
        legend_field: 'Application field',
        legend_project: 'Projects',
        role_project: 'Project',

        teaching_kicker: 'Teaching & transfer',
        page_teaching: 'Learning digital methods',
        intro_teaching: 'Theory, tools and critical reflection for archaeological practice.',
        teaching_offer: 'Study programmes',
        teaching_text: 'Our courses provide theoretical and practical knowledge in digital methods for archaeology. Students work with real research questions, data and tools.',
        teaching_aspect_one: 'Research-led teaching',
        teaching_aspect_two: 'Practical methods training',
        teaching_aspect_three: 'Critical data literacy',
        teaching_gis: 'GIS teaching',
        teaching_gis_text: 'Emelie Hene and Nicolas Nunold teach practical GIS skills at the Department of Pre- and Protohistory – from data acquisition to spatial analysis.',
        teaching_gis_link: 'Meet the team',
        lsf_btn: 'Open course catalogue ↗',

        detail_back: 'Back to research',
        detail_kicker: 'Project focus',
        detail_team: 'Project team',
        detail_methods: 'Applied methods',
        detail_partners: 'Partners & funding',
        detail_pubs: 'Publications & resources',
        missing_desc: 'No description available.',
        missing_summary: 'No summary available.',
        photo_missing: 'Image unavailable',
        graph_show_projects: 'Show projects',
        graph_hide_projects: 'Hide projects',
        graph_clear_focus: 'Clear focus',
        graph_connections_one: 'direct connection',
        graph_connections_many: 'direct connections',
        graph_open_project: 'Open project',
        graph_expertise_overview: 'Expertise overview'
    },
    fr: {
        nav_home: 'Accueil',
        nav_projects: 'Recherche',
        nav_people: 'Équipe',
        nav_competencies: 'Compétences',
        nav_methods: 'Explorateur',
        nav_teaching: 'Enseignement',
        footer_claim: 'L’archéologie numérique relie la recherche, la technologie et le patrimoine culturel.',
        footer_uni: 'Université de la Sarre',
        footer_lda: 'Service régional des monuments historiques de la Sarre',
        menu_open: 'Ouvrir le menu',
        menu_close: 'Fermer le menu',
        skip_to_content: 'Aller au contenu',
        navigation_label: 'Navigation principale',
        home_label: 'Page d’accueil de SACEDA',
        methods_network_label: 'Réseau de compétences interactif',

        home_eyebrow: 'Saarland Center for Digital Archaeology',
        hero_line_one: 'Le passé',
        hero_line_two: 'relié autrement.',
        hero_text: 'Nous associons la recherche archéologique aux méthodes numériques, de l’acquisition des données et de l’analyse assistée par l’IA jusqu’à la restitution virtuelle.',
        hero_projects: 'Découvrir la recherche',
        hero_explorer: 'Ouvrir l’explorateur',
        hero_team: 'Équipe et compétences',
        hero_signal: 'Réseau de recherche actif',
        stat_projects: 'Projets',
        stat_people: 'Spécialistes',
        stat_methods: 'Méthodes',
        scroll_hint: 'Explorer l’espace de recherche',
        brief_kicker: 'L’archéologie numérique en réseau',
        brief_title: 'Un espace de recherche entre données, objets et interprétations.',
        brief_copy: 'SACEDA réunit des compétences en archéologie, en gestion du patrimoine et en sciences humaines numériques. La plateforme rend visible l’interaction entre projets, personnes et méthodes.',
        lens_research: 'Recherche',
        lens_research_text: 'Les questions archéologiques sont étudiées au moyen de pratiques numériques transparentes et traçables.',
        lens_technology: 'Méthodes et technologies',
        lens_technology_text: 'De la géophysique et de la numérisation 3D à la modélisation des données, aux SIG et à l’analyse de réseaux.',
        lens_network: 'Savoirs en réseau',
        lens_network_text: 'Compétences, projets et institutions forment un espace de recherche vivant.',

        projects_kicker: 'Portefeuille de recherche',
        page_projects: 'Recherche et projets',
        intro_projects: 'Un aperçu curaté de projets en cours et achevés, de l’archéologie du paysage aux collections numériques.',
        project_count: 'projets de recherche',
        more_info: 'Voir le projet',
        projects_empty: 'Aucun projet n’est actuellement visible avec ce filtre.',
        filter_all: 'Tous',
        filter_3d: '3D et visualisation',
        filter_spatial: 'Espace et paysage',
        filter_data: 'Données et IA',
        filter_material: 'Matériaux et objets',
        filter_communication: 'Médiation et théorie',
        filter_institution: 'Institution',
        filter_all_institutions: 'Toutes les institutions',

        people_kicker: 'Panorama des compétences',
        team_associated: 'Personnes associées',
        page_people: 'Les personnes derrière SACEDA',
        intro_people: 'Un réseau interdisciplinaire réunissant recherche, gestion du patrimoine, médiation et méthodes numériques.',
        role_speaker: 'Porte-parole',
        role_vice: 'Porte-parole adjoint·e',
        profile: 'Ouvrir le profil ↗',

        competencies_kicker: 'Compétences du réseau',
        page_competencies: 'Compétences',
        intro_competencies: 'Les domaines de compétence de SACEDA relient les questions archéologiques aux méthodes numériques. Sélectionnez un domaine pour découvrir sa présentation ainsi que les personnes et projets associés.',
        competence_people: 'Personnes liées',
        competence_projects: 'Projets associés',
        competence_no_people: 'Aucune personne n’est actuellement associée directement à ce domaine dans le réseau.',
        competence_no_projects: 'Aucun projet directement associé ne dispose actuellement d’une page détaillée.',

        methods_kicker: 'Instrument de recherche interactif',
        page_methods: 'Les compétences en réseau',
        intro_methods: 'Explorez les liens entre compétences, projets et personnes au sein du réseau de recherche.',
        explorer_hint: 'Sélectionner, déplacer ou zoomer les nœuds',
        filter_people: 'Personnes',
        filter_methods: 'Compétences',
        show_people: 'Afficher les personnes',
        hide_people: 'Masquer les personnes',
        toggle_people_filter: 'Filtrer les personnes',
        hide_people_filter: 'Fermer le filtre des personnes',
        show_all_subcategories: 'Afficher toutes les sous-catégories',
        hide_all_subcategories: 'Masquer toutes les sous-catégories',
        subcategories: 'Sous-catégories',
        inspector_label: 'Élément actif',
        inspector_idle_title: 'Explorer le réseau',
        inspector_idle_text: 'Sélectionnez un nœud pour mettre en évidence ses relations.',
        application_fields: 'Domaines d’application',
        legend_person: 'Personne',
        legend_method: 'Compétence',
        legend_field: 'Domaine d’application',
        legend_project: 'Projets',
        role_project: 'Projet',

        teaching_kicker: 'Enseignement et transfert',
        page_teaching: 'Apprendre les méthodes numériques',
        intro_teaching: 'Théorie, outils et réflexion critique pour la pratique archéologique.',
        teaching_offer: 'Offre de formation',
        teaching_text: 'Nos cours transmettent des connaissances théoriques et pratiques sur les méthodes numériques appliquées à l’archéologie. Les étudiant·es travaillent à partir de véritables questions de recherche, de données et d’outils.',
        teaching_aspect_one: 'Enseignement ancré dans la recherche',
        teaching_aspect_two: 'Compétences méthodologiques pratiques',
        teaching_aspect_three: 'Réflexion critique sur les données',
        teaching_gis: 'Enseignement SIG',
        teaching_gis_text: 'Emelie Hene et Nicolas Nunold transmettent des compétences pratiques en SIG au département de Pré- et Protohistoire – de l’acquisition des données à l’analyse spatiale.',
        teaching_gis_link: 'Rencontrer l’équipe',
        lsf_btn: 'Ouvrir le catalogue des cours ↗',

        detail_back: 'Retour à la recherche',
        detail_kicker: 'Projet à la une',
        detail_team: 'Équipe du projet',
        detail_methods: 'Méthodes appliquées',
        detail_partners: 'Partenaires et financement',
        detail_pubs: 'Publications et ressources',
        missing_desc: 'Aucune description disponible.',
        missing_summary: 'Aucun résumé disponible.',
        photo_missing: 'Image indisponible',
        graph_show_projects: 'Afficher les projets',
        graph_hide_projects: 'Masquer les projets',
        graph_clear_focus: 'Effacer la sélection',
        graph_connections_one: 'relation directe',
        graph_connections_many: 'relations directes',
        graph_open_project: 'Ouvrir le projet',
        graph_expertise_overview: 'Aperçu des compétences'
    }
};

const store = { network: null, projects: { projects: [] }, links: {}, ready: false };

const interfaceCopy = {
    de: { motion_pause: 'Animation pausieren', motion_play: 'Animation aktivieren', search: 'Projekte durchsuchen', search_placeholder: 'Thema, Methode oder Person …', reset_filters: 'Filter zurücksetzen', zoom_in: 'Vergrößern', zoom_out: 'Verkleinern', fit_graph: 'Einpassen', graph_relations: 'Personen–Kompetenz: über gemeinsame Projekte abgeleitet', load_error: 'Die Forschungsdaten konnten nicht geladen werden.', retry: 'Erneut versuchen', privacy: 'Datenschutz', legal: 'Impressum', graph_status: 'Knoten sichtbar', graph_keys: 'Knoten auswählen · Ziehen zum Verschieben · Strg + Scrollen zum Zoomen', open_research: 'Forschungsprojekte ansehen', open_expertise: 'Kompetenzen entdecken', open_network: 'Menschen kennenlernen' },
    en: { motion_pause: 'Pause animation', motion_play: 'Enable animation', search: 'Search projects', search_placeholder: 'Topic, method or person …', reset_filters: 'Reset filters', zoom_in: 'Zoom in', zoom_out: 'Zoom out', fit_graph: 'Fit view', graph_relations: 'People–expertise links: inferred from shared projects', load_error: 'The research data could not be loaded.', retry: 'Try again', privacy: 'Privacy', legal: 'Legal notice', graph_status: 'visible nodes', graph_keys: 'Select a node · Drag to move · Ctrl + scroll to zoom', open_research: 'View research projects', open_expertise: 'Explore expertise', open_network: 'Meet the people' },
    fr: { motion_pause: 'Suspendre les animations', motion_play: 'Activer les animations', search: 'Rechercher un projet', search_placeholder: 'Thème, méthode ou personne …', reset_filters: 'Réinitialiser les filtres', zoom_in: 'Agrandir', zoom_out: 'Réduire', fit_graph: 'Ajuster la vue', graph_relations: 'Personnes–compétences : liens déduits de projets communs', load_error: 'Les données de recherche n’ont pas pu être chargées.', retry: 'Réessayer', privacy: 'Confidentialité', legal: 'Mentions légales', graph_status: 'nœuds visibles', graph_keys: 'Sélectionner un nœud · Faire glisser · Ctrl + défiler pour zoomer', open_research: 'Voir les projets de recherche', open_expertise: 'Explorer les compétences', open_network: 'Rencontrer l’équipe' }
};
Object.keys(interfaceCopy).forEach(language => Object.assign(translations[language], interfaceCopy[language]));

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
        return value[currentLang] || value.en || value.de || fallback;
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
    document.querySelector('#motion-toggle').addEventListener('click', () => {
        motionPaused = !motionPaused;
        updateMotion();
    });
    motionPreference.addEventListener('change', updateMotion);
});

function updateMotion() {
    document.documentElement.dataset.motion = reduceMotion() ? 'paused' : 'active';
    updateStaticTexts();
    renderPage(currentView.page, currentView.detail, false);
}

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
        store.ready = true;
    } catch (error) {
        console.error('Fehler beim Laden der Daten', error);
    }
}

function setupNavigation() {
    document.querySelector('.skip-link').addEventListener('click', event => {
        event.preventDefault();
        document.getElementById('app-content').focus({ preventScroll: true });
    });
    document.querySelectorAll('.nav-links a[data-page]').forEach(link => {
        link.addEventListener('click', event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            navigateToPage(link.dataset.page);
        });
    });

    document.querySelector('.brand').addEventListener('click', () => navigateToPage('home'));
    document.querySelectorAll('[data-lang]').forEach(button => {
        button.addEventListener('click', () => setLanguage(button.dataset.lang));
    });

    const menuButton = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav-links');
    menuButton.addEventListener('click', () => {
        const expanded = menuButton.getAttribute('aria-expanded') === 'true';
        menuButton.setAttribute('aria-expanded', String(!expanded));
        menuButton.setAttribute('aria-label', expanded ? t('menu_open') : t('menu_close'));
        nav.classList.toggle('is-open', !expanded);
    });

    window.addEventListener('popstate', () => {
        currentLang = languageFromUrl();
        document.documentElement.lang = currentLang;
        updateStaticTexts();
        const view = parseHash();
        renderPage(view.page, view.detail, false);
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && nav.classList.contains('is-open')) {
            setActiveNavigation(currentView.page);
            menuButton.focus();
        }
    });
    document.addEventListener('click', event => {
        if (!event.target.closest('.navbar')) setActiveNavigation(currentView.page);
    });
    document.addEventListener('focusin', event => {
        if (!event.target.closest('.navbar') && nav.classList.contains('is-open')) setActiveNavigation(currentView.page);
    });
}

function parseHash() {
    const full = window.location.hash.replace(/^#/, '');
    const raw = full.split('?')[0];
    if (raw.startsWith('project/')) return { page: 'projects', detail: raw.slice(8) };
    if (raw.startsWith('people/')) return { page: 'people', detail: raw.slice(7) };
    if (raw.startsWith('methods/')) return { page: 'methods', detail: raw.slice(8) };
    if (raw.startsWith('competencies/')) return { page: 'competencies', detail: null };
    if (['home', 'about', 'projects', 'people', 'competencies', 'methods', 'teaching'].includes(raw)) return { page: raw, detail: null };
    return { page: 'home', detail: null };
}

function navigateToPage(page, detail = null) {
    const hash = detail
        ? (page === 'people' ? `#people/${detail}` : page === 'methods' ? `#methods/${detail}` : `#project/${detail}`)
        : `#${page}`;
    if (location.hash !== hash) history.pushState({}, '', hash);
    renderPage(page, detail, true);
}

function setLanguage(language) {
    if (!translations[language] || language === currentLang) return;
    currentLang = language;
    const url = new URL(location.href);
    url.searchParams.set('lang', currentLang);
    history.replaceState(history.state, '', url);
    document.documentElement.lang = currentLang;
    updateStaticTexts();
    renderPage(currentView.page, currentView.detail, false);
}

function updateStaticTexts() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        element.textContent = t(element.dataset.i18n);
    });
    document.querySelectorAll('[data-lang]').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.lang === currentLang));
    });
    document.querySelector('.navbar')?.setAttribute('aria-label', t('navigation_label'));
    document.querySelector('.brand')?.setAttribute('aria-label', t('home_label'));
    const motionButton = document.querySelector('#motion-toggle');
    if (motionButton) {
        motionButton.textContent = t(reduceMotion() ? 'motion_play' : 'motion_pause');
        motionButton.setAttribute('aria-pressed', String(reduceMotion()));
        motionButton.disabled = motionPreference.matches;
    }
}

function setActiveNavigation(page) {
    document.querySelectorAll('.nav-links a[data-page]').forEach(link => {
        link.classList.toggle('active', link.dataset.page === page);
        if (link.dataset.page === page) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
    });
    const nav = document.querySelector('.nav-links');
    const menuButton = document.querySelector('.mobile-menu-btn');
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', t('menu_open'));
}

function renderPage(pageName, detail = null, shouldScroll = true) {
    const renderId = ++pageRenderId;
    clearPageEffects();
    currentView = { page: pageName, detail };
    setActiveNavigation(pageName);
    if (!detail) document.title = 'SACEDA – Saarland Center for Digital Archaeology';

    const main = document.getElementById('app-content');
    main.innerHTML = '';
    main.className = detail ? 'project-detail-shell' : '';
    if (!store.ready) {
        main.innerHTML = `<div class="container"><h1>${t('load_error')}</h1><button class="primary-btn" type="button" id="retry-data">${t('retry')}</button></div>`;
        main.querySelector('#retry-data').addEventListener('click', async event => {
            event.currentTarget.disabled = true;
            await loadData();
            renderPage(pageName, detail, false);
        });
        return;
    }

    if (pageName === 'home') {
        renderHome(main);
    } else {
        const container = document.createElement('div');
        container.className = 'container';
        main.appendChild(container);
        if (pageName === 'about') renderAbout(container);
        else if (pageName === 'projects' && detail) renderProjectDetail(container, detail);
        else if (pageName === 'projects') renderProjectsList(container);
        else if (pageName === 'people') renderPeople(container, detail);
        else if (pageName === 'competencies') renderCompetencies(container);
        else if (pageName === 'methods') renderMethods(container, detail);
        else if (pageName === 'teaching') renderTeaching(container);
    }

    if (window.SacedaVariant && typeof window.SacedaVariant.afterRender === 'function') {
        window.SacedaVariant.afterRender(main, pageName, detail);
    }

    if (shouldScroll) {
        main.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: reduceMotion() ? 'instant' : 'smooth' });
    }
    main.querySelectorAll('a[target="_blank"]').forEach(link => link.setAttribute('rel', 'noopener noreferrer'));
    window.requestAnimationFrame(() => {
        if (!main.isConnected || renderId !== pageRenderId) return;
        initRevealAnimations();
        initDepthInteractions();
    });
}

function initAmbientLighting() {
    if (reduceMotion()) return;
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
        if (reduceMotion()) return;
        latestX = event.clientX;
        latestY = event.clientY;
        if (!frameId) frameId = requestAnimationFrame(paint);
    }, { passive: true });
}

function initDepthInteractions() {
    if (window.SACEDA_CONFIG?.tilt === false) return;
    if (reduceMotion() || !window.matchMedia('(hover: hover)').matches) return;
    const surfaces = [...document.querySelectorAll('.project-card, .lens-card, .person-card-wide, .teaching-aspect, .fact-panel, .detail-image')];
    const invalidators = [];
    const resetRects = () => invalidators.forEach(fn => fn());

    window.addEventListener('scroll', resetRects, { passive: true });
    window.addEventListener('resize', resetRects, { passive: true });
    registerCleanup(() => {
        window.removeEventListener('scroll', resetRects);
        window.removeEventListener('resize', resetRects);
    });

    surfaces.forEach(surface => {
        surface.classList.add('depth-reactive');
        let rect = null;
        let frame = null;
        let pointerX = 0;
        let pointerY = 0;
        invalidators.push(() => { rect = null; });

        const applyTilt = () => {
            frame = null;
            if (!surface.isConnected) return;
            if (!rect) rect = surface.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const x = Math.min(1, Math.max(0, (pointerX - rect.left) / rect.width));
            const y = Math.min(1, Math.max(0, (pointerY - rect.top) / rect.height));
            surface.style.setProperty('--light-x', `${x * 100}%`);
            surface.style.setProperty('--light-y', `${y * 100}%`);
            surface.style.setProperty('--tilt-x', `${(x - .5) * 6}deg`);
            surface.style.setProperty('--tilt-y', `${(.5 - y) * 5}deg`);
            surface.style.transform = `perspective(1050px) translateY(-8px) rotateX(${(.5 - y) * 5}deg) rotateY(${(x - .5) * 6}deg)`;
        };

        const onEnter = () => {
            surface.style.removeProperty('transition-delay');
            surface.classList.add('is-tilting');
            rect = surface.getBoundingClientRect();
        };
        const onMove = event => {
            pointerX = event.clientX;
            pointerY = event.clientY;
            if (!frame) frame = requestAnimationFrame(applyTilt);
        };
        const onLeave = () => {
            if (frame) {
                cancelAnimationFrame(frame);
                frame = null;
            }
            rect = null;
            surface.classList.remove('is-tilting');
            surface.style.setProperty('--light-x', '50%');
            surface.style.setProperty('--light-y', '50%');
            surface.style.setProperty('--tilt-x', '0deg');
            surface.style.setProperty('--tilt-y', '0deg');
            surface.style.removeProperty('transform');
        };
        surface.addEventListener('pointerenter', onEnter, { passive: true });
        surface.addEventListener('pointermove', onMove, { passive: true });
        surface.addEventListener('pointerleave', onLeave, { passive: true });
        registerCleanup(() => {
            if (frame) cancelAnimationFrame(frame);
            surface.removeEventListener('pointerenter', onEnter);
            surface.removeEventListener('pointermove', onMove);
            surface.removeEventListener('pointerleave', onLeave);
        });
    });
}

function initRevealAnimations() {
    const items = [...document.querySelectorAll('.reveal')];
    if (!items.length) return;
    if (!('IntersectionObserver' in window) || reduceMotion()) {
        items.forEach(item => item.classList.add('is-visible'));
        return;
    }
    const timers = new Set();
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                target.classList.add('is-visible');
                target.classList.remove('is-pending');
                observer.unobserve(target);
                const delayMs = Number(target.dataset.revealDelay || 0);
                const timer = window.setTimeout(() => {
                    timers.delete(timer);
                    if (target.isConnected) target.style.removeProperty('transition-delay');
                }, delayMs + 950);
                timers.add(timer);
            }
        });
    }, { threshold: .03, rootMargin: '0px 0px 40px 0px' });
    items.forEach((item, index) => {
        if (!item.classList.contains('is-visible')) item.classList.add('is-pending');
        const delayMs = Math.min(index % 4, 3) * 70;
        item.dataset.revealDelay = String(delayMs);
        item.style.transitionDelay = `${delayMs}ms`;
        observer.observe(item);
    });
    registerCleanup(() => {
        observer.disconnect();
        timers.forEach(clearTimeout);
    });
}

function bindPageLinks(root = document) {
    root.querySelectorAll('[data-page-link]').forEach(link => {
        link.addEventListener('click', event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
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

// renderHome: siehe pages.js

function initHeroAnimation() {
    const canvas = document.getElementById('hero-canvas');
    const section = canvas?.closest('.hero-section');
    if (!canvas || !section) return;
    if (window.SACEDA_CONFIG?.heroCanvas === false) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    const rootStyle = getComputedStyle(document.documentElement);
    const fxVar = (name, fallback) => (rootStyle.getPropertyValue(name).trim() || fallback);
    const fx = {
        line: fxVar('--fx-line', '127, 166, 182'),
        pulse: fxVar('--fx-pulse', '159, 201, 214'),
        streak: fxVar('--fx-streak', '127, 166, 182'),
        hub: fxVar('--fx-hub', '159, 201, 214'),
        glow: fxVar('--fx-glow', '127, 166, 182'),
        hubFill: fxVar('--fx-hub-fill', '159, 201, 214'),
        dot: fxVar('--fx-dot', '127, 166, 182')
    };
    const reducedMotion = reduceMotion();
    let inViewport = true;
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
        frameId = null;
        if (document.hidden || !inViewport) return;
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
                context.strokeStyle = `rgba(${fx.line}, ${visibility * (.19 + pulse * .22)})`;
                context.lineWidth = .55 + Math.min(current.depth, other.depth) * .8;
                context.stroke();

                if ((index * 11 + otherIndex) % 43 === 0 && visibility > .055) {
                    const travel = (time / 2400 + (index + otherIndex) / projected.length) % 1;
                    const pulseX = current.x + (other.x - current.x) * travel;
                    const pulseY = current.y + (other.y - current.y) * travel;
                    context.beginPath();
                    context.arc(pulseX, pulseY, 1.25 + visibility * 2, 0, Math.PI * 2);
                    context.fillStyle = `rgba(${fx.pulse}, ${Math.min(.9, visibility * 4)})`;
                    context.fill();
                }
            }
        });

        projected.forEach(({ point, depth, x, y, radius, alpha }) => {
            if (depth > .58) {
                context.beginPath();
                context.moveTo(x, y);
                context.lineTo(x + (x - vanishX) * (.012 + depth * .012), y + (y - vanishY) * (.012 + depth * .012));
                context.strokeStyle = `rgba(${fx.streak}, ${(depth - .58) * .38})`;
                context.lineWidth = Math.max(.5, radius * .42);
                context.stroke();
            }

            const glow = .68 + Math.sin(time / 760 + point.phase) * .24;
            if (point.hub) {
                context.beginPath();
                context.arc(x, y, radius * 3.1 + Math.sin(time / 900 + point.phase) * 1.4, 0, Math.PI * 2);
                context.strokeStyle = `rgba(${fx.hub}, ${alpha * .26})`;
                context.lineWidth = .8;
                context.stroke();
                context.shadowColor = `rgba(${fx.hub}, .75)`;
                context.shadowBlur = 15 + depth * 16;
            } else {
                context.shadowBlur = depth > .55 ? 7 : 0;
                context.shadowColor = `rgba(${fx.glow}, .65)`;
            }
            context.beginPath();
            context.arc(x, y, Math.max(.55, radius), 0, Math.PI * 2);
            context.fillStyle = point.hub
                ? `rgba(${fx.hubFill}, ${Math.min(1, alpha * glow + .12)})`
                : `rgba(${fx.dot}, ${alpha * (.62 + glow * .3)})`;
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
    function onResize() { resize(); resume(); }
    window.addEventListener('resize', onResize);
    const resume = () => {
        if (frameId) cancelAnimationFrame(frameId);
        frameId = null;
        lastTime = 0;
        if (!document.hidden && inViewport) draw(performance.now());
    };
    const visibilityObserver = new IntersectionObserver(entries => {
        inViewport = entries[0].isIntersecting;
        resume();
    });
    visibilityObserver.observe(section);
    document.addEventListener('visibilitychange', resume);
    draw(0);
    registerCleanup(() => {
        if (frameId) cancelAnimationFrame(frameId);
        section.removeEventListener('pointermove', onPointerMove);
        section.removeEventListener('pointerleave', onPointerLeave);
        window.removeEventListener('resize', onResize);
        visibilityObserver.disconnect();
        document.removeEventListener('visibilitychange', resume);
    });
}

function humanizeMethod(method) {
    const known = {
        DataAcquisition: { de: 'Datenerfassung', en: 'Data acquisition', fr: 'Acquisition de données' },
        SpatialDataAcquisition: { de: 'Räumliche Datenerfassung', en: 'Spatial data acquisition', fr: 'Acquisition de données spatiales' },
        ObjectAndMaterial: { de: 'Objekt & Material', en: 'Object & material', fr: 'Objets et matériaux' },
        MaterialAnalysis: { de: 'Materialanalyse', en: 'Material analysis', fr: 'Analyse des matériaux' },
        ComputationalArchaeology: { de: 'Computational Archaeology', en: 'Computational archaeology', fr: 'Archéologie computationnelle' },
        SpatialAnalysisGIS: { de: 'Raumanalyse & GIS', en: 'Spatial analysis & GIS', fr: 'Analyse spatiale et SIG' },
        GeophysicalSurvey: { de: 'Geophysik', en: 'Geophysical survey', fr: 'Prospection géophysique' },
        RemoteSensingAndAerialPhotogrammetry: { de: 'Fernerkundung & Photogrammetrie', en: 'Remote sensing & photogrammetry', fr: 'Télédétection et photogrammétrie' },
        '3DDigitizationObject': { de: '3D-Digitalisierung', en: '3D digitisation', fr: 'Numérisation 3D' },
        '3DReconstructionAndVisualization': { de: '3D-Rekonstruktion', en: '3D reconstruction', fr: 'Restitution 3D' },
        ArtificialIntelligenceAI: { de: 'Künstliche Intelligenz', en: 'Artificial intelligence', fr: 'Intelligence artificielle' },
        NetworkAnalysisSNA: { de: 'Netzwerkanalyse', en: 'Network analysis', fr: 'Analyse de réseaux' },
        DatabasesAndRepositories: { de: 'Datenbanken', en: 'Databases', fr: 'Bases de données' },
        DataModellingAndOntologies: { de: 'Datenmodellierung', en: 'Data modelling', fr: 'Modélisation des données' },
        VisualizationAndCommunication: { de: 'Visualisierung', en: 'Visualisation', fr: 'Visualisation' },
        DigitalCartographyAndWebGIS: { de: 'Digitale Kartographie', en: 'Digital cartography', fr: 'Cartographie numérique' },
        ResearchDataManagementRDM: { de: 'Forschungsdatenmanagement', en: 'Research data management', fr: 'Gestion des données de recherche' },
        MotionCapture: { de: 'Motion Capture', en: 'Motion capture', fr: 'Capture de mouvement' },
        ImmersiveTechnologiesVRAR: { de: 'Immersive Technologien (VR/AR)', en: 'Immersive technologies (VR/AR)', fr: 'Technologies immersives (VR/AR)' },
        Monitoring: { de: 'Monitoring', en: 'Monitoring', fr: 'Suivi' },
        TheoryAndReflection: { de: 'Theorie & Reflexion', en: 'Theory & reflection', fr: 'Théorie et réflexion' },
        MethodologicalReflection: { de: 'Methodenreflexion', en: 'Methodological reflection', fr: 'Réflexion méthodologique' },
        '3DAnnotation': { de: '3D-Annotation', en: '3D annotation', fr: 'Annotation 3D' },
        TerrestrialSurveyAnd3DScanning: { de: 'Terrestrische Vermessung & 3D-Scanning', en: 'Terrestrial survey & 3D scanning', fr: 'Levé terrestre et numérisation 3D' },
        VisibilityAndPathAnalysis: { de: 'Sichtbarkeit & Wege', en: 'Visibility & path analysis', fr: 'Visibilité et chemins' },
        ProximityAndDensityAnalysis: { de: 'Nähe & Dichte', en: 'Proximity & density analysis', fr: 'Proximité et densité' },
        QuantitativeAnalysisAndStatistics: { de: 'Quantitative Analyse & Statistik', en: 'Quantitative analysis & statistics', fr: 'Analyse quantitative et statistiques' },
        ScienceCommunicationAndPublicOutreach: { de: 'Wissenschaftskommunikation', en: 'Science communication', fr: 'Communication scientifique' },
        ImagingTechniques2D25D: { de: 'Bildgebende Verfahren (2D/2.5D)', en: 'Imaging techniques (2D/2.5D)', fr: 'Techniques d’imagerie (2D/2.5D)' },
        BayesianModelling: { de: 'Bayesian Modelling', en: 'Bayesian modelling', fr: 'Modélisation bayésienne' },
        PredictiveModelling: { de: 'Predictive Modelling', en: 'Predictive modelling', fr: 'Modélisation prédictive' }
    };
    if (known[method]) return known[method][currentLang] || known[method].en;
    return String(method)
        .replace(/([a-z])([A-Z0-9])/g, '$1 $2')
        .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')
        .replace(/And/g, '&')
        .trim();
}

function localizeCompetenceLabel(label) {
    if (currentLang === 'en') return label;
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
        'Building Archaeology': 'Bauforschung',
        'Image & Object Science': 'Bild- & Objektwissenschaft',
        'Databases & Repositories': 'Datenbanken & Repositorien',
        'Data Modelling & Ontologies': 'Datenmodellierung & Ontologien',
        '3D Digitization (Object)': '3D-Digitalisierung (Objekt)',
        'Imaging Techniques (2D/2.5D)': 'Bildgebende Verfahren (2D/2.5D)',
        'Material Analysis': 'Materialanalyse',
        'Motion Capture': 'Motion Capture',
        'Geophysical Survey': 'Geophysikalische Prospektion',
        'Remote Sensing & Aerial Photogrammetry': 'Fernerkundung & Photogrammetrie',
        'Terrestrial Survey & 3D Scanning': 'Terrestrische Vermessung & 3D-Scanning',
        'Artificial Intelligence (AI)': 'Künstliche Intelligenz (KI)',
        'Computer Simulations': 'Computersimulationen',
        'Agent-Based Modelling (ABM)': 'Agentenbasierte Modellierung (ABM)',
        'Network Analysis (SNA)': 'Netzwerkanalyse (SNA)',
        'Quantitative Analysis & Statistics': 'Quantitative Analyse & Statistik',
        'Bayesian Modelling': 'Bayesian Modelling',
        'Predictive Modelling & Machine Learning': 'Predictive Modelling & Machine Learning',
        'Proximity & Density Analysis': 'Nähe- & Dichteanalyse',
        'Visibility & Path Analysis': 'Sichtbarkeits- & Wegeanalyse',
        'Digital Cartography & WebGIS': 'Digitale Kartographie & WebGIS',
        'Immersive Technologies (VR/AR)': 'Immersive Technologien (VR/AR)',
        'Science Communication & Public Outreach': 'Wissenschaftskommunikation & Public Outreach',
        'Theory & Reflection': 'Theorie & Reflexion',
        'Theory of Digital Archaeology': 'Theorie der Digitalen Archäologie',
        '3D Annotation': '3D-Annotation',
        'Monitoring': 'Monitoring'
    };
    const frenchLabels = {
        'Visualization & Communication': 'Visualisation et médiation',
        'Spatial Data Acquisition': 'Acquisition de données spatiales',
        'Object & Material Data Acquisition': 'Acquisition de données sur les objets et les matériaux',
        'Research Data Management (RDM)': 'Gestion des données de recherche',
        '3D Modelling & Reconstruction': 'Modélisation et restitution 3D',
        'Methodological Reflection': 'Réflexion méthodologique',
        'Other Acquisition Methods': 'Autres méthodes d’acquisition',
        'Computational Archaeology (Analysis)': 'Archéologie computationnelle (analyse)',
        'Data Management & Modelling': 'Gestion et modélisation des données',
        'Spatial Analysis (GIS)': 'Analyse spatiale (SIG)',
        'Data Acquisition': 'Acquisition de données',
        'Cultural Heritage Studies': 'Études du patrimoine culturel',
        'Landscape Archaeology': 'Archéologie du paysage',
        'Building Archaeology': 'Archéologie du bâti',
        'Databases & Repositories': 'Bases de données et référentiels',
        'Data Modelling & Ontologies': 'Modélisation des données et ontologies',
        'Image & Object Science': 'Science de l’image et des objets',
        'Theory & Reflection': 'Théorie et réflexion',
        'Theory of Digital Archaeology': 'Théorie de l’archéologie numérique',
        'Network Analysis (SNA)': 'Analyse de réseaux (SNA)',
        'Quantitative Analysis & Statistics': 'Analyse quantitative et statistiques',
        'Computer Simulations': 'Simulations informatiques',
        'Agent-Based Modelling (ABM)': 'Modélisation multi-agents (ABM)',
        'Bayesian Modelling': 'Modélisation bayésienne',
        'Predictive Modelling & Machine Learning': 'Modélisation prédictive et apprentissage automatique',
        'Artificial Intelligence (AI)': 'Intelligence artificielle (IA)',
        'Immersive Technologies (VR/AR)': 'Technologies immersives (VR/AR)',
        '3D Digitization (Object)': 'Numérisation 3D (objet)',
        'Imaging Techniques (2D/2.5D)': 'Techniques d’imagerie (2D/2.5D)',
        'Terrestrial Survey & 3D Scanning': 'Levé terrestre et numérisation 3D',
        'Remote Sensing & Aerial Photogrammetry': 'Télédétection et photogrammétrie aérienne',
        'Geophysical Survey': 'Prospection géophysique',
        'Digital Cartography & WebGIS': 'Cartographie numérique et WebSIG',
        'Visibility & Path Analysis': 'Analyse de visibilité et de chemins',
        'Proximity & Density Analysis': 'Analyse de proximité et de densité',
        'Science Communication & Public Outreach': 'Communication scientifique et médiation',
        'Material Analysis': 'Analyse des matériaux',
        'Motion Capture': 'Capture de mouvement',
        'Monitoring': 'Suivi',
        '3D Annotation': 'Annotation 3D',
        '3D annotation': 'Annotation 3D'
    };
    return (currentLang === 'fr' ? frenchLabels : labels)[label] || label;
}

function localizeInstitution(label) {
    if (currentLang !== 'fr') return label;
    const labels = {
        'UdS | Klassische Archäologie': 'UdS | Archéologie classique',
        'Landesdenkmalamt Saarland und Partner:innen': 'Landesdenkmalamt Saarland et partenaires'
    };
    return labels[label] || label;
}

function projectDisplayMethods(project) {
    const generic = new Set(['DataAcquisition', 'ComputationalArchaeology', 'DataManagementAndModelling', 'DatabasesAndRepositories']);
    const methods = (project.methods || []).filter(method => !generic.has(method));
    return (methods.length ? methods : project.methods || []).slice(0, 2);
}

function projectImage(project, index = 0) {
    return (window.sacedaAssets || []).find(path => path.startsWith(`images/projects/${project.id}/${project.id}_${index + 1}.`)) || null;
}

function projectGalleryImages(project) {
    return (window.sacedaAssets || [])
        .filter(path => path.startsWith(`images/projects/${project.id}/${project.id}_`) && !path.includes('_card.'))
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

function projectCardImage(project) {
    const path = `images/projects/${project.id}/${project.id}_card.webp`;
    return window.sacedaAssets?.includes(path) ? path : projectImage(project);
}

function personUrl(name, candidate) {
    return [candidate, store.links[name]].find(url => {
        try { const parsed = new URL(url); return ['https:', 'http:'].includes(parsed.protocol) && !parsed.pathname.includes('...'); }
        catch { return false; }
    });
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
        { id: 'material', label: t('filter_material'), test: value => /material|object/i.test(value) },
        { id: 'communication', label: t('filter_communication'), test: value => /visualization|communication|theory|reflection/i.test(value) }
    ];
}

function projectInstitutions(project) {
    if (Array.isArray(project.institutions) && project.institutions.length) return project.institutions;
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

// renderProjectsList: siehe pages.js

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
    const galleryImages = projectGalleryImages(project);
    const galleryCaptions = project.imageCaptions?.[currentLang] || project.imageCaptions?.en || project.imageCaptions?.de || [];

    const teamLink = member => {
        const name = typeof member === 'string' ? member : member.name;
        const url = personUrl(name, typeof member === 'object' ? member.url : null);
        return url ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(name)}</a>` : escapeHtml(name);
    };
    const associatedNames = associatedPersonNames();
    const primaryTeam = team.filter(member => !associatedNames.has(typeof member === 'string' ? member : member.name));
    const associatedTeam = team.filter(member => associatedNames.has(typeof member === 'string' ? member : member.name));
    const teamLinks = team.length
        ? `${primaryTeam.map(teamLink).join(', ')}${associatedTeam.length ? `<span class="team-associated-label">${t('team_associated')}</span> ${associatedTeam.map(teamLink).join(', ')}` : ''}`
        : '';
    container.innerHTML = `
        <button type="button" class="back-btn reveal" id="detail-back">← ${t('detail_back')}</button>
        <article class="project-detail-hero${projectImage(project) ? '' : ' project-media-abstract'}">
            ${projectImage(project) ? `<img src="${escapeHtml(projectImage(project))}" alt="" data-image-fallback fetchpriority="high" decoding="async">` : '<span class="project-topography" aria-hidden="true"></span>'}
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
                    <figure class="detail-figure">
                        <div class="detail-image">
                            <img src="${escapeHtml(image)}" alt="${escapeHtml(title)} – ${index + 1}" loading="lazy" data-image-fallback>
                            <div class="image-fallback">${t('photo_missing')}</div>
                        </div>
                        ${galleryCaptions[index] ? `<figcaption>${escapeHtml(galleryCaptions[index])}</figcaption>` : ''}
                    </figure>`).join('')}</div>` : ''}
                ${publications.length ? `<div class="publications-panel">
                    <h2>${t('detail_pubs')}</h2>
                    <ul>${publications.map(publication => `<li>${publication}</li>`).join('')}</ul>
                </div>` : ''}
            </section>
            <aside class="detail-sidebar reveal">
                ${teamLinks ? `<section class="fact-panel"><h2>${t('detail_team')}</h2><div class="team-links">${teamLinks}</div></section>` : ''}
                ${methods.length ? `<section class="fact-panel"><h2>${t('detail_methods')}</h2><div class="method-tags">${methods.map(method => `<span class="method-tag">${escapeHtml(humanizeMethod(method))}</span>`).join('')}</div></section>` : ''}
                ${partners ? `<section class="fact-panel"><h2>${t('detail_partners')}</h2><p>${partners}</p></section>` : ''}
            </aside>
        </div>`;

    document.title = `${title} – SACEDA`;
    document.getElementById('detail-back').addEventListener('click', () => navigateToPage('projects'));
    bindImageFallbacks(container);
}

function buildMethodHierarchy() {
    const nodes = store.network?.nodes || [];
    const edges = store.network?.edges || [];
    const methodIds = new Set(nodes.filter(node => node.attributes.role === 'Method').map(node => node.key));
    const parents = new Map();
    const children = new Map();
    edges.forEach(edge => {
        const rel = edge.attributes?.relation && edge.attributes.relation !== 'null'
            ? edge.attributes.relation
            : edge.attributes?.label;
        if (rel !== 'has_subcategory') return;
        if (!methodIds.has(edge.source) || !methodIds.has(edge.target)) return;
        if (!children.has(edge.source)) children.set(edge.source, []);
        children.get(edge.source).push(edge.target);
        if (!parents.has(edge.target)) parents.set(edge.target, []);
        parents.get(edge.target).push(edge.source);
    });
    const collect = (startKey, map) => {
        const result = new Set();
        const stack = [...(map.get(startKey) || [])];
        while (stack.length) {
            const current = stack.pop();
            if (result.has(current)) continue;
            result.add(current);
            (map.get(current) || []).forEach(next => stack.push(next));
        }
        return result;
    };
    return {
        ancestorsOf: key => collect(key, parents),
        descendantsOf: key => collect(key, children)
    };
}

function personCompetencies(person) {
    if (!store.network) return [];
    const nodes = store.network.nodes;
    const edges = store.network.edges;
    const nodeById = new Map(nodes.map(node => [node.key, node]));
    const { ancestorsOf } = buildMethodHierarchy();
    const excluded = excludedCompetenciesByPerson[person.attributes.label];
    const isAllowed = node => node?.attributes.role === 'Method' && !(excluded?.has(node.attributes.label));

    const projectNodeIds = new Set();
    edges.forEach(edge => {
        const otherKey = edge.source === person.key ? edge.target : edge.target === person.key ? edge.source : null;
        const other = otherKey ? nodeById.get(otherKey) : null;
        if (other?.attributes.role === 'Project') projectNodeIds.add(other.key);
    });

    const scores = new Map();
    const directKeys = new Set();
    const addScore = (key, weight) => scores.set(key, (scores.get(key) || 0) + weight);

    projectNodeIds.forEach(projectId => {
        const projectMethods = new Set();
        edges.forEach(edge => {
            const otherKey = edge.source === projectId ? edge.target : edge.target === projectId ? edge.source : null;
            const other = otherKey ? nodeById.get(otherKey) : null;
            if (other?.attributes.role !== 'Method') return;
            projectMethods.add(other.key);
            ancestorsOf(other.key).forEach(ancestorKey => projectMethods.add(ancestorKey));
        });
        projectMethods.forEach(methodKey => {
            if (isAllowed(nodeById.get(methodKey))) addScore(methodKey, 1);
        });
    });

    edges.forEach(edge => {
        const otherKey = edge.source === person.key ? edge.target : edge.target === person.key ? edge.source : null;
        const other = otherKey ? nodeById.get(otherKey) : null;
        if (!isAllowed(other)) return;
        directKeys.add(other.key);
        addScore(other.key, 2);
        ancestorsOf(other.key).forEach(ancestorKey => {
            if (isAllowed(nodeById.get(ancestorKey))) addScore(ancestorKey, 1);
        });
    });

    const preferred = preferredCompetencyOrder[person.attributes.label];
    const rankBucket = node => {
        const rank = Number(node.attributes.rang);
        return rank === 2 ? 0 : rank === 3 ? 1 : 2;
    };

    return [...scores.keys()]
        .map(key => nodeById.get(key))
        .filter(Boolean)
        .sort((a, b) => {
            if (preferred) {
                const aIndex = preferred.indexOf(a.attributes.label);
                const bIndex = preferred.indexOf(b.attributes.label);
                if (aIndex !== -1 || bIndex !== -1) {
                    return (aIndex === -1 ? 99 : aIndex) - (bIndex === -1 ? 99 : bIndex);
                }
            }
            return rankBucket(a) - rankBucket(b)
                || (scores.get(b.key) || 0) - (scores.get(a.key) || 0)
                || (directKeys.has(b.key) ? 1 : 0) - (directKeys.has(a.key) ? 1 : 0)
                || localizeCompetenceLabel(a.attributes.label).localeCompare(localizeCompetenceLabel(b.attributes.label), currentLang);
        })
        .filter((node, index, list) => list.findIndex(item => item.attributes.label === node.attributes.label) === index)
        .slice(0, 3)
        .map(node => localizeCompetenceLabel(node.attributes.label));
}

const associatedInstitutionName = 'Landesdenkmalamt Saarland und Partner:innen';
const ldaCorePersonNames = new Set(['Simon Matzerath', 'Steve Bödecker']);
const leadPersonNames = new Set(['Sabine Hornung', 'Katharina Meinecke', 'Simon Matzerath', 'Steve Bödecker']);

function associatedPersonNames() {
    const nodes = store.network?.nodes || [];
    const edges = store.network?.edges || [];
    const nodeById = new Map(nodes.map(node => [node.key, node]));
    const institutionIds = new Set(nodes.filter(node => node.attributes.role === 'Institution').map(node => node.key));
    const ldaNode = nodes.find(node => node.attributes.role === 'Institution' && node.attributes.label === associatedInstitutionName);
    const result = new Set();

    edges.forEach(edge => {
        const rel = edge.attributes?.relation && edge.attributes.relation !== 'null'
            ? edge.attributes.relation
            : edge.attributes?.label;
        if (ldaNode && (edge.source === ldaNode.key || edge.target === ldaNode.key)) {
            const otherKey = edge.source === ldaNode.key ? edge.target : edge.source;
            const person = nodeById.get(otherKey);
            if (person?.attributes.role === 'Person' && !ldaCorePersonNames.has(person.attributes.label)) {
                result.add(person.attributes.label);
            }
        }
        if (rel === 'associated_with') {
            const person = nodeById.get(edge.source)?.attributes.role === 'Person'
                ? nodeById.get(edge.source)
                : nodeById.get(edge.target)?.attributes.role === 'Person'
                    ? nodeById.get(edge.target)
                    : null;
            const otherKey = person && (edge.source === person.key ? edge.target : edge.source);
            if (person && institutionIds.has(otherKey)) result.add(person.attributes.label);
        }
    });
    return result;
}
const preferredCompetencyOrder = {
    'Helen Tepper': ['Computational Archaeology (Analysis)', 'Databases & Repositories', 'Data Acquisition']
};
const excludedCompetenciesByPerson = {
    'Sabine Hornung': new Set(['Network Analysis (SNA)'])
};

// renderPeople: siehe pages.js

const competenceDefinitions = [
    {
        id: 'immersive', icon: '◌', networkLabels: ['Immersive Technologies (VR/AR)'],
        title: { de: 'Immersive Technologien (AR/VR)', en: 'Immersive Technologies (AR/VR)', fr: 'Technologies immersives (AR/VR)' },
        text: {
            de: 'Immersive Technologien wie Augmented Reality (AR) und Virtual Reality (VR) ermöglichen es, archäologische Orte und Objekte digital zu erleben. Sie helfen dabei, vergangene Räume, Bauwerke oder Nutzungsszenarien anschaulich zu rekonstruieren. So unterstützen sie sowohl Forschung als auch Vermittlung archäologischer Inhalte.',
            en: 'Immersive technologies such as Augmented Reality (AR) and Virtual Reality (VR) allow users to experience archaeological sites and objects digitally. They make it possible to visualize past spaces, buildings, or activities in an intuitive way. This supports both archaeological research and public engagement.',
            fr: 'Les technologies immersives, comme la réalité augmentée (AR) et la réalité virtuelle (VR), permettent d’expérimenter numériquement des sites et des objets archéologiques. Elles aident à restituer de manière claire des espaces, des bâtiments ou des usages anciens. Elles soutiennent ainsi aussi bien la recherche que la médiation des contenus archéologiques.'
        }
    },
    {
        id: '3d', icon: '◇', networkLabels: ['3D Modelling & Reconstruction', '3D Annotation', 'Motion Capture'],
        title: { de: '3D-Rekonstruktion / Modellierung', en: '3D Reconstruction / Modelling', fr: 'Restitution / modélisation 3D' },
        text: {
            de: '3D-Rekonstruktion und -Modellierung werden genutzt, um archäologische Funde, Befunde oder ganze Landschaften digital nachzubilden. Sie basieren auf Messdaten, Fotos oder Grabungsdokumentationen und machen komplexe Strukturen besser verständlich. Dadurch können Hypothesen überprüft und Ergebnisse anschaulich präsentiert werden.',
            en: '3D reconstruction and modeling are used to digitally recreate archaeological objects, features, or entire landscapes. They are based on measurement data, photographs, or excavation records and help to better understand complex structures. This allows researchers to test hypotheses and present results clearly.',
            fr: 'La restitution et la modélisation 3D servent à reproduire numériquement des objets, des structures ou des paysages archéologiques. Elles reposent sur des données de mesure, des photographies ou des documents de fouille et rendent compréhensibles des structures complexes. Elles permettent ainsi de tester des hypothèses et de présenter les résultats de manière claire.'
        }
    },
    {
        id: 'rdm', icon: '▤', networkLabels: ['Research Data Management (RDM)', 'Databases & Repositories', 'Data Modelling & Ontologies'],
        title: { de: 'Digitales Forschungsdatenmanagement (FDM)', en: 'Digital Research Data Management (RDM)', fr: 'Gestion numérique des données de recherche (GDR)' },
        text: {
            de: 'Digitales Forschungsdatenmanagement (FDM) befasst sich mit dem strukturierten Umgang mit digitalen Daten in der archäologischen Forschung. Dazu gehören das Speichern, Dokumentieren, Sichern und langfristige Zugänglichmachen von Forschungsdaten. Gutes FDM sorgt dafür, dass Daten nachvollziehbar, nachnutzbar und dauerhaft verfügbar bleiben.',
            en: 'Digital Research Data Management (RDM) focuses on the structured handling of digital data in archaeological research. This includes storing, documenting, preserving, and providing long-term access to research data. Good RDM ensures that data remain transparent, reusable, and sustainably available.',
            fr: 'La gestion numérique des données de recherche (GDR) concerne le traitement structuré des données numériques en archéologie. Elle comprend le stockage, la documentation, la sauvegarde et l’accès à long terme aux données de recherche. Une bonne GDR garantit que les données restent compréhensibles, réutilisables et durablement disponibles.'
        }
    },
    {
        id: 'object-material', icon: '◫', networkLabels: ['Object & Material Data Acquisition'],
        title: { de: 'Objekt- und Materialdatenerfassung', en: 'Object and Material Data Acquisition', fr: 'Acquisition de données sur les objets et les matériaux' },
        text: {
            de: 'Die digitale Erfassung von Objekten und Materialien umfasst Verfahren wie 3D-Digitalisierung und bildgebende Dokumentationstechniken. Sie ermöglicht eine detailgetreue Aufnahme archäologischer Funde und schafft die Grundlage für weiterführende Analysen und langfristige Archivierung. Gleichzeitig erlauben die digitalen Ergebnisse eine ortsunabhängige Nachnutzung und den institutionsübergreifenden Austausch.',
            en: 'Digital object and material data acquisition encompasses methods such as 3D digitization and imaging techniques. It enables detailed recording of archaeological finds and provides the foundation for further analysis and long-term archiving. At the same time, the digital results allow for location-independent reuse and cross-institutional exchange.',
            fr: 'L’acquisition numérique de données sur les objets et les matériaux comprend des procédés comme la numérisation 3D et les techniques d’imagerie documentaire. Elle permet un enregistrement fidèle des objets archéologiques et constitue la base d’analyses approfondies et d’un archivage à long terme. Les résultats numériques permettent en même temps une réutilisation indépendante du lieu et un échange entre institutions.'
        }
    },
    {
        id: 'ai', icon: '✦', networkLabels: ['Artificial Intelligence (AI)', 'Predictive Modelling & Machine Learning'],
        title: { de: 'Künstliche Intelligenz (KI) und Machine Learning', en: 'Artificial Intelligence (AI) and Machine Learning (ML)', fr: 'Intelligence artificielle (IA) et apprentissage automatique' },
        text: {
            de: 'Künstliche Intelligenz und maschinelles Lernen ermöglichen die automatisierte Analyse großer archäologischer Datenbestände. Sie unterstützen etwa die Erkennung von Mustern, die Klassifikation von Funden oder die Auswertung räumlicher Daten. Dadurch lassen sich Zusammenhänge aufdecken, die mit herkömmlichen Methoden nur schwer erkennbar wären.',
            en: 'Artificial Intelligence and Machine Learning enable the automated analysis of large archaeological datasets. They support tasks such as pattern recognition, artifact classification, or spatial data analysis. This makes it possible to uncover connections that would be difficult to detect using conventional methods.',
            fr: 'L’intelligence artificielle et l’apprentissage automatique permettent l’analyse automatisée de grands corpus de données archéologiques. Ils soutiennent par exemple la reconnaissance de motifs, la classification d’objets ou l’analyse de données spatiales. Ils révèlent ainsi des relations difficiles à détecter avec les méthodes conventionnelles.'
        }
    },
    {
        id: 'theory', icon: '◐', networkLabels: ['Theory & Reflection', 'Methodological Reflection', 'Theory of Digital Archaeology'],
        title: { de: 'Theorie und Reflexion', en: 'Theory and Reflection', fr: 'Théorie et réflexion' },
        text: {
            de: 'Die kritische Methodenreflexion setzt sich damit auseinander, wie digitale Technologien die archäologische Arbeit verändern und archäologische Erkenntnisprozesse prägen. Dabei gilt es zu hinterfragen, welche sozialen, ethischen, kulturellen und wissenschaftspolitischen Aspekte bei deren Anwendung und Entwicklung zu berücksichtigen sind und welche theoretischen Rahmungen für ihren Einsatz benötigt werden.',
            en: 'Critical methodological reflection discusses how digital technologies are transforming archaeological work and how they shape archaeological knowledge production. In doing so, it is important to examine which social, ethical, and cultural aspects, as well as issues related to science policy, need to be taken into account in their application and development and to reflect on theoretical frameworks required for their use.',
            fr: 'La réflexion méthodologique critique examine la manière dont les technologies numériques transforment le travail archéologique et façonnent les processus de connaissance. Elle interroge les aspects sociaux, éthiques, culturels et de politique scientifique à prendre en compte dans leur application et leur développement, ainsi que les cadres théoriques nécessaires à leur usage.'
        }
    },
    {
        id: 'spatial-data', icon: '⌖', networkLabels: ['Spatial Data Acquisition', 'Geophysical Survey', 'Remote Sensing & Aerial Photogrammetry', 'Terrestrial Survey & 3D Scanning'],
        title: { de: 'Räumliche Datenerfassung', en: 'Spatial Data Acquisition', fr: 'Acquisition de données spatiales' },
        text: {
            de: 'In der landschaftsarchäologischen Forschung spielt die Gewinnung und Verarbeitung raumbezogener Daten eine zentrale Rolle. Remote Sensing, etwa LiDAR-Scans oder digitale Luftbilder, kann die Entwicklung ganzer Kulturlandschaften widerspiegeln. Mit geophysikalischen Prospektionsverfahren wie Geomagnetik, Georadar, Geoelektrik und der Einmessung von Einzelfunden lassen sich zudem Einblicke in Fundstellen gewinnen, die obertägig nicht mehr erhalten sind.',
            en: 'In landscape archaeology, the collection and processing of spatial data play a key role. Remote sensing, such as LiDAR scans or digital aerial photography, can reflect the development of entire cultural landscapes. Geophysical and archaeological survey methods including magnetometry, ground-penetrating radar, electrical resistivity, and single-find recording also provide insights into sites that are no longer visible above ground.',
            fr: 'Dans la recherche en archéologie du paysage, la collecte et le traitement de données spatiales jouent un rôle central. La télédétection, comme les relevés LiDAR ou les photographies aériennes numériques, peut refléter l’évolution de paysages culturels entiers. Les méthodes de prospection géophysique (magnétométrie, géoradar, géoélectrique) et le relevé d’objets isolés donnent en outre accès à des sites qui ne sont plus conservés en surface.'
        }
    },
    {
        id: 'gis', icon: '▦', networkLabels: ['Spatial Analysis (GIS)', 'Visibility & Path Analysis', 'Proximity & Density Analysis', 'Digital Cartography & WebGIS'],
        title: { de: 'Räumliche Analyse (GIS)', en: 'Spatial Analysis (GIS)', fr: 'Analyse spatiale (SIG)' },
        text: {
            de: 'Geographische Informationssysteme ermöglichen das Verschneiden unterschiedlicher Arten von raumbezogenen Daten, etwa zu archäologischen Fundstellen, Naturraum, Infrastruktur oder Erosion. Über den Aufbau größerer Datensätze ist eine Analyse ganzer Kulturlandschaften möglich. Vergleiche von Lageparametern, Sichtfeldanalysen, das Modellieren territorialer Gliederungen beziehungsweise Wirtschaftsmuster oder Predictive Modelling sind nur einige der archäologisch relevanten Analysemethoden.',
            en: 'Geographic Information Systems (GIS) enable the blending of different types of spatial data, for example on archaeological sites, natural environment, infrastructure, or erosion. By compiling larger datasets, it is possible to analyse entire cultural landscapes. Comparisons of location parameters, viewshed analyses, the modelling of territories, site catchments, and predictive modelling are only some of the archaeological applications.',
            fr: 'Les systèmes d’information géographique permettent de croiser différents types de données spatiales : sites archéologiques, environnement naturel, infrastructures ou érosion. La constitution de grands jeux de données rend possible l’analyse de paysages culturels entiers. La comparaison de paramètres de localisation, les analyses de visibilité, la modélisation de territoires ou de systèmes économiques et la modélisation prédictive ne sont que quelques-unes des méthodes pertinentes pour l’archéologie.'
        }
    },
    {
        id: 'simulation-statistics', icon: '∑', networkLabels: ['Computer Simulations', 'Quantitative Analysis & Statistics', 'Bayesian Modelling', 'Agent-Based Modelling (ABM)'],
        title: { de: 'Computersimulationen und Statistik', en: 'Computer Simulations & Statistics', fr: 'Simulations informatiques et statistiques' },
        text: {
            de: 'Computersimulationen und statistische Verfahren helfen dabei, archäologische Prozesse, Verteilungen und Variationen systematisch zu untersuchen. Sie werden etwa genutzt, um Hypothesen zu Siedlungs- und Mobilitätsdynamiken, zur Nutzung von Landschaften oder zu Beziehungen zwischen Fundgruppen transparent zu prüfen. Je nach Fragestellung reichen die Ansätze von deskriptiver und multivariater Statistik über räumliche Modellierungen bis zu agentenbasierten Simulationen. Entscheidend ist dabei die Verbindung von Modell, archäologischem Kontext und Unsicherheit: Ergebnisse machen Annahmen nachvollziehbar und eröffnen Vergleichsräume, ersetzen aber nicht die fachliche Interpretation der Quellen.',
            en: 'Computer simulations and statistical methods help investigate archaeological processes, distributions, and variation systematically. They can be used to examine hypotheses about settlement and mobility dynamics, landscape use, or relationships among groups of finds in a transparent way. Depending on the question, approaches range from descriptive and multivariate statistics to spatial modelling and agent-based simulation. Their value lies in connecting models, archaeological context, and uncertainty: results make assumptions explicit and open up spaces for comparison, but do not replace source-based interpretation.',
            fr: 'Les simulations informatiques et les méthodes statistiques aident à étudier systématiquement les processus, distributions et variations archéologiques. Elles servent par exemple à tester de manière transparente des hypothèses sur les dynamiques de peuplement et de mobilité, l’utilisation des paysages ou les relations entre catégories d’objets. Selon la question, les approches vont des statistiques descriptives et multivariées aux modélisations spatiales et aux simulations multi-agents. L’essentiel est de relier modèle, contexte archéologique et incertitude : les résultats rendent les hypothèses explicites et ouvrent des espaces de comparaison, sans remplacer l’interprétation des sources.'
        }
    },
    {
        id: 'sna', icon: '⟐', networkLabels: ['Network Analysis (SNA)'],
        title: { de: 'Netzwerkanalyse (SNA)', en: 'Network Analysis (SNA)', fr: 'Analyse de réseaux (SNA)' },
        text: {
            de: 'Die Soziale Netzwerkanalyse macht Beziehungsstrukturen zwischen Menschen, Orten, Objekten und Wissensbeständen sichtbar. In der Archäologie können beispielsweise gemeinsame Merkmale von Fundstücken, technische Traditionen, räumliche Nähe, Austauschwege oder die Überlieferung von Sammlungen als Netzwerke untersucht werden. Ausgehend von klar definierten Knoten und Beziehungen lassen sich Gruppen, Vermittlungspositionen und Muster von Verbindung oder Trennung erkunden. Die Methode unterstützt damit den Vergleich komplexer Datenbestände und die Entwicklung überprüfbarer Fragen zu Produktion, Mobilität, Kommunikation und kulturellem Transfer.',
            en: 'Social Network Analysis makes relational structures among people, places, objects, and bodies of knowledge visible. In archaeology, shared characteristics of finds, technical traditions, spatial proximity, exchange routes, or the transmission of collections can be examined as networks. Starting from clearly defined nodes and relationships, the method can explore groups, brokerage positions, and patterns of connection or separation. It thus supports the comparison of complex datasets and the development of testable questions about production, mobility, communication, and cultural transfer.',
            fr: 'L’analyse de réseaux sociaux rend visibles les structures relationnelles entre personnes, lieux, objets et corpus de connaissances. En archéologie, on peut notamment étudier comme réseaux les caractéristiques communes d’objets, les traditions techniques, la proximité spatiale, les voies d’échange ou la transmission de collections. À partir de nœuds et de relations clairement définis, la méthode permet d’explorer des groupes, des positions d’intermédiaire et des schémas de connexion ou de séparation. Elle soutient ainsi la comparaison de corpus complexes et le développement de questions testables sur la production, la mobilité, la communication et les transferts culturels.'
        }
    },
    {
        id: 'outreach', icon: '↗', networkLabels: ['Science Communication & Public Outreach'],
        title: { de: 'Wissenschaftskommunikation und Public Outreach', en: 'Science Communication & Public Outreach', fr: 'Communication scientifique et médiation auprès du public' },
        text: {
            de: 'Archäologie lebt vom Austausch zwischen Forschung und Gesellschaft. Wissenschaftskommunikation und Public Outreach machen aktuelle Erkenntnisse, Methoden und Fragestellungen für unterschiedliche Zielgruppen zugänglich und fördern den Dialog über den Wert des kulturellen Erbes. Digitale Medien, interaktive Formate und partizipative Ansätze eröffnen neue Möglichkeiten der Vermittlung. Gleichzeitig liefern lokales Wissen, ehrenamtliches Engagement, neue Perspektiven und gesellschaftliche Diskussionen wichtige Impulse für Forschung, Interpretation und den nachhaltigen Umgang mit unserem kulturellen Erbe.',
            en: 'Archaeology thrives on the exchange between research and society. Science communication and public outreach make current findings, methods, and research questions accessible to diverse audiences and foster dialogue about the value of cultural heritage. Digital media, interactive formats, and participatory approaches create new opportunities for engagement. At the same time, local knowledge, voluntary engagement, new perspectives, and public debate provide important impulses for research, interpretation, and the sustainable stewardship of shared cultural heritage.',
            fr: 'L’archéologie vit de l’échange entre recherche et société. La communication scientifique et la médiation rendent accessibles à différents publics les résultats, méthodes et questions de recherche actuels et favorisent le dialogue sur la valeur du patrimoine culturel. Les médias numériques, les formats interactifs et les approches participatives ouvrent de nouvelles possibilités de médiation. En retour, les savoirs locaux, l’engagement bénévole, de nouvelles perspectives et les débats de société apportent des impulsions importantes pour la recherche, l’interprétation et la gestion durable du patrimoine culturel.'
        }
    }
];

const networkProjectRoutes = {
    'Celtic Gold': 'celtic-gold-followup',
    'Coral Trade': 'coraltrade',
    'Citizen Science and Geographical Information Systems': 'citizen-science-gis',
    'Kulturlandschaftsgenese östl. civitas treverorum': 'kulturlandschaftsgenese-civitas-treverorum',
    'Mensch & Umwelt': 'humans-and-environment-hunnenring',
    'Das Oppidum auf dem Dünsberg': 'duensberg-oppidum-roman-presence',
    'Antandros': 'antandros-digital-archaeology',
    'ARC3D': 'arc3d',
    'Befestigungsanlagen in Karien': 'befestigungsstudien-machine-learning',
    '3D annotation of meshes': 'meshnodes-3d-annotation',
    'Digitale Rekonstruktion antiker Skulptur': 'digitale-rekonstruktion-antiker-skulptur',
    'Historiografies of Classical Sculpture': 'visual-historiographies-sculpture',
    'Römische Grabdenkmäler des Treverergebietes im Kontext': 'roemische-grabdenkmaeler-treverer',
    'Monitoring: Römische Felsreliefs im Saarland': 'monitoring-roemische-felsreliefs',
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
    const { descendantsOf } = buildMethodHierarchy();
    const baseMethodIds = nodes
        .filter(node => definition.networkLabels.includes(node.attributes.label))
        .map(node => node.key);
    const methodIds = new Set(baseMethodIds);
    baseMethodIds.forEach(id => descendantsOf(id).forEach(childId => methodIds.add(childId)));

    const projectMethods = new Map();
    edges.forEach(edge => {
        const source = nodeById.get(edge.source);
        const target = nodeById.get(edge.target);
        if (methodIds.has(edge.source) && target?.attributes.role === 'Project') {
            if (!projectMethods.has(edge.target)) projectMethods.set(edge.target, new Set());
            projectMethods.get(edge.target).add(edge.source);
        }
        if (methodIds.has(edge.target) && source?.attributes.role === 'Project') {
            if (!projectMethods.has(edge.source)) projectMethods.set(edge.source, new Set());
            projectMethods.get(edge.source).add(edge.target);
        }
    });

    const isAllowedMethodForPerson = (person, methodKey) => {
        const excluded = excludedCompetenciesByPerson[person.attributes.label];
        return !(excluded?.has(nodeById.get(methodKey)?.attributes.label));
    };

    const personIds = new Set();
    edges.forEach(edge => {
        const source = nodeById.get(edge.source);
        const target = nodeById.get(edge.target);
        if (projectMethods.has(edge.source) && target?.attributes.role === 'Person') {
            const hasAllowed = [...projectMethods.get(edge.source)].some(methodKey => isAllowedMethodForPerson(target, methodKey));
            if (hasAllowed) personIds.add(edge.target);
        }
        if (projectMethods.has(edge.target) && source?.attributes.role === 'Person') {
            const hasAllowed = [...projectMethods.get(edge.target)].some(methodKey => isAllowedMethodForPerson(source, methodKey));
            if (hasAllowed) personIds.add(edge.source);
        }
        if (methodIds.has(edge.source) && target?.attributes.role === 'Person' && isAllowedMethodForPerson(target, edge.source)) {
            personIds.add(edge.target);
        }
        if (methodIds.has(edge.target) && source?.attributes.role === 'Person' && isAllowedMethodForPerson(source, edge.target)) {
            personIds.add(edge.source);
        }
    });

    const byLabel = (a, b) => {
        const lastName = node => node.attributes.label.trim().split(/\s+/).pop();
        return lastName(a).localeCompare(lastName(b), currentLang)
            || a.attributes.label.localeCompare(b.attributes.label, currentLang);
    };
    return {
        people: [...personIds].map(id => nodeById.get(id)).filter(Boolean).sort(byLabel),
        projects: [...projectMethods.keys()].map(id => nodeById.get(id)).filter(Boolean).sort(byLabel)
    };
}

function competenceProjectRoute(projectNode) {
    const label = projectNode.attributes.label;
    if (networkProjectRoutes[label]) return networkProjectRoutes[label];
    const project = (store.projects.projects || []).find(item =>
        item.title?.de === label || item.title?.en === label || item.title?.fr === label || item.id === label
    );
    return project?.id || null;
}

// renderCompetencies: siehe pages.js

// renderMethods: siehe pages.js

// renderTeaching: siehe pages.js

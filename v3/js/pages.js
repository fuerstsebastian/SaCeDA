/* SACEDA R2: Seitenrenderer (Start, Über uns, Forschung, Team, Kompetenzen, Explorer, Lehre).
   Nutzt die Hilfsfunktionen und Daten aus app.js (t, store, escapeHtml, localized, ...). */

function r2fmt(text, vars) {
    return String(text).replace(/\{(\w+)\}/g, (_, key) => (vars[key] ?? ''));
}

function r2Counts() {
    const nodes = store.network?.nodes || [];
    return {
        projects: store.projects.projects?.length || 0,
        people: nodes.filter(node => node.attributes.role === 'Person').length,
        methods: nodes.filter(node => node.attributes.role === 'Method').length,
        competencies: competenceDefinitions.length
    };
}

function r2PageHead({ kicker, title, lead, note, extraClass = '' }) {
    return `<header class="page-head ${extraClass} reveal">
        <div class="page-head-main">
            ${kicker ? `<p class="page-kicker">${kicker}</p>` : ''}
            <h1 class="page-title">${title}</h1>
            ${lead ? `<p class="section-intro">${lead}</p>` : ''}
        </div>
        ${note ? `<aside class="page-note" data-note>
            <button type="button" class="page-note-toggle" aria-expanded="false">${t('note_toggle')}</button>
            <p class="page-note-text">${note}</p>
        </aside>` : ''}
    </header>`;
}

function r2BindNotes(root) {
    root.querySelectorAll('[data-note]').forEach(note => {
        const button = note.querySelector('.page-note-toggle');
        button.addEventListener('click', () => {
            const open = note.classList.toggle('is-open');
            button.setAttribute('aria-expanded', String(open));
        });
    });
}

function r2TeamColumns() {
    const institutions = store.network?.nodes.filter(node => node.attributes.role === 'Institution') || [];
    const people = store.network?.nodes.filter(node => node.attributes.role === 'Person') || [];
    const edges = store.network?.edges || [];
    return institutions.map(institution => {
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
}

function r2InstitutionTitle(institutionName) {
    if (institutionName === 'UdS | VFG') return t('about_inst_vfg');
    if (institutionName.includes('Klassische')) return t('about_inst_klarch');
    if (institutionName.includes('Landesdenkmalamt')) return t('about_inst_lda');
    return localizeInstitution(institutionName);
}

/* ------------------------------------------------------------------ Start */

function renderHome(container) {
    const counts = r2Counts();
    const heroImage = window.SACEDA_CONFIG?.heroImage || 'images/logos/saceda-mark.svg';
    const lineTwo = escapeHtml(t('hero_line_two')).replace(/(\S+)$/, '<span class="hero-accent">$1</span>');
    container.innerHTML = `
        <div class="home">
            <section class="hero-section">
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
                <div class="hero-art" aria-hidden="true">
                    <span class="hero-art-aura"></span>
                    <span class="hero-art-ring hero-art-ring-one"></span>
                    <span class="hero-art-ring hero-art-ring-two"></span>
                    <span class="hero-art-core">
                        <img class="hero-art-image" src="${escapeHtml(heroImage)}" alt="">
                        <span class="hero-art-shimmer"></span>
                    </span>
                    <span class="hero-art-spark hero-art-spark-one"></span>
                    <span class="hero-art-spark hero-art-spark-two"></span>
                    <span class="hero-art-spark hero-art-spark-three"></span>
                    <span class="hero-art-spark hero-art-spark-four"></span>
                </div>
                <div class="hero-inner">
                    <div class="hero-content reveal">
                        <p class="eyebrow">${t('home_eyebrow')}</p>
                        <h1 class="hero-title" id="hero-heading">
                            <span>${escapeHtml(t('hero_line_one'))}</span>
                            <span>${lineTwo}</span>
                        </h1>
                        <p class="hero-text">${t('hero_text')}</p>
                        <div class="hero-actions">
                            <a class="primary-btn" href="#projects" data-page-link="projects">${t('hero_projects')} <span aria-hidden="true">→</span></a>
                        </div>
                    </div>
                </div>
            </section>

            <section class="home-block home-about" id="home-about">
                <div class="home-block-head">
                    <p class="page-kicker">${t('home_about_kicker')}</p>
                    <h2 id="home-about-title">${t('home_about_title')}</h2>
                </div>
                <div class="home-block-body">
                    <p class="home-about-text">${t('home_about_text')}</p>
                    <a class="arrow-link" href="#about" data-page-link="about">${t('home_about_link')} <span aria-hidden="true">→</span></a>
                </div>
            </section>

            <section class="home-block home-paths">
                <div class="home-block-head">
                    <h2 id="home-paths-title">${t('home_paths_title')}</h2>
                </div>
                <ul class="path-list">
                    <li><a class="path-row" href="#projects" data-page-link="projects">
                        <span class="path-title">${t('paths_research')}</span>
                        <span class="path-text">${r2fmt(t('paths_research_text'), { n: counts.projects })}</span>
                        <span class="path-go" aria-hidden="true">→</span></a></li>
                    <li><a class="path-row" href="#methods" data-page-link="methods">
                        <span class="path-title">${t('paths_explorer')}</span>
                        <span class="path-text">${t('paths_explorer_text')}</span>
                        <span class="path-go" aria-hidden="true">→</span></a></li>
                    <li><a class="path-row" href="#people" data-page-link="people">
                        <span class="path-title">${t('paths_team')}</span>
                        <span class="path-text">${r2fmt(t('paths_team_text'), { n: counts.people, c: counts.competencies })}</span>
                        <span class="path-go" aria-hidden="true">→</span></a></li>
                </ul>
            </section>

            <p class="home-figures">
                <span><strong>${counts.projects}</strong> ${t('figures_projects')}</span>
                <span><strong>${counts.people}</strong> ${t('figures_people')}</span>
                <span><strong>${counts.methods}</strong> ${t('figures_methods')}</span>
            </p>
        </div>`;
    bindPageLinks(container);
    initHeroAnimation();
}

/* --------------------------------------------------------------- Über uns */

function renderAbout(container) {
    const columns = r2TeamColumns();
    const speaker = (store.network?.nodes || []).find(node => node.attributes.label === 'Sabine Hornung');
    const email = speaker?.attributes.email || '';
    container.innerHTML = `
        ${r2PageHead({ kicker: t('about_kicker'), title: t('about_title'), lead: t('about_lead') })}
        <div class="about-sections">
            <section class="about-row reveal">
                <h2 id="about-inst">${t('about_inst_heading')}</h2>
                <ul class="ruled-list">
                    ${columns.map(column => `<li><a href="#people" data-page-link="people">
                        <span class="ruled-title">${escapeHtml(r2InstitutionTitle(column.institutionName))}</span>
                        <span class="ruled-meta">${column.members.length} ${t('about_persons')}</span></a></li>`).join('')}
                </ul>
            </section>
            <section class="about-row reveal">
                <h2 id="about-goals">${t('about_goals_heading')}</h2>
                <ul class="ruled-list is-plain">
                    <li><span class="ruled-title">${t('about_goal_1')}</span></li>
                    <li><span class="ruled-title">${t('about_goal_2')}</span></li>
                    <li><span class="ruled-title">${t('about_goal_3')}</span></li>
                </ul>
            </section>
            <section class="about-row reveal">
                <h2 id="about-contact">${t('about_contact_heading')}</h2>
                <div class="about-contact">
                    <p><strong>Sabine Hornung</strong>, ${t('role_speaker')}</p>
                    ${email ? `<p><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>` : ''}
                    <p><a class="arrow-link" href="impressum.html">${t('about_contact_more')} <span aria-hidden="true">→</span></a></p>
                </div>
            </section>
        </div>`;
    bindPageLinks(container);
    r2BindNotes(container);
}

/* --------------------------------------------------------------- Forschung */

function r2ReadProjectUrlState() {
    const query = location.hash.includes('?') ? location.hash.split('?')[1] : '';
    const params = new URLSearchParams(query);
    if (!query) return null;
    return { id: params.get('f') || 'all', institution: params.get('i') || '', search: params.get('q') || '' };
}

function r2WriteProjectUrlState(state) {
    const params = new URLSearchParams();
    if (state.id && state.id !== 'all') params.set('f', state.id);
    if (state.institution) params.set('i', state.institution);
    if (state.search) params.set('q', state.search);
    const query = params.toString();
    history.replaceState(history.state, '', `${location.pathname}${location.search}#projects${query ? `?${query}` : ''}`);
}

function renderProjectsList(container) {
    const projects = [...(store.projects.projects || [])].sort((a, b) => localized(a.title, a.id).localeCompare(localized(b.title, b.id), currentLang));
    const filters = projectFilterDefinitions();
    const institutions = [...new Set(projects.flatMap(project => projectInstitutions(project)))].sort((a, b) => a.localeCompare(b, currentLang));
    const urlState = r2ReadProjectUrlState();
    if (urlState) projectFilterState = urlState;

    container.innerHTML = `
        ${r2PageHead({ kicker: t('projects_kicker'), title: t('page_projects'), lead: t('intro_projects'), note: t('lens_research_text') })}
        <div class="project-bar" id="project-bar">
            <p class="project-count" aria-live="polite"><strong id="visible-project-count">${projects.length}</strong> ${t('project_count')}</p>
            <label class="project-search">
                <span class="visually-hidden">${t('search_label')}</span>
                <input type="search" id="project-search" placeholder="${escapeHtml(t('search_placeholder'))}" autocomplete="off">
            </label>
            <button class="control-btn" id="reset-project-filters" type="button">${t('reset_filters')}</button>
            <button class="control-btn filter-toggle" id="project-filter-toggle" type="button" aria-expanded="false" aria-controls="project-filter-panel">${t('filter_toggle')}</button>
        </div>
        <div class="project-filter-panel" id="project-filter-panel" role="group" aria-label="${escapeHtml(t('filter_panel_label'))}">
            <div class="project-filters">
                ${filters.map(filter => `<button class="filter-chip" type="button" data-project-filter="${filter.id}" aria-pressed="false">${filter.label}</button>`).join('')}
            </div>
            <label class="institution-filter">
                <span>${t('filter_institution')}</span>
                <select id="project-institution-filter">
                    <option value="">${t('filter_all_institutions')}</option>
                    ${institutions.map(institution => `<option value="${escapeHtml(institution)}">${escapeHtml(localizeInstitution(institution))}</option>`).join('')}
                </select>
            </label>
        </div>
        <div class="projects-grid" id="projects-grid">
            ${projects.map(project => {
                const title = localized(project.title, project.id);
                const summary = localized(project.summary, t('missing_summary'));
                const methodValue = (project.methods || []).join(' ');
                const institutionValue = projectInstitutions(project).join('||');
                const image = projectCardImage(project);
                return `
                    <article class="project-card reveal" data-project-id="${escapeHtml(project.id)}" data-project-methods="${escapeHtml(methodValue)}" data-project-institutions="${escapeHtml(institutionValue)}" data-project-filters="${escapeHtml((project.filterTags || []).join(' '))}">
                        <div class="project-media${image ? '' : ' project-media-abstract'}">
                            ${image ? `<img src="${escapeHtml(image)}" alt="" loading="lazy" data-image-fallback>` : '<span class="project-topography" aria-hidden="true"></span>'}
                        </div>
                        <div class="card-body">
                            <div class="project-tags">${projectDisplayMethods(project).map(method => `<span class="project-tag">${escapeHtml(humanizeMethod(method))}</span>`).join('')}</div>
                            <h2 class="card-title"><a href="#project/${encodeURIComponent(project.id)}" class="project-title-link">${escapeHtml(title)}</a></h2>
                            <p class="card-summary">${escapeHtml(summary)}</p>
                            <div class="card-link">${t('more_info')}</div>
                        </div>
                    </article>`;
            }).join('')}
        </div>
        <p id="projects-empty" class="section-intro" hidden>${t('projects_empty')}</p>`;

    r2BindNotes(container);
    const searchInput = container.querySelector('#project-search');
    const institutionSelect = container.querySelector('#project-institution-filter');
    const panel = container.querySelector('#project-filter-panel');
    const toggle = container.querySelector('#project-filter-toggle');
    searchInput.value = projectFilterState.search || '';
    if (institutions.includes(projectFilterState.institution)) institutionSelect.value = projectFilterState.institution;

    toggle.addEventListener('click', () => {
        const open = panel.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(open));
    });

    const normalizeSearch = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase(currentLang);
    const projectSearch = new Map(projects.map(project => [project.id, normalizeSearch([
        localized(project.title), localized(project.summary), ...(project.methods || []).map(humanizeMethod),
        ...(project.team || []).map(member => typeof member === 'string' ? member : member.name)
    ].join(' '))]));

    container.querySelectorAll('.project-card').forEach(card => {
        card.querySelector('a').addEventListener('click', event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            navigateToPage('projects', card.dataset.projectId);
        });
    });
    bindImageFallbacks(container);

    let activeFilter = filters.find(filter => filter.id === projectFilterState.id) || filters[0];
    const setChips = () => {
        container.querySelectorAll('[data-project-filter]').forEach(button => {
            const active = button.dataset.projectFilter === activeFilter.id;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', String(active));
        });
    };
    const applyProjectFilters = () => {
        const selectedInstitution = institutionSelect.value;
        projectFilterState = { id: activeFilter.id, institution: selectedInstitution, search: searchInput.value };
        const terms = normalizeSearch(searchInput.value).trim().split(/\s+/).filter(Boolean);
        let visible = 0;
        container.querySelectorAll('.project-card').forEach(card => {
            const matchesMethod = activeFilter.id === 'all' || (card.dataset.projectFilters || '').split(/\s+/).includes(activeFilter.id);
            const cardInstitutions = (card.dataset.projectInstitutions || '').split('||').filter(Boolean);
            const matchesInstitution = !selectedInstitution || cardInstitutions.includes(selectedInstitution);
            const isVisible = matchesMethod && matchesInstitution && terms.every(term => projectSearch.get(card.dataset.projectId).includes(term));
            card.classList.toggle('is-filtered-out', !isVisible);
            if (isVisible) visible += 1;
        });
        container.querySelector('#visible-project-count').textContent = visible;
        container.querySelector('#projects-empty').hidden = visible !== 0;
        r2WriteProjectUrlState(projectFilterState);
    };

    container.querySelectorAll('[data-project-filter]').forEach(button => {
        button.addEventListener('click', () => {
            activeFilter = filters.find(filter => filter.id === button.dataset.projectFilter);
            setChips();
            applyProjectFilters();
        });
    });
    institutionSelect.addEventListener('change', applyProjectFilters);
    searchInput.addEventListener('input', applyProjectFilters);
    container.querySelector('#reset-project-filters').addEventListener('click', () => {
        searchInput.value = '';
        institutionSelect.value = '';
        activeFilter = filters[0];
        setChips();
        applyProjectFilters();
    });
    setChips();
    applyProjectFilters();
}

/* -------------------------------------------------------------------- Team */

function renderPeople(container) {
    const columns = r2TeamColumns();
    const associatedNames = associatedPersonNames();

    const photoMarkup = (name) => {
        const lastName = name.split(' ').pop();
        const initials = name.split(' ').map(part => part[0]).join('');
        return window.sacedaAssets?.includes(`images/heads/${lastName}.jpg`)
            ? `<img src="images/heads/${escapeHtml(lastName)}.jpg" class="person-photo" alt="" loading="lazy" width="78" height="78" data-fallback-initials="${escapeHtml(initials)}">`
            : `<span class="person-photo person-initials" aria-hidden="true">${escapeHtml(initials)}</span>`;
    };

    const personRow = (person, column) => {
        const name = person.attributes.label;
        const url = store.links[name];
        const email = person.attributes.email;
        let role = '';
        if (name === 'Sabine Hornung' && column.institutionName === 'UdS | VFG') role = t('role_speaker');
        if (name === 'Katharina Meinecke' && column.institutionName.includes('Klassische')) role = t('role_vice');
        if (name === 'Simon Matzerath' && column.institutionName.includes('Landesdenkmalamt')) role = t('role_vice');
        const fields = personCompetencies(person).slice(0, 2);
        return `<li class="person-row${leadPersonNames.has(name) ? ' is-lead' : ''}" data-person-name="${escapeHtml(name)}">
            ${photoMarkup(name)}
            <div class="person-body">
                ${role ? `<p class="person-role">${role}</p>` : ''}
                <h3 class="person-name">${escapeHtml(name)}</h3>
                ${fields.length ? `<p class="person-fields">${fields.map(escapeHtml).join(' · ')}</p>` : ''}
                <p class="person-contact">
                    ${email ? `<a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>` : ''}
                    ${url ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${t('person_profile')} <span aria-hidden="true">↗</span></a>` : ''}
                </p>
            </div>
        </li>`;
    };

    const associatedItem = person => {
        const name = person.attributes.label;
        const url = store.links[name];
        return `<li class="associated-item" data-person-name="${escapeHtml(name)}">${url
            ? `<a class="person-name-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(name)} <span aria-hidden="true">↗</span></a>`
            : `<span class="person-name-link">${escapeHtml(name)}</span>`}</li>`;
    };

    container.innerHTML = `
        ${r2PageHead({ kicker: t('people_kicker'), title: t('page_people'), lead: t('intro_people'), note: t('lens_network_text') })}
        <nav class="team-index reveal" aria-label="${escapeHtml(t('team_index_label'))}">
            ${columns.map((column, index) => `<button type="button" class="team-index-link" data-team-jump="team-col-${index}">
                <span>${escapeHtml(localizeInstitution(column.institutionName))}</span>
                <span class="team-index-count">${column.members.length}</span></button>`).join('')}
        </nav>
        <div class="team-columns reveal">
            ${columns.map((column, index) => {
                const primary = column.members.filter(person => !associatedNames.has(person.attributes.label));
                const associated = column.members.filter(person => associatedNames.has(person.attributes.label));
                return `<section class="team-col" id="team-col-${index}">
                    <h2 id="team-col-title-${index}">${escapeHtml(localizeInstitution(column.institutionName))}</h2>
                    <ul class="person-list">${primary.map(person => personRow(person, column)).join('')}</ul>
                    ${associated.length ? `<h3 class="team-associated-heading">${t('team_associated')}</h3>
                    <ul class="associated-list">${associated.map(associatedItem).join('')}</ul>` : ''}
                </section>`;
            }).join('')}
        </div>`;

    r2BindNotes(container);
    container.querySelectorAll('[data-team-jump]').forEach(button => {
        button.addEventListener('click', () => {
            document.getElementById(button.dataset.teamJump)?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
        });
    });
    container.querySelectorAll('img.person-photo').forEach(image => {
        image.addEventListener('error', () => {
            if (image.src.endsWith('.jpg')) {
                image.src = image.src.replace(/\.jpg$/, '.png');
                return;
            }
            const fallback = document.createElement('span');
            fallback.className = 'person-photo person-initials';
            fallback.setAttribute('aria-hidden', 'true');
            fallback.textContent = image.dataset.fallbackInitials;
            image.replaceWith(fallback);
        });
    });
}

/* ------------------------------------------------------------- Kompetenzen */

function renderCompetencies(container) {
    const associatedNames = associatedPersonNames();
    const personLinks = people => {
        if (!people.length) return `<p class="competence-empty">${t('competence_no_people')}</p>`;
        const renderLink = person => {
            const name = person.attributes.label;
            const url = store.links[name];
            const core = !associatedNames.has(name);
            const className = `competence-link competence-person-link ${core ? 'is-core' : 'is-associated'}`;
            return url
                ? `<a class="${className}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(name)} <span aria-hidden="true">↗</span></a>`
                : `<a class="${className}" href="#people/${encodeURIComponent(name)}" data-person-anchor="${escapeHtml(name)}">${escapeHtml(name)}</a>`;
        };
        const primary = people.filter(person => !associatedNames.has(person.attributes.label));
        const associated = people.filter(person => associatedNames.has(person.attributes.label));
        return `${primary.map(renderLink).join('')}${associated.length ? `<span class="competence-associated-label">${t('team_associated')}</span>${associated.map(renderLink).join('')}` : ''}`;
    };
    const projectLinks = projects => projects.length
        ? projects.map(project => {
            const route = competenceProjectRoute(project);
            const label = project.attributes.label;
            return route
                ? `<a class="competence-link competence-project-link" href="#project/${escapeHtml(route)}" data-competence-project="${escapeHtml(route)}">${escapeHtml(label)} <span aria-hidden="true">→</span></a>`
                : `<a class="competence-link competence-project-link" href="#projects" data-page-link="projects">${escapeHtml(label)} <span aria-hidden="true">→</span></a>`;
        }).join('')
        : `<p class="competence-empty">${t('competence_no_projects')}</p>`;

    const ordered = [...competenceDefinitions].sort((a, b) => localized(a.title).localeCompare(localized(b.title), currentLang));
    const connectionsById = new Map(ordered.map(item => [item.id, competenceConnections(item)]));
    let requested = '';
    try { requested = decodeURIComponent(location.hash.slice('#competencies/'.length)); } catch { /* Ungültige Adresse: erster Eintrag */ }
    let selectedId = ordered.find(item => item.id === requested)?.id || ordered[0]?.id;

    const detailMarkup = competence => {
        const connections = connectionsById.get(competence.id);
        return `<div class="competence-display-inner">
            <h2>${escapeHtml(localized(competence.title))}</h2>
            <p class="competence-copy">${escapeHtml(localized(competence.text))}</p>
            <div class="competence-connections">
                <section><h3>${t('competence_people')}</h3><div class="competence-links">${personLinks(connections.people)}</div></section>
                <section><h3>${t('competence_projects')}</h3><div class="competence-links">${projectLinks(connections.projects)}</div></section>
            </div>
        </div>`;
    };

    container.innerHTML = `
        ${r2PageHead({ kicker: t('competencies_kicker'), title: t('page_competencies'), lead: t('intro_competencies'), note: t('lens_technology_text') })}
        <section class="competence-browser reveal" aria-label="${escapeHtml(t('page_competencies'))}">
            <div class="competence-register">
                <button type="button" class="register-toggle" id="register-toggle" aria-expanded="false" aria-controls="register-list">
                    <span class="register-toggle-label">${t('register_label')}</span>
                    <span class="register-toggle-current" id="register-current"></span>
                </button>
                <ul class="register-list" id="register-list" aria-label="${escapeHtml(t('register_label'))}">
                    ${ordered.map(competence => {
                        const connections = connectionsById.get(competence.id);
                        return `<li><button type="button" class="register-item" data-competence-id="${competence.id}" aria-current="false">
                            <span class="register-title">${escapeHtml(localized(competence.title))}</span>
                            <span class="register-meta">${connections.people.length} ${t('register_people')} · ${connections.projects.length} ${t('register_projects')}</span>
                        </button></li>`;
                    }).join('')}
                </ul>
            </div>
            <article class="competence-display" aria-live="polite"></article>
        </section>`;

    r2BindNotes(container);
    bindPageLinks(container);
    const display = container.querySelector('.competence-display');
    const register = container.querySelector('.competence-register');
    const registerToggle = container.querySelector('#register-toggle');
    const bindDetailLinks = () => {
        display.querySelectorAll('[data-page-link]').forEach(link => {
            link.addEventListener('click', event => {
                event.preventDefault();
                navigateToPage(link.dataset.pageLink);
            });
        });
        display.querySelectorAll('[data-person-anchor]').forEach(link => {
            link.addEventListener('click', event => {
                event.preventDefault();
                navigateToPage('people', link.dataset.personAnchor);
            });
        });
        display.querySelectorAll('[data-competence-project]').forEach(link => {
            link.addEventListener('click', event => {
                event.preventDefault();
                navigateToPage('projects', link.dataset.competenceProject);
            });
        });
    };
    let detailTimer;
    registerCleanup(() => clearTimeout(detailTimer));
    const renderDetail = (animate = false) => {
        clearTimeout(detailTimer);
        const competence = ordered.find(item => item.id === selectedId);
        if (!competence) return;
        const paintDetail = () => {
            display.innerHTML = detailMarkup(competence);
            display.classList.remove('is-leaving', 'is-changing');
            window.requestAnimationFrame(() => display.classList.add('is-changing'));
            bindDetailLinks();
        };
        if (animate && !reduceMotion()) {
            display.classList.add('is-leaving');
            detailTimer = window.setTimeout(paintDetail, 160);
        } else {
            paintDetail();
        }
        container.querySelector('#register-current').textContent = localized(competence.title);
        container.querySelectorAll('.register-item').forEach(button => {
            const isActive = button.dataset.competenceId === selectedId;
            button.classList.toggle('is-active', isActive);
            button.setAttribute('aria-current', String(isActive));
        });
    };
    renderDetail();
    registerToggle.addEventListener('click', () => {
        const open = register.classList.toggle('is-open');
        registerToggle.setAttribute('aria-expanded', String(open));
    });
    container.querySelectorAll('.register-item').forEach(button => {
        button.addEventListener('click', () => {
            register.classList.remove('is-open');
            registerToggle.setAttribute('aria-expanded', 'false');
            if (button.dataset.competenceId === selectedId) return;
            selectedId = button.dataset.competenceId;
            history.replaceState(history.state, '', `#competencies/${selectedId}`);
            renderDetail(true);
        });
    });
}

/* ---------------------------------------------------------------- Explorer */

function renderMethods(container) {
    container.innerHTML = `
        <header class="page-head explorer-head reveal">
            <div class="page-head-main">
                <p class="page-kicker">${t('methods_kicker')}</p>
                <h1 class="page-title">${t('page_methods')}</h1>
            </div>
            <div class="explorer-head-side">
                <p class="section-intro">${t('intro_methods')}</p>
                <p class="explorer-hint">${t('graph_keys')}</p>
            </div>
        </header>
        <div class="methods-wrapper reveal" id="methods-wrapper">
            <aside class="methods-sidebar left-dock">
                <div class="sidebar-header"><h2>${t('filter_methods')}</h2></div>
                <div class="sidebar-controls">
                    <button class="control-btn subcategory-toggle" type="button" data-graph-action="toggle-all-subcategories">${t('show_all_subcategories')}</button>
                </div>
                <div class="sidebar-list" id="filter-methods-list"></div>
            </aside>
            <div class="methods-stage">
                <div class="graph-toolbar">
                    <button class="control-btn" type="button" data-graph-action="toggle-projects" aria-pressed="false">${t('graph_show_projects')}</button>
                    <button class="control-btn people-visibility-toggle" type="button" data-graph-action="toggle-people" aria-pressed="false">${t('show_people')}</button>
                    <button class="control-btn people-filter-toggle" type="button" data-graph-action="toggle-people-filter" aria-controls="people-filter-panel" aria-expanded="false" hidden>${t('toggle_people_filter')}</button>
                    <button class="control-btn" type="button" data-graph-action="clear-focus">${t('graph_clear_focus')}</button>
                </div>
                <div id="methods-canvas-container" aria-label="${t('methods_network_label')}"></div>
                <div class="graph-legend">
                    <span class="legend-item"><i class="legend-mark mark-competence" aria-hidden="true"></i>${t('legend_method')}</span>
                    <span class="legend-item"><i class="legend-mark mark-sub" aria-hidden="true"></i>${t('legend_sub')}</span>
                    <span class="legend-item"><i class="legend-mark mark-project" aria-hidden="true"></i>${t('legend_project')}</span>
                    <span class="legend-item"><i class="legend-mark mark-person" aria-hidden="true"></i>${t('legend_person')}</span>
                </div>
                <div class="graph-zoom" role="group" aria-label="Zoom">
                    <button type="button" class="control-btn" data-graph-action="zoom-in" aria-label="${t('zoom_in')}">+</button>
                    <button type="button" class="control-btn" data-graph-action="zoom-out" aria-label="${t('zoom_out')}">−</button>
                    <button type="button" class="control-btn" data-graph-action="fit">${t('fit_graph')}</button>
                </div>
                <span class="graph-count" id="graph-count" aria-live="polite"></span>
            </div>
            <aside class="methods-sidebar right explorer-right-dock" id="explorer-right-dock" hidden>
                <div class="graph-inspector" id="graph-inspector" aria-live="polite" hidden></div>
                <div class="people-filter-panel" id="people-filter-panel" hidden>
                    <div class="sidebar-header"><h2>${t('filter_people')}</h2></div>
                    <div class="sidebar-list" id="filter-people-list"></div>
                </div>
            </aside>
        </div>
        <p class="graph-provenance" id="graph-provenance" hidden>${t('graph_relations')}</p>`;

    if (window.initCompetenceGraph && store.network) {
        window.initCompetenceGraph(store.network, 'methods-canvas-container', {
            projectRoute: competenceProjectRoute,
            localizeLabel: localizeCompetenceLabel,
            excludedCompetenciesByPerson,
            competenceDefinitions: competenceDefinitions.map(item => ({
                id: item.id,
                title: localized(item.title),
                networkLabels: item.networkLabels,
                connections: competenceConnections(item)
            })),
            subcategoriesLabel: t('subcategories'),
            inspectorLabel: t('inspector_label'),
            inspectorIdleTitle: t('inspector_idle_title'),
            inspectorIdleText: t('inspector_idle_text'),
            inspectorCompetence: t('inspector_competence'),
            inspectorCompetences: t('inspector_competences'),
            inspectorSubcompetences: t('inspector_subcompetences'),
            inspectorProjects: t('inspector_projects'),
            inspectorPeople: t('inspector_people'),
            inspectorOpenCompetence: t('inspector_open_competence'),
            inspectorOpenProject: t('inspector_open_project'),
            inspectorOpenPerson: t('inspector_open_person'),
            inspectorClose: t('inspector_close'),
            showPeopleLabel: t('show_people'),
            hidePeopleLabel: t('hide_people'),
            showPeopleFilterLabel: t('toggle_people_filter'),
            hidePeopleFilterLabel: t('hide_people_filter'),
            showAllSubcategoriesLabel: t('show_all_subcategories'),
            hideAllSubcategoriesLabel: t('hide_all_subcategories'),
            roles: {
                Project: t('role_project'),
                Person: t('legend_person'),
                Method: t('legend_method'),
                Sub: t('legend_sub')
            }
        });
    }
}

/* -------------------------------------------------------------------- Lehre */

function renderTeaching(container) {
    container.innerHTML = `
        ${r2PageHead({ kicker: t('teaching_kicker'), title: t('page_teaching'), lead: t('intro_teaching') })}
        <section class="teaching-panel reveal">
            <div class="teaching-copy">
                <p class="card-kicker">${t('teaching_offer')}</p>
                <h2>${t('page_teaching')}</h2>
                <p>${t('teaching_text')}</p>
                <a class="primary-btn" href="https://www.lsf.uni-saarland.de/" target="_blank" rel="noopener noreferrer">${t('lsf_btn')}</a>
            </div>
            <ul class="teaching-aspects" aria-label="${escapeHtml(t('teaching_aspects_label'))}">
                <li class="teaching-aspect">${t('teaching_aspect_one')}</li>
                <li class="teaching-aspect">${t('teaching_aspect_two')}</li>
                <li class="teaching-aspect">${t('teaching_aspect_three')}</li>
            </ul>
        </section>`;
    bindPageLinks(container);
}

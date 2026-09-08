window.methodGraph = {
    selectAll(type) {
        window.dispatchEvent(new CustomEvent('saceda-graph-filter', { detail: { type, active: true } }));
    },
    deselectAll(type) {
        window.dispatchEvent(new CustomEvent('saceda-graph-filter', { detail: { type, active: false } }));
    }
};

window.initCompetenceGraph = function initCompetenceGraph(fullData, containerId, labels = {}) {
    if (window.__sacedaGraphCleanup) window.__sacedaGraphCleanup();

    const container = document.getElementById(containerId);
    if (!container || !fullData?.nodes || !window.d3) return;

    const allNodes = fullData.nodes.map(node => ({ ...node, attributes: { ...node.attributes } }));
    const edges = fullData.edges || [];
    const peopleNodes = allNodes.filter(node => node.attributes.role === 'Person');
    const methodNodes = allNodes.filter(node => node.attributes.role === 'Method');
    const competenceNodes = methodNodes;
    const projectNodes = allNodes.filter(node => node.attributes.role === 'Project');
    const peopleMap = new Map(peopleNodes.map(node => [node.key, node]));
    const competenceMap = new Map(competenceNodes.map(node => [node.key, node]));

    const hierarchy = { roots: [], children: {} };
    competenceNodes.forEach(node => { hierarchy.children[node.key] = []; });
    edges.forEach(edge => {
        if ((edge.attributes?.relation === 'has_subcategory' ? edge.attributes.relation : edge.attributes?.label) !== 'has_subcategory') return;
        const child = competenceMap.get(edge.target);
        if (child && hierarchy.children[edge.source]) hierarchy.children[edge.source].push(child);
    });
    hierarchy.roots = methodNodes.filter(node => Number(node.attributes.rang) === 1);

    const adjacency = new Map();
    const addAdjacent = (source, target) => {
        if (!adjacency.has(source)) adjacency.set(source, new Set());
        adjacency.get(source).add(target);
    };
    edges.forEach(edge => {
        addAdjacent(edge.source, edge.target);
        addAdjacent(edge.target, edge.source);
    });

    const inferredLinks = new Map();
    projectNodes.forEach(project => {
        const neighbours = [...(adjacency.get(project.key) || [])];
        const connectedPeople = neighbours.filter(key => peopleMap.has(key));
        const connectedCompetencies = neighbours.filter(key => competenceMap.has(key));
        connectedPeople.forEach(personKey => {
            connectedCompetencies.forEach(competenceKey => {
                const id = `${personKey}-${competenceKey}`;
                if (!inferredLinks.has(id)) inferredLinks.set(id, { source: personKey, target: competenceKey, weight: 0 });
                inferredLinks.get(id).weight += 1;
            });
        });
    });

    const hierarchyLinks = edges
        .filter(edge => (edge.attributes?.relation === 'has_subcategory' || edge.attributes?.label === 'has_subcategory') && competenceMap.has(edge.source) && competenceMap.has(edge.target))
        .map(edge => ({ source: edge.source, target: edge.target, weight: 1, hierarchy: true }));
    const projectIds = new Set(projectNodes.map(node => node.key));
    const projectLinks = edges.filter(edge =>
        (projectIds.has(edge.source) && (competenceMap.has(edge.target) || peopleMap.has(edge.target))) ||
        (projectIds.has(edge.target) && (competenceMap.has(edge.source) || peopleMap.has(edge.source)))
    ).map(edge => ({ source: edge.source, target: edge.target, weight: 1 }));
    const graphNodes = [...peopleNodes, ...competenceNodes, ...projectNodes];
    const graphLinks = [...inferredLinks.values(), ...hierarchyLinks];
    const activePeople = new Set();
    const activeCompetencies = new Set(hierarchy.roots.map(node => node.key));
    const expandedCompetencies = new Set();
    let peopleVisible = false;
    let projectsVisible = false;
    let peopleFilterOpen = false;
    const cleanupHandlers = [];
    let selectedKey = null;
    let width = Math.max(container.clientWidth, 360);
    let height = Math.max(container.clientHeight, 520);

    container.innerHTML = '';
    const svg = d3.select(container)
        .append('svg')
        .attr('width', '100%')
        .attr('height', '100%')
        .attr('viewBox', [0, 0, width, height])
        .attr('preserveAspectRatio', 'xMidYMid meet')
        .attr('role', 'img')
        .attr('aria-label', container.getAttribute('aria-label') || 'Competence network');

    const graphLayer = svg.append('g');
    const zoom = d3.zoom()
        .scaleExtent([0.35, 3.2])
        .on('zoom', event => graphLayer.attr('transform', event.transform));
    svg.call(zoom);

    const simulation = d3.forceSimulation(graphNodes)
        .force('link', d3.forceLink(graphLinks).id(node => node.key).distance(link => 118 + Math.min(link.weight, 4) * 8).strength(.34))
        .force('charge', d3.forceManyBody().strength(node => node.attributes.role === 'Person' ? -430 : -260))
        .force('center', d3.forceCenter(width / 2, height / 2))
        .force('x', d3.forceX(width / 2).strength(.025))
        .force('y', d3.forceY(height / 2).strength(.025))
        .force('collide', d3.forceCollide().radius(nodeRadius).iterations(2));

    let linkSelection = graphLayer.append('g').attr('aria-hidden', 'true').selectAll('line');
    let nodeSelection = graphLayer.append('g').selectAll('g');

    function nodeRadius(node) {
        if (node.attributes.role === 'Person') return 27;
        const rank = Number(node.attributes.rang) || 3;
        return rank === 1 ? 31 : rank === 2 ? 24 : 18;
    }

    function circleRadius(node) {
        if (node.attributes.role === 'Project') return 13;
        if (node.attributes.role === 'Person') return 12;
        const rank = Number(node.attributes.rang) || 3;
        return rank === 1 ? 16 : rank === 2 ? 11 : 7;
    }

    function nodeColor(node) {
        if (node.attributes.role === 'Project') return '#c4a0ff';
        if (node.attributes.role === 'Person') return '#e89a72';
        if (node.attributes.role === 'Application Field') return '#5ff3df';
        return Number(node.attributes.rang) === 1 ? '#55c9ff' : '#3b91bd';
    }

    function idOf(value) {
        return typeof value === 'object' ? value.key : value;
    }

    function visibleLinkIdsFor(key) {
        const related = new Set([key]);
        linkSelection.each(link => {
            const source = idOf(link.source);
            const target = idOf(link.target);
            if (source === key) related.add(target);
            if (target === key) related.add(source);
        });
        return related;
    }

    function updateInspector(node = null) {
        const inspector = document.getElementById('graph-inspector');
        if (!inspector) return;
        if (!node) {
            inspector.innerHTML = `
                <span class="inspector-label">${labels.inspectorLabel || 'Active focus'}</span>
                <strong>${labels.inspectorIdleTitle || 'Explore the network'}</strong>
                <p>${labels.inspectorIdleText || 'Select a node to highlight its relationships.'}</p>`;
            return;
        }
        const related = visibleLinkIdsFor(node.key);
        const connections = Math.max(0, related.size - 1);
        const role = labels.roles?.[node.attributes.role] || node.attributes.role;
        const language = document.documentElement.lang;
        const connectionText = language === 'de'
            ? `${connections} direkte ${connections === 1 ? 'Verbindung' : 'Verbindungen'}`
            : language === 'fr'
                ? `${connections} ${connections === 1 ? 'relation directe' : 'relations directes'}`
                : `${connections} direct ${connections === 1 ? 'connection' : 'connections'}`;
        inspector.innerHTML = `
            <span class="inspector-label">${labels.inspectorLabel || 'Active focus'}</span>
            <strong>${node.attributes.label}</strong>
            <p>${role} · ${connectionText}</p>`;
        const appendLink = (text, href) => {
            const link = document.createElement('a');
            link.className = 'competence-link';
            link.textContent = text + ' →';
            link.href = href;
            inspector.appendChild(link);
        };
        if (node.attributes.role === 'Project') {
            const route = labels.projectRoute?.(node);
            if (route) appendLink(language === 'de' ? 'Projekt öffnen' : language === 'fr' ? 'Ouvrir le projet' : 'Open project', '#project/' + route);
        }
        if (competenceMap.has(node.key)) {
            const names = new Set([node, ...descendantsOf(node.key)].map(item => item.attributes.label));
            const descriptions = (labels.descriptions || []).filter(item => item.networkLabels.some(name => names.has(name)));
            descriptions.forEach(item => appendLink(item.title, '#competencies/' + item.id));
            if (!descriptions.length) appendLink(language === 'de' ? 'Kompetenzübersicht' : language === 'fr' ? 'Aperçu des compétences' : 'Expertise overview', '#competencies');
            projectNodes.filter(project => [...(adjacency.get(project.key) || [])].some(key =>
                names.has(competenceMap.get(key)?.attributes.label)
            )).forEach(project => {
                const route = labels.projectRoute?.(project);
                if (route) appendLink(project.attributes.label, '#project/' + route);
            });
        }
    }

    function applyFocus() {
        document.querySelectorAll('[data-competence-key]').forEach(button => {
            const selected = button.dataset.competenceKey === selectedKey;
            button.classList.toggle('is-selected', selected);
            button.setAttribute('aria-pressed', String(selected));
        });
        nodeSelection.attr('aria-pressed', node => String(node.key === selectedKey));
        if (!selectedKey) {
            nodeSelection.classed('is-active is-related is-dimmed', false);
            linkSelection.classed('is-active is-dimmed', false);
            updateInspector();
            return;
        }
        const related = visibleLinkIdsFor(selectedKey);
        nodeSelection
            .classed('is-active', node => node.key === selectedKey)
            .classed('is-related', node => node.key !== selectedKey && related.has(node.key))
            .classed('is-dimmed', node => !related.has(node.key));
        linkSelection
            .classed('is-active', item => idOf(item.source) === selectedKey || idOf(item.target) === selectedKey)
            .classed('is-dimmed', item => idOf(item.source) !== selectedKey && idOf(item.target) !== selectedKey);
        updateInspector(graphNodes.find(node => node.key === selectedKey));
    }

    function selectNode(key) {
        const wasSelected = selectedKey === key;
        selectedKey = key;
        if (competenceMap.has(key) && (hierarchy.children[key] || []).length) {
            if (wasSelected && expandedCompetencies.has(key)) expandedCompetencies.delete(key);
            else expandedCompetencies.add(key);
            syncCompetenceVisibility();
        } else applyFocus();
    }

    function descendantsOf(key) {
        const descendants = [];
        (hierarchy.children[key] || []).forEach(child => {
            descendants.push(child);
            descendants.push(...descendantsOf(child.key));
        });
        return descendants;
    }

    function setAllSubcategories(expanded) {
        expandedCompetencies.clear();
        if (expanded) {
            competenceNodes
                .filter(node => (hierarchy.children[node.key] || []).length)
                .forEach(node => expandedCompetencies.add(node.key));
        }
        syncCompetenceVisibility();
    }

    function syncCompetenceVisibility() {
        activeCompetencies.clear();
        hierarchy.roots.forEach(root => activeCompetencies.add(root.key));
        const addExpandedChildren = key => {
            if (!expandedCompetencies.has(key)) return;
            (hierarchy.children[key] || []).forEach(child => {
                activeCompetencies.add(child.key);
                addExpandedChildren(child.key);
            });
        };
        hierarchy.roots.forEach(root => addExpandedChildren(root.key));
        renderMethodTree();
        updateSubcategoryButton();
        updateGraph();
    }

    function toggleCompetence(key) {
        if (!(hierarchy.children[key] || []).length) return;
        if (expandedCompetencies.has(key)) expandedCompetencies.delete(key);
        else expandedCompetencies.add(key);
        syncCompetenceVisibility();
    }

    function updateGraph() {
        const visibleNodes = graphNodes.filter(node =>
            node.attributes.role === 'Person' ? activePeople.has(node.key) :
            node.attributes.role === 'Project' ? projectsVisible : activeCompetencies.has(node.key)
        );
        const visibleIds = new Set(visibleNodes.map(node => node.key));
        const visibleLinks = (projectsVisible ? [...hierarchyLinks, ...projectLinks] : graphLinks)
            .filter(item => visibleIds.has(idOf(item.source)) && visibleIds.has(idOf(item.target)));

        if (selectedKey && !visibleIds.has(selectedKey)) selectedKey = null;

        linkSelection = linkSelection.data(visibleLinks, item => `${idOf(item.source)}-${idOf(item.target)}`);
        linkSelection.exit().remove();
        linkSelection = linkSelection.enter()
            .append('line')
            .attr('class', item => `graph-link${item.hierarchy ? ' hierarchy-link' : ''}`)
            .attr('stroke-width', item => Math.max(1, Math.sqrt(item.weight) * 1.25))
            .merge(linkSelection);

        nodeSelection = nodeSelection.data(visibleNodes, node => node.key);
        nodeSelection.exit().remove();

        const nodeEnter = nodeSelection.enter()
            .append('g')
            .attr('class', node => {
                const rank = Number(node.attributes.rang) || 3;
                const role = node.attributes.role.toLowerCase().replace(/[^a-z]+/g, '-');
                return `graph-node rank-${rank} role-${role}`;
            })
            .attr('tabindex', 0)
            .attr('role', 'button')
            .attr('aria-label', node => `${node.attributes.label}, ${labels.roles?.[node.attributes.role] || node.attributes.role}`)
            .style('color', nodeColor)
            .on('click', (event, node) => {
                event.stopPropagation();
                if (event.defaultPrevented) return;
                selectNode(node.key);
            })
            .on('keydown', (event, node) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    selectNode(node.key);
                }
            })
            .call(d3.drag()
                .clickDistance(5)
                .on('start', dragStarted)
                .on('drag', dragged)
                .on('end', dragEnded));

        nodeEnter.append('circle')
            .attr('class', 'node-halo')
            .attr('r', node => circleRadius(node) + 9)
            .attr('fill', nodeColor)
            .attr('fill-opacity', .6)
            .attr('stroke', 'none');

        nodeEnter.append('circle')
            .attr('class', 'node-core')
            .attr('r', circleRadius)
            .attr('fill', nodeColor)
            .attr('fill-opacity', node => node.attributes.role === 'Method' && Number(node.attributes.rang) > 1 ? .88 : 1)
            .attr('stroke', node => node.attributes.role === 'Application Field' ? '#b8fff6' : '#d7f5ff')
            .attr('stroke-opacity', .72)
            .attr('stroke-width', 1.2);

        nodeEnter.append('text')
            .text(node => node.attributes.label)
            .attr('x', node => circleRadius(node) + 8)
            .attr('y', 4)
            .attr('font-size', node => Number(node.attributes.rang) === 1 ? '12px' : '10.5px')
            .attr('font-weight', node => Number(node.attributes.rang) === 1 ? 700 : 500)
            .attr('fill', '#dcebf1')
            .attr('paint-order', 'stroke')
            .attr('stroke', 'rgba(4, 12, 18, .88)')
            .attr('stroke-width', 3)
            .style('pointer-events', 'none');

        nodeSelection = nodeEnter.merge(nodeSelection);
        simulation.nodes(visibleNodes);
        simulation.force('link').links(visibleLinks);
        simulation.alpha(.9).restart();
        applyFocus();
    }

    const methodsList = document.getElementById('filter-methods-list');
    const peopleList = document.getElementById('filter-people-list');

    function renderMethodTree(items = hierarchy.roots, target = methodsList, level = 0) {
        if (!target) return;
        if (level === 0) target.replaceChildren();
        [...items]
            .sort((a, b) => a.attributes.label.localeCompare(b.attributes.label))
            .forEach(item => {
                const children = hierarchy.children[item.key] || [];
                const hasChildren = children.length > 0;
                const row = document.createElement('button');
                row.type = 'button';
                row.className = `competence-tree-item${level === 0 ? ' is-root' : ''}${hasChildren ? '' : ' is-leaf'}`;
                row.textContent = item.attributes.label;
                row.dataset.competenceKey = item.key;
                row.addEventListener('click', () => selectNode(item.key));
                if (hasChildren) {
                    row.setAttribute('aria-expanded', String(expandedCompetencies.has(item.key)));
                } else {
                    row.setAttribute('aria-label', item.attributes.label);
                }
                target.appendChild(row);

                if (hasChildren && expandedCompetencies.has(item.key)) {
                    const branch = document.createElement('div');
                    branch.className = 'competence-tree-children';
                    if (level === 0) {
                        const caption = document.createElement('div');
                        caption.className = 'competence-tree-caption';
                        caption.textContent = labels.subcategoriesLabel || 'Subcategories';
                        branch.appendChild(caption);
                    }
                    target.appendChild(branch);
                    renderMethodTree(children, branch, level + 1);
                }
            });
    }

    function updateSubcategoryButton() {
        const button = document.querySelector('[data-graph-action="toggle-all-subcategories"]');
        if (!button) return;
        const expandableKeys = competenceNodes
            .filter(node => (hierarchy.children[node.key] || []).length)
            .map(node => node.key);
        const allExpanded = expandableKeys.length > 0 && expandableKeys.every(key => expandedCompetencies.has(key));
        button.textContent = allExpanded
            ? labels.hideAllSubcategoriesLabel || 'Hide all subcategories'
            : labels.showAllSubcategoriesLabel || 'Show all subcategories';
        button.classList.toggle('is-danger', allExpanded);
        button.setAttribute('aria-pressed', String(allExpanded));
    }

    renderMethodTree();

    if (peopleList) {
        [...peopleNodes]
            .sort((a, b) => a.attributes.label.localeCompare(b.attributes.label))
            .forEach(person => {
                const row = document.createElement('label');
                row.className = 'filter-item';
                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.checked = activePeople.has(person.key);
                checkbox.dataset.graphGroup = 'people';
                checkbox.dataset.key = person.key;
                checkbox.addEventListener('change', () => {
                    if (checkbox.checked) activePeople.add(person.key);
                    else activePeople.delete(person.key);
                    updateGraph();
                });
                const text = document.createElement('span');
                text.textContent = person.attributes.label;
                row.append(checkbox, text);
                peopleList.appendChild(row);
            });
    }

    function setPeopleVisible(visible) {
        peopleVisible = visible;
        activePeople.clear();
        if (visible) peopleNodes.forEach(node => activePeople.add(node.key));
        document.querySelectorAll('[data-graph-group="people"]').forEach(checkbox => { checkbox.checked = visible; });
        const wrapper = container.closest('.methods-wrapper');
        wrapper?.classList.toggle('people-visible', visible);
        const visibilityButton = document.querySelector('[data-graph-action="toggle-people"]');
        const filterButton = document.querySelector('[data-graph-action="toggle-people-filter"]');
        const filterPanel = document.getElementById('people-filter-panel');
        if (visibilityButton) visibilityButton.textContent = visible
            ? labels.hidePeopleLabel || 'Hide people'
            : labels.showPeopleLabel || 'Show people';
        if (filterButton) filterButton.hidden = !visible;
        if (!visible) {
            peopleFilterOpen = false;
            if (filterPanel) filterPanel.hidden = true;
            if (filterButton) filterButton.textContent = labels.showPeopleFilterLabel || 'Filter people';
        }
        visibilityButton?.setAttribute('aria-pressed', String(visible));
        filterButton?.setAttribute('aria-expanded', String(peopleFilterOpen));
        updateGraph();
    }

    function togglePeopleFilter() {
        if (!peopleVisible) return;
        peopleFilterOpen = !peopleFilterOpen;
        const filterPanel = document.getElementById('people-filter-panel');
        const filterButton = document.querySelector('[data-graph-action="toggle-people-filter"]');
        if (filterPanel) filterPanel.hidden = !peopleFilterOpen;
        filterButton?.setAttribute('aria-expanded', String(peopleFilterOpen));
        if (filterButton) filterButton.textContent = peopleFilterOpen
            ? labels.hidePeopleFilterLabel || 'Close people filter'
            : labels.showPeopleFilterLabel || 'Filter people';
    }

    function setGroup(type, active) {
        if (type === 'people') {
            setPeopleVisible(active);
            return;
        }
        setAllSubcategories(active);
    }

    const onLegacyFilter = event => setGroup(event.detail.type, event.detail.active);
    window.addEventListener('saceda-graph-filter', onLegacyFilter);
    cleanupHandlers.push(() => window.removeEventListener('saceda-graph-filter', onLegacyFilter));

    document.querySelectorAll('[data-graph-action]').forEach(button => {
        const onClick = () => {
            switch (button.dataset.graphAction) {
                case 'toggle-projects':
                    projectsVisible = !projectsVisible;
                    button.setAttribute('aria-pressed', String(projectsVisible));
                    const language = document.documentElement.lang;
                    button.textContent = language === 'de'
                        ? (projectsVisible ? 'Projekte ausblenden' : 'Projekte einblenden')
                        : language === 'fr'
                            ? (projectsVisible ? 'Masquer les projets' : 'Afficher les projets')
                            : (projectsVisible ? 'Hide projects' : 'Show projects');
                    updateGraph();
                    break;
                case 'clear-focus':
                    selectedKey = null;
                    applyFocus();
                    break;
                case 'toggle-all-subcategories':
                    setAllSubcategories(!button.classList.contains('is-danger'));
                    break;
                case 'toggle-people':
                    setPeopleVisible(!peopleVisible);
                    break;
                case 'toggle-people-filter':
                    togglePeopleFilter();
                    break;
            }
        };
        button.addEventListener('click', onClick);
        cleanupHandlers.push(() => button.removeEventListener('click', onClick));
    });

    svg.on('click', event => {
        if (event.target?.closest?.('.graph-node')) return;
        selectedKey = null;
        applyFocus();
    });

    simulation.on('tick', () => {
        linkSelection
            .attr('x1', item => item.source.x)
            .attr('y1', item => item.source.y)
            .attr('x2', item => item.target.x)
            .attr('y2', item => item.target.y);
        nodeSelection.attr('transform', node => `translate(${node.x},${node.y})`);
    });

    function dragStarted(event, node) {
        if (!event.active) simulation.alphaTarget(.2).restart();
        node.fx = node.x;
        node.fy = node.y;
    }

    function dragged(event, node) {
        node.fx = event.x;
        node.fy = event.y;
    }

    function dragEnded(event, node) {
        if (!event.active) simulation.alphaTarget(0);
        node.fx = null;
        node.fy = null;
    }

    const resizeObserver = new ResizeObserver(entries => {
        const entry = entries[0];
        if (!entry) return;
        const nextWidth = Math.max(entry.contentRect.width, 360);
        const nextHeight = Math.max(entry.contentRect.height, 520);
        if (Math.abs(nextWidth - width) < 2 && Math.abs(nextHeight - height) < 2) return;
        width = nextWidth;
        height = nextHeight;
        svg.attr('viewBox', [0, 0, width, height]);
        simulation.force('center', d3.forceCenter(width / 2, height / 2));
        simulation.force('x', d3.forceX(width / 2).strength(.025));
        simulation.force('y', d3.forceY(height / 2).strength(.025));
        simulation.alpha(.4).restart();
    });
    resizeObserver.observe(container);

    updateGraph();

    window.__sacedaGraphCleanup = () => {
        cleanupHandlers.forEach(handler => handler());
        resizeObserver.disconnect();
        simulation.stop();
        svg.on('.zoom', null).on('click', null);
    };
};

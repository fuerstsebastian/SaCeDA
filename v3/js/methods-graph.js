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

    const rawNodes = fullData.nodes.map(node => ({ ...node, attributes: { ...node.attributes } }));
    const rawEdges = fullData.edges || [];
    const rawByKey = new Map(rawNodes.map(node => [node.key, node]));
    const rawMethodByLabel = new Map(
        rawNodes
            .filter(node => node.attributes.role === 'Method')
            .map(node => [node.attributes.label, node])
    );
    const peopleNodes = rawNodes.filter(node => node.attributes.role === 'Person');
    const projectNodes = rawNodes.filter(node => node.attributes.role === 'Project');
    const peopleMap = new Map(peopleNodes.map(node => [node.key, node]));
    const projectMap = new Map(projectNodes.map(node => [node.key, node]));

    const localizeLabel = typeof labels.localizeLabel === 'function' ? labels.localizeLabel : (v => v);
    const excludedMap = labels.excludedCompetenciesByPerson || { 'Sabine Hornung': new Set(['Network Analysis (SNA)']) };
    const isExcludedLabel = (personName, methodLabel) => {
        const excludedSet = excludedMap[personName];
        if (!excludedSet || !methodLabel) return false;
        return typeof excludedSet.has === 'function'
            ? excludedSet.has(methodLabel)
            : Array.isArray(excludedSet) && excludedSet.includes(methodLabel);
    };

    /* ---------------------------------------------------- 1. Neue 11-Kompetenzen-Hierarchie */
    const THEMATIC_ORDER = [
        'spatial-data',
        'gis',
        'simulation-statistics',
        'ai',
        'sna',
        'rdm',
        'theory',
        'outreach',
        'immersive',
        '3d',
        'object-material'
    ];

    const SUB_LABELS_BY_COMPETENCE = {
        'spatial-data': [
            'Geophysical Survey',
            'Remote Sensing & Aerial Photogrammetry',
            'Terrestrial Survey & 3D Scanning'
        ],
        'gis': [
            'Visibility & Path Analysis',
            'Proximity & Density Analysis',
            'Digital Cartography & WebGIS'
        ],
        'object-material': [
            '3D Digitization (Object)',
            'Imaging Techniques (2D/2.5D)',
            'Material Analysis',
            'Monitoring'
        ],
        '3d': [
            '3D Annotation',
            'Motion Capture'
        ],
        'rdm': [
            'Databases & Repositories',
            'Data Modelling & Ontologies'
        ],
        'ai': [
            'Predictive Modelling & Machine Learning'
        ],
        'simulation-statistics': [
            'Quantitative Analysis & Statistics',
            'Bayesian Modelling',
            'Agent-Based Modelling (ABM)'
        ],
        'theory': [
            'Methodological Reflection',
            'Theory of Digital Archaeology'
        ]
    };

    const THEMATIC_BRIDGES = [
        ['spatial-data', 'gis'],
        ['spatial-data', 'object-material'],
        ['object-material', '3d'],
        ['3d', 'immersive'],
        ['immersive', 'outreach'],
        ['3d', 'outreach'],
        ['gis', 'outreach'],
        ['gis', 'simulation-statistics'],
        ['simulation-statistics', 'ai'],
        ['simulation-statistics', 'sna'],
        ['sna', 'rdm'],
        ['ai', 'rdm'],
        ['object-material', 'rdm'],
        ['rdm', 'theory'],
        ['outreach', 'theory'],
        ['ai', 'theory']
    ];

    const rawAdjacency = new Map();
    const addRawAdj = (a, b) => {
        if (!rawAdjacency.has(a)) rawAdjacency.set(a, new Set());
        rawAdjacency.get(a).add(b);
    };
    rawEdges.forEach(edge => {
        addRawAdj(edge.source, edge.target);
        addRawAdj(edge.target, edge.source);
    });

    const defsInput = labels.competenceDefinitions || [];
    const defById = new Map(defsInput.map(def => [def.id, def]));
    const orderedDefs = [
        ...THEMATIC_ORDER.map(id => defById.get(id)).filter(Boolean),
        ...defsInput.filter(def => !THEMATIC_ORDER.includes(def.id))
    ];

    const hierarchy = { roots: [], children: {}, parents: {} };
    const competenceNodes = [];
    const competenceMap = new Map();
    const subNodeByRawKey = new Map();
    const rootProjects = new Map();
    const rootPeople = new Map();
    const subProjects = new Map();
    const subPeople = new Map();

    orderedDefs.forEach(def => {
        const rootKey = `comp:${def.id}`;
        const rootNode = {
            key: rootKey,
            competenceId: def.id,
            attributes: {
                role: 'Method',
                rang: 1,
                label: def.title,
                rawLabels: def.networkLabels || []
            }
        };
        hierarchy.roots.push(rootNode);
        hierarchy.children[rootKey] = [];
        hierarchy.parents[rootKey] = [];
        competenceNodes.push(rootNode);
        competenceMap.set(rootKey, rootNode);

        // Übernehme exakte Verbindungen aus der Kompetenzen-Darstellung
        const connProjects = new Set((def.connections?.projects || []).map(p => p.key).filter(k => projectMap.has(k)));
        const connPeople = new Set((def.connections?.people || []).map(p => p.key).filter(k => peopleMap.has(k)));
        rootProjects.set(rootKey, connProjects);
        rootPeople.set(rootKey, connPeople);

        // Unterkompetenzen unter dieser Hauptkompetenz anlegen
        const subLabels = SUB_LABELS_BY_COMPETENCE[def.id] || [];
        subLabels.forEach(rawLabel => {
            const rawMethod = rawMethodByLabel.get(rawLabel);
            if (!rawMethod) return;
            const subKey = `sub:${def.id}:${rawMethod.key}`;
            const subNode = {
                key: subKey,
                rawKey: rawMethod.key,
                competenceId: def.id,
                parentCompetenceKey: rootKey,
                attributes: {
                    role: 'Method',
                    rang: 2,
                    label: localizeLabel(rawMethod.attributes.label),
                    rawLabel: rawMethod.attributes.label
                }
            };
            hierarchy.children[subKey] = [];
            hierarchy.parents[subKey] = [rootNode];
            hierarchy.children[rootKey].push(subNode);
            competenceNodes.push(subNode);
            competenceMap.set(subKey, subNode);
            subNodeByRawKey.set(rawMethod.key, subNode);

            // Direkte Projekte dieser Unterkompetenz
            const directProjs = new Set();
            (rawAdjacency.get(rawMethod.key) || []).forEach(otherKey => {
                if (projectMap.has(otherKey)) {
                    directProjs.add(otherKey);
                    connProjects.add(otherKey);
                }
            });
            subProjects.set(subKey, directProjs);

            // Direkte & über Projekte abgeleitete Personen dieser Unterkompetenz
            const directPpl = new Set();
            (rawAdjacency.get(rawMethod.key) || []).forEach(otherKey => {
                const person = peopleMap.get(otherKey);
                if (person && !isExcludedLabel(person.attributes.label, rawMethod.attributes.label)) {
                    directPpl.add(otherKey);
                    connPeople.add(otherKey);
                }
            });
            directProjs.forEach(projKey => {
                (rawAdjacency.get(projKey) || []).forEach(otherKey => {
                    const person = peopleMap.get(otherKey);
                    if (person && !isExcludedLabel(person.attributes.label, rawMethod.attributes.label)) {
                        directPpl.add(otherKey);
                        connPeople.add(otherKey);
                    }
                });
            });
            subPeople.set(subKey, directPpl);
        });
    });

    // Projekt <-> Person Kanten aus network.json
    const projectPersonPairs = [];
    const projectPeopleMap = new Map(projectNodes.map(p => [p.key, new Set()]));
    const personProjectsMap = new Map(peopleNodes.map(p => [p.key, new Set()]));
    rawEdges.forEach(edge => {
        if (projectMap.has(edge.source) && peopleMap.has(edge.target)) {
            projectPeopleMap.get(edge.source).add(edge.target);
            personProjectsMap.get(edge.target).add(edge.source);
            projectPersonPairs.push({ source: edge.source, target: edge.target, weight: 1, kind: 'project-person' });
        } else if (projectMap.has(edge.target) && peopleMap.has(edge.source)) {
            projectPeopleMap.get(edge.target).add(edge.source);
            personProjectsMap.get(edge.source).add(edge.target);
            projectPersonPairs.push({ source: edge.target, target: edge.source, weight: 1, kind: 'project-person' });
        }
    });

    // Hierarchie-Kanten: Hauptkompetenz -> Unterkompetenz
    const hierarchyLinks = [];
    hierarchy.roots.forEach(root => {
        (hierarchy.children[root.key] || []).forEach(child => {
            hierarchyLinks.push({ source: root.key, target: child.key, weight: 1.4, hierarchy: true, kind: 'hierarchy' });
        });
    });

    // Thematische Querverbindungen zwischen verwandten Hauptkompetenzen
    const thematicLinks = [];
    THEMATIC_BRIDGES.forEach(([aId, bId]) => {
        const aKey = `comp:${aId}`;
        const bKey = `comp:${bId}`;
        if (competenceMap.has(aKey) && competenceMap.has(bKey)) {
            thematicLinks.push({ source: aKey, target: bKey, weight: 1, thematic: true, kind: 'thematic' });
        }
    });

    const graphNodes = [...competenceNodes, ...projectNodes, ...peopleNodes];
    const nodeByKey = new Map(graphNodes.map(node => [node.key, node]));

    const variant = document.documentElement.dataset.variant || 'v1';

    function kindOf(node) {
        const role = node.attributes.role;
        if (role === 'Person') return 'person';
        if (role === 'Project') return 'project';
        return Number(node.attributes.rang) === 1 ? 'competence' : 'sub';
    }

    function shapeOf(node) {
        const warmStyle = variant === 'v2' || variant === 'v3';
        switch (node.kind) {
            case 'competence':
                return warmStyle
                    ? { shape: 'circle', size: 17, extent: 20, collide: 70 }
                    : { shape: 'circle', size: 14, extent: 21, collide: 70 };
            case 'sub':
                return { shape: 'circle', size: 9, extent: 11, collide: 62 };
            case 'project':
                return { shape: 'square', size: 8, extent: 11, collide: 68 };
            case 'person':
                return { shape: 'circle', size: 7, extent: 9, collide: 54 };
            default:
                return { shape: 'circle', size: 8, extent: 10, collide: 52 };
        }
    }

    graphNodes.forEach(node => {
        node.kind = kindOf(node);
        node.spec = shapeOf(node);
    });

    /* ---------------------------------------------------- 2. Farbpalette & FX */
    const rootStyle = getComputedStyle(document.documentElement);
    const cssVar = (name, fallback) => rootStyle.getPropertyValue(name).trim() || fallback;
    const palette = {
        competence: cssVar('--g-competence', '#85cde0'),
        sub: cssVar('--g-sub', '#4e8aa3'),
        project: cssVar('--g-project', '#b69de3'),
        person: cssVar('--g-person', '#e5a67c'),
        link: cssVar('--g-link', 'rgba(154, 184, 196, 0.34)'),
        linkActive: cssVar('--g-link-active', '#a3dce9'),
        label: cssVar('--g-label', '#eef3f5'),
        ground: cssVar('--t-ground', '#06090c')
    };

    const wrapper = container.closest('.methods-wrapper');
    const fxValue = parseFloat(getComputedStyle(wrapper || document.documentElement).getPropertyValue('--graph-fx'));
    if (wrapper) wrapper.dataset.fx = (Number.isNaN(fxValue) ? 1 : fxValue) > 0 ? 'on' : 'off';

    const canAnimate = () => !(typeof reduceMotion === 'function'
        ? reduceMotion()
        : window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    const roleLabel = node => {
        if (node.kind === 'sub') return labels.roles?.Sub || labels.subcategoriesLabel || 'Unterkompetenz';
        return labels.roles?.[node.attributes.role] || node.attributes.role;
    };

    /* ---------------------------------------------------- 3. Zustand */
    const FADE_MS = 360;
    const activePeople = new Set();
    const activeCompetencies = new Set(hierarchy.roots.map(node => node.key));
    const expandedCompetencies = new Set();
    let peopleVisible = false;
    let projectsVisible = false;
    let peopleFilterOpen = false;
    const cleanupHandlers = [];
    const timers = new Map();
    let selectedKey = null;
    let hoveredKey = null;
    let focusSet = null;
    let activeGroupSet = null;
    let built = false;
    let shown = new Set();
    let currentVisibleLinks = [];
    let width = Math.max(container.clientWidth, 260);
    let height = Math.max(container.clientHeight, 520);
    let metrics = measure();

    function measure() {
        const stage = container.parentElement;
        const toolbar = stage?.querySelector('.graph-toolbar');
        const legend = stage?.querySelector('.graph-legend');
        const top = toolbar ? toolbar.offsetTop + toolbar.offsetHeight + 10 : 56;
        const bottom = legend && stage ? Math.max(0, stage.clientHeight - legend.offsetTop) + 10 : 48;
        const usableHeight = Math.max(240, height - top - bottom);
        const side = Math.max(260, Math.min(width, usableHeight));
        return {
            top,
            usableHeight,
            side,
            cx: width / 2,
            cy: top + usableHeight / 2,
            unit: Math.min(1.1, Math.max(0.7, side / 620))
        };
    }

    /* ---------------------------------------------------- 4. SVG & Zoom */
    container.innerHTML = '';
    const svg = d3.select(container)
        .append('svg')
        .attr('width', '100%')
        .attr('height', '100%')
        .attr('viewBox', [0, 0, width, height])
        .attr('preserveAspectRatio', 'xMidYMid meet')
        .attr('role', 'group')
        .attr('aria-label', container.getAttribute('aria-label') || 'Competence network')
        .style('--gn-competence', palette.competence)
        .style('--gn-sub', palette.sub)
        .style('--gn-project', palette.project)
        .style('--gn-person', palette.person)
        .style('--gn-link', palette.link)
        .style('--gn-link-active', palette.linkActive)
        .style('--gn-label', palette.label)
        .style('--gn-ground', palette.ground);

    const graphLayer = svg.append('g');
    const linkLayer = graphLayer.append('g').attr('aria-hidden', 'true');
    const nodeLayer = graphLayer.append('g');

    const zoom = d3.zoom()
        .scaleExtent([0.18, 3.2])
        .filter(event => (!event.button && (event.type !== 'wheel' || event.ctrlKey || event.metaKey)) && event.type !== 'dblclick')
        .on('zoom', event => graphLayer.attr('transform', event.transform));
    svg.call(zoom);
    svg.style('touch-action', 'pan-y');

    const rootIndex = new Map(hierarchy.roots.map((root, index) => [root.key, index]));
    const rootCount = Math.max(1, hierarchy.roots.length);

    function descendantsOf(key) {
        const descendants = [];
        (hierarchy.children[key] || []).forEach(child => {
            descendants.push(child);
            descendants.push(...descendantsOf(child.key));
        });
        return descendants;
    }

    function rootKeyOf(node) {
        if (node.kind === 'competence') return node.key;
        if (node.parentCompetenceKey) return node.parentCompetenceKey;
        return null;
    }

    function constellationScale() {
        if (projectsVisible && peopleVisible) return 1.48;
        if (projectsVisible || peopleVisible) return 1.32;
        if (expandedCompetencies.size > 0) return 1.15;
        return 1.0;
    }

    function anchor(node) {
        const rKey = rootKeyOf(node);
        const index = rootIndex.get(rKey);
        if (index === undefined) return { x: metrics.cx, y: metrics.cy };
        const angle = -Math.PI / 2 + (index * Math.PI * 2) / rootCount;
        const scale = constellationScale();
        const rx = Math.min(width * 0.37, 370) * scale;
        const ry = Math.min(metrics.usableHeight * 0.38, 255) * scale;
        if (node.kind === 'sub') {
            return {
                x: metrics.cx + Math.cos(angle) * (rx + 105),
                y: metrics.cy + Math.sin(angle) * (ry + 90)
            };
        }
        return {
            x: metrics.cx + Math.cos(angle) * rx,
            y: metrics.cy + Math.sin(angle) * ry
        };
    }

    /* ---------------------------------------------------- 5. Organische, ruhige Physik + Abstands-Trennung */
    function isInactiveNode(node) {
        if (focusSet) return !focusSet.has(node.key);
        if (activeGroupSet) return !activeGroupSet.has(node.key);
        return false;
    }

    function outerSeparationRadius() {
        const base = Math.max(Math.min(width, metrics.usableHeight) * 0.84, 520);
        if (projectsVisible && peopleVisible) return base + 170;
        if (projectsVisible || peopleVisible) return base + 120;
        return base + 55;
    }

    function targetX(node) {
        if (focusSet) {
            if (node.key === selectedKey) return metrics.cx;
            if (focusSet.has(node.key)) return metrics.cx;
            return anchor(node).x;
        }
        if (activeGroupSet) {
            if (activeGroupSet.has(node.key)) return metrics.cx;
            return anchor(node).x;
        }
        return anchor(node).x;
    }

    function targetY(node) {
        if (focusSet) {
            if (node.key === selectedKey) return metrics.cy;
            if (focusSet.has(node.key)) return metrics.cy;
            return anchor(node).y;
        }
        if (activeGroupSet) {
            if (activeGroupSet.has(node.key)) return metrics.cy;
            return anchor(node).y;
        }
        return anchor(node).y;
    }

    function xyStrength(node) {
        if (focusSet) {
            if (node.key === selectedKey) return 0.28;
            if (focusSet.has(node.key)) return 0.025;
            return 0.018;
        }
        if (activeGroupSet) {
            if (activeGroupSet.has(node.key)) return 0.032;
            return 0.022;
        }
        if (node.kind === 'competence') return 0.13;
        if (node.kind === 'sub') return 0.028;
        return 0.014;
    }

    function radialRadius(node) {
        if (isInactiveNode(node)) return outerSeparationRadius();
        return 0;
    }

    function radialStrength(node) {
        if (isInactiveNode(node)) return 0.52;
        return 0;
    }

    function chargeOf(node) {
        const crowded = (projectsVisible || peopleVisible) ? 1.38 : 1.05;
        if (isInactiveNode(node)) return -220 * metrics.unit;
        if (node.kind === 'competence') return -380 * crowded * metrics.unit;
        if (node.kind === 'project') return -440 * crowded * metrics.unit;
        if (node.kind === 'person') return -370 * crowded * metrics.unit;
        return -340 * crowded * metrics.unit;
    }

    function collideRadius(node) {
        const extra = (projectsVisible || peopleVisible) ? 1.12 : 1.0;
        return node.spec.collide * extra * metrics.unit;
    }

    function linkDistance(link) {
        if (link.kind === 'thematic') return 205 * metrics.unit;
        if (link.kind === 'hierarchy') return (projectsVisible || peopleVisible ? 148 : 134) * metrics.unit;
        if (link.kind === 'project-person') return 165 * metrics.unit;
        if (link.kind === 'project') return 188 * metrics.unit;
        return 172 * metrics.unit;
    }

    function linkStrength(link) {
        const s = idOf(link.source);
        const t = idOf(link.target);
        if (link.kind === 'thematic') {
            if (focusSet || activeGroupSet) return 0.008;
            return 0.04;
        }
        if (focusSet) {
            const bothActive = focusSet.has(s) && focusSet.has(t);
            if (!bothActive) return 0.02;
        } else if (activeGroupSet) {
            const bothActive = activeGroupSet.has(s) && activeGroupSet.has(t);
            if (!bothActive) return 0.02;
        }
        if (link.kind === 'hierarchy') return 0.52;
        if (link.kind === 'project') return 0.34;
        if (link.kind === 'project-person') return 0.24;
        return 0.26;
    }

    const simulation = d3.forceSimulation([])
        .alphaDecay(0.022)
        .velocityDecay(0.56)
        .alphaMin(0.004)
        .force('link', d3.forceLink([]).id(node => node.key).distance(linkDistance).strength(linkStrength))
        .force('charge', d3.forceManyBody().strength(chargeOf).distanceMax(540))
        .force('x', d3.forceX(targetX).strength(xyStrength))
        .force('y', d3.forceY(targetY).strength(xyStrength))
        .force('radial', d3.forceRadial(radialRadius, metrics.cx, metrics.cy).strength(radialStrength))
        .force('collide', d3.forceCollide().radius(collideRadius).strength(0.88).iterations(3));

    function refreshForces() {
        simulation.force('link').distance(linkDistance).strength(linkStrength);
        simulation.force('charge').strength(chargeOf);
        simulation.force('x').x(targetX).strength(xyStrength);
        simulation.force('y').y(targetY).strength(xyStrength);
        simulation.force('radial').radius(radialRadius).strength(radialStrength).x(metrics.cx).y(metrics.cy);
        simulation.force('collide').radius(collideRadius);
    }

    let linkSelection = linkLayer.selectAll('line');
    let nodeSelection = nodeLayer.selectAll('g');

    function idOf(value) {
        return typeof value === 'object' && value !== null ? value.key : value;
    }

    /* ---------------------------------------------------- 6. Dynamische Kanten-Berechnung */
    function computeVisibleLinks(visibleIds) {
        const linkMap = new Map();
        const addLink = (source, target, props) => {
            if (!visibleIds.has(source) || !visibleIds.has(target) || source === target) return;
            const pair = source < target ? `${source}||${target}` : `${target}||${source}`;
            if (!linkMap.has(pair)) {
                linkMap.set(pair, { source, target, weight: 1, ...props });
            }
        };

        // 1. Hierarchie-Kanten (Hauptkompetenz -> sichtbare Unterkompetenz)
        hierarchyLinks.forEach(link => addLink(link.source, link.target, { hierarchy: true, kind: 'hierarchy', weight: 1.4 }));

        // 2. Thematische Kanten zwischen Hauptkompetenzen (sehr dezent als Netzwerk-Grundstruktur)
        thematicLinks.forEach(link => addLink(link.source, link.target, { thematic: true, kind: 'thematic', weight: 1 }));

        // 3. Projekt-Kanten (bevorzugt über sichtbare Unterkompetenzen für klare Baumstruktur!)
        if (projectsVisible) {
            projectNodes.forEach(project => {
                if (!visibleIds.has(project.key)) return;
                hierarchy.roots.forEach(root => {
                    const children = hierarchy.children[root.key] || [];
                    const visibleSubs = children.filter(sub => visibleIds.has(sub.key) && subProjects.get(sub.key)?.has(project.key));
                    if (visibleSubs.length) {
                        visibleSubs.forEach(sub => addLink(sub.key, project.key, { kind: 'project', weight: 1.1 }));
                    } else if (rootProjects.get(root.key)?.has(project.key)) {
                        addLink(root.key, project.key, { kind: 'project', weight: 1.1 });
                    }
                });
            });
        }

        // 4. Personen-Kanten
        if (peopleVisible) {
            if (projectsVisible) {
                // Wenn Projekte sichtbar sind: Person <-> Projekt + direkte Personen-Kompetenz-Verbindungen für Personen ohne sichtbares Projekt
                projectPersonPairs.forEach(pair => addLink(pair.source, pair.target, { kind: 'project-person', weight: 1 }));
                peopleNodes.forEach(person => {
                    if (!visibleIds.has(person.key)) return;
                    const hasVisibleProject = [...(personProjectsMap.get(person.key) || [])].some(pk => visibleIds.has(pk));
                    if (!hasVisibleProject) {
                        hierarchy.roots.forEach(root => {
                            const children = hierarchy.children[root.key] || [];
                            const visibleSubs = children.filter(sub => visibleIds.has(sub.key) && subPeople.get(sub.key)?.has(person.key));
                            if (visibleSubs.length) {
                                visibleSubs.forEach(sub => addLink(sub.key, person.key, { kind: 'person', inferred: false, weight: 1 }));
                            } else if (rootPeople.get(root.key)?.has(person.key)) {
                                addLink(root.key, person.key, { kind: 'person', inferred: false, weight: 1 });
                            }
                        });
                    }
                });
            } else {
                // Nur Kompetenzen + Personen: Person <-> sichtbare Unterkompetenz (sonst Hauptkompetenz)
                peopleNodes.forEach(person => {
                    if (!visibleIds.has(person.key)) return;
                    hierarchy.roots.forEach(root => {
                        const children = hierarchy.children[root.key] || [];
                        const visibleSubs = children.filter(sub => visibleIds.has(sub.key) && subPeople.get(sub.key)?.has(person.key));
                        if (visibleSubs.length) {
                            visibleSubs.forEach(sub => addLink(sub.key, person.key, { kind: 'person', inferred: true, weight: 1 }));
                        } else if (rootPeople.get(root.key)?.has(person.key)) {
                            addLink(root.key, person.key, { kind: 'person', inferred: true, weight: 1 });
                        }
                    });
                });
            }
        }

        return [...linkMap.values()];
    }

    function directVisibleNeighbors(key, includeThematic = true) {
        const related = new Set([key]);
        currentVisibleLinks.forEach(link => {
            if (!includeThematic && link.kind === 'thematic') return;
            const source = idOf(link.source);
            const target = idOf(link.target);
            if (source === key) related.add(target);
            if (target === key) related.add(source);
        });
        return related;
    }

    function computeFocusSet(key) {
        if (!key) return null;
        const node = nodeByKey.get(key);
        if (!node) return null;
        const hasExtraLayers = projectsVisible || peopleVisible;
        const related = directVisibleNeighbors(key, !hasExtraLayers && !expandedCompetencies.has(key));
        // Wenn eine ausgeklappte Hauptkompetenz gewählt ist, gehören auch Projekte/Personen an ihren sichtbaren Unterkompetenzen zum Fokus!
        if (node.kind === 'competence' && expandedCompetencies.has(key)) {
            (hierarchy.children[key] || []).forEach(sub => {
                if (!shown.has(sub.key)) return;
                related.add(sub.key);
                directVisibleNeighbors(sub.key, false).forEach(other => {
                    const otherNode = nodeByKey.get(other);
                    if (otherNode && (otherNode.kind === 'project' || otherNode.kind === 'person')) {
                        related.add(other);
                    }
                });
            });
        }
        // Wenn Projekte UND Personen sichtbar sind: auch Personen an den fokussierten Projekten mit einbeziehen (Kompetenz -> Projekt -> Person)
        if ((node.kind === 'competence' || node.kind === 'sub') && projectsVisible && peopleVisible) {
            [...related].forEach(itemKey => {
                if (nodeByKey.get(itemKey)?.kind !== 'project') return;
                directVisibleNeighbors(itemKey, false).forEach(other => {
                    if (nodeByKey.get(other)?.kind === 'person') related.add(other);
                });
            });
        }
        return related;
    }

    function computeActiveGroupSet() {
        if (selectedKey || !(projectsVisible || peopleVisible) || expandedCompetencies.size === 0) return null;
        const group = new Set();
        expandedCompetencies.forEach(rootKey => {
            if (!shown.has(rootKey)) return;
            group.add(rootKey);
            directVisibleNeighbors(rootKey, false).forEach(k => {
                const n = nodeByKey.get(k);
                if (n && n.kind !== 'competence') group.add(k);
            });
            (hierarchy.children[rootKey] || []).forEach(sub => {
                if (!shown.has(sub.key)) return;
                group.add(sub.key);
                directVisibleNeighbors(sub.key, false).forEach(k => {
                    const n = nodeByKey.get(k);
                    if (n && n.kind !== 'competence') group.add(k);
                });
            });
        });
        return group.size ? group : null;
    }

    /* ---------------------------------------------------- 7. Hover-Aufleuchten (bidirektional) */
    function setHoverNode(key) {
        if (hoveredKey === key) return;
        hoveredKey = key;
        applyHover();
    }

    function applyHover() {
        if (!hoveredKey || !shown.has(hoveredKey)) {
            nodeSelection.classed('is-hovered is-hover-neighbor', false);
            linkSelection.classed('is-hover-link', false);
            document.querySelectorAll('#filter-methods-list [data-competence-key].is-hovered')
                .forEach(el => el.classList.remove('is-hovered'));
            return;
        }
        const includeThematic = !(projectsVisible || peopleVisible) && !expandedCompetencies.has(hoveredKey) && !selectedKey;
        const neighbors = directVisibleNeighbors(hoveredKey, includeThematic);
        nodeSelection
            .classed('is-hovered', node => node.key === hoveredKey)
            .classed('is-hover-neighbor', node => node.key !== hoveredKey && neighbors.has(node.key));
        linkSelection.classed('is-hover-link', item => {
            if (!includeThematic && item.kind === 'thematic') return false;
            return idOf(item.source) === hoveredKey || idOf(item.target) === hoveredKey;
        });
        document.querySelectorAll('#filter-methods-list [data-competence-key]').forEach(el => {
            el.classList.toggle('is-hovered', el.dataset.competenceKey === hoveredKey);
        });
        nodeSelection.filter(node => node.key === hoveredKey).raise();
    }

    /* ---------------------------------------------------- 8. Rechtes Fenster „Aktiver Fokus“ */
    function syncRightDockVisibility() {
        const dock = document.getElementById('explorer-right-dock');
        const inspector = document.getElementById('graph-inspector');
        const filterPanel = document.getElementById('people-filter-panel');
        const showInspector = Boolean((projectsVisible || peopleVisible) && selectedKey && nodeByKey.has(selectedKey));
        const showPeopleFilter = Boolean(peopleVisible && peopleFilterOpen);
        const showDock = showInspector || showPeopleFilter;

        if (inspector) inspector.hidden = !showInspector;
        if (filterPanel) filterPanel.hidden = !showPeopleFilter;
        if (dock) {
            dock.hidden = !showDock;
            dock.classList.toggle('is-open', showDock);
        }
        wrapper?.classList.toggle('has-right-dock', showDock);
        return showInspector;
    }

    function bindHoverHighlight(el, nodeKey) {
        if (!nodeKey) return;
        el.addEventListener('pointerenter', () => setHoverNode(nodeKey));
        el.addEventListener('pointerleave', () => { if (hoveredKey === nodeKey) setHoverNode(null); });
        el.addEventListener('focus', () => setHoverNode(nodeKey));
        el.addEventListener('blur', () => { if (hoveredKey === nodeKey) setHoverNode(null); });
    }

    function updateInspector(node = null) {
        const inspector = document.getElementById('graph-inspector');
        const show = syncRightDockVisibility();
        if (!inspector || !show || !node) {
            if (inspector) inspector.innerHTML = '';
            return;
        }

        const language = document.documentElement.lang;
        const relatedIds = focusSet || directVisibleNeighbors(node.key, false);
        const connections = Math.max(0, relatedIds.size - 1);
        const role = roleLabel(node);
        const connectionText = language === 'de'
            ? `${connections} sichtbare ${connections === 1 ? 'Verbindung' : 'Verbindungen'}`
            : language === 'fr'
                ? `${connections} ${connections === 1 ? 'relation visible' : 'relations visibles'}`
                : `${connections} visible ${connections === 1 ? 'connection' : 'connections'}`;

        inspector.innerHTML = `
            <div class="inspector-head">
                <span class="inspector-label">${escapeHtml(labels.inspectorLabel || 'Aktiver Fokus')}</span>
                <button type="button" class="inspector-close" aria-label="${escapeHtml(labels.inspectorClose || 'Schließen')}">×</button>
            </div>
            <div class="inspector-hero">
                <span class="inspector-role-badge kind-${node.kind}"><i class="inspector-mark" aria-hidden="true"></i>${escapeHtml(role)}</span>
                <h3 class="inspector-title">${escapeHtml(node.attributes.label)}</h3>
                <p class="inspector-meta">${escapeHtml(connectionText)}</p>
            </div>
            <div class="inspector-sections"></div>`;

        inspector.querySelector('.inspector-close')?.addEventListener('click', () => changeFocus(null));
        const sectionsEl = inspector.querySelector('.inspector-sections');

        const addPrimaryAction = (text, href, onNavigate) => {
            const link = document.createElement('a');
            link.className = `inspector-primary-link kind-${node.kind}`;
            link.href = href;
            link.textContent = `${text} →`;
            if (onNavigate) {
                link.addEventListener('click', event => {
                    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    onNavigate();
                });
            }
            sectionsEl.appendChild(link);
        };

        const addGroup = (kind, heading, items) => {
            if (!items.length) return;
            const section = document.createElement('section');
            section.className = `inspector-group kind-${kind}`;
            const title = document.createElement('h4');
            title.className = 'inspector-group-title';
            title.innerHTML = `<i class="inspector-mark" aria-hidden="true"></i><span>${escapeHtml(heading)}</span><span class="inspector-group-count">${items.length}</span>`;
            const list = document.createElement('div');
            list.className = 'inspector-items';

            items.forEach(item => {
                let el;
                if (item.href) {
                    el = document.createElement('a');
                    el.href = item.href;
                    el.className = `inspector-item kind-${kind}`;
                    el.innerHTML = `<span>${escapeHtml(item.label)}</span><span class="inspector-arrow" aria-hidden="true">→</span>`;
                    if (item.onClick) {
                        el.addEventListener('click', event => {
                            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                            event.preventDefault();
                            item.onClick();
                        });
                    }
                } else {
                    el = document.createElement('button');
                    el.type = 'button';
                    el.className = `inspector-item kind-${kind}`;
                    el.innerHTML = `<span>${escapeHtml(item.label)}</span>`;
                    if (item.onClick) el.addEventListener('click', item.onClick);
                }
                if (item.nodeKey) bindHoverHighlight(el, item.nodeKey);
                list.appendChild(el);
            });

            section.append(title, list);
            sectionsEl.appendChild(section);
        };

        const sortByLabel = (a, b) => a.label.localeCompare(b.label, language);

        if (node.kind === 'competence') {
            addPrimaryAction(
                labels.inspectorOpenCompetence || 'Kompetenzbeschreibung öffnen',
                `#competencies/${node.competenceId}`,
                () => {
                    history.pushState({}, '', `#competencies/${node.competenceId}`);
                    renderPage('competencies', null, true);
                }
            );

            // Unterkompetenzen
            const subs = (hierarchy.children[node.key] || []).map(sub => ({
                label: sub.attributes.label,
                nodeKey: sub.key,
                onClick: () => {
                    if (!expandedCompetencies.has(node.key)) expandedCompetencies.add(node.key);
                    selectedKey = sub.key;
                    syncCompetenceVisibility();
                }
            })).sort(sortByLabel);
            addGroup('sub', labels.inspectorSubcompetences || 'Unterkompetenzen', subs);

            // Forschungsprojekte
            const projs = [...(rootProjects.get(node.key) || [])]
                .map(pk => projectMap.get(pk))
                .filter(Boolean)
                .map(proj => {
                    const route = labels.projectRoute?.(proj);
                    return {
                        label: proj.attributes.label,
                        nodeKey: proj.key,
                        href: route ? `#project/${route}` : null,
                        onClick: route
                            ? () => navigateToPage('projects', route)
                            : () => { if (projectsVisible) changeFocus(proj.key); }
                    };
                }).sort(sortByLabel);
            addGroup('project', labels.inspectorProjects || 'Forschungsprojekte', projs);

            // Personen (wenn Personen eingeblendet sind oder als Übersicht)
            if (peopleVisible) {
                const ppl = [...(rootPeople.get(node.key) || [])]
                    .filter(pk => activePeople.has(pk))
                    .map(pk => peopleMap.get(pk))
                    .filter(Boolean)
                    .map(person => ({
                        label: person.attributes.label,
                        nodeKey: person.key,
                        href: `#people/${encodeURIComponent(person.attributes.label)}`,
                        onClick: () => navigateToPage('people', person.attributes.label)
                    })).sort(sortByLabel);
                addGroup('person', labels.inspectorPeople || 'Personen', ppl);
            }
        } else if (node.kind === 'sub') {
            const parent = competenceMap.get(node.parentCompetenceKey);
            if (parent) {
                addGroup('competence', labels.inspectorCompetence || 'Kompetenz', [{
                    label: parent.attributes.label,
                    nodeKey: parent.key,
                    href: `#competencies/${parent.competenceId}`,
                    onClick: () => {
                        history.pushState({}, '', `#competencies/${parent.competenceId}`);
                        renderPage('competencies', null, true);
                    }
                }]);
            }
            const projs = [...(subProjects.get(node.key) || [])]
                .map(pk => projectMap.get(pk))
                .filter(Boolean)
                .map(proj => {
                    const route = labels.projectRoute?.(proj);
                    return {
                        label: proj.attributes.label,
                        nodeKey: proj.key,
                        href: route ? `#project/${route}` : null,
                        onClick: route
                            ? () => navigateToPage('projects', route)
                            : () => { if (projectsVisible) changeFocus(proj.key); }
                    };
                }).sort(sortByLabel);
            addGroup('project', labels.inspectorProjects || 'Forschungsprojekte', projs);

            if (peopleVisible) {
                const ppl = [...(subPeople.get(node.key) || [])]
                    .filter(pk => activePeople.has(pk))
                    .map(pk => peopleMap.get(pk))
                    .filter(Boolean)
                    .map(person => ({
                        label: person.attributes.label,
                        nodeKey: person.key,
                        href: `#people/${encodeURIComponent(person.attributes.label)}`,
                        onClick: () => navigateToPage('people', person.attributes.label)
                    })).sort(sortByLabel);
                addGroup('person', labels.inspectorPeople || 'Personen', ppl);
            }
        } else if (node.kind === 'project') {
            const route = labels.projectRoute?.(node);
            if (route) {
                addPrimaryAction(
                    labels.inspectorOpenProject || 'Projekt öffnen',
                    `#project/${route}`,
                    () => navigateToPage('projects', route)
                );
            }
            const comps = hierarchy.roots
                .filter(root => rootProjects.get(root.key)?.has(node.key))
                .map(root => ({
                    label: root.attributes.label,
                    nodeKey: root.key,
                    href: `#competencies/${root.competenceId}`,
                    onClick: () => {
                        history.pushState({}, '', `#competencies/${root.competenceId}`);
                        renderPage('competencies', null, true);
                    }
                })).sort(sortByLabel);
            addGroup('competence', labels.inspectorCompetences || 'Kompetenzen', comps);

            const subs = competenceNodes
                .filter(n => n.kind === 'sub' && subProjects.get(n.key)?.has(node.key))
                .map(sub => ({
                    label: sub.attributes.label,
                    nodeKey: sub.key,
                    onClick: () => {
                        expandedCompetencies.add(sub.parentCompetenceKey);
                        selectedKey = sub.key;
                        syncCompetenceVisibility();
                    }
                })).sort(sortByLabel);
            addGroup('sub', labels.inspectorSubcompetences || 'Unterkompetenzen', subs);

            const ppl = [...(projectPeopleMap.get(node.key) || [])]
                .map(pk => peopleMap.get(pk))
                .filter(Boolean)
                .map(person => ({
                    label: person.attributes.label,
                    nodeKey: peopleVisible ? person.key : null,
                    href: `#people/${encodeURIComponent(person.attributes.label)}`,
                    onClick: () => navigateToPage('people', person.attributes.label)
                })).sort(sortByLabel);
            addGroup('person', labels.inspectorPeople || 'Personen', ppl);
        } else if (node.kind === 'person') {
            addPrimaryAction(
                labels.inspectorOpenPerson || 'Im Team anzeigen',
                `#people/${encodeURIComponent(node.attributes.label)}`,
                () => navigateToPage('people', node.attributes.label)
            );
            const comps = hierarchy.roots
                .filter(root => rootPeople.get(root.key)?.has(node.key))
                .map(root => ({
                    label: root.attributes.label,
                    nodeKey: root.key,
                    href: `#competencies/${root.competenceId}`,
                    onClick: () => {
                        history.pushState({}, '', `#competencies/${root.competenceId}`);
                        renderPage('competencies', null, true);
                    }
                })).sort(sortByLabel);
            addGroup('competence', labels.inspectorCompetences || 'Kompetenzen', comps);

            const projs = [...(personProjectsMap.get(node.key) || [])]
                .map(pk => projectMap.get(pk))
                .filter(Boolean)
                .map(proj => {
                    const route = labels.projectRoute?.(proj);
                    return {
                        label: proj.attributes.label,
                        nodeKey: projectsVisible ? proj.key : null,
                        href: route ? `#project/${route}` : null,
                        onClick: route ? () => navigateToPage('projects', route) : null
                    };
                }).sort(sortByLabel);
            addGroup('project', labels.inspectorProjects || 'Forschungsprojekte', projs);
        }
    }

    /* ---------------------------------------------------- 9. Fokus & Ein-/Ausklappen (100% synchron!) */
    function applyFocus() {
        const clearButton = document.querySelector('[data-graph-action="clear-focus"]');
        if (clearButton) clearButton.disabled = !selectedKey;

        document.querySelectorAll('#filter-methods-list [data-competence-key]').forEach(button => {
            const key = button.dataset.competenceKey;
            const selected = key === selectedKey;
            button.classList.toggle('is-selected', selected);
            button.setAttribute('aria-pressed', String(selected));
        });

        nodeSelection
            .attr('aria-pressed', node => String(node.key === selectedKey))
            .classed('is-expanded', node => expandedCompetencies.has(node.key));

        if (!selectedKey) {
            focusSet = null;
            activeGroupSet = computeActiveGroupSet();
            if (activeGroupSet) {
                nodeSelection
                    .classed('is-active', false)
                    .classed('is-related', node => activeGroupSet.has(node.key))
                    .classed('is-dimmed', node => !activeGroupSet.has(node.key));
                linkSelection
                    .classed('is-active', item => item.kind !== 'thematic' && activeGroupSet.has(idOf(item.source)) && activeGroupSet.has(idOf(item.target)))
                    .classed('is-dimmed', item => !(activeGroupSet.has(idOf(item.source)) && activeGroupSet.has(idOf(item.target))));
            } else {
                nodeSelection.classed('is-active is-related is-dimmed', false);
                linkSelection.classed('is-active', item => item.kind === 'hierarchy' && expandedCompetencies.has(idOf(item.source)))
                    .classed('is-dimmed', false);
            }
            updateInspector(null);
            applyHover();
            return;
        }

        activeGroupSet = null;
        focusSet = computeFocusSet(selectedKey);
        nodeSelection
            .classed('is-active', node => node.key === selectedKey)
            .classed('is-related', node => node.key !== selectedKey && focusSet.has(node.key))
            .classed('is-dimmed', node => !focusSet.has(node.key));
        linkSelection
            .classed('is-active', item => {
                const s = idOf(item.source);
                const t = idOf(item.target);
                if (item.kind === 'thematic' && (projectsVisible || peopleVisible || expandedCompetencies.has(selectedKey))) return false;
                return s === selectedKey || t === selectedKey || (focusSet.has(s) && focusSet.has(t) && item.kind !== 'thematic');
            })
            .classed('is-dimmed', item => {
                const s = idOf(item.source);
                const t = idOf(item.target);
                return !(focusSet.has(s) && focusSet.has(t));
            });

        updateInspector(nodeByKey.get(selectedKey));
        applyHover();
    }

    function changeFocus(key) {
        selectedKey = key;
        applyFocus();
        refreshForces();
        if (focusSet && (projectsVisible || peopleVisible)) {
            simulation.alpha(0.52).tick(48);
            paintGraph();
            fitView(true, 1.05, true);
            if (canAnimate()) simulation.alpha(0.32).restart();
            else simulation.stop();
        } else if (!key && built) {
            simulation.alpha(0.45).tick(35);
            paintGraph();
            fitView(true, 1.12, false);
            if (canAnimate()) simulation.alpha(0.28).restart();
            else simulation.stop();
        } else {
            settle(0.42);
        }
    }

    function collapseCompetence(key) {
        expandedCompetencies.delete(key);
        const hiddenKeys = new Set(descendantsOf(key).map(n => n.key));
        hiddenKeys.forEach(k => expandedCompetencies.delete(k));
        if (selectedKey === key || hiddenKeys.has(selectedKey)) {
            selectedKey = null;
        }
    }

    function selectNode(key) {
        const node = nodeByKey.get(key);
        if (!node) return;
        const hasChildren = competenceMap.has(key) && (hierarchy.children[key] || []).length > 0;
        if (hasChildren) {
            if (expandedCompetencies.has(key)) {
                collapseCompetence(key);
            } else {
                expandedCompetencies.add(key);
                selectedKey = key;
            }
            syncCompetenceVisibility();
        } else {
            changeFocus(selectedKey === key ? null : key);
        }
    }

    function setAllSubcategories(expanded) {
        expandedCompetencies.clear();
        if (expanded) {
            hierarchy.roots
                .filter(node => (hierarchy.children[node.key] || []).length > 0)
                .forEach(node => expandedCompetencies.add(node.key));
        } else if (selectedKey && nodeByKey.get(selectedKey)?.kind === 'sub') {
            selectedKey = null;
        }
        syncCompetenceVisibility(true);
    }

    function syncCompetenceVisibility(shouldFit = false) {
        const focusedKey = document.activeElement?.dataset?.competenceKey;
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
        updateGraph(shouldFit);
        if (focusedKey) {
            methodsList?.querySelector(`[data-competence-key="${CSS.escape(focusedKey)}"]`)?.focus({ preventScroll: true });
        }
    }

    /* ---------------------------------------------------- 10. Ein-/Ausblenden & Knoten-Aufbau */
    const isLeaving = function () { return this.classList.contains('is-leaving'); };
    const notLeaving = function () { return !this.classList.contains('is-leaving'); };
    const clearEntering = function (event) {
        if (event.target === this) this.classList.remove('is-entering');
    };

    function fadeOut(selection, focusable) {
        if (selection.empty()) return;
        if (!canAnimate()) {
            selection.remove();
            return;
        }
        selection.classed('is-leaving', true);
        if (focusable) selection.attr('tabindex', -1).attr('aria-hidden', 'true');
        selection.each(function () {
            const element = this;
            const finish = () => {
                if (!element.classList.contains('is-leaving')) return;
                clearTimeout(timers.get(element));
                timers.delete(element);
                element.remove();
            };
            element.addEventListener('transitionend', event => {
                if (event.target === element && event.propertyName === 'opacity') finish();
            }, { once: true });
            clearTimeout(timers.get(element));
            timers.set(element, setTimeout(finish, FADE_MS * 4));
        });
    }

    function revive(selection, focusable) {
        const returning = selection.filter(isLeaving);
        if (returning.empty()) return;
        returning.each(function () {
            clearTimeout(timers.get(this));
            timers.delete(this);
        });
        returning.classed('is-leaving', false);
        if (focusable) returning.attr('tabindex', 0).attr('aria-hidden', null);
    }

    function seedEntering(visibleNodes, visibleLinks) {
        const fading = new Set(nodeLayer.selectChildren('g.graph-node.is-leaving').data().map(node => node.key));
        const entering = visibleNodes.filter(node => !shown.has(node.key) && !fading.has(node.key));
        if (!entering.length) return;

        const neighbours = new Map();
        const connect = (a, b) => {
            if (!neighbours.has(a)) neighbours.set(a, []);
            neighbours.get(a).push(b);
        };
        visibleLinks.forEach(link => {
            connect(idOf(link.source), idOf(link.target));
            connect(idOf(link.target), idOf(link.source));
        });

        entering.forEach((node, index) => {
            const peers = (neighbours.get(node.key) || [])
                .map(key => nodeByKey.get(key))
                .filter(peer => peer && shown.has(peer.key) && Number.isFinite(peer.x));
            const goldenAngle = (index + 1) * 2.399963;
            let x;
            let y;
            if (!built) {
                ({ x, y } = anchor(node));
            } else if (node.kind === 'sub' && node.parentCompetenceKey) {
                const parent = nodeByKey.get(node.parentCompetenceKey);
                const siblings = hierarchy.children[node.parentCompetenceKey] || [];
                const sibIndex = Math.max(0, siblings.findIndex(s => s.key === node.key));
                const baseAngle = Math.atan2((parent?.y ?? metrics.cy) - metrics.cy, (parent?.x ?? metrics.cx) - metrics.cx);
                const spread = siblings.length > 1 ? ((sibIndex / (siblings.length - 1)) - 0.5) * 1.95 : 0;
                const ang = baseAngle + spread;
                x = (parent?.x ?? metrics.cx) + Math.cos(ang) * 130;
                y = (parent?.y ?? metrics.cy) + Math.sin(ang) * 130;
            } else if (peers.length) {
                x = d3.mean(peers, peer => peer.x);
                y = d3.mean(peers, peer => peer.y);
                const dx = x - metrics.cx;
                const dy = y - metrics.cy;
                const len = Math.hypot(dx, dy) || 1;
                x += (dx / len) * 65 + Math.cos(goldenAngle) * 32;
                y += (dy / len) * 65 + Math.sin(goldenAngle) * 32;
            } else {
                x = metrics.cx + Math.cos(goldenAngle) * 240;
                y = metrics.cy + Math.sin(goldenAngle) * 190;
            }
            node.x = x;
            node.y = y;
            node.vx = 0;
            node.vy = 0;
        });
    }

    function buildNode(selection) {
        selection.each(function (node) {
            const item = d3.select(this);
            const { shape, size, extent } = node.spec;

            item.append('circle')
                .attr('class', 'node-hit-area')
                .attr('r', Math.max(20, extent + 10))
                .attr('fill', 'transparent');

            if (node.kind === 'competence') {
                item.append('circle')
                    .attr('class', 'node-orbit')
                    .attr('r', extent + 9);
            }

            item.append('circle')
                .attr('class', 'node-halo')
                .attr('r', node.kind === 'competence' ? extent + 11 : extent + 8);

            if (node.kind === 'competence') {
                item.append('circle')
                    .attr('class', 'node-ring')
                    .attr('r', extent);
            }

            if (shape === 'square') {
                item.append('rect')
                    .attr('class', 'node-core shape-square')
                    .attr('x', -size)
                    .attr('y', -size)
                    .attr('width', size * 2)
                    .attr('height', size * 2)
                    .attr('rx', 2.5);
            } else {
                item.append('circle')
                    .attr('class', 'node-core shape-circle')
                    .attr('r', size);
            }

            item.append('circle')
                .attr('class', 'node-select')
                .attr('r', extent + 6);

            item.append('circle')
                .attr('class', 'node-focus')
                .attr('r', extent + 10);

            const maxChars = node.kind === 'competence' ? 22 : 24;
            item.append('text')
                .attr('text-anchor', 'middle')
                .attr('transform', `translate(0,${extent + 17})`)
                .attr('font-size', node.kind === 'competence' ? '12.5px' : '11px')
                .attr('font-weight', node.kind === 'competence' ? 700 : 500)
                .style('pointer-events', 'none')
                .each(function () {
                    const lines = [];
                    node.attributes.label.split(/\s+/).forEach(word => {
                        if (!lines.length || (lines[lines.length - 1] + ' ' + word).length > maxChars) {
                            lines.push(word);
                        } else {
                            lines[lines.length - 1] += ' ' + word;
                        }
                    });
                    lines.forEach((line, idx) => {
                        d3.select(this).append('tspan')
                            .attr('x', 0)
                            .attr('dy', idx ? '1.22em' : 0)
                            .text(line);
                    });
                });
        });
    }

    function updateGraph(shouldFit = false) {
        const animate = built && canAnimate();
        const visibleNodes = graphNodes.filter(node =>
            node.attributes.role === 'Person' ? activePeople.has(node.key) :
            node.attributes.role === 'Project' ? projectsVisible : activeCompetencies.has(node.key)
        );
        const visibleIds = new Set(visibleNodes.map(node => node.key));
        const visibleLinks = computeVisibleLinks(visibleIds);
        currentVisibleLinks = visibleLinks;

        if (selectedKey && !visibleIds.has(selectedKey)) selectedKey = null;
        if (hoveredKey && !visibleIds.has(hoveredKey)) hoveredKey = null;

        const count = document.getElementById('graph-count');
        if (count) count.textContent = `${visibleNodes.length} ${t('graph_status')}`;
        const provenance = document.getElementById('graph-provenance');
        if (provenance) provenance.hidden = !visibleLinks.some(link => link.inferred);

        seedEntering(visibleNodes, visibleLinks);
        // Keine harte Fixierung, damit alle Knoten immer sanft und organisch ziehbar bleiben
        visibleNodes.forEach(node => {
            if (!node._dragging) {
                node.fx = null;
                node.fy = null;
            }
        });

        const linkKey = item => `${idOf(item.source)}--${idOf(item.target)}`;
        const linkJoin = linkLayer.selectChildren('line').data(visibleLinks, linkKey);
        fadeOut(linkJoin.exit().filter(notLeaving), false);
        revive(linkJoin, false);
        const linkEnter = linkJoin.enter()
            .append('line')
            .attr('class', item => `graph-link kind-${item.kind || 'default'}${item.hierarchy ? ' hierarchy-link' : ''}${item.thematic ? ' thematic-link' : ''}${item.inferred ? ' inferred-link' : ''}`)
            .attr('stroke-width', item => item.hierarchy ? 1.8 : item.thematic ? 1 : Math.max(1.1, Math.sqrt(item.weight || 1) * 1.25));
        if (animate) linkEnter.classed('is-entering', true).on('animationend', clearEntering);
        linkSelection = linkEnter.merge(linkJoin);

        const nodeJoin = nodeLayer.selectChildren('g.graph-node').data(visibleNodes, node => node.key);
        fadeOut(nodeJoin.exit().filter(notLeaving), true);
        revive(nodeJoin, true);
        const nodeEnter = nodeJoin.enter()
            .append('g')
            .attr('class', node => {
                const rank = Number(node.attributes.rang) || 3;
                const role = node.attributes.role.toLowerCase().replace(/[^a-z]+/g, '-');
                return `graph-node rank-${rank} role-${role} kind-${node.kind}`;
            })
            .attr('tabindex', 0)
            .attr('role', 'button')
            .attr('aria-label', node => `${node.attributes.label}, ${roleLabel(node)}`)
            .on('pointerenter', (event, node) => setHoverNode(node.key))
            .on('pointerleave', (event, node) => { if (hoveredKey === node.key) setHoverNode(null); })
            .on('click', (event, node) => {
                event.stopPropagation();
                if (event.defaultPrevented) return;
                selectNode(node.key);
            })
            .on('keydown', (event, node) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    selectNode(node.key);
                } else if (event.key === 'Escape' && selectedKey) {
                    changeFocus(null);
                }
            })
            .call(d3.drag()
                .clickDistance(5)
                .on('start', dragStarted)
                .on('drag', dragged)
                .on('end', dragEnded));
        buildNode(nodeEnter);
        if (animate) nodeEnter.classed('is-entering', true).on('animationend', clearEntering);
        nodeSelection = nodeEnter.merge(nodeJoin);

        shown = visibleIds;
        simulation.nodes(visibleNodes);
        simulation.force('link').links(visibleLinks);
        applyFocus();
        refreshForces();
        paintGraph();

        if (!built) {
            simulation.alpha(1).tick(240);
            simulation.stop();
            paintGraph();
        } else if (shouldFit) {
            if (!canAnimate()) {
                simulation.alpha(1).tick(220);
                simulation.stop();
                paintGraph();
                fitView(false, 1.12, Boolean(focusSet));
            } else {
                simulation.alpha(0.55).tick(55);
                paintGraph();
                fitView(true, 1.12, Boolean(focusSet));
                simulation.alpha(0.36).restart();
            }
        } else {
            settle(0.42);
            if (focusSet && (projectsVisible || peopleVisible)) {
                simulation.alpha(0.52).tick(48);
                paintGraph();
                fitView(true, 1.05, true);
                if (canAnimate()) simulation.alpha(0.32).restart();
                else simulation.stop();
            }
        }
    }

    function settle(alpha) {
        if (!canAnimate()) {
            simulation.alpha(1).tick(240);
            simulation.stop();
            paintGraph();
        } else {
            simulation.alpha(Math.max(simulation.alpha(), alpha)).restart();
        }
    }

    /* ---------------------------------------------------- 11. Linke Kompetenzenliste (eingerückt & synchron) */
    const methodsList = document.getElementById('filter-methods-list');
    const peopleList = document.getElementById('filter-people-list');

    function renderMethodTree(items = hierarchy.roots, target = methodsList, level = 0) {
        if (!target) return;
        const lang = document.documentElement.lang || 'de';
        if (level === 0) target.replaceChildren();
        [...items]
            .sort((a, b) => a.attributes.label.localeCompare(b.attributes.label, lang))
            .forEach(item => {
                const children = hierarchy.children[item.key] || [];
                const hasChildren = children.length > 0;
                const isExpanded = hasChildren && expandedCompetencies.has(item.key);
                const row = document.createElement('button');
                row.type = 'button';
                row.className = `competence-tree-item${level === 0 ? ' is-root' : ' is-sub'}${hasChildren ? ' has-children' : ' is-leaf'}${item.key === selectedKey ? ' is-selected' : ''}`;
                row.textContent = item.attributes.label;
                row.dataset.competenceKey = item.key;
                row.setAttribute('aria-pressed', String(item.key === selectedKey));
                if (hasChildren) {
                    row.setAttribute('aria-expanded', String(isExpanded));
                }
                row.addEventListener('click', () => selectNode(item.key));
                bindHoverHighlight(row, item.key);
                target.appendChild(row);

                if (isExpanded) {
                    const branch = document.createElement('div');
                    branch.className = 'competence-tree-children';
                    target.appendChild(branch);
                    renderMethodTree(children, branch, level + 1);
                }
            });
    }

    function updateSubcategoryButton() {
        const button = document.querySelector('[data-graph-action="toggle-all-subcategories"]');
        if (!button) return;
        const expandableKeys = hierarchy.roots
            .filter(node => (hierarchy.children[node.key] || []).length > 0)
            .map(node => node.key);
        const allExpanded = expandableKeys.length > 0 && expandableKeys.every(key => expandedCompetencies.has(key));
        button.textContent = allExpanded
            ? labels.hideAllSubcategoriesLabel || 'Alle Unterkompetenzen ausblenden'
            : labels.showAllSubcategoriesLabel || 'Alle Unterkompetenzen einblenden';
        button.classList.toggle('is-danger', allExpanded);
        button.setAttribute('aria-pressed', String(allExpanded));
    }

    renderMethodTree();
    updateSubcategoryButton();

    if (peopleList) {
        const lang = document.documentElement.lang || 'de';
        [...peopleNodes]
            .sort((a, b) => a.attributes.label.localeCompare(b.attributes.label, lang))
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
                    updateGraph(false);
                });
                const text = document.createElement('span');
                text.textContent = person.attributes.label;
                row.append(checkbox, text);
                bindHoverHighlight(row, person.key);
                peopleList.appendChild(row);
            });
    }

    function setPeopleVisible(visible) {
        peopleVisible = visible;
        activePeople.clear();
        if (visible) peopleNodes.forEach(node => activePeople.add(node.key));
        document.querySelectorAll('[data-graph-group="people"]').forEach(checkbox => { checkbox.checked = visible; });
        wrapper?.classList.toggle('people-visible', visible);
        const visibilityButton = document.querySelector('[data-graph-action="toggle-people"]');
        const filterButton = document.querySelector('[data-graph-action="toggle-people-filter"]');
        if (visibilityButton) {
            visibilityButton.textContent = visible
                ? labels.hidePeopleLabel || 'Personen ausblenden'
                : labels.showPeopleLabel || 'Personen einblenden';
            visibilityButton.setAttribute('aria-pressed', String(visible));
        }
        if (filterButton) filterButton.hidden = !visible;
        if (!visible) {
            peopleFilterOpen = false;
            if (filterButton) filterButton.textContent = labels.showPeopleFilterLabel || 'Personen filtern';
        }
        filterButton?.setAttribute('aria-expanded', String(peopleFilterOpen));
        syncRightDockVisibility();
        updateGraph(true);
    }

    function togglePeopleFilter() {
        if (!peopleVisible) return;
        peopleFilterOpen = !peopleFilterOpen;
        const filterButton = document.querySelector('[data-graph-action="toggle-people-filter"]');
        filterButton?.setAttribute('aria-expanded', String(peopleFilterOpen));
        if (filterButton) {
            filterButton.textContent = peopleFilterOpen
                ? labels.hidePeopleFilterLabel || 'Personenfilter schließen'
                : labels.showPeopleFilterLabel || 'Personen filtern';
        }
        syncRightDockVisibility();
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
                case 'zoom-in':
                    svg.interrupt().call(zoom.scaleBy, 1.28);
                    break;
                case 'zoom-out':
                    svg.interrupt().call(zoom.scaleBy, 1 / 1.28);
                    break;
                case 'fit':
                    fitView(true);
                    break;
                case 'toggle-projects': {
                    projectsVisible = !projectsVisible;
                    button.setAttribute('aria-pressed', String(projectsVisible));
                    const language = document.documentElement.lang;
                    button.textContent = language === 'de'
                        ? (projectsVisible ? 'Projekte ausblenden' : 'Projekte einblenden')
                        : language === 'fr'
                            ? (projectsVisible ? 'Masquer les projets' : 'Afficher les projets')
                            : (projectsVisible ? 'Hide projects' : 'Show projects');
                    syncRightDockVisibility();
                    updateGraph(true);
                    break;
                }
                case 'clear-focus':
                    changeFocus(null);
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
        if (selectedKey) changeFocus(null);
    });

    /* ---------------------------------------------------- 12. Zeichnen, Einpassen & Organisches Ziehen */
    function paintGraph() {
        linkLayer.selectChildren('line')
            .attr('x1', item => item.source.x)
            .attr('y1', item => item.source.y)
            .attr('x2', item => item.target.x)
            .attr('y2', item => item.target.y);
        nodeSelection.attr('transform', node => `translate(${node.x},${node.y})`);
    }
    simulation.on('tick', paintGraph);

    function fitView(animate = false, maxScale = 1.15, focusOnly = false) {
        let bx;
        let by;
        let bw;
        let bh;
        if (focusOnly && focusSet && focusSet.size) {
            const activeNodes = simulation.nodes().filter(n => focusSet.has(n.key) && Number.isFinite(n.x));
            if (activeNodes.length) {
                const xs = activeNodes.map(n => n.x);
                const ys = activeNodes.map(n => n.y);
                const margin = 95;
                bx = Math.min(...xs) - margin;
                by = Math.min(...ys) - margin;
                bw = Math.max(220, Math.max(...xs) - Math.min(...xs) + margin * 2);
                bh = Math.max(200, Math.max(...ys) - Math.min(...ys) + margin * 2);
            }
        }
        if (bw === undefined) {
            const bounds = graphLayer.node().getBBox();
            if (!bounds.width || !bounds.height) return;
            bx = bounds.x;
            by = bounds.y;
            bw = bounds.width;
            bh = bounds.height;
        }
        const padX = 48;
        const padY = 40;
        const scale = Math.max(0.18, Math.min(maxScale, (width - padX * 2) / bw, (metrics.usableHeight - padY) / bh));
        const transform = d3.zoomIdentity
            .translate(width / 2 - (bx + bw / 2) * scale, metrics.cy - (by + bh / 2) * scale)
            .scale(scale);
        const target = animate && canAnimate() ? svg.interrupt().transition().duration(560) : svg.interrupt();
        target.call(zoom.transform, transform);
    }

    function dragStarted(event, node) {
        node._dragging = true;
        if (!event.active && canAnimate()) simulation.alphaTarget(0.14).restart();
        node.fx = node.x;
        node.fy = node.y;
    }

    function dragged(event, node) {
        node.fx = event.x;
        node.fy = event.y;
        if (!canAnimate()) {
            node.x = event.x;
            node.y = event.y;
            paintGraph();
        }
    }

    function dragEnded(event, node) {
        node._dragging = false;
        if (!event.active) simulation.alphaTarget(0);
        node.fx = null;
        node.fy = null;
        if (!canAnimate()) {
            simulation.stop();
            paintGraph();
        }
    }

    const resizeObserver = new ResizeObserver(entries => {
        const entry = entries[0];
        if (!entry) return;
        const nextWidth = Math.max(entry.contentRect.width, 260);
        const nextHeight = Math.max(entry.contentRect.height, 520);
        if (Math.abs(nextWidth - width) < 4 && Math.abs(nextHeight - height) < 4) return;
        width = nextWidth;
        height = nextHeight;
        metrics = measure();
        svg.attr('viewBox', [0, 0, width, height]);
        refreshForces();
        settle(0.25);
    });
    resizeObserver.observe(container);

    updateGraph(false);
    built = true;
    fitView(false, 1.12);

    window.__sacedaGraphCleanup = () => {
        cleanupHandlers.forEach(handler => handler());
        resizeObserver.disconnect();
        timers.forEach(timer => clearTimeout(timer));
        timers.clear();
        simulation.stop();
        svg.interrupt();
        svg.on('.zoom', null).on('click', null);
    };
};

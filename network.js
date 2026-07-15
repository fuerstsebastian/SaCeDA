// SaCeDA Network Visualization - Corrected Version

const CONFIG = {
  dataUrl: 'data/network.json',
  linksUrl: 'data/external-links.json',
  // Scale factor to adjust Gephi coordinates to a reasonable SVG size
  scaleFactor: 1.0,
  // Visual sizes
  nodeRadius: {
    method_rank1: 180,  // Much larger
    method_rank2: 100,
    method_rank3: 60,
    other: 90
  },
  fontSize: {
    method_rank1: 100,
    method_rank2: 95,
    method_rank3: 85,
    other: 85
  },
  colors: {
    'Method': '#4a86e8',
    'Project': '#8e7cc3',
    'Person': '#e06666',
    'Institution': '#f6b26b',
    'Application Field': '#6aa84f',
    'Teaching': '#45818e'
  }
};

// State
let networkData = null;
let externalLinks = {};
let svg = null;
let viewport = null;
let nodesGroup = null;
let edgesGroup = null;

// Zoom State
let zoomState = {
  scale: 0.1, // Initial zoom level (will be calculated)
  panning: false,
  pointX: 0,
  pointY: 0,
  startX: 0,
  startY: 0,
  viewX: 0,
  viewY: 0
};

// Initialize
async function init() {
  try {
    // Load data
    const [networkResponse, linksResponse] = await Promise.all([
      fetch(CONFIG.dataUrl),
      fetch(CONFIG.linksUrl).catch(() => ({ json: () => ({}) }))
    ]);

    networkData = await networkResponse.json();
    externalLinks = await linksResponse.json();

    // 1. Prepare Data (Use Gephi Coordinates)
    processGephiLayout();

    // 2. Setup SVG & Viewport
    setupSVG();

    // 3. Render
    renderNetwork();

    // 4. Setup Interactions (Zoom, Pan, Click)
    setupInteractions();
    setupControls();

    // 5. Fit to screen
    fitToScreen();

    document.getElementById('loading').style.display = 'none';

  } catch (error) {
    console.error('Error initializing network:', error);
    alert('Failed to load network data. Please check console.');
  }
}

// Ensure nodes use the X/Y provided by Gephi (Force Driven)
function processGephiLayout() {
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;

    networkData.nodes.forEach(node => {
        // Gephi exports usually have x, y, z. We use x and y.
        // Invert Y because SVG y-axis is down, Gephi implies cartesian
        node.x = node.attributes.x * CONFIG.scaleFactor;
        node.y = -(node.attributes.y * CONFIG.scaleFactor);

        // Track bounds
        if (node.x < minX) minX = node.x;
        if (node.x > maxX) maxX = node.x;
        if (node.y < minY) minY = node.y;
        if (node.y > maxY) maxY = node.y;
    });

    // Store bounds for auto-zoom
    networkData.bounds = { minX, maxX, minY, maxY, width: maxX - minX, height: maxY - minY };
}

function setupSVG() {
  svg = document.getElementById('network-svg');
  viewport = document.getElementById('viewport');
  edgesGroup = document.getElementById('edges-group');
  nodesGroup = document.getElementById('nodes-group');
}

function buildHierarchy() {
  const hierarchy = {};
  networkData.edges.forEach(edge => {
    if (edge.attributes?.relation === 'has_subcategory') {
      if (!hierarchy[edge.source]) hierarchy[edge.source] = [];
      hierarchy[edge.source].push(edge.target);
    }
  });
  return hierarchy;
}

function renderNetwork() {
  const hierarchy = buildHierarchy();

  // -- Edges --
  networkData.edges.forEach(edge => {
    const sourceNode = networkData.nodes.find(n => n.key === edge.source);
    const targetNode = networkData.nodes.find(n => n.key === edge.target);

    if (!sourceNode || !targetNode) return;

    const isHierarchy = edge.attributes?.relation === 'has_subcategory';

    // Create Line
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', sourceNode.x);
    line.setAttribute('y1', sourceNode.y);
    line.setAttribute('x2', targetNode.x);
    line.setAttribute('y2', targetNode.y);
    line.classList.add('edge');
    if (isHierarchy) line.classList.add('hierarchy');

    line.setAttribute('data-source', edge.source);
    line.setAttribute('data-target', edge.target);

    // Initial visibility check
    if (isHidden(sourceNode) || isHidden(targetNode)) {
        line.classList.add('hidden');
    }

    edgesGroup.appendChild(line);
  });

  // -- Nodes --
  networkData.nodes.forEach(node => {
    const role = node.attributes.role;
    const rang = parseFloat(node.attributes.rang || 0);
    const isMethod = role === 'Method';

    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.classList.add('node');
    g.setAttribute('data-id', node.key);
    g.setAttribute('data-role', role);
    g.setAttribute('data-rang', rang);

    // Apply hierarchy class
    if (hierarchy[node.key]) g.classList.add('has-children');

    // Initial hidden state for sub-methods
    if (isHidden(node)) {
        g.classList.add('hidden');
    }

    if (isMethod && rang === 1) g.classList.add('method-rank-1');

    // Radius & Font Size based on rank/type
    let r = CONFIG.nodeRadius.other;
    let fs = CONFIG.fontSize.other;

    if (role === 'Method') {
        if (rang === 1) { r = CONFIG.nodeRadius.method_rank1; fs = CONFIG.fontSize.method_rank1; }
        else if (rang === 2) { r = CONFIG.nodeRadius.method_rank2; fs = CONFIG.fontSize.method_rank2; }
        else if (rang === 3) { r = CONFIG.nodeRadius.method_rank3; fs = CONFIG.fontSize.method_rank3; }
    }

    // Circle
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.classList.add('node-circle');
    circle.setAttribute('cx', node.x);
    circle.setAttribute('cy', node.y);
    circle.setAttribute('r', r);
    circle.setAttribute('fill', CONFIG.colors[role] || '#666');

    // Label
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.classList.add('node-label');
    text.setAttribute('x', node.x);
    text.setAttribute('y', node.y + r + fs); // Below the node
    text.setAttribute('font-size', fs);
    text.textContent = node.attributes.label; // Simple label, no wrapping for performance currently

    g.appendChild(circle);
    g.appendChild(text);

    // Event
    g.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent drag start on container
        handleNodeClick(node, hierarchy);
    });

    nodesGroup.appendChild(g);
  });
}

function isHidden(node) {
    // Hide Methods rank 2 and 3 initially
    return node.attributes.role === 'Method' && parseFloat(node.attributes.rang) > 1;
}

// --- Interaction Logic ---

function handleNodeClick(node, hierarchy) {
    const role = node.attributes.role;
    const children = hierarchy[node.key];

    if (role === 'Method' && children && children.length > 0) {
        toggleChildren(node.key, children, hierarchy);
    } else {
        const link = getNodeLink(node);
        if (link) window.open(link, '_blank');
    }
}

function toggleChildren(parentKey, childKeys, hierarchy) {
    // Check state of first child to determine toggle direction
    const firstChildEl = document.querySelector(`[data-id="${childKeys[0]}"]`);
    const isVisible = firstChildEl && !firstChildEl.classList.contains('hidden');

    if (isVisible) {
        // Collapse: Hide children recursively
        hideChildrenRecursive(childKeys, hierarchy);
    } else {
        // Expand: Show immediate children
        childKeys.forEach(key => {
            const el = document.querySelector(`[data-id="${key}"]`);
            if (el) {
                el.classList.remove('hidden');
                // Ensure the node is visible in the filtered set if the checkbox is checked
                const role = el.getAttribute('data-role');
                const checkbox = document.querySelector(`input[data-role="${role}"]`);
                if (checkbox && !checkbox.checked) el.classList.add('hidden'); // Keep hidden if filter is off
            }
        });
    }
    updateEdgeVisibility();
}

function hideChildrenRecursive(keys, hierarchy) {
    keys.forEach(key => {
        const el = document.querySelector(`[data-id="${key}"]`);
        if (el) {
            el.classList.add('hidden');
            // Check if this child has children of its own
            if (hierarchy[key]) {
                hideChildrenRecursive(hierarchy[key], hierarchy);
            }
        }
    });
}

function updateEdgeVisibility() {
    // An edge is visible only if BOTH source and target are not hidden
    const edges = document.querySelectorAll('.edge');
    edges.forEach(edge => {
        const sourceId = edge.getAttribute('data-source');
        const targetId = edge.getAttribute('data-target');

        const sEl = document.querySelector(`.node[data-id="${sourceId}"]`);
        const tEl = document.querySelector(`.node[data-id="${targetId}"]`);

        if (!sEl || !tEl) return;

        const sHidden = sEl.classList.contains('hidden');
        const tHidden = tEl.classList.contains('hidden');

        if (sHidden || tHidden) {
            edge.classList.add('hidden');
        } else {
            edge.classList.remove('hidden');
        }
    });
}

function getNodeLink(node) {
    if (externalLinks[node.attributes.label]) return externalLinks[node.attributes.label];
    if (node.attributes.role === 'Project') {
        const slug = node.attributes.label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        return `projects/${slug}.html`;
    }
    return null;
}

// --- Zoom & Pan Logic (Custom Implementation) ---

function setupInteractions() {
    const container = document.getElementById('network-container');

    // Pan
    container.addEventListener('mousedown', (e) => {
        zoomState.panning = true;
        zoomState.startX = e.clientX - zoomState.viewX;
        zoomState.startY = e.clientY - zoomState.viewY;
        container.style.cursor = 'grabbing';
    });

    window.addEventListener('mouseup', () => {
        zoomState.panning = false;
        container.style.cursor = 'grab';
    });

    window.addEventListener('mousemove', (e) => {
        if (!zoomState.panning) return;
        e.preventDefault();
        zoomState.viewX = e.clientX - zoomState.startX;
        zoomState.viewY = e.clientY - zoomState.startY;
        updateTransform();
    });

    // Zoom (Wheel)
    container.addEventListener('wheel', (e) => {
        e.preventDefault();
        const xs = (e.clientX - container.getBoundingClientRect().left - zoomState.viewX) / zoomState.scale;
        const ys = (e.clientY - container.getBoundingClientRect().top - zoomState.viewY) / zoomState.scale;

        const delta = -Math.sign(e.deltaY) * 0.1;
        let newScale = zoomState.scale * (1 + delta);
        newScale = Math.max(0.01, Math.min(newScale, 5)); // Limits

        zoomState.viewX -= xs * (newScale - zoomState.scale);
        zoomState.viewY -= ys * (newScale - zoomState.scale);
        zoomState.scale = newScale;

        updateTransform();
    });

    // Zoom Buttons
    document.getElementById('zoom-in').onclick = () => zoomBy(1.2);
    document.getElementById('zoom-out').onclick = () => zoomBy(0.8);
    document.getElementById('zoom-reset').onclick = fitToScreen;
}

function zoomBy(factor) {
    const container = document.getElementById('network-container');
    const w = container.clientWidth;
    const h = container.clientHeight;

    // Zoom towards center
    const xs = (w/2 - zoomState.viewX) / zoomState.scale;
    const ys = (h/2 - zoomState.viewY) / zoomState.scale;

    let newScale = zoomState.scale * factor;
    zoomState.viewX -= xs * (newScale - zoomState.scale);
    zoomState.viewY -= ys * (newScale - zoomState.scale);
    zoomState.scale = newScale;
    updateTransform();
}

function updateTransform() {
    viewport.setAttribute('transform', `translate(${zoomState.viewX},${zoomState.viewY}) scale(${zoomState.scale})`);
}

function fitToScreen() {
    const b = networkData.bounds;
    const container = document.getElementById('network-container');
    const w = container.clientWidth;
    const h = container.clientHeight;

    // Add padding
    const padding = 50;
    const availableW = w - (padding * 2);
    const availableH = h - (padding * 2);

    // Calculate scale to fit
    const scaleX = availableW / b.width;
    const scaleY = availableH / b.height;
    const scale = Math.min(scaleX, scaleY); // Fit entirely

    // Center it
    const centerX = b.minX + b.width / 2;
    const centerY = b.minY + b.height / 2;

    zoomState.scale = scale;
    zoomState.viewX = (w / 2) - (centerX * scale);
    zoomState.viewY = (h / 2) - (centerY * scale);

    updateTransform();
}

// Setup Filters
function setupControls() {
    document.querySelectorAll('#controls input[type="checkbox"]').forEach(cb => {
        cb.addEventListener('change', () => {
            const role = cb.getAttribute('data-role');
            const nodes = document.querySelectorAll(`.node[data-role="${role}"]`);

            nodes.forEach(node => {
                // Respect hierarchy logic for Methods:
                // Don't unhide rank 2/3 methods just because filter changed, unless parent is expanded.
                // For simplicity here: Filter acts as master toggle.
                const rang = parseFloat(node.getAttribute('data-rang'));
                if (role === 'Method' && rang > 1) {
                    // Logic handled by expansion, but we force hide if unchecked
                    if (!cb.checked) node.classList.add('hidden');
                    // If checked, we don't automatically show sub-methods (keep collapsed state)
                } else {
                    if (cb.checked) node.classList.remove('hidden');
                    else node.classList.add('hidden');
                }
            });
            updateEdgeVisibility();
        });
    });
}

// Start
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
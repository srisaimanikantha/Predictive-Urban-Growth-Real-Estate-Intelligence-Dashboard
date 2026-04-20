import './style.css'

// Elements
const cursor = document.getElementById('custom-cursor');
const modal = document.getElementById('welcome-modal');
const closeBtn = document.getElementById('close-welcome');
const helpBtn = document.getElementById('help-btn');

// Map Elements
const tooltip = document.getElementById('map-tooltip');
const tooltipZone = document.getElementById('tooltip-zone');
const tooltipScore = document.getElementById('tooltip-score');
const tooltipAppr = document.getElementById('tooltip-appr');
const tooltipInfra = document.getElementById('tooltip-infra');

const selectedZoneName = document.getElementById('selected-zone-name');
const velocityNum = document.querySelector('.progress-text .number');
const progressRing = document.querySelector('.progress-ring');

// Custom Cursor
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    // Only show custom cursor when modal is closed
    if (modal && modal.classList.contains('modal-hidden')) {
        cursor.style.opacity = '1';
    } else {
        cursor.style.opacity = '0';
    }
});

// City Data
const cityData = {
    delhi: [
        { zone: "Sector 150", score: 92, appr: 18.5, infra: 12, top: "30%", left: "40%", type: "amber" },
        { zone: "New Gurugram", score: 88, appr: 16.7, infra: 15, top: "70%", left: "25%", type: "amber" },
        { zone: "Greater Noida West", score: 72, appr: 8.4, infra: 6, top: "50%", left: "60%", type: "teal" }
    ],
    mumbai: [
        { zone: "Powai Ext", score: 85, appr: 12.4, infra: 9, top: "40%", left: "50%", type: "amber" },
        { zone: "Thane West", score: 78, appr: 10.2, infra: 7, top: "60%", left: "45%", type: "teal" },
        { zone: "Navi Mumbai", score: 91, appr: 15.8, infra: 20, top: "75%", left: "70%", type: "amber" }
    ],
    bengaluru: [
        { zone: "Whitefield Ext", score: 84, appr: 14.2, infra: 8, top: "55%", left: "65%", type: "teal" },
        { zone: "Gopanpally", score: 78, appr: 11.8, infra: 5, top: "20%", left: "75%", type: "teal" },
        { zone: "Thanisandra", score: 75, appr: 9.4, infra: 6, top: "45%", left: "15%", type: "teal" }
    ]
};

closeBtn.addEventListener('click', () => {
    modal.classList.add('modal-hidden');
});

helpBtn.addEventListener('click', () => {
    const modalBtn = document.getElementById('close-welcome');
    modalBtn.textContent = "Back to Dashboard"; // More clear
    modal.classList.remove('modal-hidden');
});

// State management
let currentActiveCity = 'delhi';
let currentActiveZone = null;

// Filter interaction logic
const filters = {
    municipal: true,
    listing: true,
    pricing: false,
    rental: true,
    horizon: 36,
    threshold: 65
};

const switches = document.querySelectorAll('.switch input');
switches.forEach((sw, i) => {
    sw.addEventListener('change', (e) => {
        const keys = ['municipal', 'listing', 'pricing', 'rental'];
        filters[keys[i]] = e.target.checked;
        updateAllData();
    });
});

const rangeInputs = document.querySelectorAll('.glowing-range');
rangeInputs.forEach((input, i) => {
    input.addEventListener('input', (e) => {
        const val = parseInt(e.target.value);
        if (i === 0) filters.horizon = val; // Time Horizon
        else filters.threshold = val; // Threshold

        if (e.target.nextElementSibling && e.target.nextElementSibling.classList.contains('range-value')) {
            e.target.nextElementSibling.textContent = val + '+';
        }
        updateAllData();
    });
});

function updateAllData() {
    // 1. Filter Check (Hide hotspots below threshold)
    const hotspots = document.querySelectorAll('.hotspot');
    let firstVisible = null;

    hotspots.forEach(h => {
        const baseScore = parseInt(h.dataset.originalScore || h.dataset.score);
        if (!h.dataset.originalScore) h.dataset.originalScore = baseScore;

        const calculatedScore = calculateReactiveScore(baseScore);
        h.dataset.score = calculatedScore;

        if (calculatedScore < filters.threshold) {
            h.style.display = 'none';
        } else {
            h.style.display = 'block';
            if (!firstVisible) firstVisible = h;
        }
    });

    // 2. Update selected zone if it's now hidden
    const selected = document.querySelector('.hotspot.selected');
    if (selected && selected.style.display === 'none' && firstVisible) {
        selectHotspot(firstVisible);
    } else if (selected) {
        updateZoneDetail(selected.dataset.zone, selected.dataset.score);
    }

    // 3. Heatmap shift
    const heatmap = document.querySelector('.heatmap-overlay');
    const intensity = (Object.values(filters).filter(v => v === true).length / 4) * 0.2;
    heatmap.style.opacity = 0.5 + intensity;
}

function calculateReactiveScore(base) {
    let modifier = 0;
    if (!filters.municipal) modifier -= 10;
    if (!filters.listing) modifier -= 5;
    if (filters.pricing) modifier += 5;
    if (!filters.rental) modifier -= 8;
    
    // Time horizon effect (60m is more stable/higher)
    modifier += (filters.horizon - 36) / 2;

    return Math.min(100, Math.max(0, Math.round(base + modifier)));
}

const cityDropdown = document.getElementById('city-dropdown');
cityDropdown.addEventListener('change', (e) => {
    const city = e.target.value;
    renderHotspots(city);
});

function renderHotspots(city) {
    currentActiveCity = city;
    const mapContainer = document.querySelector('.map-container');
    const existingHotspots = document.querySelectorAll('.hotspot');
    existingHotspots.forEach(h => h.remove());

    const data = cityData[city] || cityData.delhi;
    
    data.forEach((item, index) => {
        const hotspot = document.createElement('div');
        hotspot.className = `hotspot ${item.type}`;
        hotspot.style.top = item.top;
        hotspot.style.left = item.left;
        hotspot.dataset.zone = item.zone;
        hotspot.dataset.score = item.score;
        hotspot.dataset.originalScore = item.score;
        hotspot.dataset.appr = item.appr;
        hotspot.dataset.infra = item.infra;

        hotspot.innerHTML = `
            <div class="pulse-ring"></div>
            <div class="pulse-ring"></div>
            <div class="hotspot-dot"></div>
        `;

        hotspot.addEventListener('mouseenter', showTooltip);
        hotspot.addEventListener('mouseleave', hideTooltip);
        hotspot.addEventListener('click', () => selectHotspot(hotspot));

        mapContainer.appendChild(hotspot);

        // Auto-select first one
        if (index === 0) selectHotspot(hotspot);
    });
    
    updateAllData(); // Initial calculation
}

function showTooltip(e) {
    const hotspot = e.currentTarget;
    const { zone, score, appr, infra } = hotspot.dataset;
    
    tooltip.classList.remove('hidden');
    tooltipZone.textContent = zone;
    tooltipScore.textContent = score;
    tooltipAppr.textContent = `+${appr}%`;
    tooltipInfra.textContent = infra;

    tooltip.style.left = hotspot.style.left;
    tooltip.style.top = hotspot.style.top;
}

function hideTooltip() {
    tooltip.classList.add('hidden');
}

function selectHotspot(hotspot) {
    const { zone, score } = hotspot.dataset;
    
    document.querySelectorAll('.hotspot').forEach(h => h.classList.remove('selected'));
    hotspot.classList.add('selected');
    
    updateZoneDetail(zone, score);
    renderComparableZones(zone); // Add this
}

function renderComparableZones(activeZone) {
    const compList = document.querySelector('.comp-list');
    compList.innerHTML = ''; // Clear

    const city = document.getElementById('city-dropdown').value;
    const relatedZones = cityData[city].filter(z => z.zone !== activeZone);

    relatedZones.forEach((z, i) => {
        const item = document.createElement('div');
        item.className = 'comp-item';
        
        // Random sparkline color/path based on type
        const color = z.type === 'amber' ? 'amber' : (i % 2 === 0 ? 'teal' : 'violet');
        const pathD = i % 2 === 0 
            ? "M0,25 L10,20 L20,22 L30,10 L40,15 L50,5 L60,8 L70,3 L80,10 L100,2"
            : "M0,20 L10,25 L20,15 L30,18 L40,10 L50,12 L60,5 L70,8 L80,2 L100,5";

        item.innerHTML = `
            <div class="comp-info">
                <span class="comp-name">${z.zone}</span>
                <span class="comp-score">${z.score - 5}% Match</span>
            </div>
            <div class="sparkline ${color}">
                <svg viewBox="0 0 100 30">
                    <path d="${pathD}" fill="none" stroke="currentColor"></path>
                </svg>
            </div>
        `;
        compList.appendChild(item);
    });
}

// Initial Render
renderHotspots('delhi');

function updateZoneDetail(name, score) {
    selectedZoneName.textContent = name;
    velocityNum.textContent = score;
    
    // Update circular progress
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;
    progressRing.style.strokeDashoffset = offset;

    // Redraw Radar with randomish variations for feel
    drawRadar(score);
}

// Radar Chart Drawing (SVG)
function drawRadar(baseScore) {
    const container = document.getElementById('svg-radar');
    const size = 180;
    const centerX = size / 2;
    const centerY = size / 2;
    const radius = 60;
    const axes = [
        'Municipal Activity',
        'Listing Density',
        'Price Velocity',
        'Rental Demand',
        'Infra Score'
    ];

    // Some variance based on the selection to make it feel "dynamic"
    const values = axes.map(() => (parseInt(baseScore) + (Math.random() * 20 - 10)) / 100);

    let html = `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">`;
    
    // Draw background webs
    [0.2, 0.4, 0.6, 0.8, 1.0].forEach(rMult => {
        let points = axes.map((_, i) => {
            const angle = (i * 2 * Math.PI / axes.length) - Math.PI / 2;
            const x = centerX + radius * rMult * Math.cos(angle);
            const y = centerY + radius * rMult * Math.sin(angle);
            return `${x},${y}`;
        }).join(' ');
        html += `<polygon points="${points}" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1" />`;
    });

    // Draw axes
    axes.forEach((_, i) => {
        const angle = (i * 2 * Math.PI / axes.length) - Math.PI / 2;
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);
        html += `<line x1="${centerX}" y1="${centerY}" x2="${x}" y2="${y}" stroke="rgba(255,255,255,0.1)" stroke-width="1" />`;
        
        // Labels
        const labelX = centerX + (radius + 20) * Math.cos(angle);
        const labelY = centerY + (radius + 20) * Math.sin(angle);
        const anchor = labelX > centerX ? 'start' : (labelX < centerX ? 'end' : 'middle');
        html += `<text x="${labelX}" y="${labelY}" fill="rgba(255,255,255,0.4)" font-size="8" text-anchor="${anchor}">${axes[i]}</text>`;
    });

    // Draw Data Polygon
    const points = values.map((v, i) => {
        const angle = (i * 2 * Math.PI / axes.length) - Math.PI / 2;
        const x = centerX + radius * v * Math.cos(angle);
        const y = centerY + radius * v * Math.sin(angle);
        return `${x},${y}`;
    }).join(' ');

    html += `<polygon points="${points}" fill="rgba(199, 125, 255, 0.2)" stroke="var(--accent-violet)" stroke-width="2" />`;
    
    // Add dots at points
    values.forEach((v, i) => {
        const angle = (i * 2 * Math.PI / axes.length) - Math.PI / 2;
        const x = centerX + radius * v * Math.cos(angle);
        const y = centerY + radius * v * Math.sin(angle);
        html += `<circle cx="${x}" cy="${y}" r="3" fill="var(--accent-violet)" />`;
    });

    html += '</svg>';
    container.innerHTML = html;
}

// Modal Logic moved to top

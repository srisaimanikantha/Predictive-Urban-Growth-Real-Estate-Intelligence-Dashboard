# 🏙️ Predictive Urban Growth — Real Estate Intelligence Dashboard

<div align="center">

![Banner](https://img.shields.io/badge/Predictive%20Urban%20Growth-Real%20Estate%20Intelligence-00f5c4?style=for-the-badge&logo=mapbox&logoColor=white)
![Status](https://img.shields.io/badge/Status-In%20Development-c77dff?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-ffd166?style=for-the-badge)
![Built With](https://img.shields.io/badge/Built%20With-HTML%20%7C%20CSS%20%7C%20JavaScript-00f5c4?style=for-the-badge)

**A glassmorphic, AI-assisted geospatial analytics platform that predicts the next real estate boom — before it happens.**

[Live Demo](#) · [Report a Bug](../../issues) · [Request a Feature](../../issues)

</div>

---

## 📌 What Is This?

**Predictive Urban Growth** is a web-based intelligence dashboard built for real estate investment firms, urban planners, and market analysts. Instead of reacting to market trends after they have already formed, this platform fuses **government infrastructure data**, **real estate portal activity**, and **rental absorption patterns** into a single visual interface.

The goal is simple: help decision-makers identify high-growth investment zones **24 to 60 months before** they peak — turning market foresight into financial advantage.

> Think of it as a Bloomberg Terminal, but built specifically for urban real estate in Indian cities.

---

## 🎯 The Problem We Are Solving

> "By the time a locality appears on everyone's radar, the best ROI window has already closed."

Real estate firms today face three critical blind spots:

| Problem | What It Means in Practice |
|---|---|
| **Data Fragmentation** | Municipal tenders live in government PDFs. Pricing trends are on 99acres. No one is connecting the two. |
| **The Insight Gap** | Firms know current prices but cannot correlate them with upcoming metro lines or zoning policy changes. |
| **Gut-Feel Decisions** | Expansion strategies are driven by instinct and incomplete regional reports — not multi-dimensional data. |

This dashboard closes all three gaps.

---

## ✨ Features

### 🗺️ Interactive Heatmap
A city map overlaid with color-coded **Growth Velocity Zones**. Hotspots are rendered as animated pulsing rings. Click any zone to load its full data breakdown on the right panel.

### 📡 Multi-Source Data Fusion
The dashboard fuses four distinct intelligence streams in real time:

- **Municipal Declarations** — Infrastructure tenders, CLU policy changes, new road/metro approvals scraped from government portals
- **Listing Density** — Developer activity and market saturation from portals like 99acres and MagicBricks
- **Pricing Velocity** — Rate of appreciation in Ready-to-Move vs Under-Construction units across micro-markets
- **Rental Absorption** — Actual residency demand and population migration signals toward emerging zones

### 📊 Growth Velocity Score (GVS)
A composite 0–100 score that weights each data stream against a zone's historical behavior. High GVS = high probability of near-future appreciation.

### 🕸️ Radar Comparison Chart
Side-by-side zone analysis across 5 axes — Municipal Activity, Listing Density, Price Velocity, Rental Demand, and Infrastructure Score. Instantly spot which micro-market has the strongest fundamentals.

### 📈 Trend Analysis Panel
Tracks the delta between rental yields and selling prices across micro-markets to surface zones that are currently undervalued but primed for rapid appreciation.

### 🧊 Glassmorphism UI
Built with a modern anti-gravity design language — frosted glass panels, floating animated cards, neon teal and violet accents on a deep navy background. Designed to feel premium and intelligence-grade.

---

## 🖥️ UI Layout Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│  NAVBAR  │  City Selector  │  Hotspots Detected  │  Top GVS Zone   │
├──────────┼────────────────────────────────────────┬─────────────────┤
│          │                                        │                 │
│ SIDEBAR  │           HEATMAP  (Main View)         │   ZONE DETAIL   │
│          │                                        │                 │
│ Toggles: │   Animated pulsing hotspot rings       │   Radar Chart   │
│ · OSINT  │   on a dark terrain grid background    │   GVS Ring      │
│ · Infra  │                                        │   Price Trend   │
│ · Demand │   Hover → Glass tooltip showing        │   Comparables   │
│          │   Zone Name, GVS Score, Price %        │                 │
│ Sliders: │                                        │                 │
│ Horizon  │                                        │                 │
│ Score %  │                                        │                 │
├──────────┴────────────────────────────────────────┴─────────────────┤
│  TICKER  │  Latest Municipal Declarations scrolling in amber text   │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 🏗️ Project Structure

```
Predictive-Urban-Growth-Real-Estate-Intelligence-Dashboard/
│
├── index.html                    # Main entry point — single page app
├── README.md                     # You are here
│
├── assets/
│   ├── css/
│   │   ├── main.css              # Global styles and CSS custom properties
│   │   ├── glassmorphism.css     # Frosted glass panel effects
│   │   └── animations.css       # Levitate, pulse, shimmer keyframe animations
│   │
│   ├── js/
│   │   ├── app.js                # Root application initializer
│   │   ├── map.js                # Heatmap rendering and zone click logic
│   │   ├── radar.js              # Radar chart via Chart.js or SVG
│   │   ├── filters.js            # Sidebar toggle switches and slider events
│   │   └── data.js               # Mock data layer (swap for real API calls)
│   │
│   └── data/
│       ├── zones_delhi.json      # Mock intelligence data — Delhi NCR
│       ├── zones_mumbai.json     # Mock intelligence data — Mumbai
│       └── zones_bengaluru.json  # Mock intelligence data — Bengaluru
│
├── components/
│   ├── navbar.html               # Top bar — city selector and KPI pills
│   ├── sidebar.html              # Left panel — data source toggles and sliders
│   └── zone-detail.html         # Right panel — selected zone deep-dive
│
└── docs/
    ├── architecture.md           # System design and data flow diagrams
    ├── data-schema.md            # JSON schema for zone intelligence objects
    └── screenshots/              # UI previews for README and portfolio
```

---

## 🚀 Getting Started

### Prerequisites

The demo version runs entirely in the browser with mock data — no backend or API keys needed.

```
Node.js >= 16.x    (optional — only needed for live-server)
npm >= 8.x         (optional)
```

### Run Locally

```bash
# Step 1 — Clone the repository
git clone https://github.com/your-username/Predictive-Urban-Growth-Real-Estate-Intelligence-Dashboard.git

# Step 2 — Move into the project folder
cd Predictive-Urban-Growth-Real-Estate-Intelligence-Dashboard

# Step 3a — Open directly in browser (quickest way)
open index.html

# Step 3b — OR run with a local dev server (recommended)
npm install -g live-server
live-server --port=3000
```

Then visit `http://localhost:3000` in your browser.

---

## 🧱 Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Structure | HTML5 | Semantic single-page layout |
| Styling | CSS3 + Custom Properties | Glassmorphism, animations, responsive grid |
| Interactivity | Vanilla JavaScript ES6+ | Map events, filter logic, chart rendering |
| Charts | Chart.js / SVG | Radar chart, sparklines, GVS progress ring |
| Map Layer | CSS Art / Leaflet.js (optional) | Terrain heatmap simulation |
| Data | JSON (mock) | Zone intelligence, pricing, municipal data |
| Icons | Inline SVG | Zero external icon dependencies |

> No frameworks. No build tools. No setup complexity. Just clone and open.

---

## 📊 Data Schema

Each intelligence zone follows this JSON structure:

```json
{
  "zone_id": "DL-004",
  "name": "Dwarka Expressway Corridor",
  "city": "Delhi NCR",
  "coordinates": { "lat": 28.5921, "lng": 77.0460 },
  "growth_velocity_score": 84,
  "price_appreciation_pct": 18.4,
  "data_streams": {
    "municipal_activity": 91,
    "listing_density": 74,
    "price_velocity": 88,
    "rental_demand": 79,
    "infrastructure_score": 95
  },
  "municipal_declarations": [
    "New metro corridor approved — Phase 4 extension",
    "CLU change: Agricultural to Residential Zone B"
  ],
  "forecast_horizon_months": 36,
  "confidence": "high",
  "alert": null
}
```

---

## 🗺️ Supported Cities — Phase 1

| City | Zones Mapped | Key Data Sources |
|---|---|---|
| Delhi NCR | 12 micro-markets | DDA, DMRC, 99acres, MagicBricks |
| Mumbai | 10 micro-markets | MMRDA, BMC, Housing.com |
| Bengaluru | 8 micro-markets | BBMP, BMRCL, NoBroker |

---

## 🔮 Roadmap

- [x] Project scaffolding and folder structure
- [x] Glassmorphism UI design system
- [ ] Heatmap rendering with animated hotspot rings
- [ ] Sidebar data source toggles and filter sliders
- [ ] Zone detail panel with radar chart and GVS ring
- [ ] Municipal declaration live ticker
- [ ] Real API integration — 99acres and MagicBricks data layer
- [ ] PDF parser for government municipal tender documents
- [ ] Backend data pipeline — Node.js or Python FastAPI
- [ ] User authentication and saved zone watchlists
- [ ] Email and WhatsApp alerts when a zone GVS crosses a set threshold
- [ ] Mobile responsive layout

---

## 🤝 Contributing

Contributions are very welcome. Here is how to get involved:

```bash
# 1. Fork this repository on GitHub

# 2. Create your feature branch
git checkout -b feature/your-feature-name

# 3. Make your changes and commit
git commit -m "feat: add municipal PDF parser module"

# 4. Push to your branch
git push origin feature/your-feature-name

# 5. Open a Pull Request — describe what you changed and why
```

Please keep commits small, focused, and descriptive.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for full details.

---

## 👤 Author

**Your Name**
- GitHub: (https://github.com/srisaimanikantha)
- LinkedIn: (https://www.linkedin.com/in/ponnana-sri-sai-manikantha/)

---

## 🙏 Acknowledgements

- Problem statement sourced from a real-world hiring challenge focused on geospatial intelligence platforms
- UI design inspired by modern intelligence dashboards and glassmorphism design trends
- Data schema modeled on real estate market indicators used by investment firms operating across Tier-1 Indian cities

---

<div align="center">

**If this project helped you or sparked ideas — drop a ⭐ on the repo. It genuinely means a lot.**

</div>

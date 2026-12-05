# ETSIT OR & Data Science Dashboard

Interactive React + Vite dashboard for campus energy management at ETSIT Building C (UPM), combining forecasting, optimization, and duality analysis.

**Live site:** https://chihab-gheraibia.github.io/Operations-Research-Data-Science-for-Campus-Energy-Management/

## Overview

The dashboard presents an end-to-end pipeline: 2019 ETSIT load/PV data aligned with REE spot prices and grid CO2 intensity, Gradient Boosting forecasts (5-fold `TimeSeriesSplit`), and a 24-hour MILP dispatch model solved with `docplex.mp`.

## Projects

### Project I — Minimization (Cost + Carbon)
- Minimizes total operating objective: spot energy cost plus carbon penalty (`λ_CO2 * CO2`).
- Decision levers: grid import, shiftable load scheduling, battery charge/discharge (round-trip efficiency η = 0.95).
- Reports optimal objective, spot cost, grid energy, shifted energy, and CO2 emissions across a `λ_CO2` sensitivity sweep.

### Project II — Maximization (Modes A & B)
- **Mode A (Surplus):** Maximizes service value from delivered energy minus spot/carbon costs under operational bounds.
- **Mode B (Clean Value):** Extends Mode A with a clean-window reward on shiftable and battery-discharge energy, favoring low-carbon hours.
- Side-by-side MILP sensitivity sweep over `λ_CO2 ∈ [0.00, 0.50]` EUR/kg for both modes.

## 5-Variable Primal/Dual & Simplex Analysis
- Compact 5-variable primal LP (low-CO2 shift, secondary shift, battery charge/discharge, grid import) with explicit constraints.
- Minimization dual formulated and solved; strong duality verified (`Z* = W* = 84.0`).
- Dashboard reports optimal primal values, reduced costs, dual shadow prices, and slack/surplus.

## MILP Sensitivity Sweeps
- Project I and Project II (A/B) objectives and emissions tracked across `λ_CO2` values: 0.00, 0.05, 0.10, 0.20, 0.50 EUR/kg.
- Interactive controls for `λ_CO2`, maximization mode, service valuation scale, and cyclic SOC reserve target.

## Repository Structure

```text
.
├── src/                    # React dashboard (Vite + Tailwind + Recharts)
│   ├── components/         # UI: KPIs/controls, charts, duality/sensitivity, data explorer
│   ├── data/               # Dashboard data model (pipeline, sweeps, LP/dual, profiles)
│   ├── App.jsx
│   └── main.jsx
├── notebooks_or_scripts/   # Python optimization/forecasting notebooks
│   ├── tppl.ipynb          # Project I (minimization) pipeline & MILP
│   └── Maximizationpl.ipynb# Project II (maximization) pipeline & MILP
├── reports/                # Project reports (LaTeX)
├── index.html
├── vite.config.js
└── package.json
```

## Run Locally

```bash
npm install
npm run dev
```

## Build & Deploy

```bash
npm run build
npm run deploy
```

`npm run deploy` publishes `dist/` to the `gh-pages` branch (GitHub Pages).
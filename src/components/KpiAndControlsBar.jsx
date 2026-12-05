import React from "react";
import { Sliders, Zap, Leaf, TrendingUp, Activity, Layers } from "lucide-react";
import { PIPELINE_SUMMARY } from "../data/orDashboardData";

export default function KpiAndControlsBar({
  activeProject,
  setActiveProject,
  maxMode,
  setMaxMode,
  lambdaCo2,
  setLambdaCo2,
  serviceMultiplier,
  setServiceMultiplier,
  targetSocKwh,
  setTargetSocKwh,
  activeTab,
  setActiveTab,
  liveMetrics,
}) {
  const tabs = [
    { id: "dispatch", label: "24h Dispatch & Forecasts" },
    { id: "sensitivity", label: "MILP λ_CO2 Sensitivity" },
    { id: "duality", label: "5-Var Simplex & Dual LP" },
    { id: "pipeline", label: "ML & Pipeline Specs" },
    { id: "data", label: "Data Explorer" },
  ];

  return (
    <header className="space-y-5">
      {/* Top Title & Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 border border-amber-500/30 px-3 py-1 text-xs font-medium text-amber-300 mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>{PIPELINE_SUMMARY.dataset}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Operations Research & Energy Dispatch Capstone Dashboard
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Unified interactive analytics for Cost/Carbon Minimization (Project I) and Surplus/Clean-Value Maximization (Project II: Modes A & B)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => setActiveProject("min")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              activeProject === "min"
                ? "bg-amber-500 text-slate-950 shadow"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            Project I: Minimization
          </button>
          <button
            type="button"
            onClick={() => setActiveProject("max")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              activeProject === "max"
                ? "bg-emerald-400 text-slate-950 shadow"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            Project II: Maximization
          </button>
        </div>
      </div>

      {/* Interactive Scenario Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
        {/* Lambda CO2 Slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-medium">
            <span className="flex items-center gap-1.5 text-slate-300">
              <Leaf className="w-3.5 h-3.5 text-emerald-400" />
              Carbon Weight (λ_CO2)
            </span>
            <span className="font-mono text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded">
              {lambdaCo2.toFixed(2)} EUR/kg
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="0.5"
            step="0.01"
            value={lambdaCo2}
            onChange={(e) => setLambdaCo2(parseFloat(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-500 font-mono">
            <span>0.00</span>
            <span>0.10</span>
            <span>0.25</span>
            <span>0.50</span>
          </div>
        </div>

        {/* Maximization Mode Toggle (or Reference View in Min Mode) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-medium">
            <span className="flex items-center gap-1.5 text-slate-300">
              <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
              Maximization Formulation
            </span>
            <span className="text-[11px] text-slate-400">
              {activeProject === "max" ? `Active: Mode ${maxMode}` : "Project I Active"}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-0.5">
            <button
              type="button"
              onClick={() => {
                setActiveProject("max");
                setMaxMode("A");
              }}
              className={`py-1.5 px-2.5 rounded-lg text-xs font-medium border transition ${
                activeProject === "max" && maxMode === "A"
                  ? "bg-amber-500/20 border-amber-400 text-amber-200"
                  : "bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
            >
              Mode A: Surplus
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveProject("max");
                setMaxMode("B");
              }}
              className={`py-1.5 px-2.5 rounded-lg text-xs font-medium border transition ${
                activeProject === "max" && maxMode === "B"
                  ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
                  : "bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
            >
              Mode B: Clean Value
            </button>
          </div>
          <p className="text-[11px] text-slate-500">
            Mode B adds clean-window reward on shiftable & discharge power.
          </p>
        </div>

        {/* Service Valuation Multiplier */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-medium">
            <span className="flex items-center gap-1.5 text-slate-300">
              <Zap className="w-3.5 h-3.5 text-sky-400" />
              Service Valuation Scale
            </span>
            <span className="font-mono text-sky-300 bg-sky-500/10 px-2 py-0.5 rounded">
              {serviceMultiplier.toFixed(2)}x
            </span>
          </div>
          <input
            type="range"
            min="1.1"
            max="2.0"
            step="0.05"
            value={serviceMultiplier}
            onChange={(e) => setServiceMultiplier(parseFloat(e.target.value))}
            className="w-full accent-sky-400 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-500 font-mono">
            <span>1.10x</span>
            <span>1.50x (Base)</span>
            <span>2.00x</span>
          </div>
        </div>

        {/* Cyclic End-SOC Target */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-medium">
            <span className="flex items-center gap-1.5 text-slate-300">
              <Sliders className="w-3.5 h-3.5 text-violet-400" />
              Cyclic SOC Reserve Target
            </span>
            <span className="font-mono text-violet-300 bg-violet-500/10 px-2 py-0.5 rounded">
              {targetSocKwh.toFixed(0)} kWh
            </span>
          </div>
          <input
            type="range"
            min="80"
            max="180"
            step="5"
            value={targetSocKwh}
            onChange={(e) => setTargetSocKwh(parseFloat(e.target.value))}
            className="w-full accent-violet-400 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-500 font-mono">
            <span>80 kWh</span>
            <span>120 (Init)</span>
            <span>180 kWh</span>
          </div>
        </div>
      </div>

      {/* Executive KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>{activeProject === "min" ? "Optimal Min Cost / Obj." : `Optimal Max Value (Mode ${maxMode})`}</span>
            <Activity className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-white">
            {liveMetrics.primaryValueEur.toFixed(4)} EUR
          </div>
          <p className="text-xs text-slate-400 mt-1">{liveMetrics.benchmarkNote}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>24h Spot Market Cost</span>
            <Zap className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-sky-300">
            {liveMetrics.spotCostEur.toFixed(4)} EUR
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Grid draw: {liveMetrics.gridMwh.toFixed(4)} MWh | Shift: {liveMetrics.shiftKwh.toFixed(2)} kWh
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>24h Grid CO2 Emissions</span>
            <Leaf className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-emerald-300">
            {liveMetrics.co2Kg.toFixed(2)} kg
          </div>
          <p className="text-xs text-slate-400 mt-1">
            η = {PIPELINE_SUMMARY.batteryEfficiency} | SOC [{PIPELINE_SUMMARY.socMinKwh}..{PIPELINE_SUMMARY.socMaxKwh}] kWh
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Strong Duality & Shadow Price</span>
            <TrendingUp className="w-4 h-4 text-violet-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-violet-300">
            {liveMetrics.keyDualValue.toFixed(5)}
          </div>
          <p className="text-xs text-slate-400 mt-1">{liveMetrics.dualLabel}</p>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <nav className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition ${
              activeTab === t.id
                ? "bg-slate-100 text-slate-950 font-semibold"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800"
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
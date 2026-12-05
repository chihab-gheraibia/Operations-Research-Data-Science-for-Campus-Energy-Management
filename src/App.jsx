import React, { useMemo, useState } from "react";
import KpiAndControlsBar from "./components/KpiAndControlsBar";
import OptimizationCharts from "./components/OptimizationCharts";
import DualityAndSensitivity from "./components/DualityAndSensitivity";
import DataExplorer from "./components/DataExplorer";
import {
  PIPELINE_SUMMARY,
  PROJECT_I_MIN_SENSITIVITY,
  PROJECT_II_MAX_SENSITIVITY,
} from "./data/orDashboardData";

function interpolateSeries(series, xKey, valueKeys, x) {
  const sorted = [...series].sort((a, b) => a[xKey] - b[xKey]);
  const first = sorted[0];
  const last = sorted[sorted.length - 1];

  if (x <= first[xKey]) {
    return Object.fromEntries(valueKeys.map((key) => [key, first[key]]));
  }
  if (x >= last[xKey]) {
    return Object.fromEntries(valueKeys.map((key) => [key, last[key]]));
  }

  for (let i = 0; i < sorted.length - 1; i += 1) {
    const left = sorted[i];
    const right = sorted[i + 1];
    if (x >= left[xKey] && x <= right[xKey]) {
      const t = (x - left[xKey]) / (right[xKey] - left[xKey]);
      return Object.fromEntries(
        valueKeys.map((key) => [key, left[key] + (right[key] - left[key]) * t])
      );
    }
  }

  return Object.fromEntries(valueKeys.map((key) => [key, last[key]]));
}

export default function App() {
  const [activeProject, setActiveProject] = useState("min");
  const [maxMode, setMaxMode] = useState("A");
  const [lambdaCo2, setLambdaCo2] = useState(0.1);
  const [serviceMultiplier, setServiceMultiplier] = useState(1.5);
  const [targetSocKwh, setTargetSocKwh] = useState(120);
  const [activeTab, setActiveTab] = useState("dispatch");

  const liveMetrics = useMemo(() => {
    if (activeProject === "min") {
      const row = interpolateSeries(
        PROJECT_I_MIN_SENSITIVITY,
        "lambdaCo2",
        ["totalObjEur", "spotCostEur", "co2Kg", "gridMwh", "shiftKwh"],
        lambdaCo2
      );

      return {
        primaryValueEur: row.totalObjEur,
        benchmarkNote: `Project I MILP objective at λ_CO2 = ${lambdaCo2.toFixed(2)} EUR/kg`,
        spotCostEur: row.spotCostEur,
        gridMwh: row.gridMwh,
        shiftKwh: row.shiftKwh,
        co2Kg: row.co2Kg,
        keyDualValue: PIPELINE_SUMMARY.projectIMinQuotaShadowPrice,
        dualLabel: "Clean-shift quota shadow price (EUR/kWh)",
      };
    }

    const modeSeries = PROJECT_II_MAX_SENSITIVITY.filter((row) => row.mode === maxMode);
    const row = interpolateSeries(
      modeSeries,
      "lambdaCo2",
      ["maxObjEur", "spotCostEur", "co2Kg", "gridMwh", "shiftKwh"],
      lambdaCo2
    );

    return {
      primaryValueEur: row.maxObjEur,
      benchmarkNote: `Project II Mode ${maxMode} MILP objective at λ_CO2 = ${lambdaCo2.toFixed(2)} EUR/kg`,
      spotCostEur: row.spotCostEur,
      gridMwh: row.gridMwh,
      shiftKwh: row.shiftKwh,
      co2Kg: row.co2Kg,
      keyDualValue: maxMode === "A" ? 6.0 : 8.0,
      dualLabel: `Mode ${maxMode} flex/grid capacity shadow price (EUR/kWh)`,
    };
  }, [activeProject, maxMode, lambdaCo2]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 space-y-6">
        <KpiAndControlsBar
          activeProject={activeProject}
          setActiveProject={setActiveProject}
          maxMode={maxMode}
          setMaxMode={setMaxMode}
          lambdaCo2={lambdaCo2}
          setLambdaCo2={setLambdaCo2}
          serviceMultiplier={serviceMultiplier}
          setServiceMultiplier={setServiceMultiplier}
          targetSocKwh={targetSocKwh}
          setTargetSocKwh={setTargetSocKwh}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          liveMetrics={liveMetrics}
        />

        <main>
          {activeTab === "dispatch" && (
            <OptimizationCharts
              activeProject={activeProject}
              maxMode={maxMode}
              lambdaCo2={lambdaCo2}
              serviceMultiplier={serviceMultiplier}
              targetSocKwh={targetSocKwh}
            />
          )}

          {(activeTab === "sensitivity" ||
            activeTab === "duality" ||
            activeTab === "pipeline") && (
            <DualityAndSensitivity activeTab={activeTab} maxMode={maxMode} />
          )}

          {activeTab === "data" && <DataExplorer />}
        </main>

        <footer className="border-t border-slate-800 pt-4 text-xs text-slate-500 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <span>
            ETSIT Building C (UPM) · REE 2019 spot price & CO2 intensity · {PIPELINE_SUMMARY.alignedHourlyRows} aligned hourly records
          </span>
          <span className="font-mono">
            GradientBoostingRegressor · TimeSeriesSplit(5) · MILP dispatch
          </span>
        </footer>
      </div>
    </div>
  );
}

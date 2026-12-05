import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import {
  PROJECT_I_MIN_SENSITIVITY,
  PROJECT_II_MAX_SENSITIVITY,
  FIVE_VAR_PRIMAL_ROWS,
  FIVE_VAR_DUAL_ROWS,
  PIPELINE_SUMMARY,
} from "../data/orDashboardData";

export default function DualityAndSensitivity({ activeTab, maxMode }) {
  const modeASeries = PROJECT_II_MAX_SENSITIVITY.filter((r) => r.mode === "A");
  const modeBSeries = PROJECT_II_MAX_SENSITIVITY.filter((r) => r.mode === "B");

  const combinedSweep = PROJECT_I_MIN_SENSITIVITY.map((minRow, idx) => ({
    lambdaCo2: minRow.lambdaCo2,
    minObjEur: minRow.totalObjEur,
    maxModeAObjEur: modeASeries[idx]?.maxObjEur ?? null,
    maxModeBObjEur: modeBSeries[idx]?.maxObjEur ?? null,
    minCo2Kg: minRow.co2Kg,
    maxModeACo2Kg: modeASeries[idx]?.co2Kg ?? null,
    maxModeBCo2Kg: modeBSeries[idx]?.co2Kg ?? null,
  }));

  if (activeTab === "sensitivity") {
    return (
      <section className="space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h2 className="text-lg font-semibold text-white mb-1">
            MILP Sensitivity Sweep Across λ_CO2 ∈ [0.00, 0.50] EUR/kg
          </h2>
          <p className="text-xs text-slate-400 mb-4">
            Comparing Project I (Minimization Objective) against Project II (Maximization Mode A & Mode B)
          </p>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={combinedSweep}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="lambdaCo2" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} unit=" EUR" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      borderColor: "#334155",
                      borderRadius: "12px",
                      color: "#f8fafc",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="maxModeBObjEur"
                    name="Max Mode B Obj (EUR)"
                    stroke="#34d399"
                    strokeWidth={2.5}
                  />
                  <Line
                    type="monotone"
                    dataKey="minObjEur"
                    name="Min Project I Obj (EUR)"
                    stroke="#fbbf24"
                    strokeWidth={2.5}
                  />
                  <Line
                    type="monotone"
                    dataKey="maxModeAObjEur"
                    name="Max Mode A Obj (EUR)"
                    stroke="#38bdf8"
                    strokeWidth={2.5}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={combinedSweep}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="lambdaCo2" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} unit=" kg" domain={[255, 282]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      borderColor: "#334155",
                      borderRadius: "12px",
                      color: "#f8fafc",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="maxModeBCo2Kg"
                    name="Max Mode B CO2 (kg)"
                    stroke="#c084fc"
                    strokeWidth={2.2}
                  />
                  <Line
                    type="monotone"
                    dataKey="maxModeACo2Kg"
                    name="Max Mode A CO2 (kg)"
                    stroke="#38bdf8"
                    strokeWidth={2.2}
                  />
                  <Line
                    type="monotone"
                    dataKey="minCo2Kg"
                    name="Min Project I CO2 (kg)"
                    stroke="#fbbf24"
                    strokeWidth={2.2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Project II Maximization Sensitivity Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 overflow-x-auto">
          <h3 className="text-base font-semibold text-white mb-3">
            Project II — Maximization MILP Sensitivity Table (Modes A & B)
          </h3>
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-2.5 px-3">Mode</th>
                <th className="py-2.5 px-3">λ_CO2</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Max Obj (EUR)</th>
                <th className="py-2.5 px-3">Spot Cost (EUR)</th>
                <th className="py-2.5 px-3">CO2 (kg)</th>
                <th className="py-2.5 px-3">Grid (MWh)</th>
                <th className="py-2.5 px-3">Shift (kWh)</th>
              </tr>
            </thead>
            <tbody>
              {PROJECT_II_MAX_SENSITIVITY.map((row) => (
                <tr
                  key={`${row.mode}-${row.lambdaCo2}`}
                  className={`border-b border-slate-800/60 ${
                    row.mode === maxMode ? "bg-slate-800/40" : ""
                  }`}
                >
                  <td className="py-2 px-3 font-semibold text-emerald-300">{row.mode}</td>
                  <td className="py-2 px-3 font-mono">{row.lambdaCo2.toFixed(2)}</td>
                  <td className="py-2 px-3 text-slate-300">{row.status}</td>
                  <td className="py-2 px-3 font-mono text-white">{row.maxObjEur.toFixed(4)}</td>
                  <td className="py-2 px-3 font-mono">{row.spotCostEur.toFixed(4)}</td>
                  <td className="py-2 px-3 font-mono">{row.co2Kg.toFixed(2)}</td>
                  <td className="py-2 px-3 font-mono">{row.gridMwh.toFixed(4)}</td>
                  <td className="py-2 px-3 font-mono">{row.shiftKwh.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Project I Minimization Sensitivity Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 overflow-x-auto">
          <h3 className="text-base font-semibold text-white mb-3">
            Project I — Minimization MILP Sensitivity Table
          </h3>
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-2.5 px-3">λ_CO2</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Total Obj (EUR)</th>
                <th className="py-2.5 px-3">Spot Cost (EUR)</th>
                <th className="py-2.5 px-3">CO2 (kg)</th>
                <th className="py-2.5 px-3">Grid (MWh)</th>
                <th className="py-2.5 px-3">Shift (kWh)</th>
              </tr>
            </thead>
            <tbody>
              {PROJECT_I_MIN_SENSITIVITY.map((row) => (
                <tr key={row.lambdaCo2} className="border-b border-slate-800/60">
                  <td className="py-2 px-3 font-mono text-amber-300">{row.lambdaCo2.toFixed(2)}</td>
                  <td className="py-2 px-3 text-slate-300">{row.status}</td>
                  <td className="py-2 px-3 font-mono text-white">{row.totalObjEur.toFixed(4)}</td>
                  <td className="py-2 px-3 font-mono">{row.spotCostEur.toFixed(4)}</td>
                  <td className="py-2 px-3 font-mono">{row.co2Kg.toFixed(2)}</td>
                  <td className="py-2 px-3 font-mono">{row.gridMwh.toFixed(4)}</td>
                  <td className="py-2 px-3 font-mono">{row.shiftKwh.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  if (activeTab === "duality") {
    return (
      <section className="space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
            <div>
              <h2 className="text-lg font-semibold text-white">
                5-Variable Primal Maximization & Minimization Dual Verification
              </h2>
              <p className="text-xs text-slate-400">
                Strong duality verified in docplex.mp: Z_max* = {PIPELINE_SUMMARY.fiveVarPrimalMax.toFixed(1)} and W_min* = {PIPELINE_SUMMARY.fiveVarDualMin.toFixed(1)}
              </p>
            </div>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Strong Duality: Z* = W* = 84.0
            </span>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <div className="overflow-x-auto">
              <h3 className="text-sm font-semibold text-slate-200 mb-2">Primal Decision Variables</h3>
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 px-3">Variable</th>
                    <th className="py-2 px-3">Optimal</th>
                    <th className="py-2 px-3">Reduced Cost</th>
                    <th className="py-2 px-3">Basis Status</th>
                  </tr>
                </thead>
                <tbody>
                  {FIVE_VAR_PRIMAL_ROWS.map((r) => (
                    <tr key={r.variable} className="border-b border-slate-800/60">
                      <td className="py-2 px-3 font-mono text-sky-300">{r.variable}</td>
                      <td className="py-2 px-3 font-mono text-white">{r.optimalValue.toFixed(1)}</td>
                      <td className="py-2 px-3 font-mono">{r.reducedCost.toFixed(1)}</td>
                      <td className="py-2 px-3 text-slate-300">{r.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="overflow-x-auto">
              <h3 className="text-sm font-semibold text-slate-200 mb-2">Dual Shadow Prices & Slack</h3>
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 px-3">Constraint</th>
                    <th className="py-2 px-3">Shadow Price</th>
                    <th className="py-2 px-3">Dual Var</th>
                    <th className="py-2 px-3">Slack / Surplus</th>
                  </tr>
                </thead>
                <tbody>
                  {FIVE_VAR_DUAL_ROWS.map((r) => (
                    <tr key={r.constraint} className="border-b border-slate-800/60">
                      <td className="py-2 px-3 font-mono text-violet-300">{r.constraint}</td>
                      <td className="py-2 px-3 font-mono text-white">{r.primalShadowPrice.toFixed(1)}</td>
                      <td className="py-2 px-3 font-mono">{r.explicitDualVar.toFixed(1)}</td>
                      <td className="py-2 px-3 font-mono">{r.slackOrSurplus.toFixed(1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
      <h2 className="text-lg font-semibold text-white">Forecasting & Optimization Pipeline Specifications</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Aligned 2019 Hourly Dataset</div>
          <div className="text-xl font-bold font-mono text-white mt-1">
            {PIPELINE_SUMMARY.alignedHourlyRows} rows ({PIPELINE_SUMMARY.missingValues} NaNs)
          </div>
          <p className="text-xs text-slate-400 mt-1">ETSIT Building C + REE Spot Price + REE CO2 Intensity</p>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Load Forecast (GradientBoostingRegressor)</div>
          <div className="text-xl font-bold font-mono text-amber-300 mt-1">
            CV MAE {PIPELINE_SUMMARY.loadCvMaeKw} kW
          </div>
          <p className="text-xs text-slate-400 mt-1">
            CV RMSE {PIPELINE_SUMMARY.loadCvRmseKw} kW | 24h MAE {PIPELINE_SUMMARY.load24hMaeKw} kW
          </p>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">CO2 Intensity Forecast</div>
          <div className="text-xl font-bold font-mono text-emerald-300 mt-1">
            CV MAE {PIPELINE_SUMMARY.co2CvMaeKgKwh} kg/kWh
          </div>
          <p className="text-xs text-slate-400 mt-1">
            CV RMSE {PIPELINE_SUMMARY.co2CvRmseKgKwh} | 24h MAE {PIPELINE_SUMMARY.co224hMaeKgKwh}
          </p>
        </div>
      </div>
    </section>
  );
}
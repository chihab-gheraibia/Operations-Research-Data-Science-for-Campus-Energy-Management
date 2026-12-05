import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  AreaChart,
  Area,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from "recharts";
import { HOURLY_24H_PROFILES, PIPELINE_SUMMARY } from "../data/orDashboardData";

export default function OptimizationCharts({
  activeProject,
  maxMode,
  lambdaCo2,
  serviceMultiplier,
  targetSocKwh,
}) {
  const dispatchSeries = useMemo(() => {
    let soc = PIPELINE_SUMMARY.socInitKwh;
    const eta = PIPELINE_SUMMARY.batteryEfficiency;

    return HOURLY_24H_PROFILES.map((row) => {
      const critKw = Number((0.75 * row.loadHat).toFixed(2));
      const cleanSignal = row.cleanRewardWeight * lambdaCo2 * 10;
      const priceSignal = (0.055 - row.spotEurKwh) * 100;

      // Shiftable load responds to project mode, lambda_co2, and service valuation
      const shiftFactor =
        activeProject === "min"
          ? Math.min(1, Math.max(0.8, 0.8 + lambdaCo2 * 0.4 + priceSignal * 0.01))
          : maxMode === "B"
          ? Math.min(1, Math.max(0.85, 0.88 + cleanSignal * 0.15 + (serviceMultiplier - 1.5) * 0.05))
          : Math.min(1, Math.max(0.82, 0.85 + (serviceMultiplier - 1.5) * 0.06));

      const shiftScheduledKw = Number((row.shiftMaxKw * shiftFactor).toFixed(2));

      // Battery charge/discharge heuristic driven by low price/carbon vs high price/reward
      let chargeKw = 0;
      let dischargeKw = 0;
      if (row.h >= 1 && row.h <= 6 && soc < PIPELINE_SUMMARY.socMaxKwh - 10) {
        chargeKw = Number(Math.min(35, (PIPELINE_SUMMARY.socMaxKwh - soc) * 0.4).toFixed(2));
      } else if (
        (row.h >= 17 && row.h <= 21 || (activeProject === "max" && maxMode === "B" && row.cleanRewardWeight > 0.045)) &&
        soc > PIPELINE_SUMMARY.socMinKwh + 25
      ) {
        dischargeKw = Number(Math.min(35, (soc - PIPELINE_SUMMARY.socMinKwh) * 0.35).toFixed(2));
      }

      soc = Number(
        Math.min(
          PIPELINE_SUMMARY.socMaxKwh,
          Math.max(PIPELINE_SUMMARY.socMinKwh, soc + eta * chargeKw - dischargeKw / eta)
        ).toFixed(2)
      );

      const gridKw = Number(
        Math.max(0, critKw + shiftScheduledKw + chargeKw - dischargeKw - row.pvHat).toFixed(2)
      );

      return {
        ...row,
        critKw,
        shiftScheduledKw,
        chargeKw,
        dischargeKw,
        gridKw,
        socKwh: soc,
      };
    });
  }, [activeProject, maxMode, lambdaCo2, serviceMultiplier]);

  return (
    <section className="space-y-6">
      {/* Chart 1: Hourly Demand, Shiftable Dispatch & Grid Import */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <div>
            <h2 className="text-lg font-semibold text-white">
              24-Hour Load Forecast, Shiftable Dispatch & Grid Import (kW)
            </h2>
            <p className="text-xs text-slate-400">
              Active view:{" "}
              <span className="text-amber-300 font-medium">
                {activeProject === "min"
                  ? "Project I (Minimization)"
                  : `Project II (Maximization — Mode ${maxMode})`}
              </span>{" "}
              at λ_CO2 = {lambdaCo2.toFixed(2)} EUR/kg and valuation {serviceMultiplier.toFixed(2)}x
            </p>
          </div>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={dispatchSeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="hour" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} unit=" kW" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#334155",
                  borderRadius: "12px",
                  color: "#f8fafc",
                }}
              />
              <Legend />
              <Bar dataKey="shiftScheduledKw" name="Shiftable Load d_t (kW)" fill="#38bdf8" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pvHat" name="Solar PV Forecast (kW)" fill="#facc15" radius={[4, 4, 0, 0]} />
              <Line
                type="monotone"
                dataKey="loadHat"
                name="Forecasted Load P_hat (kW)"
                stroke="#f97316"
                strokeWidth={2.5}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="gridKw"
                name="Grid Import u_grid (kW)"
                stroke="#34d399"
                strokeWidth={2.5}
                dot={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Grid of 2 Charts: Spot Price & CO2 Intensity + Battery SOC Trajectory */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Chart 2: Spot Tariff & CO2 Intensity */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-base font-semibold text-white mb-1">
            REE Spot Tariff & Grid CO2 Intensity Signals
          </h3>
          <p className="text-xs text-slate-400 mb-4">
            Hourly price asymmetry (EUR/kWh) and forecasted generation carbon factor (kg CO2/kWh)
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={dispatchSeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="hour" stroke="#94a3b8" fontSize={11} />
                <YAxis yAxisId="left" stroke="#34d399" fontSize={11} />
                <YAxis yAxisId="right" orientation="right" stroke="#c084fc" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#334155",
                    borderRadius: "12px",
                    color: "#f8fafc",
                  }}
                />
                <Legend />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="co2Hat"
                  name="CO2 Intensity (kg/kWh)"
                  fill="#10b98133"
                  stroke="#34d399"
                  strokeWidth={2}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="spotEurKwh"
                  name="Spot Price (EUR/kWh)"
                  stroke="#c084fc"
                  strokeWidth={2.5}
                  dot={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Battery State of Charge (SOC) */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-base font-semibold text-white mb-1">
            Battery State of Charge (SOC) & Reserve Target
          </h3>
          <p className="text-xs text-slate-400 mb-4">
            Round-trip efficiency η = {PIPELINE_SUMMARY.batteryEfficiency} within [{PIPELINE_SUMMARY.socMinKwh}, {PIPELINE_SUMMARY.socMaxKwh}] kWh bounds
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dispatchSeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="hour" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} unit=" kWh" domain={[0, 280]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#334155",
                    borderRadius: "12px",
                    color: "#f8fafc",
                  }}
                />
                <Legend />
                <ReferenceLine
                  y={targetSocKwh}
                  stroke="#f59e0b"
                  strokeDasharray="5 5"
                  label={{
                    value: `Target ${targetSocKwh} kWh`,
                    fill: "#fbbf24",
                    fontSize: 11,
                    position: "insideTopRight",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="socKwh"
                  name="Battery SOC (kWh)"
                  fill="#38bdf833"
                  stroke="#38bdf8"
                  strokeWidth={2.5}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
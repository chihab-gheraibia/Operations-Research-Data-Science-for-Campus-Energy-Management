import React, { useMemo, useState } from "react";
import {
  Database,
  Search,
  Download,
  Clock,
  ArrowRightLeft,
  ShieldCheck,
  Sun,
  Table2,
  Braces,
  CheckCircle2,
  Gauge,
} from "lucide-react";
import {
  DATA_PROVENANCE,
  DATA_ALIGNMENT,
  FEATURE_ENGINEERING,
  CV_FOLDS,
  SCENARIO_SAMPLE_DATA,
  HOURLY_24H_PROFILES,
  PIPELINE_SUMMARY,
} from "../data/orDashboardData";

const SAMPLE_COLUMNS = [
  { key: "timestamp", label: "Timestamp (UTC)" },
  { key: "hour", label: "Hour" },
  { key: "dayOfWeek", label: "Day" },
  { key: "isWeekend", label: "Weekend" },
  { key: "loadKw", label: "Load (kW)" },
  { key: "pvKw", label: "PV (kW)" },
  { key: "spotEurKwh", label: "Spot (EUR/kWh)" },
  { key: "co2KgKwh", label: "CO2 (kg/kWh)" },
  { key: "lag24Kw", label: "Lag24 (kW)" },
  { key: "lag168Kw", label: "Lag168 (kW)" },
];

const HOUR_COLUMNS = [
  { key: "hour", label: "Hour" },
  { key: "loadHat", label: "Load forecast (kW)" },
  { key: "pvHat", label: "PV forecast (kW)" },
  { key: "spotEurKwh", label: "Spot (EUR/kWh)" },
  { key: "co2Hat", label: "CO2 (kg/kWh)" },
  { key: "cleanRewardWeight", label: "Clean reward" },
  { key: "shiftMinKw", label: "Shift min (kW)" },
  { key: "shiftMaxKw", label: "Shift max (kW)" },
  { key: "batterySocMin", label: "SOC min (kWh)" },
  { key: "batterySocMax", label: "SOC max (kWh)" },
];

function escapeCsv(value) {
  const text = value === null || value === undefined ? "" : String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function buildCsv(rows, columns) {
  const header = columns.map((column) => escapeCsv(column.label)).join(",");
  const body = rows.map((row) =>
    columns.map((column) => escapeCsv(row[column.key])).join(",")
  );
  return [header, ...body].join("\n");
}

function downloadCsv(filename, rows, columns) {
  const blob = new Blob([buildCsv(rows, columns)], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function StatCard({ label, value, sub, icon: Icon, accent }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
      <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
        <span>{label}</span>
        <Icon className={`w-4 h-4 ${accent}`} />
      </div>
      <div className={`text-2xl font-bold font-mono ${accent}`}>{value}</div>
      <p className="text-xs text-slate-400 mt-1">{sub}</p>
    </div>
  );
}

export default function DataExplorer() {
  const [search, setSearch] = useState("");
  const [hourFilter, setHourFilter] = useState("all");

  const filteredSample = useMemo(() => {
    const query = search.trim().toLowerCase();
    return SCENARIO_SAMPLE_DATA.filter((row) => {
      if (hourFilter !== "all" && row.hour !== hourFilter) return false;
      if (!query) return true;
      return Object.values(row).some((value) =>
        String(value).toLowerCase().includes(query)
      );
    });
  }, [search, hourFilter]);

  return (
    <section className="space-y-6">
      {/* Header + summary KPIs */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Database className="w-5 h-5 text-sky-400" />
              Data Explorer — ETSIT Building C, REE Spot & CO2 Intensity (2019)
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl">
              Provenance, UTC alignment, unit conversions, nighttime PV clipping,
              feature engineering and TimeSeriesSplit validation behind the load
              and CO2 forecasting pipeline. Tables below are interactive and
              exportable to CSV.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {PIPELINE_SUMMARY.alignedHourlyRows} rows · {PIPELINE_SUMMARY.missingValues} missing
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-5">
          <StatCard
            label="Aligned hourly records"
            value={DATA_ALIGNMENT.alignedHourlyRows.toLocaleString("en-US")}
            sub={`${DATA_ALIGNMENT.rawHourSlots} raw slots · ${DATA_ALIGNMENT.missingValues} NaNs`}
            icon={Database}
            accent="text-sky-300"
          />
          <StatCard
            label="Reference year / timezone"
            value={DATA_ALIGNMENT.referenceYear}
            sub={DATA_ALIGNMENT.timezone}
            icon={Clock}
            accent="text-amber-300"
          />
          <StatCard
            label="Load forecast CV MAE"
            value={`${PIPELINE_SUMMARY.loadCvMaeKw} kW`}
            sub={`RMSE ${PIPELINE_SUMMARY.loadCvRmseKw} kW · 24h MAE ${PIPELINE_SUMMARY.load24hMaeKw} kW`}
            icon={Gauge}
            accent="text-emerald-300"
          />
          <StatCard
            label="CO2 forecast CV MAE"
            value={`${PIPELINE_SUMMARY.co2CvMaeKgKwh} kg/kWh`}
            sub={`RMSE ${PIPELINE_SUMMARY.co2CvRmseKgKwh} · 24h MAE ${PIPELINE_SUMMARY.co224hMaeKgKwh}`}
            icon={Braces}
            accent="text-violet-300"
          />
        </div>
      </div>

      {/* Dataset provenance */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <h3 className="text-base font-semibold text-white mb-1">
          Dataset Provenance
        </h3>
        <p className="text-xs text-slate-400 mb-4">
          Three sources are joined into one modelling table. Units are normalized
          before the merge so that every column is physically consistent.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-2.5 px-3">Source</th>
                <th className="py-2.5 px-3">Variable</th>
                <th className="py-2.5 px-3">Unit</th>
                <th className="py-2.5 px-3">Native resolution</th>
                <th className="py-2.5 px-3">Coverage</th>
                <th className="py-2.5 px-3">Processing</th>
              </tr>
            </thead>
            <tbody>
              {DATA_PROVENANCE.map((row) => (
                <tr key={`${row.source}-${row.variable}`} className="border-b border-slate-800/60">
                  <td className="py-2 px-3 font-medium text-sky-300">{row.source}</td>
                  <td className="py-2 px-3 text-slate-200">{row.variable}</td>
                  <td className="py-2 px-3 font-mono text-slate-300">{row.unit}</td>
                  <td className="py-2 px-3 text-slate-400">{row.nativeResolution}</td>
                  <td className="py-2 px-3 text-slate-400">{row.coverage}</td>
                  <td className="py-2 px-3 text-slate-400">{row.processing}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Alignment and conversions */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-base font-semibold text-white mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-400" />
            Alignment & Integrity
          </h3>
          <dl className="space-y-3 text-sm">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-slate-800/60 pb-2">
              <dt className="text-slate-400">Merge key</dt>
              <dd className="font-mono text-slate-200">{DATA_ALIGNMENT.mergeKey}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-slate-800/60 pb-2">
              <dt className="text-slate-400">Timezone</dt>
              <dd className="text-slate-200 text-right">{DATA_ALIGNMENT.timezone}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-slate-800/60 pb-2">
              <dt className="text-slate-400">Raw hour slots</dt>
              <dd className="font-mono text-slate-200">{DATA_ALIGNMENT.rawHourSlots}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-slate-800/60 pb-2">
              <dt className="text-slate-400">Aligned rows / missing</dt>
              <dd className="font-mono text-emerald-300">
                {DATA_ALIGNMENT.alignedHourlyRows} / {DATA_ALIGNMENT.missingValues}
              </dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-slate-800/60 pb-2">
              <dt className="text-slate-400">Dropped row</dt>
              <dd className="text-slate-300 text-right">{DATA_ALIGNMENT.droppedRows}</dd>
            </div>
            <div>
              <dt className="text-slate-400 mb-1">Method</dt>
              <dd className="text-slate-300">{DATA_ALIGNMENT.alignmentMethod}</dd>
            </div>
          </dl>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-base font-semibold text-white mb-3 flex items-center gap-2">
            <ArrowRightLeft className="w-4 h-4 text-sky-400" />
            Unit Conversions & Physical Cleaning
          </h3>
          <ul className="space-y-2 text-sm text-slate-300">
            {DATA_ALIGNMENT.unitConversions.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200 flex items-start gap-2">
            <Sun className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{DATA_ALIGNMENT.nighttimePvClipping}</span>
          </div>
          <div className="mt-4">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">
              Integrity checks
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {DATA_ALIGNMENT.integrityChecks.map((check) => (
                <li key={check} className="flex items-start gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Feature engineering + CV */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-base font-semibold text-white mb-1 flex items-center gap-2">
            <Braces className="w-4 h-4 text-violet-400" />
            Feature Engineering
          </h3>
          <p className="text-xs text-slate-400 mb-3">
            Both {FEATURE_ENGINEERING.models.map((m) => m.model).join(" / ")} models
            share the same feature set.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2 px-2">Feature</th>
                  <th className="py-2 px-2">Definition</th>
                </tr>
              </thead>
              <tbody>
                {FEATURE_ENGINEERING.features.map((feature) => (
                  <tr key={feature.name} className="border-b border-slate-800/60">
                    <td className="py-2 px-2 font-mono text-sky-300 whitespace-nowrap">
                      {feature.name}
                    </td>
                    <td className="py-2 px-2 text-slate-300">{feature.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-3">{FEATURE_ENGINEERING.postProcessing}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-base font-semibold text-white mb-1 flex items-center gap-2">
            <Gauge className="w-4 h-4 text-emerald-400" />
            TimeSeriesSplit Validation
          </h3>
          <p className="text-xs text-slate-400 mb-3">
            Chronological 5-fold validation with no shuffling; each fold trains on
            the past and validates on the next contiguous block.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2 px-2">Fold</th>
                  <th className="py-2 px-2">Train</th>
                  <th className="py-2 px-2">Load MAE</th>
                  <th className="py-2 px-2">Load RMSE</th>
                  <th className="py-2 px-2">CO2 MAE</th>
                  <th className="py-2 px-2">CO2 RMSE</th>
                </tr>
              </thead>
              <tbody>
                {CV_FOLDS.map((fold) => (
                  <tr key={fold.fold} className="border-b border-slate-800/60">
                    <td className="py-2 px-2 font-mono text-violet-300">{fold.fold}</td>
                    <td className="py-2 px-2 font-mono">{fold.trainRows}</td>
                    <td className="py-2 px-2 font-mono text-white">{fold.loadMaeKw}</td>
                    <td className="py-2 px-2 font-mono">{fold.loadRmseKw}</td>
                    <td className="py-2 px-2 font-mono text-white">{fold.co2MaeKgKwh}</td>
                    <td className="py-2 px-2 font-mono">{fold.co2RmseKgKwh}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
            {FEATURE_ENGINEERING.models.map((model) => (
              <div
                key={model.target}
                className="rounded-lg border border-slate-800 bg-slate-950/70 p-3 text-xs"
              >
                <div className="font-mono text-slate-200">{model.target}</div>
                <div className="text-slate-400 mt-1">
                  CV MAE{" "}
                  <span className="text-emerald-300 font-mono">
                    {model.cvMae} {model.unit}
                  </span>
                </div>
                <div className="text-slate-400">
                  24h MAE{" "}
                  <span className="text-amber-300 font-mono">
                    {model.horizon24hMae} {model.unit}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 24-hour scenario table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <div>
            <h3 className="text-base font-semibold text-white flex items-center gap-2">
              <Table2 className="w-4 h-4 text-amber-400" />
              24-Hour Scenario Table
            </h3>
            <p className="text-xs text-slate-400">
              Deterministic 24-hour forecast profile consumed by the MILP dispatch model.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              downloadCsv("etsit-24h-scenario.csv", HOURLY_24H_PROFILES, HOUR_COLUMNS)
            }
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-sky-500/15 text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition"
          >
            <Download className="w-3.5 h-3.5" />
            Export 24h CSV
          </button>
        </div>
        <div className="overflow-x-auto max-h-80 overflow-y-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="sticky top-0 bg-slate-900">
              <tr className="border-b border-slate-800 text-slate-400">
                {HOUR_COLUMNS.map((column) => (
                  <th key={column.key} className="py-2 px-3 whitespace-nowrap">
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {HOURLY_24H_PROFILES.map((row) => (
                <tr key={row.hour} className="border-b border-slate-800/60">
                  {HOUR_COLUMNS.map((column) => (
                    <td
                      key={column.key}
                      className={`py-1.5 px-3 whitespace-nowrap ${
                        column.key === "hour" ? "font-mono text-amber-300" : "font-mono text-slate-300"
                      }`}
                    >
                      {row[column.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive sample dataset */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 mb-4">
          <div>
            <h3 className="text-base font-semibold text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-400" />
              Sample Aligned Dataset
            </h3>
            <p className="text-xs text-slate-400">
              Seven-day illustrative slice of the 8,759-row aligned table with
              engineered lag features. Search or filter by hour, then export.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search timestamp, day, values..."
                className="w-full sm:w-64 bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
              />
            </div>
            <select
              value={hourFilter}
              onChange={(event) => setHourFilter(event.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
            >
              <option value="all">All hours</option>
              {Array.from({ length: 24 }, (_, hour) => {
                const value = `${String(hour).padStart(2, "0")}:00`;
                return (
                  <option key={value} value={value}>
                    {value}
                  </option>
                );
              })}
            </select>
            <button
              type="button"
              onClick={() =>
                downloadCsv("etsit-sample-dataset.csv", filteredSample, SAMPLE_COLUMNS)
              }
              className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 transition"
            >
              <Download className="w-3.5 h-3.5" />
              Export filtered CSV
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
          <span>
            Showing {filteredSample.length} of {SCENARIO_SAMPLE_DATA.length} sample rows
          </span>
          <span className="font-mono">
            {SCENARIO_SAMPLE_DATA[0].timestamp} → {SCENARIO_SAMPLE_DATA[SCENARIO_SAMPLE_DATA.length - 1].timestamp}
          </span>
        </div>

        <div className="overflow-x-auto max-h-96 overflow-y-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="sticky top-0 bg-slate-900">
              <tr className="border-b border-slate-800 text-slate-400">
                {SAMPLE_COLUMNS.map((column) => (
                  <th key={column.key} className="py-2 px-3 whitespace-nowrap">
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredSample.map((row) => (
                <tr key={row.timestamp} className="border-b border-slate-800/60 hover:bg-slate-800/30">
                  {SAMPLE_COLUMNS.map((column) => (
                    <td
                      key={column.key}
                      className={`py-1.5 px-3 whitespace-nowrap ${
                        column.key === "timestamp"
                          ? "font-mono text-sky-300"
                          : column.key === "isWeekend" && row.isWeekend === "Yes"
                          ? "text-amber-300"
                          : "font-mono text-slate-300"
                      }`}
                    >
                      {row[column.key]}
                    </td>
                  ))}
                </tr>
              ))}
              {filteredSample.length === 0 && (
                <tr>
                  <td
                    colSpan={SAMPLE_COLUMNS.length}
                    className="py-8 text-center text-slate-500"
                  >
                    No rows match the current search / hour filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

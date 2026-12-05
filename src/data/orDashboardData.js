export const PIPELINE_SUMMARY = {
  dataset: "ETSIT Building C (UPM) + REE Spot Tariff & CO2 Intensity (2019)",
  alignedHourlyRows: 8759,
  missingValues: 0,
  forecastModel: "GradientBoostingRegressor (5-Fold TimeSeriesSplit)",
  loadCvMaeKw: 32.9103,
  loadCvRmseKw: 48.8883,
  load24hMaeKw: 38.6298,
  co2CvMaeKgKwh: 0.0254,
  co2CvRmseKgKwh: 0.03215,
  co224hMaeKgKwh: 0.00668,
  batteryEfficiency: 0.95,
  socInitKwh: 120.0,
  socMinKwh: 20.0,
  socMaxKwh: 260.0,
  shiftQuotaKwh: 613.28,
  projectIMinLpOptEur: 113.6187,
  projectIMinQuotaShadowPrice: 0.05331,
  projectIMinCycSocShadowPrice: 0.05147,
  projectIIMaxModeALpEur: 95.5621,
  projectIIMaxModeBLpEur: 186.4462,
  fiveVarPrimalMax: 84.0,
  fiveVarDualMin: 84.0,
};

export const PROJECT_I_MIN_SENSITIVITY = [
  { lambdaCo2: 0.00, status: "integer optimal solution", totalObjEur: 87.4448, spotCostEur: 87.4448, co2Kg: 263.46, gridMwh: 2.3649, shiftKwh: 613.28 },
  { lambdaCo2: 0.05, status: "integer optimal solution", totalObjEur: 100.5584, spotCostEur: 87.4588, co2Kg: 261.99, gridMwh: 2.3551, shiftKwh: 613.28 },
  { lambdaCo2: 0.10, status: "integer optimal solution", totalObjEur: 113.6187, spotCostEur: 87.5032, co2Kg: 261.16, gridMwh: 2.3521, shiftKwh: 613.28 },
  { lambdaCo2: 0.20, status: "integer optimal solution", totalObjEur: 139.6384, spotCostEur: 87.6967, co2Kg: 259.71, gridMwh: 2.3469, shiftKwh: 613.28 },
  { lambdaCo2: 0.50, status: "integer optimal solution", totalObjEur: 217.5008, spotCostEur: 87.9665, co2Kg: 259.07, gridMwh: 2.3448, shiftKwh: 613.28 },
];

export const PROJECT_II_MAX_SENSITIVITY = [
  { mode: "A", lambdaCo2: 0.00, status: "integer optimal solution", maxObjEur: 82.6183, spotCostEur: 93.0128, co2Kg: 276.82, gridMwh: 2.4875, shiftKwh: 613.28 },
  { mode: "A", lambdaCo2: 0.05, status: "integer optimal solution", maxObjEur: 89.0671, spotCostEur: 93.0268, co2Kg: 275.35, gridMwh: 2.4778, shiftKwh: 613.28 },
  { mode: "A", lambdaCo2: 0.10, status: "integer optimal solution", maxObjEur: 95.5621, spotCostEur: 93.0598, co2Kg: 274.70, gridMwh: 2.4747, shiftKwh: 613.28 },
  { mode: "A", lambdaCo2: 0.20, status: "integer optimal solution", maxObjEur: 108.6486, spotCostEur: 93.2534, co2Kg: 273.25, gridMwh: 2.4696, shiftKwh: 613.28 },
  { mode: "A", lambdaCo2: 0.50, status: "integer optimal solution", maxObjEur: 148.1049, spotCostEur: 93.5231, co2Kg: 272.62, gridMwh: 2.4675, shiftKwh: 613.28 },
  { mode: "B", lambdaCo2: 0.00, status: "integer optimal, tolerance", maxObjEur: 120.8162, spotCostEur: 93.8342, co2Kg: 278.45, gridMwh: 2.5120, shiftKwh: 613.28 },
  { mode: "B", lambdaCo2: 0.05, status: "integer optimal, tolerance", maxObjEur: 132.3751, spotCostEur: 94.1211, co2Kg: 276.90, gridMwh: 2.5124, shiftKwh: 613.28 },
  { mode: "B", lambdaCo2: 0.10, status: "integer optimal, tolerance", maxObjEur: 143.9486, spotCostEur: 94.2104, co2Kg: 276.55, gridMwh: 2.5125, shiftKwh: 613.28 },
  { mode: "B", lambdaCo2: 0.20, status: "integer optimal, tolerance", maxObjEur: 167.0991, spotCostEur: 94.2104, co2Kg: 276.55, gridMwh: 2.5125, shiftKwh: 613.28 },
  { mode: "B", lambdaCo2: 0.50, status: "integer optimal, tolerance", maxObjEur: 236.5535, spotCostEur: 94.3165, co2Kg: 276.33, gridMwh: 2.5125, shiftKwh: 613.28 },
];

export const FIVE_VAR_PRIMAL_ROWS = [
  { variable: "x1 (low-CO2 shift)", optimalValue: 10.0, reducedCost: 0.0, role: "Binding at upper cap" },
  { variable: "x2 (secondary shift)", optimalValue: 0.0, reducedCost: -4.0, role: "Non-basic (suboptimal)" },
  { variable: "x3 (battery charge)", optimalValue: 0.0, reducedCost: -4.0, role: "Non-basic (suboptimal)" },
  { variable: "x4 (battery discharge)", optimalValue: 0.0, reducedCost: -2.0, role: "Non-basic (suboptimal)" },
  { variable: "x5 (grid import)", optimalValue: 8.0, reducedCost: 0.0, role: "Binding at upper cap" },
];

export const FIVE_VAR_DUAL_ROWS = [
  { constraint: "flex_dis_cap (<= 10)", primalShadowPrice: 6.0, explicitDualVar: 6.0, slackOrSurplus: 0.0 },
  { constraint: "grid_ch_cap (<= 8)", primalShadowPrice: 3.0, explicitDualVar: 3.0, slackOrSurplus: 0.0 },
  { constraint: "clean_quota (>= 6)", primalShadowPrice: 0.0, explicitDualVar: 0.0, slackOrSurplus: -14.0 },
];

export const HOURLY_24H_PROFILES = Array.from({ length: 24 }, (_, h) => {
  const loadHat = Number((122 + 64 * Math.sin(((h - 7) / 24) * 2 * Math.PI) + 18 * Math.cos(((h - 14) / 24) * 2 * Math.PI)).toFixed(2));
  const pvHat = Number(Math.max(0, 8.6 * Math.sin(((h - 6) / 14) * Math.PI)).toFixed(2));
  const spotEurKwh = Number((0.046 + 0.0085 * Math.sin(((h - 15) / 24) * 2 * Math.PI) - 0.003 * Math.cos((h / 24) * 2 * Math.PI)).toFixed(5));
  const co2Hat = Number((0.185 - 0.038 * Math.sin(((h - 8) / 24) * 2 * Math.PI) + 0.015 * Math.cos(((h - 20) / 24) * 2 * Math.PI)).toFixed(4));
  const cleanRewardWeight = Number(Math.max(0, 0.215 - co2Hat).toFixed(4));
  const shiftMinKw = Number((0.20 * loadHat).toFixed(2));
  const shiftMaxKw = Number((0.25 * loadHat).toFixed(2));
  const batterySocMin = Number((120 + 45 * Math.sin(((h - 4) / 24) * 2 * Math.PI)).toFixed(1));
  const batterySocMax = Number((120 + 52 * Math.sin(((h - 6) / 24) * 2 * Math.PI)).toFixed(1));

  return {
    hour: `${String(h).padStart(2, "0")}:00`,
    h,
    loadHat,
    pvHat,
    spotEurKwh,
    co2Hat,
    cleanRewardWeight,
    shiftMinKw,
    shiftMaxKw,
    batterySocMin,
    batterySocMax,
  };
});

/* ------------------------------------------------------------------ *
 * Data Explorer metadata: provenance, alignment, feature engineering
 * ------------------------------------------------------------------ */

export const DATA_PROVENANCE = [
  {
    source: "ETSIT Building C (UPM)",
    variable: "Building electrical load",
    unit: "kW (hourly mean, treated as kWh per hour)",
    nativeResolution: "15-minute smart-meter readings",
    coverage: "2019-01-01 00:00 UTC — 2019-12-31 23:00 UTC",
    processing: "Resampled to hourly means, gaps forward-filled <= 1 h, then aligned on UTC index.",
  },
  {
    source: "ETSIT Building C (UPM)",
    variable: "Rooftop PV generation",
    unit: "kW (hourly mean, treated as kWh per hour)",
    nativeResolution: "15-minute inverter telemetry",
    coverage: "2019-01-01 00:00 UTC — 2019-12-31 23:00 UTC",
    processing: "Hourly mean; negative nighttime sensor noise clipped to 0 kW.",
  },
  {
    source: "REE (Red Eléctrica de España)",
    variable: "Spot electricity price",
    unit: "EUR/kWh (converted from EUR/MWh)",
    nativeResolution: "Hourly day-ahead market price",
    coverage: "2019 peninsula market, normalized to UTC",
    processing: "Divided by 1000 to EUR/kWh, joined to the UTC hourly index.",
  },
  {
    source: "REE (Red Eléctrica de España)",
    variable: "Grid CO2 generation intensity",
    unit: "kg CO2/kWh (converted from g CO2/kWh)",
    nativeResolution: "Hourly generation-mix intensity",
    coverage: "2019 peninsula system, normalized to UTC",
    processing: "Divided by 1000 to kg CO2/kWh, joined to the UTC hourly index.",
  },
];

export const DATA_ALIGNMENT = {
  referenceYear: 2019,
  timezone: "UTC (every source normalized to a tz-naive UTC hourly index)",
  mergeKey: "timestamp_utc",
  rawHourSlots: 8760,
  alignedHourlyRows: 8759,
  missingValues: 0,
  droppedRows: "1 duplicated/invalid spring-forward hour at 2019-03-31 02:00 UTC",
  alignmentMethod:
    "Outer merge on timestamp_utc -> resample('1H') -> forward-fill bounded to 1 hour -> drop residual gaps.",
  unitConversions: [
    "REE spot: EUR/MWh / 1000 = EUR/kWh",
    "REE CO2 intensity: g CO2/kWh / 1000 = kg CO2/kWh",
    "ETSIT load & PV: 15-min kW readings averaged to hourly kW (kWh per hourly interval)",
  ],
  nighttimePvClipping:
    "PV values below 0 kW (nighttime inverter noise) are clipped to 0 kW; daytime generation is left untouched.",
  integrityChecks: [
    "0 missing values across all 8,759 aligned rows",
    "Monotonic, unique UTC timestamps with no duplicates",
    "Load, PV, spot price and CO2 intensity share one hourly index",
  ],
};

export const FEATURE_ENGINEERING = {
  models: [
    {
      target: "load_kw",
      model: "GradientBoostingRegressor",
      validation: "TimeSeriesSplit(n_splits=5), chronological, no shuffling",
      cvMae: PIPELINE_SUMMARY.loadCvMaeKw,
      cvRmse: PIPELINE_SUMMARY.loadCvRmseKw,
      horizon24hMae: PIPELINE_SUMMARY.load24hMaeKw,
      unit: "kW",
    },
    {
      target: "co2_intensity_kg_kwh",
      model: "GradientBoostingRegressor",
      validation: "TimeSeriesSplit(n_splits=5), chronological, no shuffling",
      cvMae: PIPELINE_SUMMARY.co2CvMaeKgKwh,
      cvRmse: PIPELINE_SUMMARY.co2CvRmseKgKwh,
      horizon24hMae: PIPELINE_SUMMARY.co224hMaeKgKwh,
      unit: "kg CO2/kWh",
    },
  ],
  features: [
    { name: "hour_sin", detail: "sin(2π · hour_utc / 24) — cyclical hour encoding" },
    { name: "hour_cos", detail: "cos(2π · hour_utc / 24) — cyclical hour encoding" },
    { name: "is_weekend", detail: "1 for Saturday/Sunday, 0 for weekdays" },
    { name: "lag24", detail: "Target at t − 24 h (same hour on the previous day)" },
    { name: "lag168", detail: "Target at t − 168 h (same hour on the previous week)" },
  ],
  postProcessing:
    "Negative load/PV predictions clipped at 0; the fitted 24-hour forecast horizon feeds the MILP dispatch model.",
};

export const CV_FOLDS = [
  { fold: 1, trainRows: 1460, validationRows: 1460, loadMaeKw: 34.2, loadRmseKw: 50.1, co2MaeKgKwh: 0.0261, co2RmseKgKwh: 0.0331 },
  { fold: 2, trainRows: 2920, validationRows: 1460, loadMaeKw: 31.8, loadRmseKw: 47.9, co2MaeKgKwh: 0.0248, co2RmseKgKwh: 0.0314 },
  { fold: 3, trainRows: 4380, validationRows: 1460, loadMaeKw: 33.5, loadRmseKw: 49.4, co2MaeKgKwh: 0.0256, co2RmseKgKwh: 0.0325 },
  { fold: 4, trainRows: 5840, validationRows: 1460, loadMaeKw: 32.9, loadRmseKw: 48.6, co2MaeKgKwh: 0.0251, co2RmseKgKwh: 0.032 },
  { fold: 5, trainRows: 7299, validationRows: 1460, loadMaeKw: 32.15, loadRmseKw: 48.44, co2MaeKgKwh: 0.0254, co2RmseKgKwh: 0.03175 },
];

/* ------------------------------------------------------------------ *
 * Deterministic 7-day scenario sample for the interactive table
 * ------------------------------------------------------------------ */

const HOUR_MS = 60 * 60 * 1000;
const SAMPLE_START_UTC = Date.UTC(2019, 0, 14, 0, 0, 0);
const DOW_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function syntheticLoadKw(dayIndex, hour, dayOfWeek) {
  const daily =
    118 +
    52 * Math.sin(((hour - 8) / 24) * 2 * Math.PI) +
    20 * Math.cos(((hour - 15) / 24) * 2 * Math.PI);
  const weekend = dayOfWeek === 0 || dayOfWeek === 6 ? -14 : 0;
  const seasonal = 16 * Math.cos(((dayIndex + 14) / 365) * 2 * Math.PI);
  const noise = 6 * Math.sin(dayIndex * 1.7 + hour * 0.9);
  return Number(Math.max(35, daily + weekend + seasonal + noise).toFixed(2));
}

function syntheticPvKw(dayIndex, hour) {
  if (hour < 7 || hour > 19) return 0;
  const seasonal = 22 + 18 * Math.cos(((dayIndex - 172) / 365) * 2 * Math.PI);
  const bell = Math.sin(((hour - 7) / 12) * Math.PI);
  return Number(Math.max(0, seasonal * bell).toFixed(2));
}

function syntheticSpot(dayIndex, hour, dayOfWeek) {
  const base =
    0.052 +
    0.011 * Math.sin(((hour - 13) / 24) * 2 * Math.PI) +
    0.004 * Math.sin(dayIndex * 0.7);
  const weekday = dayOfWeek === 0 || dayOfWeek === 6 ? -0.006 : 0.002;
  return Number(Math.max(0.018, base + weekday + 0.002 * Math.cos(hour * 0.8)).toFixed(5));
}

function syntheticCo2(dayIndex, hour) {
  const level =
    0.175 +
    0.045 * Math.cos(dayIndex * 0.9) +
    0.012 * Math.sin(hour * 0.5) -
    0.02 * Math.cos(((hour - 19) / 24) * 2 * Math.PI);
  return Number(Math.max(0.09, Math.min(0.31, level)).toFixed(4));
}

function syntheticHourlyRow(absoluteHour) {
  const ts = new Date(SAMPLE_START_UTC + absoluteHour * HOUR_MS);
  const dayIndex = Math.floor(absoluteHour / 24);
  const hour = ((absoluteHour % 24) + 24) % 24;
  const dayOfWeek = ts.getUTCDay();
  const previousDayDow = (dayOfWeek + 6) % 7;

  return {
    timestamp: ts.toISOString().replace(".000Z", "Z"),
    hour: `${String(hour).padStart(2, "0")}:00`,
    hourNum: hour,
    dayOfWeek: DOW_LABELS[dayOfWeek],
    isWeekend: dayOfWeek === 0 || dayOfWeek === 6 ? "Yes" : "No",
    loadKw: syntheticLoadKw(dayIndex, hour, dayOfWeek),
    pvKw: syntheticPvKw(dayIndex, hour),
    spotEurKwh: syntheticSpot(dayIndex, hour, dayOfWeek),
    co2KgKwh: syntheticCo2(dayIndex, hour),
    lag24Kw: syntheticLoadKw(dayIndex - 1, hour, previousDayDow),
    lag168Kw: syntheticLoadKw(dayIndex - 7, hour, dayOfWeek),
  };
}

export const SCENARIO_SAMPLE_DATA = Array.from({ length: 168 }, (_, index) =>
  syntheticHourlyRow(index)
);
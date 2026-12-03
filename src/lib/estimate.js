const DEFAULT_PER_TRACTOR = 1682
const DEFAULT_BASELINE_KM = 120000

function clampNumber(value, min, max) {
  const number = Number(value)
  if (!Number.isFinite(number)) return min
  return Math.min(Math.max(number, min), max)
}

/**
 * Estimator for the CAE TRA020 fleet simulator.
 * Linear on purpose: the benchmark is "1,682 EUR per tractor at 120,000 km,
 * 100% national mileage". Values outside that baseline simply scale.
 */
export function estimateCae({
  vehicles,
  kmPerYear,
  nationalShare,
  perTractor = DEFAULT_PER_TRACTOR,
  baselineKm = DEFAULT_BASELINE_KM,
}) {
  const safeVehicles = clampNumber(vehicles, 0, 5000)
  const safeKm = clampNumber(kmPerYear, 0, 1000000)
  const safeShare = clampNumber(nationalShare, 0, 100) / 100

  return Math.round(safeVehicles * perTractor * (safeKm / baselineKm) * safeShare)
}

export function tenYearHeliumL(type, quenchRatePerYr = 0.04) {
  const boil10 = type.boil_yr * 10;
  const quenchLoss10 = type.fill_l * type.quench_frac * quenchRatePerYr * 10;
  return { initial: type.fill_l, boil10, quenchLoss10, total: type.fill_l + boil10 + quenchLoss10 };
}

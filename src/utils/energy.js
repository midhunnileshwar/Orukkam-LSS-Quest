export const MAX_ENERGY = 5;
export function normalizeEnergy(value) {
  return Number.isFinite(value) ? Math.max(0, Math.min(MAX_ENERGY, Math.floor(value))) : MAX_ENERGY;
}

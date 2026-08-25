import type { ResolvedLayer } from './layer';
export interface CalculationResults {
 layers: ResolvedLayer[]; densityKgM3: number; massPerAreaKgM2: number;
 massPerLengthKgM?: number; totalMassKg?: number; resistivityOhmM: number;
 conductivitySM: number; iacsPercent: number; sheetResistanceOhmSq: number;
 stripResistanceOhm?: number; stripResistanceCrossCheckOhm?: number;
}

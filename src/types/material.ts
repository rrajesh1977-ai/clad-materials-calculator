export interface Material {
  id: string;
  symbol: string;
  name: string;
  densityKgM3: number;
  resistivityOhmM: number;
  thermalConductivityWmK?: number;
  elasticModulusGPa?: number;
  specificHeatJkgK?: number;
  notes?: string;
}

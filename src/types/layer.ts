export interface CladLayer { id: string; materialId: string; fraction: number }
export interface ResolvedLayer extends CladLayer {
  thicknessM: number;
  massPerAreaKgM2: number;
  massFraction: number;
  currentFraction: number;
}

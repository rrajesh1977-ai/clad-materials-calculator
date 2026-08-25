import type { CladLayer } from '../types/layer';
export const fractionTotal=(layers:CladLayer[])=>layers.reduce((sum,layer)=>sum+layer.fraction,0);
export const layerThicknesses=(layers:CladLayer[],totalThicknessM:number)=>layers.map(layer=>layer.fraction*totalThicknessM);

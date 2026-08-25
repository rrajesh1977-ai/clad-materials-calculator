import type { CladLayer } from '../types/layer';
import type { Material } from '../types/material';
export const IACS_CONDUCTIVITY_SM=58e6;
export const effectiveConductivity=(layers:CladLayer[],materials:Map<string,Material>)=>layers.reduce((sum,layer)=>sum+layer.fraction/(materials.get(layer.materialId)?.resistivityOhmM??NaN),0);
export const effectiveResistivity=(layers:CladLayer[],materials:Map<string,Material>)=>1/effectiveConductivity(layers,materials);
export const currentFractions=(layers:CladLayer[],materials:Map<string,Material>)=>{const paths=layers.map(layer=>layer.fraction/(materials.get(layer.materialId)?.resistivityOhmM??NaN));const total=paths.reduce((a,b)=>a+b,0);return paths.map(path=>path/total)};
export const sheetResistance=(resistivityOhmM:number,totalThicknessM:number)=>resistivityOhmM/totalThicknessM;
export const stripResistance=(resistivityOhmM:number,lengthM:number,widthM:number,totalThicknessM:number)=>resistivityOhmM*lengthM/(widthM*totalThicknessM);
export const stripResistanceFromSheet=(sheetResistanceOhmSq:number,lengthM:number,widthM:number)=>sheetResistanceOhmSq*lengthM/widthM;

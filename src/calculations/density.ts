import type { CladLayer } from '../types/layer';
import type { Material } from '../types/material';
export const compositeDensity=(layers:CladLayer[],materials:Map<string,Material>)=>layers.reduce((sum,layer)=>sum+layer.fraction*(materials.get(layer.materialId)?.densityKgM3??NaN),0);
export const layerMassFractions=(layers:CladLayer[],materials:Map<string,Material>)=>{const contributions=layers.map(layer=>layer.fraction*(materials.get(layer.materialId)?.densityKgM3??NaN));const total=contributions.reduce((a,b)=>a+b,0);return contributions.map(value=>value/total)};

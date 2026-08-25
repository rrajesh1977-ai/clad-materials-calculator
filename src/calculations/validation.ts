import type { CladLayer } from '../types/layer';
import type { Material } from '../types/material';
export function validateInputs(layers:CladLayer[],totalThicknessM:number,widthM?:number,lengthM?:number,materials:Material[]=[]):string[]{
 const errors:string[]=[]; const finite=(v:number)=>Number.isFinite(v);
 if(!finite(totalThicknessM)||totalThicknessM<=0)errors.push('Total thickness must be a finite value greater than zero.');
 if(layers.length<2||layers.length>5)errors.push('Construction must contain between 2 and 5 layers.');
 if(new Set(layers.map(l=>l.id)).size!==layers.length)errors.push('Every layer must have a unique ID.');
 layers.forEach((layer,index)=>{if(!finite(layer.fraction)||layer.fraction<0||layer.fraction>1)errors.push(`Layer ${index+1} percentage must be between 0% and 100%.`);if(!materials.some(m=>m.id===layer.materialId))errors.push(`Layer ${index+1} must have a valid material.`)});
 const total=layers.reduce((sum,l)=>sum+l.fraction,0);if(!finite(total)||total<0.9999||total>1.0001)errors.push(`Layer percentages total ${(total*100).toFixed(2)}%. Adjust the layers so the total equals 100%.`);
 if(widthM!==undefined&&(!finite(widthM)||widthM<=0))errors.push('Width must be a finite value greater than zero.');
 if(lengthM!==undefined&&(!finite(lengthM)||lengthM<=0))errors.push('Length must be a finite value greater than zero.');
 return errors;
}

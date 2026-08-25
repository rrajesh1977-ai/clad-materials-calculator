export const massPerArea=(densityKgM3:number,totalThicknessM:number)=>densityKgM3*totalThicknessM;
export const massPerLength=(massPerAreaKgM2:number,widthM:number)=>massPerAreaKgM2*widthM;
export const totalMass=(massPerAreaKgM2:number,widthM:number,lengthM:number)=>massPerAreaKgM2*widthM*lengthM;

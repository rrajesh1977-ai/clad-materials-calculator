import type { Material } from '../types/material';
/** Nominal room-temperature bulk properties; units are explicit in field names. */
export const MATERIALS: Material[] = [
 {id:'copper',symbol:'Cu',name:'Copper',densityKgM3:8960,resistivityOhmM:1.724e-8,thermalConductivityWmK:401,elasticModulusGPa:117,specificHeatJkgK:385,notes:'Nominal annealed copper.'},
 {id:'aluminum',symbol:'Al',name:'Aluminum',densityKgM3:2700,resistivityOhmM:2.82e-8,thermalConductivityWmK:237,elasticModulusGPa:69,specificHeatJkgK:897,notes:'Representative nominal aluminum.'},
 {id:'nickel',symbol:'Ni',name:'Nickel',densityKgM3:8908,resistivityOhmM:6.99e-8},
 {id:'ss304',symbol:'SS304',name:'Stainless Steel 304',densityKgM3:8000,resistivityOhmM:7.2e-7},
 {id:'ss316',symbol:'SS316',name:'Stainless Steel 316',densityKgM3:8000,resistivityOhmM:7.4e-7},
 {id:'carbon-steel',symbol:'CS',name:'Carbon Steel',densityKgM3:7850,resistivityOhmM:1.43e-7},
 {id:'titanium',symbol:'Ti',name:'Titanium',densityKgM3:4506,resistivityOhmM:4.2e-7},
 {id:'invar36',symbol:'Invar',name:'Invar 36',densityKgM3:8050,resistivityOhmM:7.8e-7},
];
export const getMaterial = (id:string) => MATERIALS.find(material=>material.id===id);

export const number=(value:number,digits=3)=>new Intl.NumberFormat('en-US',{maximumFractionDigits:digits}).format(value);
export const engineering=(value:number,digits=4)=>{
 if(value===0)return '0';
 const magnitude=Math.abs(value);
 if(magnitude>=1e-3&&magnitude<1e6)return number(value,digits);
 return value.toExponential(Math.max(1,digits-1));
};
export const percent=(value:number,digits=1)=>`${number(value*100,digits)}%`;

// A single roll cut in hanging order. Position zero begins with the first (A) strip.
export function yieldPlan({roll,height,trim,match,repeat,buffer,target}){
  if(!['free','straight','half'].includes(match)||![roll,height,trim].every(x=>Number.isFinite(x)&&x<=100000)
    ||roll<=0||height<0.01||trim<0||!Number.isInteger(target)||target<1||target>100)
    throw Error('Use positive lengths, a nonnegative trim and a target of 1 to 100 whole strips.');
  const r=match==='free'?0:repeat;
  if(match!=='free'&&(!Number.isFinite(r)||r<0.01||r>100000))throw Error('Enter the full repeat printed on your roll.');
  const lead=buffer?r:0,usable=roll-lead,blank=height+trim;
  const step=len=>{
    if(!r)return len;
    const phase=match==='half'?r/2:0;
    return phase+r*Math.max(0,Math.ceil((len-phase)/r-1e-11));
  };
  const pitch=step(blank);
  const count=usable+1e-8<blank?0:Math.floor((usable-blank+1e-8)/pitch)+1;
  const need=n=>lead+blank+(n-1)*pitch;
  // Binary search in thousandths, rounded down so the reported limit is feasible.
  let low=0,high=Math.floor(roll*1000)+1;
  while(high-low>1){
    const mid=Math.floor((low+high)/2),size=mid/1000+trim;
    if(size+(target-1)*step(size)<=usable+1e-8)low=mid;
    else high=mid;
  }
  const limit=low/1000;
  return {blank,pitch,lead,count,limit,gap:pitch-blank,need:need(target),shortfall:Math.max(0,need(target)-roll),
    tail:Math.max(0,count?roll-need(count):usable)};
}

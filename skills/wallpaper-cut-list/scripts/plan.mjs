// Physical lengths are in the selected unit. Always measure from a common floor.
const eps = 1e-7;
const mod = (n,d) => {
  if (!d) return 0;
  const v = ((n % d) + d) % d;
  return (v < eps || d-v < eps) ? 0 : v;
};
const positive = (v,min=0) => Number.isFinite(v) && v>min && v<=100000;
export function profile(w){
  const points=[[0,w.left]];
  if(w.type==='gable') points.push([w.x,w.peak]);
  points.push([w.width,w.type==='flat'?w.left:w.right]);
  return points;
}
function height(points,x) {
  const [x0,y0]=points.length===3 && x>points[1][0]?points[1]:points[0];
  const [x1,y1]=points.length===3 && x<=points[1][0]?points[1]:points.at(-1);
  return y0+(y1-y0)*(x-x0)/(x1-x0);
}
export function strips(p){
  if(!['in','cm'].includes(p.unit) || !['free','straight','half'].includes(p.match)
    || !['left','balanced'].includes(p.seam) || typeof p.buffer!=='boolean') throw Error('Check the units and match type.');
  if(!positive(p.rw,0.1)||!positive(p.rl)||!positive(p.trim,-eps)||!positive(p.price,-eps))
    throw Error('Check the roll width, length, trim and price. Use positive dimensions.');
  if(p.match!=='free'&&!positive(p.repeat,0.01)) throw Error('Enter the full vertical repeat on the label.');
  if(!Array.isArray(p.walls)||p.walls.length<1||p.walls.length>8) throw Error('Plan one to eight walls at a time.');
  const cuts=[];
  p.walls.forEach((w,j)=>{
    const tag=String.fromCharCode(65+j);
    if(!['flat','slope','gable'].includes(w.type)||!positive(w.width)||!positive(w.left)
      ||(w.type!=='flat'&&!positive(w.right))) throw Error('Enter the wall dimensions for wall '+tag+'.');
    if(w.type==='gable'&&(!positive(w.peak)||!positive(w.x)||w.x>=w.width||w.peak<Math.max(w.left,w.right)))
      throw Error('Wall '+tag+': keep the peak between the edges, at or above both sides.');
    const pts=profile(w);
    const max=Math.max(...pts.map(v=>v[1]));
    const n=Math.max(1,Math.ceil(w.width/p.rw-eps));
    if(n+cuts.length>180) throw Error('This plan exceeds 180 strips. Check units or split the job.');
    const shift=p.seam==='balanced'?(p.rw*n-w.width)/2:0;
    for(let i=0;i<n;i++){
      const a=Math.max(0,i*p.rw-shift),b=Math.min(w.width,(i+1)*p.rw-shift);
      // Include an interior peak even when neither seam crosses it.
      const high=Math.max(height(pts,a),height(pts,b),...pts.filter(([x])=>a<x&&x<b).map(v=>v[1]));
      const size=high+p.trim;
      const offset=p.match==='half'&&i%2 ? p.repeat/2:0;
      // The top of a shorter blank lies lower down the same motif.
      const phase=p.match==='free'?0:mod(max-high+offset,p.repeat);
      cuts.push({id:tag+(i+1),j,i,a,b,high,size,phase});
    }
  });
  return cuts;
}
// Compare reproducible cutting orders. A final strip needs no padding beyond its end.
function pack(order,p,choice) {
  const period=p.match==='free'?0:p.repeat;
  const lead=p.buffer?period:0;
  const rolls=[];
  for(const c of order){
    let pick;
    for (const roll of rolls) {
      const gap=mod(c.phase-roll.used,period);
      const left=p.rl-lead-roll.used-gap-c.size;
      const score=choice?gap:left;
      if(left>=-eps && (!pick||pick.score>score+eps))pick={roll,gap,score};
    }
    if(!pick){
      if(c.phase+c.size+lead>p.rl+eps) return null;
      const roll={cuts:[],used:0,lead};
      rolls.push(roll);
      pick={roll,gap:c.phase};
    }
    const {roll,gap}=pick;
    const start=roll.used+gap;
    roll.used=start+c.size;
    roll.left=Math.max(0,p.rl-roll.used-lead);
    roll.cuts.push({...c,start,gap,end:roll.used});
  }
  return rolls;
}
export function plan(p) {
  const cuts=strips(p);
  const orders=[cuts,[...cuts].sort((a,b)=>b.size-a.size),
    [...cuts].sort((a,b)=>a.phase-b.phase||b.size-a.size),
    [...cuts].sort((a,b)=>b.size-a.size||a.phase-b.phase)];
  let best;
  for(const order of orders) for(const mode of [0,1]){
    const rolls=pack(order,p,mode);
    if(!rolls) continue;
    const used=rolls.reduce((s,r)=>s+r.used,0);
    if(!best||rolls.length<best.rolls.length||(rolls.length===best.rolls.length&&used<best.used-eps)) best={rolls,used};
  }
  if(!best) throw Error('At least one aligned strip will not fit. Check the roll length, repeat and starting reserve.');
  const reserve=best.rolls[0].lead*best.rolls.length;
  const paper=cuts.reduce((s,c)=>s+c.size,0);
  return {...best,cuts,paper,reserve,gaps:Math.max(0,best.used-paper),tails:best.rolls.reduce((s,r)=>s+r.left,0)};
}
export function convert(p,unit) {
  const k=unit===p.unit?1:unit==='in'?1/2.54:2.54;
  const scale=(o,keys)=>keys.forEach(key=>o[key]=+(o[key]*k).toFixed(9));
  const q=structuredClone(p);
  scale(q,['rw','rl','repeat','trim']);
  q.walls.forEach(w=>scale(w,['width','left','right','peak','x']));
  q.unit=unit;
  return q;
}
export function example(which='gable'){
  const w={type:'gable',width:168,left:64,right:64,peak:114,x:84};
  const p={walls:[w],unit:'in',rw:21,rl:396,trim:4,price:0,repeat:20.5,match:'half',seam:'balanced',buffer:true};
  if(which==='slope')Object.assign(w,{type:'slope',width:140,left:60,right:108});
  if(which==='flat')Object.assign(w,{type:'flat',width:120,left:96});
  if(which==='check'){
    Object.assign(w,{type:'gable',width:100,left:40,right:40,peak:90,x:50});
    Object.assign(p,{rw:20,rl:360,match:'free'});
  }
  return p;
}

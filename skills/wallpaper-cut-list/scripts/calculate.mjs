import { readFileSync } from 'node:fs';
import { plan } from './plan.mjs';

function normalize(input) {
  const { unit, rw, rl, match, repeat, trim, price=0, buffer=true, seam='balanced' }=input;
  if(!Array.isArray(input.walls)) throw Error('Provide a walls array.');
  const walls=input.walls.map(w=>{
    const {type,width,left}=w;
    const right=type==='flat'?left:w.right;
    const peak=type==='gable'?w.peak:Math.max(left,right);
    const x=type==='gable'?w.x:width/2;
    return {type,width,left,right,peak,x};
  });
  return {unit,rw,rl,match,repeat:match==='free'?0:repeat,trim,price,buffer,seam,walls};
}
try{
  const args=process.argv.slice(2);
  const opts=args.filter(x=>x!=='--link');
  if(opts.length>1)throw Error('Usage: node calculate.mjs [input.json] [--link]');
  let data;
  try{data=JSON.parse(readFileSync(opts[0]??0,'utf8').replace(/^\uFEFF/,''))}
  catch{throw Error('Provide readable JSON on stdin or in a file.')}
  const p=normalize(data);
  const result=plan(p);
  const near=(v)=>+v.toFixed(8);
  const output={
    unit:p.unit,rounding:'8 decimal places. Check real paper before cutting.',
    roll_count:result.rolls.length,strip_count:result.cuts.length,
    ...(p.price?{stock_cost:near(p.price*result.rolls.length)}:{}),
    blank_total:near(result.paper),matching_gaps:near(result.gaps),
    start_reserves:near(result.reserve),tails:near(result.tails),
    rolls:result.rolls.map(r=>({
      reserve_before_zero:near(r.lead),
      cuts:r.cuts.map(c=>({strip:c.id,span:[near(c.a),near(c.b)],gap:near(c.gap),start:near(c.start),length:near(c.size)})),
      remaining:near(r.left)
    }))
  };
  if(args.includes('--link'))output.plan_url='https://dropandgable.pages.dev/#plan='+encodeURIComponent(JSON.stringify(p));
  console.log(JSON.stringify(output,null,2));
}catch(e){
  console.error(e.message);process.exitCode=1;
}

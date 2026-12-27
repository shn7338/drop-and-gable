import {plan} from './plan.mjs';

// Only geometry and known quote fields may travel with a project link.
export function cleanPlan(p) {
  const {unit,rw,rl,match,trim,price,buffer,seam}=p;
  const repeat=match==='free'&&!Number.isFinite(p.repeat)?0:p.repeat;
  const walls=p.walls.map(({type,width,left,right,peak,x})=>{
    if(type==='flat')right=left;
    if(type!=='gable'){peak=Math.max(left,right);x=width/2}
    return {type,width,left,right,peak,x};
  });
  const clean={unit,rw,rl,match,repeat,trim,price,buffer,seam,walls};
  plan(clean);
  return clean;
}
export function planHash(p) {
  return '#plan='+encodeURIComponent(JSON.stringify(cleanPlan(p)));
}
export function readPlan(hash) {
  if(!hash.startsWith('#plan=')||hash.length>5500)throw Error('Invalid plan link.');
  return cleanPlan(JSON.parse(decodeURIComponent(hash.slice(6))));
}
export function cents(s){
  if(typeof s!=='string'||!/^\d{1,6}(?:\.\d{0,2})?$/.test(s.trim()))
    throw Error('Enter a price and delivery charge with up to two decimal places.');
  const [whole,fraction='']=s.trim().split('.');
  return Number(whole)*100+Number(fraction.padEnd(2,'0'));
}
export function order(p,{pack,basis,price,fee,spare}){
  if(!Number.isInteger(pack)||pack<1||pack>100||typeof spare!=='boolean')
    throw Error('Use a whole number of rolls per pack from 1 to 100.');
  if(!['half','roll','pack'].includes(basis))throw Error('Choose a pricing unit.');
  const each=cents(price), delivery=cents(fee);
  if(!each)throw Error('Enter a positive listed price.');
  const result=plan(p);
  const needed=result.rolls.length, packs=Math.ceil((needed+Number(spare))/pack);
  const stock=packs*pack, billed=basis==='pack'?packs:basis==='roll'?stock:2*stock;
  const subtotal=each*billed;
  return {strips:result.cuts.length,needed,packs,stock,spares:stock-needed,billed,each,
    subtotal,delivery,total:subtotal+delivery};
}
export function compare(a,b) {
  if(a.total===b.total)return {winner:null,saving:0};
  const [win,lose]=a.total<b.total?[a,b]:[b,a];
  // Strictly lower after shipping. All money values are integer cents.
  const cap=Math.floor((win.total-lose.delivery-1)/lose.billed);
  return {winner:win===a?'A':'B',saving:lose.total-win.total,cap:cap>0?cap:null};
}

// A comparison uses one wall layout and exactly two independently packaged papers.
// Strip unknown JSON properties before printing or sharing any link.
export function quotePair(data) {
  const {unit,trim,seam='balanced',spare=false,offers}=data;
  if(!Array.isArray(offers)||offers.length!==2)throw Error('Supply exactly two offers.');
  if(!Array.isArray(data.walls)||data.walls.length<1||data.walls.length>8)
    throw Error('Supply one to eight walls.');
  const rows=offers.map(o=>{
    const {rw,rl,match,buffer=true,basis,price,fee='0',pack=1}=o;
    const repeat=match==='free'?0:o.repeat;
    const p=cleanPlan({unit,trim,seam,walls:data.walls,rw,rl,match,buffer,repeat,price:0});
    const result=order(p,{basis,price,fee,pack,spare});
    const stock={rw,rl,match,buffer,repeat,basis,pack,
      price:(result.each/100).toFixed(2),fee:(result.delivery/100).toFixed(2)};
    return {p,stock,result};
  });
  const [a,b]=rows;
  const request={unit,trim,seam,spare,walls:a.p.walls,offers:rows.map(r=>r.stock)};
  const hash='#quotes='+encodeURIComponent(JSON.stringify(request));
  if(hash.length>5500)throw Error('This comparison is too long for a saved link.');
  return {rows,request,hash,...compare(a.result,b.result)};
}

export function readPair(hash) {
  if(!hash.startsWith('#quotes=')||hash.length>5500)throw Error('Invalid comparison link.');
  return quotePair(JSON.parse(decodeURIComponent(hash.slice(8))));
}

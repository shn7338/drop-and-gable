import {readFileSync} from 'node:fs';
import {quotePair} from './quotes.mjs';

try {
  const args=process.argv.slice(2);
  const paths=args.filter(x=>x!=='--link');
  if(paths.length>1)throw Error('Usage: node compare.mjs [quotes.json] [--link]');
  let request;
  try{request=JSON.parse(readFileSync(paths[0]??0,'utf8').replace(/^\uFEFF/,''));}
  catch{throw Error('Supply readable JSON on stdin or in a file.');}
  const {rows,winner,saving,cap,hash}=quotePair(request);
  const price=cents=>(cents/100).toFixed(2);
  const offers=rows.map(({stock,result:r},j)=>({
    offer:j?'B':'A', strips:r.strips,rolls_needed:r.needed,packs_to_buy:r.packs,
    rolls_delivered:r.stock,spare_rolls:r.spares,billing_unit:stock.basis,
    units_billed:r.billed,listed_price:price(r.each),delivery:price(r.delivery),total:price(r.total)
  }));
  const output={offers,lower_total:winner,saving:price(saving),
    higher_offer:winner?(winner==='A'?'B':'A'):null,
    price_to_beat_other:cap?price(cap):null};
  if(args.includes('--link'))output.comparison_url='https://dropandgable.pages.dev/single-double-roll'+hash;
  console.log(JSON.stringify(output,null,2));
} catch(e) {
  console.error(e.message);
  process.exitCode=1;
}

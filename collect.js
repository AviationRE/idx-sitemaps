// IDX listing ID collector: renders every page in a site's Wix pages-sitemap and gathers listing?id= links from the
// iHomefinder Kestrel widgets (open shadow DOM). Output: ids-<site>.json. Reusable for any Wix + iHomefinder state site.
const {chromium}=require(process.env.PW||'playwright');const fs=require('fs');
const site=process.argv[2];const conc=+process.argv[3]||4;
(async()=>{const urls=(await (await fetch(`https://www.${site}/pages-sitemap.xml`)).text()).match(/<loc>[^<]+/g).map(s=>s.slice(5));
const b=await chromium.launch({executablePath:process.env.CHROME});const ctx=await b.newContext({viewport:{width:1280,height:1000}});
await ctx.route(/\.(png|jpe?g|webp|gif|mp4|woff2?)(\?|$)/i,r=>r.abort());
const ids=new Map();let q=[...urls];
async function worker(){while(q.length){const u=q.shift();const p=await ctx.newPage();try{await p.goto(u,{waitUntil:'domcontentloaded',timeout:40000});
 let last=-1;for(let i=0;i<8;i++){await p.waitForTimeout(2500);const n=await p.$$eval('a[href*="listing?id="]',a=>a.length);if(n===last&&n>0)break;last=n;}
 const L=await p.$$eval('a[href*="listing?id="]',as=>as.map(a=>a.href));for(const h of L){const m=h.match(/listing\?id=([A-Za-z0-9_-]+)/);if(m&&!ids.has(m[1]))ids.set(m[1],u);}
 }catch(e){}await p.close();}}
await Promise.all(Array.from({length:conc},worker));await b.close();
const out={site,collected:new Date().toISOString(),pages:urls.length,count:ids.size,ids:[...ids.keys()].sort()};
let prev=0;try{prev=JSON.parse(fs.readFileSync(`ids-${site}.json`,'utf8')).count||0}catch(e){}
if(ids.size===0||ids.size<prev*0.5){console.log(site,'SKIP write: ids',ids.size,'prev',prev);return;}
fs.writeFileSync(`ids-${site}.json`,JSON.stringify(out,null,1));console.log(site,'pages',urls.length,'ids',ids.size);})();

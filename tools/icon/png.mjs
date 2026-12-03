import fs from 'node:fs';const D='/tmp/claude-0/-home-user-Era-Empires/5e09da63-e929-5327-8d55-fbdf171253be/scratchpad/ic/';
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
const A='/home/user/Era_Empires/assets/icon/';
const jobs=[['eracrest-512.svg',512,'eracrest-512.png'],['favicon.svg',32,'favicon-32.png'],['favicon.svg',192,'favicon-192.png'],['eracrest-512.svg',180,'apple-touch-icon.png']];
const b=await chromium.launch();
for(const [src,w,out] of jobs){
  const p=await b.newPage({deviceScaleFactor:1,viewport:{width:w,height:w}});
  fs.writeFileSync(D+'w.html',`<!doctype html><style>html,body{margin:0;background:transparent}img{display:block}</style><img src="file://${A}${src}" width=${w} height=${w}>`);
  await p.goto('file://'+D+'w.html'); await p.waitForFunction(()=>document.images[0].complete&&document.images[0].naturalWidth>0);
  await p.screenshot({path:A+out,omitBackground:true,clip:{x:0,y:0,width:w,height:w}});
  await p.close();
}
await b.close();

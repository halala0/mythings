const {chromium}=require('playwright-core'),fs=require('fs');
(async()=>{let b=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']});try{let p=await b.newPage();await p.addScriptTag({path:'render.js'});for(let i=0;i<8;i++){let data=await p.evaluate(i=>preview(i),i);fs.writeFileSync(i+'.png',Buffer.from(data.split(',')[1],'base64'))}}finally{await b.close()}})()

const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true})
 p.setDefaultTimeout(35000)
 p.on('console',m=>console.log(m.text().slice(0,160)))
 p.on('pageerror',console.error)
 await p.goto(pathToFileURL('index.html').href)
 await p.waitForSelector('.card')
 await p.context().setOffline(true)
 await p.click('#add')
 const data=await p.evaluate(()=>{
 const c=document.createElement('canvas');c.width=1000;c.height=600
 const g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,1000,600);g.fillStyle='black';g.font='46px Microsoft YaHei'
 ;['物品名称：旅行相机','存放位置：书房第二层抽屉','购买日期：2026-09-18','有效期至：2028-10-23'].forEach((s,i)=>g.fillText(s,60,100+i*118))
 return c.toDataURL().split(',')[1]
 })
 await p.setInputFiles('[type=file]',{name:'label.png',mimeType:'image/png',buffer:Buffer.from(data,'base64')})
 await p.waitForFunction(()=>/核对|手动|不可用/.test(document.querySelector('#status').textContent))
 console.log(await p.locator('#status').innerText())
 const values=await p.evaluate(()=>Object.fromEntries(new FormData(document.querySelector('form'))))
 console.log(values)
 await p.locator('[type=submit]').scrollIntoViewIfNeeded()
 await p.screenshot({path:'autofill.png'})
 assert.equal(values.item,'旅行相机');assert.equal(values.loc,'书房第二层抽屉')
 assert.equal(values.cat,'数码');assert.equal(values.buy,'2026-09-18');assert.equal(values.end,'2028-10-23')
 for(const field of ['buy','end'])await p.fill('[name='+field+']','')
 await p.click('[type=submit]');await p.waitForSelector('.card .photo')
 await p.reload();await p.click('.open');await p.click('#flip')
 assert.match(await p.locator('.records').innerText(),/未填写/)
 }finally{await b.close()}
})()

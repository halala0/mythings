const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true})
 p.setDefaultTimeout(18000)
 p.on('console',m=>console.log(m.text().slice(0,180)))
 p.on('pageerror',console.error)
 await p.goto(pathToFileURL('index.html').href)
 await p.waitForSelector('.card')
 await p.context().setOffline(true)
 const click=s=>p.locator(s).first().click()
 await click('#add')
 const testPhoto=async i=>{
 const data=await p.evaluate(async i=>{
  const image=new Image();image.src='data:image/png;base64,'+i;await image.decode()
  const c=document.createElement('canvas');c.width=800;c.height=680
  const g=c.getContext('2d'),grad=g.createLinearGradient(0,0,800,680);grad.addColorStop(0,'#d6c3ad');grad.addColorStop(1,'#eae0d7');g.fillStyle=grad;g.fillRect(0,0,800,680);g.drawImage(image,100,40)
  return c.toDataURL('image/jpeg').split(',')[1]
 },require('fs').readFileSync(i+'.png','base64'))
 await p.setInputFiles('[type=file]',{name:'example.jpg',mimeType:'image/jpeg',buffer:Buffer.from(data,'base64')})
 await p.waitForSelector('#pick img')
 await p.waitForFunction(()=>/核对|点选|手动|不可用/.test(document.querySelector('#status').textContent))
 console.log(i,await p.locator('#status').innerText(),await p.locator('#choices').innerText())
 }
 await testPhoto(2)
 assert.equal(await p.inputValue('[name=item]'),'相机')
 assert.equal(await p.inputValue('[name=cat]'),'数码')
 await p.screenshot({path:'recognition.png'})
 assert.equal(await p.locator('[data-version]').last().getAttribute('aria-pressed'),'true')
 await p.fill('[name=item]','我的相机')
 await click('#retry')
 await p.waitForFunction(()=>/核对|手动/.test(document.querySelector('#status').textContent))
 assert.equal(await p.inputValue('[name=item]'),'我的相机')
 await p.fill('[name=loc]','柜子')
 await click('[type=submit]');await p.waitForSelector('.photo.cut')
 await p.reload();await click('.open');await click('#flip');await click('#edit')
 await click('[data-version]');await click('[type=submit]');await p.waitForSelector('.photo:not(.cut)')
 await click('#add')
 for(const i of [6,7,1]){
  await testPhoto(i)
  assert.equal(await p.inputValue('[name=item]'),'')
 }
 await p.reload()
 await p.evaluate(()=>{const base=document.createElement('base');base.href='./missing-test/';document.head.append(base)})
 await p.waitForSelector('.card');await click('#add')
 await p.setInputFiles('[type=file]','2.png')
 await p.waitForFunction(()=>document.querySelector('#status').textContent.includes('不可用'))
 await p.fill('[name=item]','手动添加')
 await p.fill('[name=loc]','行李箱')
 await click('[type=submit]');await p.waitForSelector('text=手动添加')
 console.log('offline AI and manual fallback passed')
 }finally{await b.close()}
})()



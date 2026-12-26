let loading
function loadText(){
 if(!loading)loading=new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src='ai/text.js'
  script.onload=()=>resolve(window.textWorker)
  script.onerror=()=>{loading=null;reject(Error('OCR unavailable'))}
  document.head.append(script)
 })
 return loading
}

function parseDate(line){
 const m=line.match(/^(20\d{2})[-/.年](\d{1,2})[-/.月](\d{1,2})日?(?!\d)|^(20\d{2})(\d\d)(\d\d)(?!\d)/)
 if(!m)return ''
 const [y,mo,d]=m[1]?m.slice(1,4):m.slice(4)
 const iso=y+'-'+mo.padStart(2,'0')+'-'+d.padStart(2,'0')
 const value=new Date(iso)
 return Number.isFinite(+value)&&value.toISOString().startsWith(iso)?iso:''
}
export function parseLabel(text){
 const result={}
 for(const raw of text.normalize('NFKC').split(/\r?\n/)){
  const line=raw.replace(/\s+/g,'')
  const item=line.match(/^(?:物品名称|产品名称|商品名称|品名|物品名|ITEM|PRODUCTNAME)[:：]?([\u4e00-\u9fffA-Za-z0-9·()\-]{2,40})$/i)
  const loc=line.match(/^(?:存放位置|收纳位置|存放地点|位置|LOCATION)[:：]?([\u4e00-\u9fffA-Za-z0-9·层号()\-]{2,50})$/i)
  const cat=line.match(/^(?:分类|类别):?(数码|美妆|日用|药品|其他)$/)
  if(item)result.item=item[1]
  if(loc)result.loc=loc[1].replace(/抽居/g,'抽屉')
  if(cat)result.cat=cat[1]
  const date=line.match(/^(购买日期|购买时间|购入日期|购入时间|PURCHASEDATE|DATEOFPURCHASE|到期日期|到期时间|到期日|有效期至|有效期限至|限用日期|保质期至|失效日期|EXPIRYDATE|EXPIRATIONDATE|EXPIRY|EXP|USEBY|BESTBEFORE)[:.]?(.+)$/i)
  if(date){
   const value=parseDate(date[2])
   if(value)result[/购|PURCHASE/i.test(date[1])?'buy':'end']=value
  }
 }
 if(result.buy>result.end){delete result.buy;delete result.end}
 if(!result.cat&&result.item){
  for(const [category,re] of [['数码',/耳机|相机|电脑|手机|键盘|鼠标|充电|硬盘/],['美妆',/乳液|精华|口红|防晒|面霜|香水|洁面/],['药品',/胶囊|药片|药膏|颗粒剂/],['日用',/毛巾|水杯|钥匙|背包|雨伞/]]){
   if(re.test(result.item)){result.cat=category;break}
  }
 }
 return result
}

export async function readLabel(image,signal){
 const canvas=document.createElement('canvas')
 canvas.width=image.width;canvas.height=image.height
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0)
 const [script,picture]=await Promise.all([loadText(),new Promise(resolve=>canvas.toBlob(resolve,'image/png'))])
 const buffer=await picture.arrayBuffer()
 if(signal.aborted)return {}
 const url=URL.createObjectURL(script)
 const worker=new Worker(url)
 URL.revokeObjectURL(url)
 return new Promise((resolve,reject)=>{
  const stop=()=>finish({})
  const timeout=setTimeout(()=>finish(null,Error('OCR timeout')),22000)
  function finish(value,error){
   clearTimeout(timeout);worker.terminate();signal.removeEventListener('abort',stop)
   if(error)reject(error);else resolve(value)
  }
  signal.addEventListener('abort',stop,{once:true})
  worker.onmessage=({data})=>data.error?finish(null,Error(data.error)):finish(parseLabel(data.text))
  worker.onerror=e=>finish(null,Error(e.message))
  worker.postMessage(buffer,[buffer])
 })
}


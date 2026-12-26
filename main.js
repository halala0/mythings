import {readLabel} from './label'
import {recognize} from './recognition'
import {model,reconstructed} from './models'
const $=q=>document.querySelector(q), modal=$('dialog'), main=$('main')
const shapes=['M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z','M5 10a7 7 0 0 1 14 0q0 6 2 7H3q2-1 2-7M10 21h4','M9 5H5v16h14V5h-4M9 3h6v4H9zM8 13l3 3 5-5','M12 4v16M4 12h16','M18 18l4 4M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0','M12 21S2 15 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8q0 6-10 13Z','M20 10q0 5-8 12Q4 15 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0','M5 5l14 14M19 5 5 19']
const icon=i=>`<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${shapes[i]}"/></svg>`
const names=['头戴式耳机','玫瑰香水','复古相机','游戏手柄','运动手表','备用钥匙','旅行背包','维生素 C'],cats=['数码','美妆','日用','药品','其他'],pages=['收藏册','到期提醒','备忘录'],colors=['cabffc b7d8ff','ffc7dc ffdbc4','afd7ff 9ce7e6','d1c2fc f3ccf2','ffd395 ffcbad','fae5ac f9d9d3','aae2d3 bce9bc','bdcafb ddd4ff']
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function date(n=0){let d=new Date();d.setDate(d.getDate()+n);return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
const days=d=>Math.round((Date.parse(d)-Date.parse(date()))/86400000)
const due=d=>days(d)<0?'已过期':days(d)===0?'今天到期':days(d)+' 天后到期'
const seed=()=>({next:9,notes:[],items:names.map((name,k)=>({id:k+1,k,name,cat:cats[[0,1,0,0,0,2,2,3][k]],loc:['卧室 · 床头柜','卧室 · 梳妆台','书房 · 展示柜','客厅 · 电视柜','卧室 · 床头柜','玄关 · 第一层抽屉','衣帽间 · 顶层','客厅 · 药箱'][k],fav:k===0||k===2,end:k===1?date(12):k===7?date(5):'',demo:true}))})
let db,state,page=0,filter='全部',query='',timer
function toast(s){clearTimeout(timer);$('#toast').textContent=s;timer=setTimeout(()=>$('#toast').textContent='',2700)}
let request=indexedDB.open('mythings-v1',1)
request.onupgradeneeded=()=>request.result.createObjectStore('data')
request.onerror=()=>main.textContent='请允许浏览器使用本地存储后重试'
request.onsuccess=()=>{db=request.result;let r=db.transaction('data').objectStore('data').get(1);r.onsuccess=()=>{state=r.result||seed();if(!r.result)save(state);else render()}}
function save(next,message,added=false){
 let tx=db.transaction('data','readwrite')
 const store=tx.objectStore('data')
 for(const old of state.items){
  if(!old.photo)continue
  const item=next.items.find(x=>x.id===old.id)
  if(!item||old.photo!==item.photo||old.cut!==item.cut)store.delete('mesh:'+old.id)
 }
 store.put(next,1)
 tx.oncomplete=()=>{state=next;modal.close();render();if(added)collect();if(message)toast(message)}
 tx.onabort=()=>alert('保存失败，请检查浏览器存储空间。')
}
const src=a=>a.useCut&&a.cut?a.cut:a.photo||a.k+'.png',theme=a=>{let [c,d]=colors[a.k].split(' ');return `--c:#${c};--d:#${d}`}
function art(a){return `<div class="art"><img alt="" class="${a.photo?(a.useCut?'photo cut':'photo'):''}" src="${src(a)}">${a.end&&days(a.end)<=30?`<span class="badge">${due(a.end)}</span>`:''}</div>`}
function card(a){return `<article class="card ${a.finish||'prism'}" style="${theme(a)}"><div class="face"><button class="open" data-show="${a.id}"><div class="serial"><b>✦</b> #${String(a.id).padStart(4,'0')}</div>${art(a)}<div class="name">${esc(a.name)}</div><span class="loc">${icon(6)}${esc(a.loc)}</span></button><button class="fav ${a.fav?'liked':''}" aria-label="特别收藏" aria-pressed="${!!a.fav}" data-fav="${a.id}">${icon(5)}</button></div></article>`}
const find=id=>state.items.find(a=>a.id===+id)
function render(){
 let {items,notes}=state,soon=items.filter(a=>a.end&&days(a.end)<=30).sort((a,b)=>days(a.end)-days(b.end))
 $('nav').innerHTML=pages.map((p,i)=>`<button class="${page===i?'on':''}" data-page="${i}">${icon(i)}${p}${i===1&&soon.length?'<small>'+soon.length+'</small>':''}</button>`).join('')
 $('#add').innerHTML=icon(3)+(page===2?'新建备忘':'添加物品')
 main.innerHTML=`<div class="title"><h1>${page?pages[page]:'我的收藏'}<small>${[items.length+' 件物品','30 天内及已过期',notes.filter(n=>!n.done).length+' 项待办'][page]}</small></h1>${!page?'<div class="search">'+icon(4)+'<input type="search" placeholder="搜索物品、位置或分类" value="'+esc(query)+'"></div>':''}</div>${page?'<p class="hint">提醒仅在应用内显示，关闭页面后不会推送</p>':''}<section></section><footer>仅保存在当前浏览器 ${items.some(a=>a.demo)?'<button id="clear">清除示例物品</button>':''}</footer>`
 if(!page){
 $('.search input').oninput=e=>{query=e.target.value;grid()}
 grid()
 }else $('section').innerHTML=(page===1?soon.map(a=>`<div class="entry"><button data-show="${a.id}"><img src="${src(a)}"><span>${esc(a.name)}<small>${esc(a.loc)} · ${a.end}</small></span></button><span class="danger">${due(a.end)}</span></div>`):[...notes].sort((a,b)=>Number(a.done)-Number(b.done)||(a.when||'z').localeCompare(b.when||'z')).map(n=>`<div class="entry"><button data-note="${n.id}"><span class="${n.done?'done':''}">${esc(n.text)}<small>${n.when?esc(n.when.replace('T',' ')):''}</small></span></button>${find(n.link)?`<button data-show="${n.link}">${esc(find(n.link).name)}</button>`:''}<button class="soft" data-toggle="${n.id}">${n.done?'撤销':'完成'}</button></div>`)).join('')||'<p class="hint">'+(page===1?'暂无临期物品':'还没有备忘，点击「新建备忘」记录一件事')+'</p>'
}
function grid(){
 let list=state.items.filter(a=>(filter==='全部'||a.cat===filter||filter==='特别收藏'&&a.fav)&&[a.name,a.loc,a.cat].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
 $('section').innerHTML='<div class="filters">'+['全部',...cats,'特别收藏'].map(f=>`<button class="${filter===f?'on':''}" data-filter="${f}">${f==='特别收藏'?icon(5):''}${f}</button>`).join('')+'</div><div class="grid">'+list.map(card).join('')+'</div>'+(!list.length?'<p class="hint">这里还没有物品，试试其他分类或添加一件。</p>':'')
 document.querySelectorAll('.card').forEach(el=>shine(el))
}
function open(title,html){
 modal.classList.remove('viewer')
 modal.innerHTML=`<div class="row between"><h2>${esc(title)}</h2><button aria-label="关闭" id="close">${icon(7)}</button></div>${html}`
 $('#close').onclick=()=>modal.close();modal.showModal();modal.scrollTop=0
}
const finishes=['虹彩','冰晶','玫瑰','黑金']
const motion=matchMedia('(prefers-reduced-motion: reduce)')
function shine(el,allowTouch=false){
 el.onpointermove=e=>{
  if(motion.matches||(!allowTouch&&e.pointerType==='touch'))return
  const r=el.getBoundingClientRect(),x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))
  const tilt=allowTouch?9:14
  for(const [key,val] of Object.entries({x:x*100+'%',y:y*100+'%',rx:(.5-y)*tilt+'deg',ry:(x-.5)*tilt+'deg',angle:110+x*35+'deg'}))el.style.setProperty('--'+key,val)
 }
 el.onpointerleave=el.onpointercancel=()=>{for(const k of ['rx','ry','x','y','angle'])el.style.removeProperty('--'+k)}
 el.onpointerup=e=>{if(e.pointerType==='touch')el.onpointerleave()}
}
function collect(){
 const first=$('.card')
 if(!first)return
 if(first.getBoundingClientRect().top<0)window.scrollTo(0,0)
 if(motion.matches)return
 first.classList.add('arrive')
 first.addEventListener('animationend',e=>{if(e.animationName==='arrive')first.classList.remove('arrive')})
}
let generating=null
function cachedMesh(id){
 return new Promise((resolve,reject)=>{
  const read=db.transaction('data').objectStore('data').get('mesh:'+id)
  read.onsuccess=()=>resolve(read.result)
  read.onerror=()=>reject(read.error)
 })
}
function localKey(){
 return new Promise((resolve,reject)=>{
  const s=document.createElement('script')
  s.onload=()=>{s.remove();resolve(window.localModelKey)}
  s.onerror=()=>{s.remove();reject(Error('启动服务'))}
  s.src='local3d/session.js?v='+Date.now()
  document.head.append(s)
 })
}
async function generateMesh(a){
 const key=await localKey()
 const photo=await (await fetch(a.cut||a.photo)).blob()
 const res=await fetch('http://127.0.0.1:47831/generate',{method:'POST',headers:{'X-Mythings':key},body:photo,signal:AbortSignal.timeout(250000)})
 if(!res.ok)throw Error(res.status===409?'正在生成其他模型':res.status===403?'启动服务':'建模失败，请检查照片和显存后重试')
 const bytes=await res.arrayBuffer()
 if(new DataView(bytes).getUint32(0)!==0x676c5446)throw Error('模型数据异常')
 await new Promise((resolve,reject)=>{
  const tx=db.transaction('data','readwrite'),store=tx.objectStore('data')
  const read=store.get(1)
  read.onsuccess=()=>{
   const current=read.result.items.find(x=>x.id===a.id)
   if(!current||current.photo!==a.photo||current.cut!==a.cut){tx.abort();return}
   store.put(bytes,'mesh:'+a.id)
  }
  tx.oncomplete=resolve
  tx.onabort=()=>reject(Error('照片已更换或本地空间不足'))
 })
 return bytes
}
function photoControls(a,display){
 const panel=$('#modelBar'),button=$('#build3d'),hint=$('dialog .hint'),download=$('#download3d')
 let mesh,showing=false
 const active=()=>modal.open&&panel.isConnected
 function message(text){
  hint.textContent=text
  button.disabled=false
  button.textContent=mesh?(showing?'查看照片':'查看 3D'):'生成 3D'
  download.hidden=!mesh
 }
 async function show(){
  if(!active())return
  try{
   const view=await reconstructed(mesh)
   if(!active())return
   display(view);showing=true;message('拖动旋转 · 背面由 AI 推测')
  }catch{message('当前设备无法预览，可下载模型')}
 }
 async function watch(job){
  button.disabled=true;button.textContent='生成中…'
  hint.textContent='正在本机建模，可关闭卡片，保持页面打开'
  try{mesh=await job;await show();if(!active())toast('3D 模型已保存，重新打开卡片即可查看')}
  catch(e){
   const text=e instanceof TypeError||e.message==='启动服务'?'请双击项目中的「启动mythings.cmd」后重试':e.message
   if(active())message(text);else toast(text)
  }
 }
 button.onclick=()=>{
  if(showing){
   $('dialog .art').outerHTML=art(a);showing=false;message('照片卡 · 点击照片翻面');return
  }
  if(mesh)return show()
  if(generating){message('请等待上一件物品生成完成');return}
  const job=generateMesh(a).finally(()=>generating=null)
  generating={id:a.id,job};watch(job)
 }
 download.onclick=()=>{
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([mesh],{type:'model/gltf-binary'}))
  link.download=a.name+'.glb';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }
 if(generating?.id===a.id)watch(generating.job)
 else cachedMesh(a.id).then(bytes=>{
  if(!active())return
  if(bytes){mesh=bytes;show()}
  else message(a.cut?'使用抠图在本机建模 · 背面由 AI 推测':'建议使用背景干净的单件物品照片')
 }).catch(()=>message('无法读取模型缓存'))
}

function detail(a){
 const serial=String(a.id).padStart(4,'0'), notes=state.notes.filter(n=>n.link===a.id)
 const number=`<div class="serial"><b>✦</b> #${serial}</div>`
 const fields=[['存放位置',a.loc],['分类',a.cat],['购买日期',a.buy||'未填写'],['到期日期',a.end?a.end+' · '+due(a.end):'未设置']]
 open('收藏卡',`
 <div class="tilt ${a.finish||'prism'}" style="${theme(a)}">
 <div class="turn">
  <section class="side front" aria-label="卡片正面"><div class="face">
   <div class="row between">${number}<span class="stamp">mythings</span></div>
   ${art(a)}
   <div class="caption"><h2>${esc(a.name)}</h2><span class="loc">${icon(6)}${esc(a.loc)}</span></div>
   <div class="row between edition"><span>${esc(a.cat)}</span><span>✧　${finishes[['prism','ice','rose','gold'].indexOf(a.finish||'prism')]}　✧</span></div>
  </div></section>
  <section class="side back" aria-label="卡片背面" inert><div class="face">
   <div class="row between">${number}<span class="stamp">mythings</span></div>
   <div class="records"><h2>${esc(a.name)}</h2>
   ${fields.map(([label,value])=>`<div class="field"><span>${label}</span><b>${esc(value)}</b></div>`).join('')}
   <h4>关联备忘 · ${notes.length}</h4>
   ${notes.map(n=>`<button class="task" data-note="${n.id}">${n.done?'✓':'○'} ${esc(n.text)}</button>`).join('')}
   </div>
   <div class="row between actions"><button id="edit">编辑物品</button><button id="bind">关联备忘</button><button class="danger" id="remove">删除</button></div>
  </div></section>
 </div></div>
 <div class="hint">${a.photo?'照片卡 · 点击照片翻面':'拖动旋转模型 · 轻点翻面'}</div>
 <div class="viewerButtons"><button id="flip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3 13a9 9 0 0 1 16-7l2 3m0-6v6h-6M21 11a9 9 0 0 1-16 7l-2-3m0 6v-6h6"/></svg><span>翻面查看详情</span></button>
 ${a.photo?'<div id="modelBar"><button id="build3d" disabled>生成 3D</button><button id="download3d" hidden>下载 GLB</button></div>':''}</div>`)
 modal.classList.add('viewer')
 const tilt=$('.tilt'),front=$('.front'),back=$('.back'),hint=$('dialog .hint')
 shine(tilt,true)
 $('#edit').onclick=()=>edit(a);$('#bind').onclick=()=>note({link:a.id});$('#remove').onclick=()=>remove(x=>x.id===a.id)
 let dragged=false
 function flip(){
  const reversed=tilt.classList.toggle('reversed')
  front.inert=reversed;back.inert=!reversed
  $('#flip span').textContent=reversed?'翻回正面':'翻面查看详情'
  hint.style.visibility=reversed?'hidden':'visible'
 }
 $('#flip').onclick=flip
 front.addEventListener('pointerdown',()=>dragged=false,true)
 front.onclick=()=>{if(!dragged)flip()}
 function display({canvas,draw}){
  $('dialog .art img').replaceWith(canvas)
  let x=0,y=0,start
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,x,y]}
  canvas.onpointermove=e=>{
   if(!canvas.hasPointerCapture(e.pointerId))return
   const dx=e.clientX-start[0],dy=e.clientY-start[1]
   if(Math.hypot(dx,dy)>5)dragged=true
   if(dragged){x=start[2]+dx*.017;y=start[3]+dy*.017;draw(x,y)}
  }
 }
 if(a.photo)photoControls(a,display)
 else try{display(model(a.k))}catch{hint.textContent='静态预览 · 轻点翻面'}
}
function remove(test){
 if(!confirm('确认删除这些物品？关联备忘会保留。'))return
 save({...state,items:state.items.filter(a=>!test(a)),notes:state.notes.map(n=>test(find(n.link)||{})?{...n,link:0}:n)},'已删除')
}
function edit(a={}){
 let k=a.k??0,photo=a.photo||''
 open(a.id?'编辑物品':'添加物品',`<form><div class="icons">${names.map((n,i)=>`<button type="button" title="${n}"><img src="${i}.png" alt="${n}"></button>`).join('')}</div><input type="file" accept="image/*" hidden><div class="row capture"><button type="button" class="primary" id="snap">拍照识别</button><button type="button" class="soft" id="pick">选择照片</button></div>
 <p class="scanHelp">拍清物品、位置标签或包装日期，自动填写可识别的信息。</p>
 <section id="photoTools" hidden>
  <div id="preview"><img alt="卡面预览"></div>
  <div class="versions"><button type="button" data-version>原图</button><button type="button" data-version>抠图</button><button type="button" id="retry">重新识别</button></div>
  <div role="status" id="status"></div><div id="choices"></div>
 </section><fieldset><legend>卡面材质</legend><div class="materials">${['prism','ice','rose','gold'].map((v,i)=>`<label class="${v}"><input type="radio" name="finish" value="${v}" ${(a.finish||'prism')===v?'checked':''}><span>${finishes[i]}</span></label>`).join('')}</div></fieldset><label>物品名称<input name="item" required maxlength="60" placeholder="例如 旅行相机" value="${esc(a.name)}"></label><label>存放位置<input name="loc" required maxlength="100" placeholder="例如 书房第二层抽屉" value="${esc(a.loc)}"></label><label>分类<select name="cat">${cats.map(c=>`<option ${a.cat===c?'selected':''}>${c}</option>`).join('')}</select></label><details id="dates"><summary></summary><div class="row"><label>购买日期<input type="date" name="buy" value="${a.buy||''}"></label><label>到期日期<input type="date" name="end" value="${a.end||''}"></label></div></details><button class="primary wide" type="submit">保存卡片</button></form>`)
 let f=$('form'),file=$('[type=file]'),buttons=[...document.querySelectorAll('.icons button')]
 let original=photo,cut=a.cut||'',useCut=!!(cut&&a.useCut),job,revision=0
 const manual=new Set(a.id?['item','loc','cat','buy','end']:[])
 const assigned=new Set()
 const pick=$('#pick'),tools=$('#photoTools'),status=$('#status'),choices=$('#choices'),preview=$('#preview'),submit=f.querySelector('[type=submit]')
 const dates=$('#dates')
 function refreshDates(){
  dates.querySelector('summary').textContent=f.buy.value||f.end.value?'购买与到期日期（选填）':'添加购买或到期日期（选填）'
 }
 for(const key of ['item','loc','cat','buy','end']){
  const field=f.elements.namedItem(key)
  field.oninput=field.onchange=()=>{
   manual.add(key);assigned.delete(key);field.classList.remove('autofilled');refreshDates()
  }
 }
 function fill(key,value){
  if(!value||manual.has(key))return
  const field=f.elements.namedItem(key)
  field.value=value;assigned.add(key);field.classList.add('autofilled')
  if(key==='buy'||key==='end'){dates.open=true;refreshDates()}
 }
 function clearAuto(){
  for(const key of assigned){
   const field=f.elements.namedItem(key)
   field.value=key==='cat'?'其他':'';field.classList.remove('autofilled')
  }
  assigned.clear();refreshDates()
 }
 dates.open=!!(a.buy||a.end);refreshDates()
 function update(){
  buttons.forEach((b,i)=>b.classList.toggle('selected',i===k&&!original))
  tools.hidden=!original
  pick.innerHTML=original?'<img width="32" height="32" style="object-fit:cover;border-radius:6px" src="'+original+'"> 更换照片':'选择照片'
  if(!original)return
  preview.className=f.querySelector('[name=finish]:checked').value
  preview.querySelector('img').src=useCut?cut:original
  for(const [i,b] of [...tools.querySelectorAll('[data-version]')].entries()){
   b.disabled=!!i&&!cut;b.setAttribute('aria-pressed',String(!!i===useCut))
  }
 }
 f.querySelectorAll('[name=finish]').forEach(r=>r.onchange=update)
 tools.querySelectorAll('[data-version]').forEach((b,i)=>b.onclick=()=>{useCut=!!i;update()})
 function cancel(){
  revision++;job?.abort();submit.disabled=false
  choices.replaceChildren();status.textContent=''
 }
 modal.onclose=cancel
 function applySuggestion(s){
  f.item.value=s.name;f.item.oninput()
  if(!manual.has('cat'))fill('cat',s.category)
 }
 async function processPhoto(image){
  const current=revision
  job=new AbortController()
  const signal=job.signal
  status.textContent='正在本机识别物品、位置和标签…'
  const ocr=readLabel(image,signal)
  const vision=recognize(image,result=>{
   if(current!==revision)return
   cut=result;useCut=!!cut;update()
  },signal)
  const [v,t]=await Promise.allSettled([vision,ocr])
  if(current!==revision||signal.aborted)return
  const found=v.value?.items||[],best=found[0],label=t.value||{}
  clearAuto()
  fill('item',label.item||best?.name)
  fill('cat',label.cat||best?.category)
  fill('loc',label.loc||v.value?.location)
  fill('buy',label.buy);fill('end',label.end)
  const info=[]
  if(assigned.size)info.push('已自动填写 '+assigned.size+' 项，请核对')
  if(!f.item.value)info.push('请手动填写名称')
  if(!f.loc.value)info.push('请手动填写存放位置')
  if(!info.length)info.push('已保留手动填写的内容')
  if(v.status==='rejected'||t.status==='rejected')info.push('部分识别不可用')
  status.textContent=info.join(' · ')
  for(const s of found){
   if(f.item.value===s.name)continue
   const b=document.createElement('button');b.type='button';b.textContent=s.name
   b.onclick=()=>applySuggestion(s);choices.append(b)
  }
 }
 buttons.forEach((b,i)=>b.onclick=()=>{
  cancel();original=cut='';useCut=false;k=i;file.value=''
  clearAuto()
  if(!manual.has('cat'))f.cat.value=cats[[0,1,0,0,0,2,2,3][i]]
  update()
 })
 update()
 pick.onclick=()=>{file.removeAttribute('capture');file.click()}
 $('#snap').onclick=()=>{file.setAttribute('capture','environment');file.click()}
 $('#retry').onclick=async()=>{
  cancel();const current=revision
  const image=new Image();image.src=original
  await image.decode()
  if(revision===current)processPhoto(image)
 }
 file.onchange=async()=>{
  if(!file.files.length)return
  cancel();const current=revision
  submit.disabled=true
  try{
   const img=await createImageBitmap(file.files[0])
   if(current!==revision){img.close();return}
   const c=document.createElement('canvas'),ratio=Math.min(1,1400/Math.max(img.width,img.height))
   c.width=Math.max(1,Math.round(img.width*ratio));c.height=Math.max(1,Math.round(img.height*ratio))
   c.getContext('2d').drawImage(img,0,0,c.width,c.height);img.close()
   original=c.toDataURL('image/webp',.9);cut='';useCut=false
   clearAuto()
   if(!manual.has('cat'))f.cat.value='其他'
   update();processPhoto(c)
  }catch{alert('无法读取照片，请换用 JPG 或 PNG。')}
  finally{if(current===revision)submit.disabled=false;file.value=''}
 }
 f.onsubmit=e=>{e.preventDefault();let data=Object.fromEntries(new FormData(f)),name=data.item.trim(),loc=data.loc.trim()
 if(!name||!loc)return alert('请输入名称和位置')
 if(data.buy&&data.end&&data.buy>data.end){dates.open=true;return alert('到期日期不能早于购买日期')}
 let item={id:a.id||state.next,k,photo:original,cut,useCut,name,loc,finish:data.finish,cat:data.cat,buy:data.buy,end:data.end,fav:!!a.fav}
 page=0;filter='全部';query=''
 save({...state,next:state.next+(a.id?0:1),items:a.id?state.items.map(x=>x.id===a.id?item:x):[item,...state.items]},a.id?'卡片已保存':'✦  新卡已入册',!a.id)}
}
function note(n={}){
 open(n.id?'编辑备忘':'新建备忘',`<form><label>记得做什么<input name="task" required maxlength="160" value="${esc(n.text)}"></label><label>计划时间<input type="datetime-local" name="when" value="${n.when||''}"></label><label>关联物品<select name="link"><option value="0">不关联</option>${state.items.map(a=>`<option value="${a.id}" ${a.id===n.link?'selected':''}>${esc(a.name)} · ${esc(a.loc)}</option>`).join('')}</select></label><button class="primary wide">保存备忘</button></form>${n.id?'<button class="wide danger" id="del">删除备忘</button>':''}`)
 if(n.id)$('#del').onclick=()=>{if(confirm('删除这条备忘？'))save({...state,notes:state.notes.filter(x=>x.id!==n.id)})}
 $('form').onsubmit=e=>{e.preventDefault();let f=e.target,text=f.task.value.trim();if(!text)return alert('请填写备忘');let entry={id:n.id||Date.now(),text,when:f.when.value,link:+f.link.value,done:!!n.done};page=2;save({...state,notes:[entry,...state.notes.filter(x=>x.id!==n.id)]},'备忘已保存')}
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b||!state)return
 let d=b.dataset
 if(b.id==='add')page===2?note():edit()
 if(b.id==='clear')remove(x=>x.demo)
 if(d.page){page=+d.page;render()}
 if(d.filter){filter=d.filter;grid()}
 if(d.show)detail(find(d.show))
 if(d.fav)save({...state,items:state.items.map(a=>a.id===+d.fav?{...a,fav:!a.fav}:a)})
 if(d.note)note(state.notes.find(n=>n.id===+d.note))
 if(d.toggle)save({...state,notes:state.notes.map(n=>n.id===+d.toggle?{...n,done:!n.done}:n)})
})
let today=date()
setInterval(()=>{if(state&&date()!==today){today=date();render()}},30000)


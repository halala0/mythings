(()=>{var Yt=["\u6570\u7801","\u7F8E\u5986","\u65E5\u7528","\u836F\u54C1","\u5176\u4ED6"],Da=["\u5934\u6234\u5F0F\u8033\u673A","\u73AB\u7470\u9999\u6C34","\u590D\u53E4\u76F8\u673A","\u6E38\u620F\u624B\u67C4","\u8FD0\u52A8\u624B\u8868","\u5907\u7528\u94A5\u5319","\u65C5\u884C\u80CC\u5305","\u7EF4\u751F\u7D20 C"],nu=[0,1,0,0,0,2,2,3],zi=["e8eff9 f6f9fc","eef1f6 f9fafc","dce9f8 f0f6fd","e4eaf3 f4f6fa","dfebf7 f2f7fc","ebeff4 f8f9fb","e2e8f0 f2f5f9","e4eefb f5f9fe"],ms=["prism","ice","rose","gold"],gs=["\u971C\u767D","\u6674\u84DD","\u6DB2\u94F6","\u66DC\u9ED1"],ps=[{key:"normal",label:"\u6B63\u5E38",badge:"\u{1F7E2}",desc:"\u6B63\u5728\u4F7F\u7528\u6216\u5B58\u653E"},{key:"lent",label:"\u501F\u51FA",badge:"\u{1F7E1}",desc:"\u8BB0\u5F55\u501F\u7ED9\u8C01\u4E0E\u5F52\u8FD8\u65E5\u671F"},{key:"idle",label:"\u95F2\u7F6E",badge:"\u{1F535}",desc:"\u6682\u65F6\u4E0D\u7528"},{key:"used",label:"\u5DF2\u7528\u5B8C",badge:"\u26AA",desc:"\u4FDD\u7559\u5386\u53F2\u8BB0\u5F55"},{key:"archived",label:"\u5DF2\u5F52\u6863",badge:"\u{1F4E6}",desc:"\u6536\u5165\u5386\u53F2\u6536\u85CF\u518C"},{key:"lost",label:"\u627E\u4E0D\u5230",badge:"\u2753",desc:"\u6807\u8BB0\u9057\u5931\u7269\u54C1"}],jh=["\u{1F3E0}","\u{1F6CF}\uFE0F","\u{1F6CB}\uFE0F","\u{1F4DA}","\u{1F373}","\u{1F6AA}","\u{1F457}","\u{1F6C1}","\u{1F4E6}","\u{1F5C4}\uFE0F","\u{1F9F0}","\u{1F48A}"],iu=[{value:0,label:"\u672A\u8BBE\u7F6E"},{value:3,label:"3 \u4E2A\u6708 (3M)"},{value:6,label:"6 \u4E2A\u6708 (6M)"},{value:9,label:"9 \u4E2A\u6708 (9M)"},{value:12,label:"12 \u4E2A\u6708 (12M)"},{value:18,label:"18 \u4E2A\u6708 (18M)"},{value:24,label:"24 \u4E2A\u6708 (24M)"}],yr=[{key:"none",label:"\u4E0D\u91CD\u590D",rrule:""},{key:"daily",label:"\u6BCF\u5929",rrule:"FREQ=DAILY"},{key:"weekly",label:"\u6BCF\u5468",rrule:"FREQ=WEEKLY"},{key:"monthly",label:"\u6BCF\u6708",rrule:"FREQ=MONTHLY"},{key:"yearly",label:"\u6BCF\u5E74",rrule:"FREQ=YEARLY"}];function Na(n){return yr.find(e=>e.key===n)||yr[0]}function _o(n,e){if(!n||!e||e<=0)return"";let t=String(n).match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!t)return"";let i=Number(t[1]),s=Number(t[2])-1,r=Number(t[3]),o=i*12+s+Math.round(Number(e)),a=Math.floor(o/12),l=o%12,c=new Date(Date.UTC(a,l+1,0)).getUTCDate(),u=Math.min(r,c);return`${a}-${String(l+1).padStart(2,"0")}-${String(u).padStart(2,"0")}`}function ks(n,e){if(!n)return"";let t=Date.parse(n);return Number.isFinite(t)?new Date(t+e*864e5).toISOString().slice(0,10):""}function Zh(n,e,t=nt()){if(!e||e==="none")return"";let i=typeof n=="string"&&n.includes("T"),s=typeof n=="string"&&/^\d{4}-\d{2}-\d{2}/.test(n)?n.slice(0,10):t,r=i?n.slice(10):"T09:00",o=s;return e==="daily"?o=ks(s,1):e==="weekly"?o=ks(s,7):e==="monthly"?o=_o(s,1):e==="yearly"&&(o=_o(s,12)),o?o+r:""}function Kh(n,e,t){if(!n||!e||e==="none")return n||"";let i=Date.parse(n);if(!Number.isFinite(i)||i>t)return n;let s=typeof n=="string"&&n.includes("T"),r=typeof n=="string"&&/^\d{4}-\d{2}-\d{2}/.test(n)?n.slice(0,10):"";if(!r)return n;let o=s?n.slice(10):"T09:00";if(e==="daily"||e==="weekly"){let a=e==="daily"?1:7,l=Math.floor((t-i)/864e5),c=Math.max(1,Math.floor(l/a)-1),u=ks(r,c*a)+o;for(;Date.parse(u)<=t&&c<1e7;)c++,u=ks(r,c*a)+o;return u}if(e==="monthly"||e==="yearly"){let a=e==="monthly"?1:12,[l,c]=r.split("-").map(Number),u=new Date(t),d=(u.getFullYear()-l)*12+(u.getMonth()+1-c),h=Math.max(1,Math.floor(d/a)-1),f=_o(r,h*a)+o;for(;Date.parse(f)<=t&&h<1e5;)h++,f=_o(r,h*a)+o;return f}return n}function p0(n,e=30){let t=Number(n?.remindDays);return Number.isFinite(t)&&t>0?Math.min(365,Math.round(t)):Math.max(1,Number(e)||30)}function _t(n,e=30){let t=n?.end||"",i=Number(n?.paoMonths)||0,s=n?.opened&&n?.openedAt&&i>0?_o(n.openedAt,i):"",r="",o="";t&&s?s<=t?(r=s,o="pao"):(r=t,o="package"):s?(r=s,o="pao"):t&&(r=t,o="package");let a=p0(n,e),l=r?ks(r,-a):"";return{date:r,source:o,packageEnd:t,paoEnd:s,threshold:a,remindDate:l}}function xi(n){return ps.find(e=>e.key===n)||ps[0]}function bi(n,e=30,t=nt()){let i=n.status||"normal",s=_t(n,e);if(i!=="used"&&i!=="archived"&&s.date){let o=Ct(s.date,t);if(o<0)return{key:"expired",label:s.source==="pao"?"\u5F00\u5C01\u5DF2\u8FC7\u671F":"\u5DF2\u8FC7\u671F",badge:"\u{1F534}",raw:i,exp:s};if(o<=s.threshold)return{key:"expiring",label:s.source==="pao"?"\u5F00\u5C01\u4E34\u671F":"\u5373\u5C06\u8FC7\u671F",badge:"\u{1F7E0}",raw:i,exp:s}}return{...xi(i),raw:i,exp:s}}function Hi(){return[{id:"sp-bedroom",name:"\u5367\u5BA4",icon:"\u{1F6CF}\uFE0F",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-nightstand",name:"\u5E8A\u5934\u67DC",icon:"\u{1F5C4}\uFE0F",parentId:"sp-bedroom",hasPhoto:!1,pins:[]},{id:"sp-vanity",name:"\u68B3\u5986\u53F0",icon:"\u{1F5C4}\uFE0F",parentId:"sp-bedroom",hasPhoto:!1,pins:[]},{id:"sp-living",name:"\u5BA2\u5385",icon:"\u{1F6CB}\uFE0F",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-tvstand",name:"\u7535\u89C6\u67DC",icon:"\u{1F5C4}\uFE0F",parentId:"sp-living",hasPhoto:!1,pins:[]},{id:"sp-medbox",name:"\u836F\u7BB1",icon:"\u{1F48A}",parentId:"sp-living",hasPhoto:!1,pins:[]},{id:"sp-study",name:"\u4E66\u623F",icon:"\u{1F4DA}",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-showcase",name:"\u5C55\u793A\u67DC",icon:"\u{1F5C4}\uFE0F",parentId:"sp-study",hasPhoto:!1,pins:[]},{id:"sp-entry",name:"\u7384\u5173",icon:"\u{1F6AA}",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-entry-d1",name:"\u7B2C\u4E00\u5C42\u62BD\u5C49",icon:"\u{1F4E6}",parentId:"sp-entry",hasPhoto:!1,pins:[]},{id:"sp-closet",name:"\u8863\u5E3D\u95F4",icon:"\u{1F457}",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-closet-top",name:"\u9876\u5C42",icon:"\u{1F4E6}",parentId:"sp-closet",hasPhoto:!1,pins:[]}]}function wt(n,e){if(!e||!Array.isArray(n))return"";let t=new Map(n.map(o=>[o.id,o])),i=[],s=t.get(e),r=new Set;for(;s&&!r.has(s.id);)r.add(s.id),i.unshift(s.name),s=s.parentId?t.get(s.parentId):null;return i.join(" \xB7 ")}function Ua(n,e){let t=new Set([e]),i=!0;for(;i;){i=!1;for(let s of n||[])s.parentId&&t.has(s.parentId)&&!t.has(s.id)&&(t.add(s.id),i=!0)}return t}function _i(n,e,t){if(!t)return!0;let i=Ua(e,t);if(n.spaceId&&i.has(n.spaceId))return!0;let s=wt(e,t);if(!s)return!1;let r=String(n.loc||"").replace(/\s*·\s*/g," \xB7 ").trim();return r===s||r.startsWith(s+" \xB7 ")}var m0=["M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z","M5 10a7 7 0 0 1 14 0q0 6 2 7H3q2-1 2-7M10 21h4","M9 5H5v16h14V5h-4M9 3h6v4H9zM8 13l3 3 5-5","M12 4v16M4 12h16","M18 18l4 4M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0","M12 21S2 15 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8q0 6-10 13Z","M20 10q0 5-8 12Q4 15 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0","M5 5l14 14M19 5 5 19","M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7.4-2.1a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V19a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H5a2 2 0 1 1 0-4h.2a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h.1a1.7 1.7 0 0 0 1-1.5V5a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.1a1.7 1.7 0 0 0 1.5 1H19a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.5 1Z","M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z","M3 7.5 12 3l9 4.5-9 4.5-9-4.5Zm0 4.5 9 4.5 9-4.5M3 16.5 12 21l9-4.5"];function vt(n){return`<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${m0[n]}"/></svg>`}function B(n){return String(n??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function nt(n=0){let e=new Date;return e.setDate(e.getDate()+n),new Date(+e-e.getTimezoneOffset()*6e4).toISOString().slice(0,10)}function Ct(n,e=nt()){return n?Math.round((Date.parse(n)-Date.parse(e))/864e5):1/0}function jt(n,e=nt()){let t=Ct(n,e);return Number.isFinite(t)?t<0?`\u5DF2\u8FC7\u671F ${Math.abs(t)} \u5929`:t===0?"\u4ECA\u5929\u5230\u671F":`${t} \u5929\u540E\u5230\u671F`:""}function Jh(n=new Date().getHours()){return n<6?"\u591C\u6DF1\u4E86":n<11?"\u65E9\u4E0A\u597D":n<14?"\u4E2D\u5348\u597D":n<18?"\u4E0B\u5348\u597D":"\u665A\u4E0A\u597D"}function vr(n,e="model"){return String(n??"").replace(/[<>:"/\\|?*\x00-\x1f]/g,"_").replace(/\s+/g," ").trim().replace(/\.+$/,"").slice(0,80)||e}function su(n){return!n||n<1024?`${n||0} B`:n<1024*1024?`${(n/1024).toFixed(1)} KB`:`${(n/(1024*1024)).toFixed(2)} MB`}function Ba(){let n=[["\u5367\u5BA4 \xB7 \u5E8A\u5934\u67DC","sp-nightstand"],["\u5367\u5BA4 \xB7 \u68B3\u5986\u53F0","sp-vanity"],["\u4E66\u623F \xB7 \u5C55\u793A\u67DC","sp-showcase"],["\u5BA2\u5385 \xB7 \u7535\u89C6\u67DC","sp-tvstand"],["\u5367\u5BA4 \xB7 \u5E8A\u5934\u67DC","sp-nightstand"],["\u7384\u5173 \xB7 \u7B2C\u4E00\u5C42\u62BD\u5C49","sp-entry-d1"],["\u8863\u5E3D\u95F4 \xB7 \u9876\u5C42","sp-closet-top"],["\u5BA2\u5385 \xB7 \u836F\u7BB1","sp-medbox"]];return{version:3,rev:1,next:9,categories:[...Yt],dueThreshold:30,spaces:Hi(),groups:[{id:"grp-demo-edc",name:"\u968F\u8EAB\u6570\u7801\u987A\u5B50",desc:"\u8033\u673A \xB7 \u76F8\u673A \xB7 \u624B\u8868",itemUids:["item-1","item-3","item-5"],updatedAt:"2026-01-01T00:00:00.000Z"}],notes:[],items:Da.map((e,t)=>({id:t+1,uid:`item-${t+1}`,k:t,name:e,cat:Yt[nu[t]],loc:n[t][0],spaceId:n[t][1],status:"normal",lentTo:"",returnBy:"",locHistory:[],fav:t===0||t===2,end:t===1?nt(12):t===7?nt(5):"",buy:"",opened:!1,openedAt:"",paoMonths:t===1?12:0,remindDays:0,qty:1,price:"",memo:"",finish:["gold","prism","ice","rose","ice","rose","gold","prism"][t]||"prism",hasPhoto:!1,hasCut:!1,hasExtra:!1,useCut:!1,photoRev:0,demo:!0}))}}function Zt(n){if(!n||typeof n!="string")return null;let e=n.match(/^data:([^;]+);base64,(.+)$/);if(!e)return null;let t=atob(e[2]),i=new Uint8Array(t.length);for(let s=0;s<t.length;s++)i[s]=t.charCodeAt(s);return new Blob([i],{type:e[1]})}function ys(n){return new Promise((e,t)=>{let i=new FileReader;i.onload=()=>e(String(i.result)),i.onerror=()=>t(i.error),i.readAsDataURL(n)})}async function vi(n,e="image/webp",t=.9){return new Promise((i,s)=>{n.toBlob(r=>{r?i(r):s(Error("Canvas export failed"))},e,t)})}async function Vn(n,e=420,t=.85){let i;try{if(n instanceof Blob)i=await createImageBitmap(n);else if(n instanceof HTMLCanvasElement||n instanceof HTMLImageElement){let o=n.naturalWidth||n.width,a=n.naturalHeight||n.height,l=Math.min(1,e/Math.max(o,a,1)),c=document.createElement("canvas");return c.width=Math.max(1,Math.round(o*l)),c.height=Math.max(1,Math.round(a*l)),c.getContext("2d").drawImage(n,0,0,c.width,c.height),await vi(c,"image/webp",t)}else return null;let s=Math.min(1,e/Math.max(i.width,i.height,1)),r=document.createElement("canvas");return r.width=Math.max(1,Math.round(i.width*s)),r.height=Math.max(1,Math.round(i.height*s)),r.getContext("2d").drawImage(i,0,0,r.width,r.height),await vi(r,"image/webp",t)}finally{i?.close()}}function Gn(n,e,t){let i=[];for(let s of n.pins||[]){if(!s.itemId&&!s.itemUid){i.push(s);continue}let r=s.itemUid||e.get(Number(s.itemId)),o=r&&t.get(r);o&&i.push({...s,itemId:o,itemUid:r})}return{...n,pins:i}}var Fa=[{key:"aurora",label:"\u9759\u8C27\u6D77\u84DD",grad:"linear-gradient(135deg, #1f3b68 0%, #3b69a8 55%, #74a3d8 100%)"},{key:"sunset",label:"\u62C9\u4E1D\u949B\u94F6",grad:"linear-gradient(135deg, #4b5563 0%, #7d8999 55%, #b8c2cf 100%)"},{key:"glacier",label:"\u6DF1\u6D77\u51B0\u6676",grad:"linear-gradient(135deg, #1e4b75 0%, #3d82bd 55%, #8bc6e8 100%)"},{key:"obsidian",label:"\u9ED1\u91D1\u5178\u85CF",grad:"linear-gradient(135deg, #11151d 0%, #262e3d 55%, #4b586e 100%)"}];function Qh(n){return Fa.find(e=>e.key===n)||Fa[0]}function xr(n,e={}){let t=n.items||[],i=n.spaces||[],s=n.notes||[],r=t.filter(f=>!f.demo),o=t.some(f=>f.hasPhoto),a=i.some(f=>f.hasPhoto&&(f.pins||[]).length>0),l=t.some(f=>f.opened&&f.paoMonths>0),c=t.some(f=>_t(f).date)&&s.length>0,u=(e.meshCount||0)>0,d=[{id:"first-card",icon:"\u2726",title:"\u521D\u5165\u85CF\u9986",desc:"\u62E5\u6709\u81F3\u5C11 1 \u4EF6\u6536\u85CF\u7269\u54C1",unlocked:t.length>=1,progress:`${Math.min(t.length,1)}/1`},{id:"collector-10",icon:"\u{1F48E}",title:"\u95EA\u5361\u85CF\u5BB6",desc:"\u6536\u85CF\u7269\u54C1\u8FBE\u5230 10 \u4EF6",unlocked:t.length>=10,progress:`${Math.min(t.length,10)}/10`},{id:"photo-maker",icon:"\u{1F4F8}",title:"\u5B9E\u62CD\u5236\u5361\u5E08",desc:"\u4F7F\u7528\u771F\u5B9E\u7167\u7247\u5236\u4F5C\u6536\u85CF\u5361",unlocked:o,progress:o?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210"},{id:"space-architect",icon:"\u{1F3E0}",title:"\u7A7A\u95F4\u89C4\u5212\u5E08",desc:"\u5EFA\u7ACB 5 \u4E2A\u4EE5\u4E0A\u7A7A\u95F4\u5E76\u4E0A\u4F20\u5B9E\u666F\u6807\u6CE8",unlocked:i.length>=5&&a,progress:a?"\u5DF2\u8FBE\u6210":`${i.length} \u7A7A\u95F4`},{id:"pao-keeper",icon:"\u{1F9F4}",title:"\u5F00\u5C01\u671F\u9650\u7BA1\u5BB6",desc:"\u4E3A\u7269\u54C1\u542F\u7528 PAO \u5F00\u5C01\u671F\u9650\u7BA1\u7406",unlocked:l,progress:l?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210"},{id:"time-master",icon:"\u23F0",title:"\u672A\u96E8\u7EF8\u7F2A",desc:"\u540C\u65F6\u7BA1\u7406\u5230\u671F\u7269\u54C1\u4E0E\u5907\u5FD8\u63D0\u9192",unlocked:c,progress:c?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210"},{id:"mesh-creator",icon:"\u{1F9CA}",title:"3D \u9020\u7269\u5E08",desc:"\u901A\u8FC7\u672C\u673A TripoSR \u751F\u6210 3D \u6A21\u578B",unlocked:u,progress:u?`${e.meshCount} \u4E2A`:"\u672A\u8FBE\u6210"},{id:"real-collection",icon:"\u{1F31F}",title:"\u751F\u6D3B\u56FE\u9274",desc:"\u4EB2\u624B\u5F55\u5165 5 \u4EF6\u81EA\u5DF1\u7684\u771F\u5B9E\u7269\u54C1",unlocked:r.length>=5,progress:`${Math.min(r.length,5)}/5`}],h=d.filter(f=>f.unlocked).length;return{list:d,unlockedCount:h,totalCount:d.length}}var ka=null,Si=null,g0=0;function y0(){return ka||(ka=new Promise((n,e)=>{if(window.textWorker){n(window.textWorker);return}let t=document.createElement("script");t.src="ai/text.js",t.onload=()=>n(window.textWorker),t.onerror=()=>{ka=null,e(Error("OCR unavailable"))},document.head.append(t)})),ka}function v0(n,e){return new Date(Date.UTC(n,e,0)).getUTCDate()}function So(n,{allowYearMonth:e=!1}={}){let t=String(n??"").trim(),i=t.match(/(?:^|[^\d])(20\d{2})[-/.年](\d{1,2})[-/.月](\d{1,2})日?(?!\d)|(?:^|[^\d])(20\d{2})(\d{2})(\d{2})(?!\d)/);if(i){let[s,r,o]=i[1]?i.slice(1,4):i.slice(4,7),a=`${s}-${r.padStart(2,"0")}-${o.padStart(2,"0")}`,l=new Date(a);return Number.isFinite(+l)&&l.toISOString().startsWith(a)?a:""}if(e){let s=t.match(/(?:^|[^\d])(20\d{2})[-/.年](\d{1,2})月?(?!\d)/);if(s){let r=Number(s[1]),o=Number(s[2]);if(o>=1&&o<=12){let a=v0(r,o);return`${r}-${String(o).padStart(2,"0")}-${String(a).padStart(2,"0")}`}}}return""}var x0=[["\u6570\u7801",/耳机|音箱|相机|电脑|手机|平板|键盘|鼠标|充电|硬盘|路由器|手柄|手表|显示|镜头|麦克风/],["\u7F8E\u5986",/乳液|精华|口红|防晒|面霜|香水|洁面|粉饼|眼霜|面膜|护手霜|化妆/],["\u836F\u54C1",/胶囊|药片|药膏|颗粒剂?|维生素|创可贴|滴眼液|口服液|退烧|感冒/],["\u65E5\u7528",/毛巾|水杯|钥匙|背包|雨伞|收纳|牙刷|洗发|沐浴|纸巾|保温杯|水壶/]];function b0(n){let e={},t=String(n??"").normalize("NFKC").split(/\r?\n/);for(let i of t){let s=i.trim();if(!s)continue;let r=s.replace(/\s+/g,""),o=r.match(/^(?:物品名称|产品名称|商品名称|品名|物品名|ITEM|PRODUCTNAME)[:：]?([\u4e00-\u9fffA-Za-z0-9·()\-]{2,40})$/i),a=r.match(/^(?:存放位置|收纳位置|存放地点|位置|LOCATION)[:：]?([\u4e00-\u9fffA-Za-z0-9·层号()\-]{2,50})$/i),l=r.match(/^(?:分类|类别)[:：]?(数码|美妆|日用|药品|其他)$/);if(o&&(e.item=o[1]),a&&(e.loc=a[1].replace(/抽居/g,"\u62BD\u5C49")),l&&(e.cat=l[1]),/^(?:生产日期|制造日期|出厂日期|MFG|MFD|PRO|PRODUCTIONDATE)/i.test(r))continue;let c=r.match(/(?:购买日期|购买时间|购入日期|购入时间|PURCHASEDATE|DATEOFPURCHASE)[:：.]?(.+)$/i);if(c&&!e.buy){let d=So(c[1],{allowYearMonth:!1});d&&(e.buy=d)}let u=r.match(/(?:到期日期|到期时间|到期日|有效期至|有效期限至|限用日期|保质期至|失效日期|EXPIRYDATE|EXPIRATIONDATE|EXPIRY|EXP|USEBY|BESTBEFORE)[:：.]?(.+)$/i);if(u&&!e.end){let d=So(u[1],{allowYearMonth:!0});d&&(e.end=d)}}if(e.buy&&e.end&&e.buy>e.end&&(delete e.buy,delete e.end),!e.cat&&e.item){for(let[i,s]of x0)if(s.test(e.item)){e.cat=i;break}}return e}async function _0(n){let t=n.naturalWidth||n.width,i=n.naturalHeight||n.height,s=Math.min(1,1200/Math.max(t,i,1)),r=document.createElement("canvas");r.width=Math.max(1,Math.round(t*s)),r.height=Math.max(1,Math.round(i*s));let o=r.getContext("2d");return o.fillStyle="white",o.fillRect(0,0,r.width,r.height),o.drawImage(n,0,0,r.width,r.height),(await new Promise(l=>r.toBlob(l,"image/png"))).arrayBuffer()}function ef(n,e,t,i){if(!Si){let r=URL.createObjectURL(n);Si=new Worker(r),URL.revokeObjectURL(r)}let s=++g0;return new Promise((r,o)=>{let a=()=>{Si?.terminate(),Si=null},l=()=>u({}),c=setTimeout(()=>{a(),u(null,Error("OCR timeout"))},25e3);function u(h,f){clearTimeout(c),i?.removeEventListener("abort",l),Si&&(Si.onmessage=null,Si.onerror=null),f?o(f):r(h)}if(i?.aborted){u({});return}i?.addEventListener("abort",l,{once:!0}),Si.onmessage=({data:h})=>{h.id&&h.id!==s||(h.error?(a(),u(null,Error(h.error))):u(b0(h.text)))},Si.onerror=h=>{a(),u(null,Error(h.message||"OCR worker error"))};let d=e.slice(0);Si.postMessage({id:s,buffer:d,psm:t},[d])})}async function br(n,e){let[t,i]=await Promise.all([y0(),_0(n)]);if(e?.aborted)return{};let s=await ef(t,i,"6",e);return e?.aborted||Object.keys(s).length>0?s:ef(t,i,"11",e)}var $i={mode:"local",endpoint:"https://api.openai.com/v1/chat/completions",model:"gpt-4o-mini",apiKey:""};function tf(n){return!n||typeof n!="object"?{...$i}:{mode:n.mode==="cloud"?"cloud":"local",endpoint:String(n.endpoint||$i.endpoint),model:String(n.model||$i.model),apiKey:""}}function S0(n){let e=String(n||"").trim(),t=e.match(/```(?:json)?\s*([\s\S]*?)```/i),i=t?t[1].trim():e,s=i.indexOf("{"),r=i.lastIndexOf("}");if(s<0||r<=s)throw Error("\u4E91\u7AEF\u8FD4\u56DE\u672A\u5305\u542B JSON \u5BF9\u8C61");return JSON.parse(i.slice(s,r+1))}function M0(n){let t=n.naturalWidth||n.width||1,i=n.naturalHeight||n.height||1,s=Math.min(1,1024/Math.max(t,i)),r=document.createElement("canvas");return r.width=Math.max(1,Math.round(t*s)),r.height=Math.max(1,Math.round(i*s)),r.getContext("2d").drawImage(n,0,0,r.width,r.height),r.toDataURL("image/jpeg",.85)}function w0(n,e=[]){if(!n||typeof n!="object")return{};let t={};if(typeof n.item=="string"&&n.item.trim()&&(t.item=n.item.trim().slice(0,60)),typeof n.cat=="string"&&e.includes(n.cat.trim())&&(t.cat=n.cat.trim()),typeof n.loc=="string"&&n.loc.trim()&&(t.loc=n.loc.trim().slice(0,100)),typeof n.buy=="string"){let s=So(n.buy,{allowYearMonth:!1});s&&(t.buy=s)}if(typeof n.end=="string"){let s=So(n.end,{allowYearMonth:!0});s&&(t.end=s)}let i=Number(n.paoMonths);return Number.isFinite(i)&&i>0&&i<=60&&(t.paoMonths=Math.round(i)),typeof n.memo=="string"&&n.memo.trim()&&(t.memo=n.memo.trim().slice(0,200)),t}async function Oa(n,e,t,i){if(!e||e.mode!=="cloud"||!e.endpoint||!e.apiKey)throw Error("\u4E91\u7AEF AI \u672A\u914D\u7F6E");let s=M0(n),r=["\u4F60\u662F\u4E2A\u4EBA\u7269\u54C1\u6536\u7EB3\u52A9\u624B\u3002\u8BF7\u8BC6\u522B\u56FE\u7247\u4E2D\u7684\u7269\u54C1\u548C\u5305\u88C5\u4FE1\u606F\uFF0C\u4EC5\u8FD4\u56DE JSON \u5BF9\u8C61\uFF0C\u4E0D\u8981\u5305\u542B\u989D\u5916\u89E3\u91CA\u3002","\u5B57\u6BB5\u8BF4\u660E\uFF1A",'- item: \u7269\u54C1\u540D\u79F0\uFF08\u5C3D\u91CF\u5305\u542B\u54C1\u724C\u548C\u5177\u4F53\u578B\u53F7/\u54C1\u540D\uFF0C\u5982 "Sony WH-1000XM5 \u8033\u673A" \u6216 "\u7406\u80A4\u6CC9 B5 \u4FEE\u62A4\u971C"\uFF09',`- cat: \u5FC5\u987B\u4ECE\u4EE5\u4E0B\u5206\u7C7B\u4E2D\u9009\u4E00\u4E2A\uFF1A${t.join("\u3001")}`,"- loc: \u82E5\u56FE\u4E2D\u53EF\u89C1\u5B58\u653E\u4F4D\u7F6E\u6216\u660E\u663E\u573A\u666F\uFF08\u5982\u4E66\u684C/\u8863\u67DC/\u51B0\u7BB1/\u836F\u7BB1\uFF09\u5219\u586B\u5199\uFF0C\u5426\u5219\u7559\u7A7A\u5B57\u7B26\u4E32","- buy: \u4EC5\u5728\u660E\u786E\u6807\u6709\u8D2D\u4E70\u65E5\u671F\u65F6\u586B\u5199 YYYY-MM-DD\uFF08\u4E0D\u8981\u628A\u751F\u4EA7\u65E5\u671F\u586B\u6210\u8D2D\u4E70\u65E5\u671F\uFF09\uFF0C\u5426\u5219\u7559\u7A7A","- end: \u5305\u88C5\u5230\u671F/\u6709\u6548\u671F\u81F3\uFF08YYYY-MM-DD \u6216 YYYY-MM\uFF09\uFF0C\u672A\u770B\u5230\u7559\u7A7A","- paoMonths: \u82E5\u5305\u88C5\u4E0A\u6709 6M/12M/24M \u5F00\u5C01\u56FE\u6807\u5219\u586B\u6570\u5B57\uFF0C\u5426\u5219 0","- memo: \u7B80\u77ED\u89C4\u683C\u6216\u8865\u5145\u8BF4\u660E\uFF08\u5982\u5BB9\u91CF/\u8272\u53F7\uFF09\uFF0C\u672A\u770B\u5230\u7559\u7A7A"].join(`
`),o=i?AbortSignal.any([i,AbortSignal.timeout(25e3)]):AbortSignal.timeout(25e3),a=await fetch(e.endpoint,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e.apiKey}`},body:JSON.stringify({model:e.model||$i.model,temperature:.1,messages:[{role:"user",content:[{type:"text",text:r},{type:"image_url",image_url:{url:s}}]}]}),signal:o});if(!a.ok)throw Error(`\u4E91\u7AEF\u8BC6\u522B\u63A5\u53E3\u8FD4\u56DE HTTP ${a.status}`);let c=(await a.json())?.choices?.[0]?.message?.content||"",u=S0(c);return w0(u,t)}var T0="mythings-v1",mt="data",Os="rollback:last",A0="mythings-sync-v1",za=null,_r=null,nf=`${Date.now()}-${Math.random().toString(36).slice(2,8)}`,Wn=new Map,ru=new Set,E0=new Set(ps.map(n=>n.key)),C0=new Set(yr.map(n=>n.key));function Wt(n){return new Promise((e,t)=>{n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)})}function zs(n){return new Promise((e,t)=>{n.oncomplete=()=>e(),n.onabort=()=>t(n.error||Error("Transaction aborted")),n.onerror=()=>t(n.error||Error("Transaction failed"))})}function sf(){if(_r||typeof BroadcastChannel>"u")return _r;try{_r=new BroadcastChannel(A0),_r.onmessage=({data:n})=>{if(!(!n||n.sender===nf))for(let e of ru)e(n)}}catch{_r=null}return _r}function Sr(n){let e=sf();try{e?.postMessage({sender:nf,rev:n,at:Date.now()})}catch{}}function rf(n){return sf(),ru.add(n),()=>ru.delete(n)}async function dn(){if(za)return za;let n=indexedDB.open(T0,1);return n.onupgradeneeded=()=>{n.result.objectStoreNames.contains(mt)||n.result.createObjectStore(mt)},za=await Wt(n),za}function Ae(n,e){return`${n}:${e}`}function ei(n,e){return Wn.get(Ae(n,e))||""}function _n(n,e,t){let i=Ae(n,e),s=Wn.get(i);if(s&&URL.revokeObjectURL(s),t instanceof Blob){let r=URL.createObjectURL(t);return Wn.set(i,r),r}return Wn.delete(i),""}function R0(n){for(let e of["photo","cut","thumb","extra"]){let t=Ae(e,n),i=Wn.get(t);i&&(URL.revokeObjectURL(i),Wn.delete(t))}}function I0(n){let e=Ae("space-photo",n),t=Wn.get(e);t&&(URL.revokeObjectURL(t),Wn.delete(e))}function of(){for(let n of Wn.values())URL.revokeObjectURL(n);Wn.clear()}async function Lt(n){let t=(await dn()).transaction(mt,"readonly");return Wt(t.objectStore(mt).get(n))}async function P0(n,e){let i=(await dn()).transaction(mt,"readwrite");i.objectStore(mt).put(e,n),await zs(i)}async function Hs(n,e=[]){let s=(await dn()).transaction(mt,"readonly").objectStore(mt),r=[];for(let o of n)if(!(!o.hasPhoto&&!o.hasCut))for(let a of["thumb","cut","photo"]){if(a==="cut"&&!o.hasCut)continue;let l=Ae(a,o.id);Wn.has(l)||r.push(Wt(s.get(l)).then(c=>{c instanceof Blob&&_n(a,o.id,c)}).catch(()=>{}))}for(let o of e){if(!o.hasPhoto)continue;let a=Ae("space-photo",o.id);Wn.has(a)||r.push(Wt(s.get(a)).then(l=>{l instanceof Blob&&_n("space-photo",o.id,l)}).catch(()=>{}))}await Promise.all(r)}async function Sn(n,e){let t=ei(n,e);if(t)return t;let i=await Lt(Ae(n,e));return i instanceof Blob?_n(n,e,i):""}function Ut(n){let e=Array.isArray(n.categories)&&n.categories.length?[...new Set(n.categories.map(x=>String(x).trim()).filter(Boolean))]:[...Yt],t=Number.isFinite(Number(n.dueThreshold))&&Number(n.dueThreshold)>0?Math.min(365,Math.max(1,Math.round(Number(n.dueThreshold)))):30,i=Array.isArray(n.spaces)&&n.spaces.length?n.spaces.map(x=>({id:String(x.id),name:String(x.name||"\u672A\u547D\u540D\u7A7A\u95F4"),icon:String(x.icon||"\u{1F4E6}"),parentId:x.parentId?String(x.parentId):null,hasPhoto:!!x.hasPhoto,updatedAt:String(x.updatedAt||"2026-01-01T00:00:00.000Z"),pins:Array.isArray(x.pins)?x.pins.map(w=>({id:String(w.id),x:Math.max(0,Math.min(1,Number.isFinite(Number(w.x))?Number(w.x):.5)),y:Math.max(0,Math.min(1,Number.isFinite(Number(w.y))?Number(w.y):.5)),label:String(w.label||""),childSpaceId:w.childSpaceId?String(w.childSpaceId):"",itemUid:String(w.itemUid||""),itemId:Number(w.itemId)||0})):[]})):Hi(),s=Array.isArray(n.items)?n.items.map(x=>({...x,uid:String(x.uid||`item-${x.id}`),updatedAt:String(x.updatedAt||"2026-01-01T00:00:00.000Z"),owner:String(x.owner||"\u6211"),shared:x.shared!==!1,finish:x.finish||"prism",status:E0.has(x.status)?x.status:"normal",lentTo:String(x.lentTo||""),returnBy:String(x.returnBy||""),spaceId:x.spaceId?String(x.spaceId):"",statusHistory:Array.isArray(x.statusHistory)?x.statusHistory:[],locHistory:Array.isArray(x.locHistory)?x.locHistory.slice(-30):[],qty:Number.isFinite(Number(x.qty))&&Number(x.qty)>=0?Number(x.qty):1,unit:String(x.unit||""),minQty:Math.max(0,Math.min(9999,Math.round(Number(x.minQty)||0))),price:x.price??"",memo:x.memo??"",buy:x.buy||"",end:x.end||"",opened:!!x.opened,openedAt:String(x.openedAt||""),paoMonths:Math.max(0,Math.min(120,Math.round(Number(x.paoMonths)||0))),remindDays:Math.max(0,Math.min(365,Math.round(Number(x.remindDays)||0))),hasPhoto:!!(x.hasPhoto||x.photo),hasCut:!!(x.hasCut||x.cut),hasExtra:!!x.hasExtra,useCut:!!(x.useCut&&(x.hasCut||x.cut)),photoRev:Number(x.photoRev)||0})):[],r=Array.isArray(n.notes)?n.notes.map(x=>({...x,uid:String(x.uid||`note-${x.id}`),updatedAt:String(x.updatedAt||"2026-01-01T00:00:00.000Z"),repeat:C0.has(x.repeat)?x.repeat:"none",visibility:["private","family","member"].includes(x.visibility)?x.visibility:"private",visibleTo:String(x.visibleTo||""),spawnedNoteUid:String(x.spawnedNoteUid||"")})):[],o=n.theme==="dark"||n.theme==="light"?n.theme:"auto",a={title:String(n.album?.title||"\u6211\u7684\u6536\u85CF"),subtitle:String(n.album?.subtitle||"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361"),cover:String(n.album?.cover||"aurora")},l={mode:n.aiConfig?.mode==="cloud"?"cloud":"local",endpoint:String(n.aiConfig?.endpoint||"https://api.openai.com/v1/chat/completions"),model:String(n.aiConfig?.model||"gpt-4o-mini"),apiKey:String(n.aiConfig?.apiKey||"")},c={mode:["lan","webdav","custom"].includes(n.syncConfig?.mode)?n.syncConfig.mode:"lan",url:String(n.syncConfig?.url||"http://127.0.0.1:47831/sync/snapshot"),username:String(n.syncConfig?.username||""),password:String(n.syncConfig?.password||""),token:String(n.syncConfig?.token||""),includeMeshes:!!n.syncConfig?.includeMeshes,lastSyncAt:String(n.syncConfig?.lastSyncAt||"")},u=Array.isArray(n.family?.members)&&n.family.members.length?[...new Set(n.family.members.map(x=>String(x).trim()).filter(Boolean))]:["\u6211","\u5BB6\u4EBA"],d={name:String(n.family?.name||"\u6211\u7684\u5BB6"),activeMember:String(n.family?.activeMember||u[0]||"\u6211"),members:u},h={items:n.tombstones?.items&&typeof n.tombstones.items=="object"?{...n.tombstones.items}:{},notes:n.tombstones?.notes&&typeof n.tombstones.notes=="object"?{...n.tombstones.notes}:{},spaces:n.tombstones?.spaces&&typeof n.tombstones.spaces=="object"?{...n.tombstones.spaces}:{},groups:n.tombstones?.groups&&typeof n.tombstones.groups=="object"?{...n.tombstones.groups}:{}},f=new Map(s.map(x=>[x.id,x.uid])),p=new Map(s.map(x=>[x.uid,x.id])),y=new Set,g=Array.isArray(n.groups)?n.groups.filter(x=>x&&typeof x=="object"&&x.id).map(x=>{let w=[];for(let T of Array.isArray(x.itemUids)?x.itemUids:[]){let A=String(T||"");!A||!p.has(A)||y.has(A)||(y.add(A),w.push(A))}return{id:String(x.id),name:String(x.name||"\u672A\u547D\u540D\u7EC4\u5408").trim().slice(0,30)||"\u672A\u547D\u540D\u7EC4\u5408",desc:String(x.desc||"").trim().slice(0,80),itemUids:w,updatedAt:String(x.updatedAt||"2026-01-01T00:00:00.000Z")}}).filter(x=>x.itemUids.length>0):[],m=s.reduce((x,w)=>Math.max(x,Number(w.id)||0),0);return{version:3,rev:Math.max(1,Number(n.rev)||1),next:Math.max(Number(n.next)||1,m+1),categories:e,dueThreshold:t,notificationsEnabled:!!n.notificationsEnabled,privacyMode:n.privacyMode==="cloud"?"cloud":"local",reminderTime:/^([01]\d|2[0-3]):[0-5]\d$/.test(n.reminderTime)?n.reminderTime:"09:00",defaultShared:n.defaultShared===!0,theme:o,album:a,aiConfig:l,syncConfig:c,family:d,tombstones:h,spaces:i.map(x=>Gn(x,f,p)),groups:g,items:s,notes:r}}async function af(){let n=await dn(),e=await Lt(1);if(!e){let o=Ut(Ba());return await P0(1,o),o}let t=e.version!==3,i=[],s=[];for(let o of e.items||[]){let a={...o};if(typeof a.photo=="string"&&a.photo.startsWith("data:")){t=!0;let l=Zt(a.photo);if(l){i.push([Ae("photo",a.id),l]);let c=await Vn(l).catch(()=>null);c&&i.push([Ae("thumb",a.id),c]),a.hasPhoto=!0}delete a.photo}else"photo"in a&&(t=!0,delete a.photo);if(typeof a.cut=="string"&&a.cut.startsWith("data:")){t=!0;let l=Zt(a.cut);l&&(i.push([Ae("cut",a.id),l]),a.hasCut=!0),delete a.cut}else"cut"in a&&(t=!0,delete a.cut);s.push(a)}let r=Ut({...e,items:s});if(t){let o=n.transaction(mt,"readwrite"),a=o.objectStore(mt);for(let[l,c]of i)a.put(c,l);a.put(r,1),await zs(o);for(let[l,c]of i){let[u,d]=l.split(":");_n(u,Number(d),c)}}return await Hs(r.items,r.spaces),r}async function Ha(n){let e=await Lt(1);if(!e)return null;let t=Ut(e);return t.rev<=n?null:(of(),await Hs(t.items,t.spaces),t)}async function cf(n,e={}){let{mediaChanges:t=null,spaceMediaChange:i=null,allowStatusHistoryOverride:s=!1}=e,r=await dn(),o=await new Promise((a,l)=>{let c=r.transaction(mt,"readwrite"),u=c.objectStore(mt),d=null,h=[],f=[];c.oncomplete=()=>a({state:d,removedItemIds:h,removedSpaceIds:f}),c.onabort=()=>l(c.error||Error("Transaction aborted")),c.onerror=()=>l(c.error||Error("Transaction failed"));let p=u.get(1);p.onsuccess=()=>{try{let y=p.result?Ut(p.result):Ba(),g=n(y),m=Ut({...g,rev:(y.rev||0)+1}),x=new Date().toISOString(),w=new Map(m.items.map(v=>[v.id,v])),T=new Set(m.notes.map(v=>v.id)),A=new Set(m.spaces.map(v=>v.id)),_=new Map(y.items.map(v=>[v.uid,v])),S=nt();for(let v of m.items){let b=_.get(v.uid);if(!b&&!v.createdAt)continue;b?.createdAt&&(v.createdAt=b.createdAt),v.buy&&v.purchaseQty==null&&(v.purchaseQty=b?.purchaseQty??(b?.buy?b.qty:v.qty));let E=s&&Array.isArray(v.statusHistory)?v.statusHistory:Array.isArray(b?.statusHistory)?b.statusHistory:v.statusHistory||[];v.statusHistory=E,!s&&v.status!==b?.status&&["used","archived"].includes(v.status)&&(v.statusHistory=[...E,{date:S,status:v.status,hadExpiry:!!_t(v,m.dueThreshold).date}])}for(let v of y.items){let b=w.get(v.id);b?(v.photoRev!==b.photoRev||v.hasPhoto!==b.hasPhoto||v.hasCut!==b.hasCut)&&u.delete(Ae("mesh",v.id)):(h.push(v.id),v.uid&&(m.tombstones.items[v.uid]=x),u.delete(Ae("photo",v.id)),u.delete(Ae("cut",v.id)),u.delete(Ae("thumb",v.id)),u.delete(Ae("extra",v.id)),u.delete(Ae("mesh",v.id)))}for(let v of y.notes)!T.has(v.id)&&v.uid&&(m.tombstones.notes[v.uid]=x);for(let v of y.spaces)A.has(v.id)||(f.push(v.id),m.tombstones.spaces[v.id]=x,u.delete(Ae("space-photo",v.id)));let M=new Set((m.groups||[]).map(v=>v.id));for(let v of y.groups||[])M.has(v.id)||(m.tombstones.groups[v.id]=x);if(t&&t.id!=null){let{id:v,photo:b,cut:E,thumb:R,extra:L}=t;b===null?u.delete(Ae("photo",v)):b instanceof Blob&&u.put(b,Ae("photo",v)),E===null?u.delete(Ae("cut",v)):E instanceof Blob&&u.put(E,Ae("cut",v)),R===null?u.delete(Ae("thumb",v)):R instanceof Blob&&u.put(R,Ae("thumb",v)),L===null?u.delete(Ae("extra",v)):L instanceof Blob&&u.put(L,Ae("extra",v))}if(i&&i.spaceId){let{spaceId:v,photo:b}=i;b===null?u.delete(Ae("space-photo",v)):b instanceof Blob&&u.put(b,Ae("space-photo",v))}u.put(m,1),d=m}catch(y){c.abort(),l(y)}}});for(let a of o.removedItemIds)R0(a);for(let a of o.removedSpaceIds)I0(a);if(t&&t.id!=null){let{id:a,photo:l,cut:c,thumb:u,extra:d}=t;l!==void 0&&_n("photo",a,l),c!==void 0&&_n("cut",a,c),u!==void 0&&_n("thumb",a,u),d!==void 0&&_n("extra",a,d)}if(i&&i.spaceId){let{spaceId:a,photo:l}=i;l!==void 0&&_n("space-photo",a,l)}return await Hs(o.state.items,o.state.spaces),Sr(o.state.rev),o.state}async function lf(n){let i=(await dn()).transaction(mt,"readonly").objectStore(mt),[s,r,o,a,l]=await Promise.all([Wt(i.get(Ae("photo",n))),Wt(i.get(Ae("cut",n))),Wt(i.get(Ae("thumb",n))),Wt(i.get(Ae("extra",n))),Wt(i.get(Ae("mesh",n)))]);return{photo:s,cut:r,thumb:o,extra:a,mesh:l}}async function uf(n,e,t,i=new Map,s=[]){let r=await dn(),o=await new Promise((a,l)=>{let c=r.transaction(mt,"readwrite"),u=c.objectStore(mt),d=null,h=new Set;c.oncomplete=()=>a({nextState:d,restoredIds:h}),c.onabort=()=>l(c.error||Error("Restore aborted")),c.onerror=()=>l(c.error||Error("Restore failed"));let f=u.get(1);f.onsuccess=()=>{let p=f.result?Ut(f.result):Ba(),y=new Set(p.items.map(M=>M.id)),g=new Set(p.items.map(M=>M.uid)),m=n.filter(M=>!y.has(M.id)&&!g.has(M.uid));h=new Set(m.map(M=>M.id));let x=new Date(m.reduce((M,v)=>Math.max(M,(Date.parse(p.tombstones.items[v.uid])||0)+1),Date.now())).toISOString(),w=m.map(M=>({...M,updatedAt:x})),T=p.notes.map(M=>h.has(e.get(M.id))&&!M.link?{...M,link:e.get(M.id),updatedAt:x}:M),A=p.spaces.map(M=>{let v=(i.get(M.id)||[]).filter(b=>h.has(b.itemId)&&!M.pins.some(E=>E.id===b.id));return v.length?{...M,pins:[...M.pins,...v],updatedAt:x}:M}),_=new Set(w.map(M=>M.uid)),S=new Map((p.groups||[]).map(M=>[M.id,{...M,itemUids:[...M.itemUids]}]));for(let M of s||[]){let v=(M.itemUids||[]).filter(E=>_.has(E));if(!v.length)continue;let b=S.get(M.id);if(b){let E=[...b.itemUids];for(let R of v)E.includes(R)||E.push(R);b.itemUids=E,b.updatedAt=x}else S.set(M.id,{...M,itemUids:v,updatedAt:x})}d=Ut({...p,rev:(p.rev||0)+1,items:[...w,...p.items],spaces:A,groups:[...S.values()],notes:T});for(let[M,v]of t)h.has(M)&&(v.photo instanceof Blob&&u.put(v.photo,Ae("photo",M)),v.cut instanceof Blob&&u.put(v.cut,Ae("cut",M)),v.thumb instanceof Blob&&u.put(v.thumb,Ae("thumb",M)),v.extra instanceof Blob&&u.put(v.extra,Ae("extra",M)),v.mesh instanceof ArrayBuffer&&u.put(v.mesh,Ae("mesh",M)));u.put(d,1)}});for(let[a,l]of t)o.restoredIds.has(a)&&(l.photo instanceof Blob&&_n("photo",a,l.photo),l.cut instanceof Blob&&_n("cut",a,l.cut),l.thumb instanceof Blob&&_n("thumb",a,l.thumb),l.extra instanceof Blob&&_n("extra",a,l.extra));return Sr(o.nextState.rev),o.nextState}async function df(n){return Lt(Ae("mesh",n))}async function hf(n,e){let i=(await dn()).transaction(mt,"readwrite"),s=i.objectStore(mt),o=(await Wt(s.get(1)))?.items?.find(a=>a.id===n.id);if(!o||o.photoRev!==n.photoRev||!o.hasPhoto)throw i.abort(),Error("\u7167\u7247\u5DF2\u66F4\u6362\u6216\u7269\u54C1\u5DF2\u5220\u9664");s.put(e,Ae("mesh",n.id)),await zs(i)}async function $a(){let t=(await dn()).transaction(mt,"readonly").objectStore(mt),i=await Wt(t.getAllKeys()),s=0,r=0,o=0,a=0;for(let l of i){if(typeof l!="string"||l===Os)continue;let c=await Wt(t.get(l));l.startsWith("mesh:")&&c instanceof ArrayBuffer?(a++,o+=c.byteLength):c instanceof Blob&&(r++,s+=c.size)}return{photoCount:r,photoBytes:s,meshCount:a,meshBytes:o}}async function ff(){let e=(await dn()).transaction(mt,"readwrite"),t=e.objectStore(mt),i=await Wt(t.getAllKeys()),s=0;for(let r of i)typeof r=="string"&&r.startsWith("mesh:")&&(t.delete(r),s++);return await zs(e),s}async function pf(){let t=(await dn()).transaction(mt,"readonly").objectStore(mt),i=await Wt(t.getAllKeys()),s=[],r=null;for(let o of i){if(o===Os)continue;let a=await Wt(t.get(o));o===1?r=a:typeof o=="string"&&s.push([o,a])}return{savedAt:new Date().toISOString(),state:r,media:s}}async function mf(){let n=await Lt(Os);return!n||!n.state?null:{savedAt:n.savedAt,itemCount:n.state.items?.length||0,noteCount:n.state.notes?.length||0}}async function ou(n,e,{saveRollback:t=!0}={}){let i=t?await pf():null,s=await dn(),r=await Lt(1),o=Math.max(Number(r?.rev)||1,Number(n.rev)||1)+1,a=Ut({...n,rev:o}),l=s.transaction(mt,"readwrite"),c=l.objectStore(mt);if((await Wt(c.get(1)))?.rev!==r?.rev||i?.state&&i.state.rev!==r?.rev)throw Error("\u6570\u636E\u53D1\u751F\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u786E\u8BA4\u6062\u590D");let d=await Wt(c.getAllKeys());for(let h of d)h!==Os&&c.delete(h);i&&i.state&&c.put(i,Os);for(let[h,f]of e)c.put(f,h);return c.put(a,1),await zs(l),of(),await Hs(a.items,a.spaces),Sr(a.rev),a}async function gf(){let n=await Lt(Os);if(!n||!n.state)throw Error("\u6CA1\u6709\u53EF\u56DE\u6EDA\u7684\u81EA\u52A8\u5907\u4EFD");return ou(n.state,n.media||[],{saveRollback:!1})}async function Mr(n,e,t,{saveRollback:i=!1}={}){let s=i?await pf():null,o=(await dn()).transaction(mt,"readwrite"),a=o.objectStore(mt);if(((await Wt(a.get(1)))?.rev||1)!==n||s?.state&&(s.state.rev||1)!==n)return await zs(o),!1;let c=zs(o);try{s?.state&&a.put(s,Os);for(let[u,d]of t)d==null?a.delete(u):a.put(d,u);a.put(e,1)}catch(u){throw o.abort(),await c.catch(()=>{}),u}await c;for(let[u,d]of t){let h=u.indexOf(":");h>0&&!u.startsWith("mesh:")&&_n(u.slice(0,h),u.slice(h+1),d)}return Sr(e.rev),await Hs(e.items,e.spaces),!0}function Va(){return typeof location<"u"&&location.protocol==="http:"?location.origin:"http://127.0.0.1:47831"}var L0={idle:"\u5C31\u7EEA",starting:"\u6B63\u5728\u542F\u52A8\u5EFA\u6A21\u8FDB\u7A0B\u2026",loading_model:"\u6B63\u5728\u52A0\u8F7D TripoSR \u6743\u91CD\u2026",reconstructing:"\u6B63\u5728\u8FDB\u884C\u5355\u56FE 3D \u91CD\u5EFA\u2026",extracting_mesh:"\u6B63\u5728\u63D0\u53D6\u4E09\u7EF4\u7F51\u683C\u4E0E\u5E73\u6ED1\u2026",exporting:"\u6B63\u5728\u5BFC\u51FA GLB \u6A21\u578B\u2026",cancelling:"\u6B63\u5728\u53D6\u6D88\u2026"};function yf(n,e){let t=L0[n]||"\u6B63\u5728\u672C\u673A\u5EFA\u6A21\u2026";return e>0?`${t} (${Math.round(e)}s)`:t}function Mo(){return new Promise((n,e)=>{let t=document.createElement("script");t.onload=()=>{t.remove(),window.localModelKey?n(window.localModelKey):e(Error("\u542F\u52A8\u670D\u52A1"))},t.onerror=()=>{t.remove(),e(Error("\u542F\u52A8\u670D\u52A1"))},t.src="local3d/session.js?v="+Date.now(),document.head.append(t)})}async function au(){try{let n=await fetch(`${Va()}/health`,{signal:AbortSignal.timeout(1500)});return n.ok?await n.json():{ok:!1}}catch{return{ok:!1}}}async function vf(){let n=await Mo();return(await fetch(`${Va()}/cancel`,{method:"POST",headers:{"X-Mythings":n},signal:AbortSignal.timeout(5e3)})).ok}async function xf(){let n=await Mo();return(await fetch(`${Va()}/shutdown`,{method:"POST",headers:{"X-Mythings":n},signal:AbortSignal.timeout(5e3)})).ok}async function bf(n,{onProgress:e,signal:t}={}){let i=await Mo(),s=(n.hasCut?await Lt(Ae("cut",n.id)):null)||await Lt(Ae("photo",n.id));if(!(s instanceof Blob))throw Error("\u627E\u4E0D\u5230\u7269\u54C1\u7167\u7247\u6570\u636E");let r=null;typeof e=="function"&&(r=setInterval(async()=>{let l=await au();l.ok&&l.busy&&e(l.stage,l.elapsed)},1200));let o=t?AbortSignal.any([t,AbortSignal.timeout(25e4)]):AbortSignal.timeout(25e4);try{let a=await fetch(`${Va()}/generate`,{method:"POST",headers:{"X-Mythings":i},body:s,signal:o});if(!a.ok)throw a.status===499?Error("\u5DF2\u53D6\u6D88\u5EFA\u6A21"):a.status===409?Error("\u6B63\u5728\u751F\u6210\u5176\u4ED6\u6A21\u578B\uFF0C\u8BF7\u7A0D\u5019"):a.status===403?Error("\u542F\u52A8\u670D\u52A1"):a.status===504?Error("\u5EFA\u6A21\u8D85\u65F6\uFF0C\u8BF7\u68C0\u67E5\u663E\u5B58\u6216\u91CD\u8BD5"):Error("\u5EFA\u6A21\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7167\u7247\u548C\u663E\u5B58\u540E\u91CD\u8BD5");let l=await a.arrayBuffer();if(l.byteLength<12||new DataView(l).getUint32(0)!==1735152710)throw Error("\u6A21\u578B\u6570\u636E\u5F02\u5E38");return await hf(n,l),l}finally{r&&clearInterval(r)}}var Wa={mode:"lan",url:"http://127.0.0.1:47831/sync/snapshot",username:"",password:"",token:"",includeMeshes:!1,lastSyncAt:""};function _f(n){return!n||typeof n!="object"?{...Wa}:{mode:["lan","webdav","custom"].includes(n.mode)?n.mode:"lan",url:String(n.url||Wa.url),username:String(n.username||""),password:"",token:"",includeMeshes:!!n.includeMeshes,lastSyncAt:String(n.lastSyncAt||"")}}function Bt(n){let e=Date.parse(n||"");return Number.isFinite(e)?e:0}function wo(n,e){return Bt(n)>=Bt(e)?n:e}function qn(n,e,t){let i=n?.[e];return i?Bt(i)>=Bt(t):!1}function Ga(n,e,t=1/0,i=1e4){let s=Date.now()-t*864e5,r=[],o=new Set([...Object.keys(n||{}),...Object.keys(e||{})]);for(let l of o){let c=n?.[l],u=e?.[l],d=c&&u?wo(c,u):c||u;d&&Bt(d)>=s&&r.push([l,d])}r.length>i&&(r.sort((l,c)=>Bt(c[1])-Bt(l[1])||l[0].localeCompare(c[0])),r.length=i);let a={};for(let[l,c]of r)a[l]=c;return a}function D0(n){if(typeof n!="string"||!n.length)return null;let e=atob(n),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t.byteLength<12||new DataView(t.buffer).getUint32(0)!==1735152710?null:t.buffer}function N0(n,e){let t=Ga(n.tombstones?.items,e.tombstones?.items),i=Ga(n.tombstones?.notes,e.tombstones?.notes),s=Ga(n.tombstones?.spaces,e.tombstones?.spaces),r=Ga(n.tombstones?.groups,e.tombstones?.groups),o=new Map((n.items||[]).map(J=>[J.id,J.uid||`item-${J.id}`])),a=new Map((e.items||[]).map(J=>[J.id,J.uid||`item-${J.id}`])),l=Bt(n.syncConfig?.lastSyncAt),c=Math.max(Number(n.next)||1,...(n.items||[]).map(J=>Number(J.id)||0),0)+1,u=new Map((n.items||[]).map(J=>[J.uid||`item-${J.id}`,J])),d=new Map((e.items||[]).map(J=>[J.uid||`item-${J.id}`,J])),h=new Set([...u.keys(),...d.keys()]),f=[],p=new Map,y=[],g=[],m={addedItems:0,updatedItems:0,deletedItems:0,addedNotes:0,updatedNotes:0,updatedSpaces:0,deletedSpaces:0,conflicts:0};for(let J of h){let ie=u.get(J),F=d.get(J);if(ie&&F){let j=wo(ie.updatedAt,F.updatedAt);if(qn(t,J,j)){m.deletedItems++;continue}let re=Bt(ie.updatedAt),xe=Bt(F.updatedAt);l>0&&re>l&&xe>l&&(ie.name!==F.name||ie.loc!==F.loc||ie.status!==F.status)&&g.push({uid:J,localName:ie.name,remoteName:F.name,winner:xe>re?"remote":"local"}),xe>re||xe===re&&`${F.name}|${F.loc}`>`${ie.name}|${ie.loc}`?(f.push({...F,id:ie.id,uid:J}),p.set(F.id,ie.id),y.push({remoteId:F.id,targetId:ie.id}),m.updatedItems++):(f.push({...ie,uid:J}),p.set(F.id,ie.id))}else if(ie){if(qn(t,J,ie.updatedAt)){m.deletedItems++;continue}f.push({...ie,uid:J})}else if(F){if(qn(t,J,F.updatedAt))continue;let j=c++;f.push({...F,id:j,uid:J,demo:!1}),p.set(F.id,j),y.push({remoteId:F.id,targetId:j}),m.addedItems++}}f.sort((J,ie)=>Bt(ie.updatedAt)-Bt(J.updatedAt)||ie.id-J.id);let x=new Map(f.map(J=>[J.uid,J.id])),w=new Set(x.values()),T=new Map((n.notes||[]).map(J=>[J.uid||`note-${J.id}`,J])),A=new Map((e.notes||[]).map(J=>[J.uid||`note-${J.id}`,J])),_=new Set([...T.keys(),...A.keys()]),S=[],M=Date.now(),v=new Set;for(let J of _){let ie=T.get(J),F=A.get(J),j=null;if(ie&&F){let re=wo(ie.updatedAt,F.updatedAt);if(qn(i,J,re))continue;let xe=Bt(ie.updatedAt),ye=Bt(F.updatedAt);ye>xe||ye===xe&&`${F.text||""}|${F.when||""}|${F.done?1:0}`>`${ie.text||""}|${ie.when||""}|${ie.done?1:0}`?(j={...F,id:ie.id,uid:J,link:p.get(F.link)||0},m.updatedNotes++):j={...ie,uid:J}}else if(ie){if(qn(i,J,ie.updatedAt))continue;j={...ie,uid:J}}else if(F){if(qn(i,J,F.updatedAt))continue;let re=F.id;(!re||v.has(re))&&(re=M++),j={...F,id:re,uid:J,link:p.get(F.link)||0},m.addedNotes++}j&&(w.has(j.link)||(j.link=0),v.has(j.id)&&(j.id=M++),v.add(j.id),S.push(j))}let b=new Map((n.spaces||Hi()).map(J=>[J.id,J])),E=new Map((e.spaces||[]).map(J=>[J.id,J])),R=new Set([...b.keys(),...E.keys()]),L=[],z=[];for(let J of R){let ie=b.get(J),F=E.get(J);if(ie&&F){let j=wo(ie.updatedAt,F.updatedAt);if(qn(s,J,j)){m.deletedSpaces++;continue}let re=Bt(ie.updatedAt),xe=Bt(F.updatedAt);xe>re||xe===re&&F.name>ie.name?(L.push(Gn(F,a,x)),z.push(J),m.updatedSpaces++):L.push(Gn(ie,o,x))}else if(ie){if(qn(s,J,ie.updatedAt)){m.deletedSpaces++;continue}L.push(Gn(ie,o,x))}else if(F){if(qn(s,J,F.updatedAt))continue;L.push(Gn(F,a,x)),z.push(J),m.updatedSpaces++}}let D=new Map((n.groups||[]).map(J=>[J.id,J])),N=new Map((e.groups||[]).map(J=>[J.id,J])),k=new Set([...D.keys(),...N.keys()]),H=[];for(let J of k){let ie=D.get(J),F=N.get(J),j=null;if(ie&&F){let re=wo(ie.updatedAt,F.updatedAt);if(qn(r,J,re))continue;let xe=Bt(ie.updatedAt),ye=Bt(F.updatedAt);j=ye>xe||ye===xe&&`${F.name||""}|${(F.itemUids||[]).join(",")}`>`${ie.name||""}|${(ie.itemUids||[]).join(",")}`?F:ie}else if(ie){if(qn(r,J,ie.updatedAt))continue;j=ie}else if(F){if(qn(r,J,F.updatedAt))continue;j=F}j&&H.push(j)}H.sort((J,ie)=>Bt(ie.updatedAt)-Bt(J.updatedAt)||J.id.localeCompare(ie.id));let q=new Set,W=H.map(J=>({...J,itemUids:(J.itemUids||[]).filter(ie=>!x.has(ie)||q.has(ie)?!1:(q.add(ie),!0))})).filter(J=>J.itemUids.length>0);m.conflicts=g.length;let le=[...new Set([...n.categories||[],...e.categories||[]])],we=[...new Set([...n.family?.members||["\u6211","\u5BB6\u4EBA"],...e.family?.members||[]])];return{state:{...n,version:3,next:c,categories:le,spaces:L.length?L:Hi(),groups:W,family:{...n.family||{name:"\u6211\u7684\u5BB6",activeMember:"\u6211"},members:we},tombstones:{items:t,notes:i,spaces:s,groups:r},items:f,notes:S},remoteMediaToCopy:y,remoteSpacePhotosToCopy:z,conflicts:g,stats:m}}async function U0(n){let e={"Content-Type":"application/json"};if(n.mode==="lan")if(n.token)e.Authorization=`Bearer ${n.token}`;else{let t=await Mo().catch(()=>"");t&&(e["X-Mythings"]=t)}else if(n.mode==="webdav"){if(n.username||n.password){let t=new TextEncoder().encode(`${n.username}:${n.password}`),i="";for(let s of t)i+=String.fromCharCode(s);e.Authorization="Basic "+btoa(i)}}else n.mode==="custom"&&n.token&&(e.Authorization=`Bearer ${n.token}`);return e}async function Sf(n,e,{includeMeshes:t}={}){let i=String(e?.url||"").trim();if(!i)throw Error("\u8BF7\u5148\u914D\u7F6E\u540C\u6B65\u5730\u5740");let s=t!==void 0?!!t:!!e.includeMeshes,r=await U0(e);for(let o=0;o<3;o++){let a=await B0(n,e,i,r,s);if(a)return a}throw Error("\u540C\u6B65\u671F\u95F4\u6570\u636E\u6301\u7EED\u53D8\u66F4\uFF0C\u5DF2\u4FDD\u7559\u672C\u5730\u4FEE\u6539\u3002\u8BF7\u7A0D\u540E\u91CD\u8BD5")}async function B0(n,e,t,i,s){let r=null,o=await fetch(t,{method:"GET",cache:"no-store",headers:i,signal:AbortSignal.timeout(25e3)});if(o.status===200){let A=await o.text();if(A.trim()){let _=JSON.parse(A);r=cu(_)}}else if(o.status!==404)throw Error(`\u62C9\u53D6\u8FDC\u7AEF\u540C\u6B65\u6570\u636E\u5931\u8D25\uFF08HTTP ${o.status}\uFF09`);let a=await Lt(1),l=a?Ut(a):n,c=l,u={addedItems:0,updatedItems:0,deletedItems:0,addedNotes:0,updatedNotes:0,updatedSpaces:0,deletedSpaces:0,conflicts:0},d=new Map,h=(A,_,S)=>d.set(Ae(A,_),S),f=A=>{for(let _ of["photo","cut","extra","thumb","mesh"])h(_,A,null)};if(r){let A=N0(l,{...r,items:r.items,notes:r.notes,spaces:r.spaces||[],groups:r.groups||[],tombstones:r.tombstones||{items:{},notes:{},spaces:{},groups:{}}});c=A.state,u=A.stats;let _=new Map(c.items.map(v=>[v.id,v])),S=new Map(c.spaces.map(v=>[v.id,v])),M=new Map(l.items.map(v=>[v.id,v]));for(let v of l.items)_.has(v.id)||f(v.id);for(let v of l.spaces)S.has(v.id)||h("space-photo",v.id,null);for(let{remoteId:v,targetId:b}of A.remoteMediaToCopy){let E=r.media[String(v)]||{},R=_.get(b),L=M.get(b);for(let[z,D]of[["photo","hasPhoto"],["cut","hasCut"],["extra","hasExtra"]]){let N=R[D]?Zt(E[z]):null;if(R[D]&&!N)throw Error(`\u8FDC\u7AEF\u300C${R.name}\u300D\u7F3A\u5C11\u56FE\u7247\uFF0C\u5DF2\u505C\u6B62\u540C\u6B65`);h(z,b,N),z==="photo"&&h("thumb",b,N?await Vn(N):null)}if(s&&E.mesh)h("mesh",b,D0(E.mesh));else if(!L||L.photoRev!==R.photoRev||!R.hasPhoto||L.hasCut!==R.hasCut||L.hasPhoto!==R.hasPhoto)h("mesh",b,null);else{let z=R.hasCut?"cut":"photo";if(await Lt(Ae("mesh",b))){let N=await Lt(Ae(z,b)),k=d.get(Ae(z,b));await F0(N,k)||h("mesh",b,null)}}}for(let v of A.remoteSpacePhotosToCopy){let b=S.get(v)?.hasPhoto,E=b?Zt(r.spaceMedia[v]):null;if(b&&!E)throw Error("\u8FDC\u7AEF\u7A7A\u95F4\u7167\u7247\u7F3A\u5931\uFF0C\u5DF2\u505C\u6B62\u540C\u6B65");h("space-photo",v,E)}}let p=Ut({...c,rev:(l.rev||1)+1,syncConfig:{...e,includeMeshes:s}}),y=await $s(p,{includeMeshes:s,pendingMedia:d});if((await Lt(1))?.rev!==l.rev)return null;let g={},m=o.headers?.get("ETag");m&&!m.startsWith("W/")?g["If-Match"]=m:o.status===404&&(g["If-None-Match"]="*");let x=JSON.stringify(y),w=await fetch(t,{method:"PUT",headers:{...i,...g},body:x,signal:AbortSignal.timeout(45e3)});if(e.mode==="webdav"&&g["If-None-Match"]==="*"&&(w.status===400||w.status===501)&&(w=await fetch(t,{method:"PUT",headers:i,body:x,signal:AbortSignal.timeout(45e3)})),w.status===412)return null;if(!w.ok)throw Error(`\u4E0A\u4F20\u540C\u6B65\u5FEB\u7167\u5931\u8D25\uFF08HTTP ${w.status}\uFF09\uFF0C\u672C\u5730\u540C\u6B65\u65F6\u95F4\u672A\u66F4\u65B0`);let T=Ut({...p,syncConfig:{...e,includeMeshes:s,lastSyncAt:new Date().toISOString()}});return await Mr(l.rev,T,d,{saveRollback:!!r})?{state:T,stats:u,createdRemote:!r}:null}async function F0(n,e){if(!n||!e||n.size!==e.size)return!1;let t=new Uint8Array(await n.arrayBuffer()),i=new Uint8Array(await e.arrayBuffer());return t.every((s,r)=>s===i[r])}var k0=new Set([1,2,3]);function O0(n){let e=new Uint8Array(n),t=[],i=32768;for(let s=0;s<e.length;s+=i)t.push(String.fromCharCode(...e.subarray(s,s+i)));return btoa(t.join(""))}function Mf(n){if(typeof n!="string"||!n.length)throw Error("3D \u6A21\u578B\u7F16\u7801\u6570\u636E\u4E3A\u7A7A");let e=atob(n),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);if(t.byteLength<12||new DataView(t.buffer).getUint32(0)!==1735152710)throw Error("3D \u6A21\u578B\u4E8C\u8FDB\u5236\u5934\u6821\u9A8C\u5931\u8D25");return t.buffer}function Vi(n,e){if(typeof n!="string"||!/^data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+$/.test(n))throw Error(`\u5907\u4EFD\u5A92\u4F53\u6587\u4EF6\u635F\u574F\uFF08${e}\uFF09`);let t=Zt(n);if(!t||t.size===0)throw Error(`\u65E0\u6CD5\u89E3\u7801\u5907\u4EFD\u56FE\u7247\uFF08${e}\uFF09`);return t}async function $s(n,{includeMeshes:e=!1,pendingMedia:t=new Map}={}){let i=c=>t.has(c)?t.get(c):Lt(c),s={},r={},o=0,a=0;for(let c of n.items){let u={};if(c.hasPhoto){let d=await i(Ae("photo",c.id));d instanceof Blob&&(u.photo=await ys(d),o++)}if(c.hasCut){let d=await i(Ae("cut",c.id));d instanceof Blob&&(u.cut=await ys(d),o++)}if(c.hasExtra){let d=await i(Ae("extra",c.id));d instanceof Blob&&(u.extra=await ys(d),o++)}if(e){let d=await i(Ae("mesh",c.id));d instanceof ArrayBuffer&&(u.mesh=O0(d),a++)}Object.keys(u).length&&(s[String(c.id)]=u)}for(let c of n.spaces||[]){if(!c.hasPhoto)continue;let u=await i(Ae("space-photo",c.id));u instanceof Blob&&(r[String(c.id)]=await ys(u),o++)}let l={...n,aiConfig:tf(n.aiConfig),syncConfig:_f(n.syncConfig)};return{format:"mythings-backup",version:3,exportedAt:new Date().toISOString(),meta:{itemCount:n.items.length,noteCount:n.notes.length,spaceCount:(n.spaces||[]).length,mediaCount:o,meshCount:a},state:l,media:s,spaceMedia:r}}function cu(n){if(!n||typeof n!="object"||Array.isArray(n))throw Error("\u5907\u4EFD\u6587\u4EF6\u683C\u5F0F\u65E0\u6548\uFF08\u975E JSON \u5BF9\u8C61\uFF09");if(n.format!=="mythings-backup")throw Error("\u4E0D\u662F\u6709\u6548\u7684 mythings \u5907\u4EFD\u6587\u4EF6\uFF08format \u4E0D\u5339\u914D\uFF09");if(typeof n.version!="number"||!k0.has(n.version))throw Error(`\u4E0D\u652F\u6301\u7684\u5907\u4EFD\u7248\u672C\uFF1A${String(n.version??"\u7F3A\u5931")}\uFF08\u4EC5\u652F\u6301 v1\uFF5Ev3\uFF09`);if(!n.state||typeof n.state!="object"||Array.isArray(n.state))throw Error("\u5907\u4EFD\u4E2D\u7F3A\u5C11 state \u6570\u636E");if(!Array.isArray(n.state.items))throw Error("\u5907\u4EFD\u4E2D\u7F3A\u5C11\u7269\u54C1\u5217\u8868 items");let e=n.state.items.map((u,d)=>{if(!u||typeof u!="object"||Array.isArray(u))throw Error(`\u5907\u4EFD\u6570\u636E\u635F\u574F\uFF1A\u7B2C ${d+1} \u6761\u7269\u54C1\u4E0D\u662F\u6709\u6548\u5BF9\u8C61`);let h=Number(u.id);if(!Number.isInteger(h)||h<=0)throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${d+1} \u6761\u7269\u54C1\u7F3A\u5C11\u6709\u6548 id`);if(typeof u.name!="string"||!u.name.trim())throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${d+1} \u6761\u7269\u54C1\u7F3A\u5C11\u540D\u79F0`);if(typeof u.loc!="string")throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${d+1} \u6761\u7269\u54C1\u7F3A\u5C11\u4F4D\u7F6E\u5B57\u6BB5`);return{...u,id:h}});if(n.state.notes!==void 0&&!Array.isArray(n.state.notes))throw Error("\u5907\u4EFD\u4E2D notes \u5B57\u6BB5\u683C\u5F0F\u65E0\u6548");let t=(n.state.notes||[]).map((u,d)=>{if(!u||typeof u!="object"||typeof u.text!="string")throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${d+1} \u6761\u5907\u5FD8\u683C\u5F0F\u9519\u8BEF`);return{...u}});if(n.state.spaces!==void 0&&!Array.isArray(n.state.spaces))throw Error("\u5907\u4EFD\u4E2D spaces \u5B57\u6BB5\u683C\u5F0F\u65E0\u6548");let i=Array.isArray(n.state.spaces)?n.state.spaces.map((u,d)=>{if(!u||typeof u!="object"||!u.id||typeof u.name!="string")throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${d+1} \u4E2A\u7A7A\u95F4\u683C\u5F0F\u9519\u8BEF`);return{...u}}):null;if(n.state.groups!==void 0&&!Array.isArray(n.state.groups))throw Error("\u5907\u4EFD\u4E2D groups \u5B57\u6BB5\u683C\u5F0F\u65E0\u6548");let s=Array.isArray(n.state.groups)?n.state.groups.map((u,d)=>{if(!u||typeof u!="object"||!u.id||typeof u.name!="string")throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${d+1} \u4E2A\u7EC4\u5408\u683C\u5F0F\u9519\u8BEF`);return{...u,itemUids:Array.isArray(u.itemUids)?[...u.itemUids]:[]}}):[];if(n.meta&&typeof n.meta=="object"){if(typeof n.meta.itemCount=="number"&&n.meta.itemCount!==e.length)throw Error(`\u5907\u4EFD\u5B8C\u6574\u6027\u6821\u9A8C\u5931\u8D25\uFF1A\u58F0\u660E ${n.meta.itemCount} \u4EF6\u7269\u54C1\uFF0C\u5B9E\u9645\u4E3A ${e.length} \u4EF6`);if(typeof n.meta.noteCount=="number"&&n.meta.noteCount!==t.length)throw Error(`\u5907\u4EFD\u5B8C\u6574\u6027\u6821\u9A8C\u5931\u8D25\uFF1A\u58F0\u660E ${n.meta.noteCount} \u6761\u5907\u5FD8\uFF0C\u5B9E\u9645\u4E3A ${t.length} \u6761`)}if(n.media!==void 0&&(typeof n.media!="object"||Array.isArray(n.media)))throw Error("\u5907\u4EFD\u4E2D media \u5B57\u6BB5\u683C\u5F0F\u65E0\u6548");let r=n.media||{},o=0,a=0;for(let[u,d]of Object.entries(r)){if(!d||typeof d!="object")throw Error(`\u5907\u4EFD\u5A92\u4F53\u7D22\u5F15 #${u} \u635F\u574F`);d.photo!==void 0&&(Vi(d.photo,`\u7269\u54C1#${u}\u539F\u56FE`),o++),d.cut!==void 0&&(Vi(d.cut,`\u7269\u54C1#${u}\u62A0\u56FE`),o++),d.extra!==void 0&&(Vi(d.extra,`\u7269\u54C1#${u}\u9644\u56FE`),o++),d.mesh!==void 0&&(Mf(d.mesh),a++)}let l=n.spaceMedia&&typeof n.spaceMedia=="object"?n.spaceMedia:{};for(let[u,d]of Object.entries(l))Vi(d,`\u7A7A\u95F4#${u}\u7167\u7247`),o++;let c=Array.isArray(n.state.categories)&&n.state.categories.length?[...new Set(n.state.categories.map(u=>String(u).trim()).filter(Boolean))]:[...Yt];return{version:n.version,exportedAt:typeof n.exportedAt=="string"?n.exportedAt:"",items:e,notes:t,spaces:i,groups:s,family:n.state.family||null,defaultShared:n.state.defaultShared===!0,reminderTime:n.state.reminderTime,tombstones:n.state.tombstones||{items:{},notes:{}},categories:c,dueThreshold:Number(n.state.dueThreshold)||30,media:r,spaceMedia:l,summary:{itemCount:e.length,noteCount:t.length,spaceCount:i?i.length:0,imageCount:o,meshCount:a,sampleNames:e.slice(0,5).map(u=>u.name)}}}function wf(n){let e;try{e=JSON.parse(n)}catch{throw Error("\u5907\u4EFD\u6587\u4EF6\u4E0D\u662F\u5408\u6CD5\u7684 JSON \u6587\u672C")}return cu(e)}function z0(n,e){let t=Math.max(n.next||1,...n.items.map(_=>Number(_.id)||0),0)+1,i=new Map,s=[],r=new Set(n.items.map(_=>_.uid||`item-${_.id}`)),o=new Set(n.notes.map(_=>_.uid||`note-${_.id}`)),a=(_,S,M)=>{let v=S;for(;_.has(v);)v+=`-copy-${M}`;return _.add(v),v};for(let _ of e.items){let S=t++;i.set(_.id,S),s.push({..._,uid:a(r,_.uid||`item-${_.id}`,S),id:S,demo:!1})}let l=new Map(e.items.map(_=>[_.id,_.uid||`item-${_.id}`])),c=new Map([...l].map(([_,S])=>[S,i.get(_)])),u=new Map(s.map(_=>[_.id,_.uid])),d=new Set(n.notes.map(_=>_.id)),h=Date.now(),f=e.notes.map(_=>{let S=_.id;return(!S||d.has(S))&&(S=h++),d.add(S),{..._,id:S,uid:a(o,_.uid||`note-${_.id}`,S),link:_.link&&i.has(_.link)?i.get(_.link):0}}),p=n.spaces||Hi(),y=new Set(p.map(_=>_.id)),g=[...p],m=[];for(let _ of e.spaces||[])if(!y.has(_.id)){let S=Gn(_,l,c);for(let M of S.pins)M.itemId&&(M.itemUid=u.get(M.itemId));g.push(S),y.add(_.id),m.push(_.id)}let x=[...new Set([...n.categories,...e.categories])],w=new Map;for(let _ of e.items){let S=i.get(_.id),M=_.uid||`item-${_.id}`,v=u.get(S);M&&v&&w.set(M,v)}let T=new Set((n.groups||[]).map(_=>_.id)),A=[...n.groups||[]];for(let _ of e.groups||[]){let S=(_.itemUids||[]).map(v=>w.get(v)).filter(Boolean);if(!S.length)continue;let M=String(_.id);for(;T.has(M);)M=`${M}-copy-${t++}`;T.add(M),A.push({..._,id:M,itemUids:S,updatedAt:_.updatedAt||new Date().toISOString()})}return{state:{...n,version:3,next:t,categories:x,spaces:g,groups:A,items:[...s,...n.items],notes:[...f,...n.notes]},idMap:i,addedSpaceIds:m}}async function Tf(n,e,t="merge"){let i=[],s=async(d,h)=>{let f=e.media[String(d)];if(f){if(f.photo){let p=Vi(f.photo,`\u7269\u54C1#${d}\u539F\u56FE`);i.push([Ae("photo",h),p]);let y=await Vn(p).catch(()=>null);y&&i.push([Ae("thumb",h),y])}f.cut&&i.push([Ae("cut",h),Vi(f.cut,`\u7269\u54C1#${d}\u62A0\u56FE`)]),f.extra&&i.push([Ae("extra",h),Vi(f.extra,`\u7269\u54C1#${d}\u9644\u56FE`)]),f.mesh&&i.push([Ae("mesh",h),Mf(f.mesh)])}};if(t==="replace"){if(e.items.length===0&&n.items.length>0)throw Error("\u62D2\u7EDD\u7528\u7A7A\u7269\u54C1\u5907\u4EFD\u8986\u76D6\u73B0\u6709\u6570\u636E\uFF0C\u8BF7\u68C0\u67E5\u5907\u4EFD\u6587\u4EF6");for(let p of e.items)await s(p.id,p.id);for(let[p,y]of Object.entries(e.spaceMedia||{}))i.push([Ae("space-photo",p),Vi(y,`\u7A7A\u95F4#${p}`)]);let h={version:3,next:e.items.reduce((p,y)=>Math.max(p,Number(y.id)||0),0)+1,tombstones:e.tombstones,family:e.family,defaultShared:e.defaultShared,reminderTime:e.reminderTime,categories:e.categories,dueThreshold:e.dueThreshold,spaces:e.spaces||Hi(),groups:e.groups||[],items:e.items,notes:e.notes};return{state:await ou(h,i,{saveRollback:!0}),importedItems:e.items.length,importedNotes:e.notes.length}}let r=await Lt(1),o=r?Ut(r):n,{state:a,idMap:l,addedSpaceIds:c}=z0(o,e);for(let[d,h]of l.entries())await s(d,h);for(let d of c){let h=e.spaceMedia?.[d];h&&i.push([Ae("space-photo",d),Vi(h,`\u7A7A\u95F4#${d}`)])}let u=Ut({...a,rev:(o.rev||1)+1});if(!await Mr(o.rev||1,u,i))throw Error("\u672C\u5730\u6570\u636E\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u5408\u5E76\u5907\u4EFD");return{state:u,importedItems:e.items.length,importedNotes:e.notes.length}}function wr(n){return String(n??"").replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n")}function qa(n){let e=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//mythings//Local Inventory//ZH","CALSCALE:GREGORIAN"],t=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z");for(let s of n.items){let r=s.status||"normal";if(r==="used"||r==="archived")continue;let o=_t(s,n.dueThreshold||30);if(!o.date)continue;let a=o.date.replace(/-/g,""),l=o.source==="pao"?"[\u5F00\u5C01\u5230\u671F]":"[\u5230\u671F]";e.push("BEGIN:VEVENT",`UID:mythings-item-${s.id}@local`,`DTSTAMP:${t}`,`DTSTART;VALUE=DATE:${a}`,`SUMMARY:${wr(`${l} ${s.name}`)}`,`LOCATION:${wr(s.loc)}`,`DESCRIPTION:${wr(`\u5206\u7C7B\uFF1A${s.cat}${o.source==="pao"?`
\u5F00\u5C01\u65E5\u671F\uFF1A${s.openedAt}\uFF08${s.paoMonths}\u4E2A\u6708\uFF09`:""}${s.memo?`
\u5907\u6CE8\uFF1A`+s.memo:""}`)}`,"END:VEVENT")}let i=new Map((n.items||[]).map(s=>[s.id,s]));for(let s of n.notes){if(s.done||!s.when)continue;let r=s.when.replace(/[-:]/g,"")+"00",o=s.link?i.get(s.link):null,a=Na(s.repeat);e.push("BEGIN:VEVENT",`UID:mythings-note-${s.id}@local`,`DTSTAMP:${t}`,`DTSTART:${r}`,...a.rrule?[`RRULE:${a.rrule}`]:[],`SUMMARY:${wr(`[\u5907\u5FD8] ${s.text}`)}`,...o?[`LOCATION:${wr(o.loc)}`]:[],`DESCRIPTION:${wr(o?`\u5173\u8054\u7269\u54C1\uFF1A${o.name}`:"mythings \u5907\u5FD8")}`,"END:VEVENT")}return e.push("END:VCALENDAR"),e.join(`\r
`)+`\r
`}function Gi(n,e){let t=document.createElement("a");t.href=URL.createObjectURL(n),t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}function Xa(){return`mythings-backup-${nt()}.json`}var Cf={};for(let[n,e]of Object.entries({\u6570\u7801:"481\u78C1\u5E26 482\u5F55\u97F3\u673A 485\u5149\u76D8\u673A 487\u624B\u673A 508\u952E\u76D8 527\u53F0\u5F0F\u7535\u8111 528\u7535\u8BDD 530\u7535\u5B50\u949F 531\u7535\u5B50\u624B\u8868 590\u638C\u4E0A\u7535\u8111 592\u786C\u76D8 598\u5BB6\u5EAD\u5F71\u9662 605\u97F3\u4E50\u64AD\u653E\u5668 613\u6E38\u620F\u624B\u67C4 620\u7B14\u8BB0\u672C\u7535\u8111 622\u955C\u5934\u76D6 632\u97F3\u7BB1 650\u9EA6\u514B\u98CE 662\u8C03\u5236\u89E3\u8C03\u5668 664\u663E\u793A\u5668 673\u9F20\u6807 681\u7B14\u8BB0\u672C\u7535\u8111 713\u590D\u5370\u673A 732\u76F8\u673A 742\u6253\u5370\u673A 745\u6295\u5F71\u4EEA 754\u6536\u97F3\u673A 759\u76F8\u673A 761\u9065\u63A7\u5668 782\u663E\u793A\u5668 826\u79D2\u8868 848\u5F55\u97F3\u673A 851\u7535\u89C6\u673A 872\u4E09\u811A\u67B6",\u7F8E\u5986:"551\u7C89\u997C 584\u53D1\u5939 585\u53D1\u80F6 589\u5439\u98CE\u673A 629\u53E3\u7EA2 631\u4E73\u6DB2 711\u9999\u6C34 838\u9632\u6652\u971C 903\u5047\u53D1",\u836F\u54C1:"419\u521B\u53EF\u8D34 648\u836F\u7BB1 720\u836F\u74F6",\u65E5\u7528:"398\u7B97\u76D8 401\u624B\u98CE\u7434 402\u5409\u4ED6 409\u65F6\u949F 411\u56F4\u88D9 412\u5783\u573E\u6876 414\u80CC\u5305 417\u6C14\u7403 418\u5706\u73E0\u7B14 422\u6760\u94C3 429\u68D2\u7403 430\u7BEE\u7403 433\u6CF3\u5E3D 434\u6BDB\u5DFE 438\u70E7\u676F 440\u5564\u9152\u74F6 441\u5564\u9152\u676F 443\u56F4\u5634 445\u6CF3\u8863 446\u6587\u4EF6\u5939 447\u671B\u8FDC\u955C 453\u4E66\u67DC 455\u74F6\u76D6 457\u9886\u7ED3 459\u5185\u8863 462\u626B\u5E1A 463\u6C34\u6876 464\u76AE\u5E26\u6263 470\u8721\u70DB 473\u5F00\u7F50\u5668 474\u5F00\u886B 477\u5DE5\u5177\u7BB1 478\u7EB8\u7BB1 486\u5927\u63D0\u7434 488\u94FE\u6761 492\u6536\u7EB3\u7BB1 493\u62BD\u5C49\u67DC 502\u6728\u5C50 503\u6447\u9152\u58F6 504\u9A6C\u514B\u676F 505\u5496\u5561\u673A 507\u5BC6\u7801\u9501 512\u5F00\u74F6\u5668 514\u9774\u5B50 515\u5E3D\u5B50 518\u5934\u76D4 519\u7BB1\u5B50 521\u7096\u9505 526\u4E66\u684C 529\u7EB8\u5C3F\u88E4 533\u62B9\u5E03 534\u6D17\u7897\u673A 539\u5730\u57AB 543\u54D1\u94C3 544\u7096\u9505 545\u7535\u98CE\u6247 546\u7535\u5409\u4ED6 549\u4FE1\u5C01 550\u5496\u5561\u673A 558\u957F\u7B1B 559\u6298\u53E0\u6905 563\u94A2\u7B14 567\u5E73\u5E95\u9505 572\u9AD8\u811A\u676F 574\u9AD8\u5C14\u592B\u7403 579\u94A2\u7434 587\u9524\u5B50 588\u6D17\u8863\u7BEE 591\u624B\u5E15 593\u53E3\u7434 600\u6302\u94A9 604\u6C99\u6F0F 606\u71A8\u6597 608\u725B\u4ED4\u88E4 610T\u6064 611\u62FC\u56FE 615\u62A4\u819D 618\u6C64\u52FA 619\u706F\u7F69 630\u4FBF\u978B 633\u653E\u5927\u955C 635\u6307\u5357\u9488 638\u8FDE\u88E4\u889C 643\u9762\u5177 647\u91CF\u676F 651\u5FAE\u6CE2\u7089 655\u77ED\u88D9 658\u624B\u5957 659\u6405\u62CC\u7897 671\u5C71\u5730\u8F66 672\u5E10\u7BF7 679\u9879\u94FE 695\u6302\u9501 696\u753B\u7B14 697\u7761\u8863 700\u7EB8\u5DFE 709\u7B14\u888B 710\u5377\u7B14\u5200 719\u5B58\u94B1\u7F50 721\u6795\u5934 722\u4E52\u4E53\u7403 725\u6C34\u58F6 728\u5851\u6599\u888B 735\u96E8\u8863 737\u996E\u6599\u74F6 738\u82B1\u76C6 740\u7535\u94BB 748\u624B\u63D0\u5305 750\u88AB\u5B50 752\u7403\u62CD 760\u51B0\u7BB1 767\u6A61\u76AE 768\u6A44\u6984\u7403 769\u5C3A\u5B50 770\u8FD0\u52A8\u978B 771\u4FDD\u9669\u7BB1 772\u522B\u9488 774\u51C9\u978B 778\u79E4 783\u87BA\u4E1D 784\u87BA\u4E1D\u5200 786\u7F1D\u7EAB\u673A 790\u8D2D\u7269\u7BEE 793\u6D74\u5E3D 797\u7761\u888B 804\u6D17\u624B\u6DB2\u74F6 805\u8DB3\u7403 806\u889C\u5B50 809\u6C64\u7897 811\u53D6\u6696\u5668 813\u9505\u94F2 824\u56F4\u5DFE 828\u6EE4\u7F51 831\u6C99\u53D1 834\u897F\u88C5 836\u592A\u9633\u955C 837\u592A\u9633\u955C 840\u62D6\u628A 841\u536B\u8863 842\u6CF3\u8863 846\u53F0\u706F 849\u8336\u58F6 850\u6BDB\u7ED2\u718A 852\u7F51\u7403 859\u70E4\u9762\u5305\u673A 868\u6258\u76D8 869\u98CE\u8863 879\u96E8\u4F1E 882\u5438\u5C18\u5668 883\u82B1\u74F6 889\u5C0F\u63D0\u7434 890\u6392\u7403 892\u6302\u949F 893\u94B1\u5305 897\u6D17\u8863\u673A 898\u6C34\u74F6 899\u6C34\u58F6 902\u54E8\u5B50 906\u9886\u5E26 907\u9152\u74F6 909\u7092\u9505 910\u6728\u52FA 917\u6F2B\u753B\u4E66 921\u4E66\u7C4D 923\u76D8\u5B50 968\u676F\u5B50 999\u536B\u751F\u7EB8",\u5176\u4ED6:"928\u51B0\u6DC7\u6DCB 930\u9762\u5305 937\u897F\u5170\u82B1 938\u83DC\u82B1 943\u9EC4\u74DC 945\u751C\u6912 947\u8611\u83C7 948\u82F9\u679C 949\u8349\u8393 950\u6A59\u5B50 951\u67E0\u6AAC 953\u83E0\u841D 954\u9999\u8549 957\u77F3\u69B4 963\u62AB\u8428 966\u7EA2\u9152 967\u5496\u5561 987\u7389\u7C73"}))for(let t of e.split(" "))Cf[parseInt(t,10)]={category:n,name:t.replace(/^\d+/,"")};var Af={453:"\u4E66\u67DC",492:"\u6536\u7EB3\u7BB1",493:"\u62BD\u5C49\u67DC",495:"\u9910\u5177\u67DC",526:"\u4E66\u684C",532:"\u9910\u684C",553:"\u6587\u4EF6\u67DC",564:"\u5367\u5BA4",648:"\u836F\u7BB1",760:"\u51B0\u7BB1",831:"\u5BA2\u5385\u6C99\u53D1",885:"\u8863\u5E3D\u95F4",894:"\u8863\u67DC"},Ya=null,Mn=null,H0=0;function $0(){return Ya||(Ya=new Promise((n,e)=>{if(window.mythingsWorker){n(window.mythingsWorker);return}let t=document.createElement("script");t.src="ai/offline.js",t.onload=()=>n(window.mythingsWorker),t.onerror=()=>{Ya=null,e(Error("\u6A21\u578B\u6587\u4EF6\u4E0D\u53EF\u7528"))},document.head.append(t)})),Ya}function To(n,e=n){let t=document.createElement("canvas");return t.width=n,t.height=e,t.getContext("2d",{willReadFrequently:!0})}function ja(n,e,t){let i=To(e),s=n.naturalWidth||n.width,r=n.naturalHeight||n.height,o=e/Math.max(s,r)*(t?1.12:1),a=t?s*o:e,l=t?r*o:e;i.fillStyle="white",i.fillRect(0,0,e,e),i.drawImage(n,(e-a)/2,(e-l)/2,a,l);let c=i.getImageData(0,0,e,e).data,u=e*e,d=new Float32Array(u*3);for(let h=0;h<3;h++){let f=[.485,.456,.406][h],p=[.229,.224,.225][h];for(let y=0;y<u;y++)d[y+h*u]=(c[y*4+h]/255-f)/p}return d}function Ef(n,e){let t=n.naturalWidth||n.width,i=n.naturalHeight||n.height,s=To(t,i);if(s.drawImage(n,0,0),e){let h=To(320),f=h.createImageData(320,320);for(let p=0;p<e.length;p++)f.data[p*4+3]=255*((e[p]-.08)/.84);h.putImageData(f,0,0),s.globalCompositeOperation="destination-in",s.drawImage(h.canvas,0,0,t,i)}let r=s.getImageData(0,0,t,i).data,o=t,a=i,l=0,c=0,u=0;for(let h=0;h<i;h++)for(let f=0;f<t;f++)r[(h*t+f)*4+3]>100&&(o=Math.min(o,f),a=Math.min(a,h),l=Math.max(l,f),c=Math.max(c,h),u++);if(u<t*i*.012||u>t*i*.98)return"";let d=To(l-o+1,c-a+1);return d.drawImage(s.canvas,-o,-a),d.canvas}async function Tr(n,e,t){let i=++H0,s=To(32);s.drawImage(n,0,0,32,32);let r=s.getImageData(0,0,32,32).data,o=0;for(let d=3;d<r.length;d+=4)r[d]<32&&o++;let a=o>80,c=a?(()=>{let d=Ef(n);return d&&e(d.toDataURL("image/webp",.94)),d||n})():n,u=await $0();if(!t?.aborted){if(!Mn){let d=URL.createObjectURL(u);Mn=new Worker(d),URL.revokeObjectURL(d)}return new Promise((d,h)=>{let f=()=>{Mn?.terminate(),Mn=null},p=()=>g(),y=setTimeout(()=>{f(),g(null,Error("\u5904\u7406\u8D85\u65F6"))},45e3);function g(x,w){clearTimeout(y),t?.removeEventListener("abort",p),Mn&&Mn._activeId===i&&(Mn.onmessage=null,Mn.onerror=null),w?h(w):d(x)}if(t?.aborted){g();return}t?.addEventListener("abort",p,{once:!0}),Mn._activeId=i,Mn.onerror=x=>{f(),g(null,Error(x.message||"Worker error"))};let m=[];Mn.onmessage=({data:x})=>{if(x.id===i){if(x.error){f(),g(null,Error(x.error));return}if(x.mask){let w=Ef(n,x.mask);e(w?w.toDataURL("image/webp",.94):""),Mn.postMessage({id:i,cls:ja(w||n,224,!0)});return}if(x.scene){let[w,T]=x.ranked[0],A=T>=.55&&Af[w]!==m[0]?.name?Af[w]:"";g({items:m,location:A});return}for(let[w,T]of x.ranked){let A=Cf[w];A&&T>=.38&&T>=x.ranked[0][1]*.6&&!m.some(_=>_.name===A.name)&&m.push({...A,score:T})}a?g({items:m}):Mn.postMessage({id:i,scene:!0,cls:ja(n,224,!1)})}},Mn.postMessage(a?{id:i,cls:ja(c,224,!0)}:{id:i,seg:ja(n,320,!1)})})}}async function Za(n){let e=await createImageBitmap(n),t=document.createElement("canvas");try{let r=Math.min(1,1400/Math.max(e.width,e.height));t.width=Math.max(1,Math.round(e.width*r)),t.height=Math.max(1,Math.round(e.height*r)),t.getContext("2d").drawImage(e,0,0,t.width,t.height)}finally{e.close()}let[i,s]=await Promise.all([vi(t,"image/webp",.9),Vn(t,420,.85)]);if(!i)throw Error("\u7167\u7247\u538B\u7F29\u5931\u8D25");return{canvas:t,photo:i,thumb:s}}function Ka(n,e){let t=n.querySelector("input[type=file]"),i=n.querySelector(".captureZone");return t.onchange=()=>{let s=t.files?.[0];t.value="",s&&e(s)},n.onpaste=s=>{let r=[...s.clipboardData.files].find(o=>o.type.startsWith("image/"));r&&(s.preventDefault(),e(r))},n.ondragover=s=>{s.dataTransfer.types.includes("Files")&&(s.preventDefault(),i.classList.add("dragOver"))},n.ondragleave=s=>{n.contains(s.relatedTarget)||i.classList.remove("dragOver")},n.ondrop=s=>{s.preventDefault(),i.classList.remove("dragOver");let r=[...s.dataTransfer.files].find(o=>o.type.startsWith("image/"));r&&e(r)},(s=!1)=>{s?t.setAttribute("capture","environment"):t.removeAttribute("capture"),t.click()}}var V0={camera:"M4 6.5h3l1.5-2.7h7L17 6.5h3a2 2 0 0 1 2 2v9.7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2Z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",photos:"M9 3h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM3 7v12a2 2 0 0 0 2 2h12M7 14l4-4 3 3 3-3 4 4M16.5 7h.1",cube:"M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5",cart:"M2 3h2.6L7 15h11.5l2.8-9H5.5M10 20a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 1 1 2.4 0Zm9 0a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 1 1 2.4 0Z",chart:"M5 20V10m7 10V4m7 16v-7",mic:"M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 10v1a7 7 0 0 0 14 0v-1m-7 8v4m-3 0h6",sun:"M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19",moon:"M21 13.5A9 9 0 0 1 10.5 3 9 9 0 1 0 21 13.5Z",right:"m9 5 7 7-7 7",refresh:"M3 11a9 9 0 0 1 15-6l2.5 2.5M21 3v5h-5m5 5a9 9 0 0 1-15 6l-2.5-2.5M3 21v-5h5",compass:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-5-5-3 7-7 3 3-7Z",sparkle:"M10 4c1.1 5.6 2.9 7.9 8 9-5.1 1.1-6.9 3.4-8 9-1.1-5.6-2.9-7.9-8-9 5.1-1.1 6.9-3.4 8-9Zm8-3v6m-3-3h6"};function at(n){return`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${V0[n]}"/></svg>`}function lu(n,e=6){let t=new Set,i=[];for(let s of n.items||[]){let r=String(s.loc||"").trim();if(r&&!t.has(r)&&(t.add(r),i.push({loc:r,spaceId:s.spaceId||""}),i.length>=e))break}return i}function Rf(n){let{modal:e,getState:t,openModal:i,onCommitMutate:s,onSwitchFullEdit:r,toast:o}=n,a=t(),l=a.categories||Yt,c=lu(a,6),u=a.spaces||[],d=!1,h={},f=null,p=null,y=null,g="",m="",x=!0,w="prism",T=matchMedia("(pointer: coarse)").matches,A=l.includes("\u5176\u4ED6")?"\u5176\u4ED6":l[0],_=new Set,S=c[0]?.spaceId||"",M=null,v=[],b=oe=>{let Re=URL.createObjectURL(oe);return v.push(Re),Re};i("\u5FEB\u901F\u8BB0\u5F55",`<form id="quickAddForm" class="quickForm">
      <input type="file" accept="image/*" hidden>
      <div class="captureZone quickCapture">
        <button type="button" class="quickPhotoBox" id="quickPhotoBtn" aria-label="\u9009\u62E9\u6216\u66F4\u6362\u7269\u54C1\u7167\u7247">
          <img id="quickPhotoImg" alt="\u7269\u54C1\u9884\u89C8" hidden>
          <span id="quickPhotoPlaceholder">
            <span class="quickCamIcon">${at(T?"photos":"camera")}</span>
            <b>${T?"\u4ECE\u76F8\u518C\u9009\u62E9":"\u70B9\u51FB\u9009\u62E9\u6216\u62D6\u5165\u7167\u7247"}</b>
            <small>${T?"\u81EA\u52A8\u8BC6\u522B\u540D\u79F0\u3001\u5206\u7C7B\u4E0E\u65E5\u671F":"\u4E5F\u53EF\u7C98\u8D34\u56FE\u7247\uFF0C\u81EA\u52A8\u8BC6\u522B\u540D\u79F0\u3001\u5206\u7C7B\u4E0E\u65E5\u671F"}</small>
          </span>
        </button>
        <button type="button" id="quickRemove" aria-label="\u79FB\u9664\u7167\u7247" hidden>\xD7</button>
        ${T?`<button type="button" id="quickSnap" class="primary">${at("camera")}\u62CD\u7167\u8BC6\u522B</button>`:""}
      </div>
      <div id="quickCutSwitch" class="quickCutSwitch" hidden>
        <button type="button" class="soft slim on" data-quick-cut="1">2.5D \u60AC\u6D6E\u62A0\u56FE</button>
        <button type="button" class="soft slim" data-quick-cut="0">\u539F\u56FE\u76F4\u51FA\u5361</button>
      </div>
      <div id="quickAiHint" class="scanHelp" role="status"></div>
      <div class="quickFinishRow" role="radiogroup" aria-label="\u9009\u62E9\u5361\u9762\u6750\u8D28">
        ${ms.map((oe,Re)=>`<label class="quickFinishChip ${oe}"><input type="radio" name="quickFinish" value="${oe}" ${oe===w?"checked":""}><span>${gs[Re]}</span></label>`).join("")}
      </div>
      <div class="quickFields">
        <label>\u7269\u54C1\u540D\u79F0
          <input name="item" id="quickItemName" required maxlength="60" placeholder="\u4F8B\u5982 \u84DD\u7259\u8033\u673A">
        </label>
        <label>\u5206\u7C7B
          <select name="cat">${l.map(oe=>`<option ${oe===A?"selected":""}>${B(oe)}</option>`).join("")}</select>
        </label>
      </div>
      <label>\u5B58\u653E\u4F4D\u7F6E
        <input name="loc" id="quickItemLoc" required maxlength="100" placeholder="\u4F8B\u5982 \u5367\u5BA4 \xB7 \u5E8A\u5934\u67DC" value="${B(c[0]?.loc||"")}">
      </label>

      ${c.length?`<div class="quickRecent">
              <div class="quickChips" aria-label="\u6700\u8FD1\u4F7F\u7528\u7684\u4F4D\u7F6E">
                ${c.map(oe=>`<button type="button" class="promptChip" data-quick-loc="${B(oe.loc)}" data-quick-space="${B(oe.spaceId)}">${B(oe.loc)}</button>`).join("")}
              </div>
            </div>`:""}

      <details id="quickDates">
        <summary>\u8D2D\u4E70\u4E0E\u5230\u671F\u65E5\u671F\uFF08\u9009\u586B\uFF09</summary>
        <div class="row"><label>\u8D2D\u4E70\u65E5\u671F<input type="date" name="buy"></label>
          <label>\u5230\u671F\u65E5\u671F<input type="date" name="end"></label></div>
        <button type="button" class="soft slim" id="ignoreDates">\u6E05\u7A7A\u65E5\u671F</button>
      </details>
      <label class="inlineCheck"><input name="shareNew" type="checkbox" ${a.defaultShared?"checked":""}>\u52A0\u5165\u5BB6\u5EAD\u5171\u4EAB</label>
      <div class="row between captureFooter">
        <button type="button" class="soft slim" id="quickMoreBtn">\u66F4\u591A\u4FE1\u606F ${at("right")}</button>
        <button type="submit" class="primary" id="quickSaveBtn" style="flex:1">${at("sparkle")}\u6536\u5165\u5361\u518C</button>
      </div>
    </form>`);let E=e.querySelector("#quickAddForm"),R=e.querySelector("#quickItemName"),L=e.querySelector("#quickItemLoc"),z=e.querySelector("#quickAiHint"),D=e.querySelector("#quickPhotoImg"),N=e.querySelector("#quickPhotoPlaceholder"),k=e.querySelector("#quickDates"),H=e.querySelector("#quickMoreBtn"),q=e.querySelector("#quickSaveBtn"),W=e.querySelector("#quickRemove"),le=e.querySelector("#quickCutSwitch"),we=E.elements.namedItem("cat"),ke=k.querySelector("summary"),J=()=>{let oe=!!(m&&x);D.src=oe?m:g,D.classList.toggle("cutPreview",oe),le.hidden=!m,le.querySelectorAll("[data-quick-cut]").forEach(Re=>{Re.classList.toggle("on",Re.dataset.quickCut==="1"===oe)})};le.querySelectorAll("[data-quick-cut]").forEach(oe=>{oe.onclick=()=>{x=oe.dataset.quickCut==="1",J()}}),E.querySelectorAll("[name=quickFinish]").forEach(oe=>{oe.onchange=()=>{w=oe.value}});let ie=()=>{e.querySelectorAll("[data-quick-loc]").forEach(oe=>oe.setAttribute("aria-pressed",String(oe.dataset.quickLoc===L.value)))},F=()=>{h={};for(let oe of[R,L,we,E.buy,E.end])_.has(oe.name)||(oe.classList.contains("autofilled")&&(oe.value=oe===we?A:""),oe.classList.remove("autofilled"));ke.textContent="\u8D2D\u4E70\u4E0E\u5230\u671F\u65E5\u671F\uFF08\u9009\u586B\uFF09",ie()},j=(oe,Re)=>{!Re||_.has(oe.name)||(oe.value=Re,oe.value&&oe.classList.add("autofilled"))};e.querySelector("#ignoreDates").onclick=()=>{for(let oe of[E.buy,E.end])oe.value="",oe.dispatchEvent(new Event("input"));ke.textContent="\u8D2D\u4E70\u4E0E\u5230\u671F\u65E5\u671F\uFF08\u9009\u586B\uFF09"};for(let oe of[R,L,we,E.buy,E.end])oe.oninput=oe.onchange=()=>{_.add(oe.name),oe.classList.remove("autofilled"),oe===L&&ie()};ie();let re=()=>{let oe=L.value.trim();return S&&wt(u,S)===oe?S:u.find(Re=>wt(u,Re.id)===oe)?.id||""},xe=()=>{M?.abort();for(let oe of v)URL.revokeObjectURL(oe);v.length=0};e.onclose=xe,e.querySelectorAll("[data-quick-loc]").forEach(oe=>{oe.onclick=()=>{L.value=oe.dataset.quickLoc,L.dispatchEvent(new Event("input")),S=oe.dataset.quickSpace||""}});let ye=Ka(E,async oe=>{M?.abort(),M=new AbortController;let Re=M.signal;H.disabled=q.disabled=!0,d=!0,E.setAttribute("aria-busy","true"),z.textContent="\u6B63\u5728\u8BFB\u53D6\u7167\u7247\u2026";try{let{canvas:U,photo:qe,thumb:Ne}=await Za(oe);if(Re.aborted)return;for(let ve of v.splice(0))URL.revokeObjectURL(ve);f=qe,p=Ne,F(),W.hidden=!1,z.textContent="\u6B63\u5728\u8BC6\u522B\u7269\u54C1\u4E0E\u65E5\u671F\uFF0C\u53EF\u4EE5\u5148\u586B\u5199\u5176\u4ED6\u4FE1\u606F\u2026",H.disabled=q.disabled=!1,y=null,m="",x=!0,g=b(f),D.src=g,D.hidden=!1,N.hidden=!0,le.hidden=!0;let ne=t(),fe=ne.privacyMode==="cloud"&&ne.aiConfig?.mode==="cloud"&&!!ne.aiConfig?.apiKey,He=br(U,Re),K=Tr(U,ve=>{if(Re.aborted||!ve)return;let Ce=Zt(ve);Ce&&(y=Ce,m=b(Ce),J())},Re),pe=fe?Oa(U,ne.aiConfig,l,Re):Promise.resolve(null),[Fe,Ze,P]=await Promise.allSettled([K,He,pe]);if(Re.aborted)return;let C=Fe.status==="fulfilled"?Fe.value?.items?.[0]:null,Y=Ze.status==="fulfilled"?Ze.value||{}:{},te=P.status==="fulfilled"&&P.value?P.value:{};h={memo:te.memo||"",paoMonths:te.paoMonths||0},j(E.buy,te.buy||Y.buy),j(E.end,te.end||Y.end),(E.buy.value||E.end.value)&&(k.open=!0,ke.textContent="\u8BF7\u6838\u5BF9\u65E5\u671F\uFF08\u9009\u586B\uFF09");let $=te.item||Y.item||C?.name||"",O=te.cat||Y.cat||C?.category||"",me=te.loc||Y.loc||(Fe.status==="fulfilled"?Fe.value?.location:"");j(R,$),l.includes(O)&&j(we,O),j(L,me),ie();let ae=E.querySelectorAll(".autofilled").length;z.textContent=ae?`\u5DF2\u81EA\u52A8\u586B\u5199 ${ae} \u9879\uFF0C\u8BF7\u6838\u5BF9`:"\u7167\u7247\u5DF2\u5C31\u7EEA\uFF0C\u8BF7\u6838\u5BF9\u7269\u54C1\u4FE1\u606F"}catch{Re.aborted||(z.textContent="\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u7167\u7247\uFF0C\u8BF7\u6362\u7528 JPG / PNG")}finally{Re.aborted||(H.disabled=q.disabled=!1,d=!1,E.removeAttribute("aria-busy"))}});e.querySelector("#quickPhotoBtn").onclick=()=>ye(),T&&(e.querySelector("#quickSnap").onclick=()=>ye(!0)),W.onclick=()=>{xe(),f=y=p=null,g=m="",le.hidden=!0,D.removeAttribute("src"),D.hidden=W.hidden=!0,N.hidden=!1,E.removeAttribute("aria-busy"),d=H.disabled=q.disabled=!1,z.textContent="",F()},e.querySelector("#quickMoreBtn").onclick=()=>{let oe={name:R.value.trim(),loc:L.value.trim(),cat:we.value,finish:w,spaceId:re(),...h,buy:E.buy.value,end:E.end.value,shared:E.shareNew.checked,draftMedia:{photoBlob:f,thumbBlob:p,cutBlob:y,recognizing:d,manual:[..._]},useCut:!!(y&&x)};xe(),r(oe)},E.onsubmit=async oe=>{oe.preventDefault();let Re=R.value.trim(),U=L.value.trim();if(!Re||!U){o("\u8BF7\u586B\u5199\u7269\u54C1\u540D\u79F0\u548C\u5B58\u653E\u4F4D\u7F6E");return}if(q.disabled)return;if(E.buy.value&&E.end.value&&E.buy.value>E.end.value){k.open=!0,E.end.focus(),o("\u5230\u671F\u65E5\u671F\u4E0D\u80FD\u65E9\u4E8E\u8D2D\u4E70\u65E5\u671F");return}q.disabled=!0,M?.abort();let qe=t(),Ne=re(),ne=!!f,fe=!!y,He={createdAt:new Date().toISOString(),uid:`item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,updatedAt:new Date().toISOString(),owner:qe.family?.activeMember||"\u6211",shared:E.shareNew.checked,k:0,name:Re,loc:U,spaceId:Ne,status:"normal",lentTo:"",returnBy:"",locHistory:[],finish:w,cat:we.value,buy:E.buy.value,end:E.end.value,opened:!1,openedAt:"",paoMonths:h.paoMonths||0,remindDays:0,qty:1,unit:"",minQty:0,price:"",memo:h.memo||"",fav:!1,hasPhoto:ne,hasCut:fe,hasExtra:!1,useCut:!!(fe&&x),photoRev:ne?1:0,demo:!1},K=ne?{photo:f,thumb:p,cut:y||null}:null;await s(Fe=>{let Ze=Fe.next;return K&&(K.id=Ze),{...Fe,next:Ze+1,items:[{...He,id:Ze},...Fe.items]}},`\u2726 \u300C${Re}\u300D\u5DF2\u6536\u5165\u5361\u518C`,{added:!0,mediaChanges:K})||(q.disabled=!1)},T||R.focus({preventScroll:!0})}function If(n){let{modal:e,getState:t,openModal:i,onStateUpdated:s,toast:r}=n,o=t(),a=o.spaces||[],l=o.categories||Yt,c=lu(o,5),u=[],d=new AbortController,h=!1,f=!1,p=!0;i("\u{1F4F7} \u8FDE\u7EED\u62CD\u7167\u6279\u91CF\u5165\u5E93",`<div class="batchCapture">
      <p class="scanHelp">\u6574\u7406\u623F\u95F4\u65F6\uFF0C\u5148\u9009\u5B9A\u4E00\u4E2A\u5B58\u653E\u4F4D\u7F6E\uFF0C\u7136\u540E\u8FDE\u7EED\u62CD\u6444\u6216\u4E00\u6B21\u9009\u4E2D\u591A\u5F20\u7269\u54C1\u7167\u7247\uFF0C\u540E\u53F0\u9010\u5F20\u8BC6\u522B\uFF0C\u6700\u540E\u4E00\u952E\u751F\u6210\u591A\u5F20\u6536\u85CF\u5361\u3002</p>
      <div class="row wrapRow">
        <label>\u5F52\u5C5E\u7A7A\u95F4\uFF08\u9009\u586B\uFF09
          <select id="bcSpace">
            <option value="">\u4E0D\u7ED1\u5B9A\u7A7A\u95F4\u6811</option>
            ${a.map(M=>`<option value="${B(M.id)}">${B(M.icon)} ${B(wt(a,M.id))}</option>`).join("")}
          </select>
        </label>
        <label>\u7EDF\u4E00\u5B58\u653E\u4F4D\u7F6E
          <input id="bcLoc" required maxlength="100" placeholder="\u4F8B\u5982 \u5367\u5BA4 \xB7 \u5E8A\u5934\u67DC" value="${B(c[0]?.loc||"")}">
        </label>
      </div>
      <div class="row wrapRow" style="align-items:center">
        <button type="button" class="primary slim" id="bcAddPhotos">\u{1F4F7} \u8FDE\u7EED\u6DFB\u52A0/\u62CD\u6444\u7167\u7247</button>
        <label class="inlineCheck" style="margin:0"><input type="checkbox" id="bcAiToggle" checked> \u540E\u53F0 AI \u8BC6\u522B\u540D\u79F0\u548C\u65E5\u671F</label>
      </div>
      <label class="inlineCheck"><input type="checkbox" id="bcShare" ${o.defaultShared?"checked":""}>\u672C\u6279\u7269\u54C1\u52A0\u5165\u5BB6\u5EAD\u5171\u4EAB</label>
      <div id="bcList" class="bcList">
        <p class="hint">\u5C1A\u672A\u6DFB\u52A0\u7167\u7247\uFF0C\u70B9\u51FB\u4E0A\u65B9\u6309\u94AE\u53EF\u4E00\u6B21\u591A\u9009\u6216\u8FDE\u7EED\u62CD\u6444\u591A\u4EF6\u7269\u54C1\u3002</p>
      </div>
      <div class="row between" style="margin-top:14px">
        <span id="bcCount" class="scanHelp" style="margin:0">\u5F85\u5165\u5E93 0 \u4EF6</span>
        <button type="button" class="primary" id="bcCommit" disabled>\u2726 \u6279\u91CF\u751F\u6210\u6536\u85CF\u5361</button>
      </div>
    </div>`);let y=e.querySelector("#bcSpace"),g=e.querySelector("#bcLoc"),m=e.querySelector("#bcList"),x=e.querySelector("#bcCount"),w=e.querySelector("#bcCommit");y.onchange=()=>{if(y.value){let M=wt(a,y.value);M&&(g.value=M)}},e.querySelector("#bcAiToggle").onchange=M=>{if(p=M.target.checked,p){for(let v of u)v.aiSkipped&&!v.aiDone&&(v.aiSkipped=!1,v.aiStatus="\u6392\u961F\u8BC6\u522B",A(v));S()}},e.onclose=()=>{d.abort();for(let M of u)URL.revokeObjectURL(M.previewUrl);u.length=0};function T(){if(x.textContent=`\u5F85\u5165\u5E93 ${u.length} \u4EF6`,w.disabled=f||u.length===0,w.textContent=u.length?`\u2726 \u6279\u91CF\u751F\u6210 ${u.length} \u5F20\u6536\u85CF\u5361`:"\u2726 \u6279\u91CF\u751F\u6210\u6536\u85CF\u5361",!u.length){m.innerHTML='<p class="hint">\u5C1A\u672A\u6DFB\u52A0\u7167\u7247\uFF0C\u70B9\u51FB\u4E0A\u65B9\u6309\u94AE\u53EF\u4E00\u6B21\u591A\u9009\u6216\u8FDE\u7EED\u62CD\u6444\u591A\u4EF6\u7269\u54C1\u3002</p>';return}m.innerHTML=u.map((M,v)=>`<div class="bcRow" data-bc-idx="${v}" data-bc-key="${B(M.key)}">
          <img src="${M.previewUrl}" alt="">
          <div class="bcFields">
            <input class="bcName" value="${B(M.name)}" maxlength="60" placeholder="\u7269\u54C1\u540D\u79F0">
            <div class="row" style="margin:4px 0 0">
              <select class="bcCat">
                ${l.map(b=>`<option ${M.cat===b?"selected":""}>${B(b)}</option>`).join("")}
              </select>
              <small class="bcStatus">${B(M.aiStatus)}</small>
            </div>
            <details class="bcDates" ${M.buy||M.end?"open":""}>
              <summary>\u65E5\u671F\u9009\u586B\uFF0C\u8BC6\u522B\u7ED3\u679C\u8BF7\u6838\u5BF9</summary>
              <label>\u8D2D\u4E70\u65E5\u671F<input type="date" class="bcBuy" value="${B(M.buy||"")}"></label>
              <label>\u5230\u671F\u65E5\u671F<input type="date" class="bcEnd" value="${B(M.end||"")}"></label>
              <button type="button" class="bcClear soft slim">\u6E05\u7A7A\u65E5\u671F</button>
            </details>
          </div>
          <button type="button" class="tagDel bcRemove" aria-label="\u79FB\u9664">\xD7</button>
        </div>`).join(""),m.querySelectorAll(".bcRow").forEach(M=>{let v=Number(M.dataset.bcIdx);M.querySelector(".bcName").oninput=E=>{u[v].name=E.target.value,u[v].manualName=!0},M.querySelector(".bcCat").onchange=E=>{u[v].cat=E.target.value,u[v].manualCat=!0};let b=u[v];for(let E of["buy","end"])M.querySelector(E==="buy"?".bcBuy":".bcEnd").oninput=R=>{b[E]=R.target.value,b[E+"Manual"]=!0};M.querySelector(".bcClear").onclick=()=>{b.buy=b.end="",b.buyManual=b.endManual=!0,M.querySelector(".bcBuy").value=M.querySelector(".bcEnd").value=""},M.querySelector(".bcRemove").onclick=()=>{URL.revokeObjectURL(u[v].previewUrl),u.splice(v,1),T()}})}function A(M){let v=m.querySelectorAll(".bcRow"),b=null;for(let H of v)if(H.dataset.bcKey===M.key){b=H;break}if(!b)return;let E=b.querySelector("img");E&&E.src!==M.previewUrl&&(E.src=M.previewUrl);let R=b.querySelector(".bcStatus");R&&(R.textContent=M.aiStatus);let L=b.querySelector(".bcName");L&&!M.manualName&&document.activeElement!==L&&(L.value=M.name);let z=b.querySelector(".bcCat");z&&!M.manualCat&&document.activeElement!==z&&(z.value=M.cat);let D=b.querySelector(".bcBuy");D&&!M.buyManual&&document.activeElement!==D&&(D.value=M.buy||"");let N=b.querySelector(".bcEnd");N&&!M.endManual&&document.activeElement!==N&&(N.value=M.end||"");let k=b.querySelector(".bcDates");k&&(M.buy||M.end)&&(k.open=!0)}async function _(M){if(M.canvas)return M.canvas;if(!M.photoBlob)return null;let v=await createImageBitmap(M.photoBlob),b=document.createElement("canvas");return b.width=v.width,b.height=v.height,b.getContext("2d").drawImage(v,0,0),v.close(),b}async function S(){if(!(h||!p)){h=!0;try{for(;p&&!d.signal.aborted;){let M=u.find(N=>!N.aiDone&&!N.aiSkipped);if(!M)break;M.aiStatus="\u8BC6\u522B\u4E2D\u2026",A(M);let v=null;try{v=await _(M)}catch{v=null}if(!v||d.signal.aborted){M.aiDone=!0,M.aiStatus="\u5F85\u6838\u5BF9",A(M);continue}let[b,E]=await Promise.allSettled([Tr(v,N=>{if(!N||d.signal.aborted||!u.includes(M))return;let k=Zt(N);k&&(M.cutBlob=k,URL.revokeObjectURL(M.previewUrl),M.previewUrl=URL.createObjectURL(k),A(M))},d.signal),br(v,d.signal)]);if(d.signal.aborted)break;let R=b.status==="fulfilled"?b.value?.items?.[0]:null,L=E.status==="fulfilled"?E.value||{}:{},z=L.item||R?.name||"",D=L.cat||R?.category||"";z&&!M.manualName&&(M.name=z),D&&l.includes(D)&&!M.manualCat&&(M.cat=D),M.buyManual||(M.buy=L.buy||""),M.endManual||(M.end=L.end||""),M.canvas=null,M.aiDone=!0,M.aiStatus=z?"AI \u2713":"\u5F85\u6838\u5BF9",A(M)}}finally{h=!1}}}e.querySelector("#bcAddPhotos").onclick=()=>{let M=document.createElement("input");M.type="file",M.accept="image/*",M.multiple=!0,M.onchange=async()=>{if(M.files?.length){f=!0,w.disabled=!0,e.querySelector("#bcAddPhotos").disabled=!0;for(let v of M.files){if(d.signal.aborted)return;try{let b=await createImageBitmap(v),E=document.createElement("canvas"),R=Math.min(1,1400/Math.max(b.width,b.height));E.width=Math.max(1,Math.round(b.width*R)),E.height=Math.max(1,Math.round(b.height*R)),E.getContext("2d").drawImage(b,0,0,E.width,E.height),b.close();let L=await vi(E,"image/webp",.88),z=await Vn(E,420,.84),D=v.name.replace(/\.[^.]+$/,"").slice(0,30)||`\u7269\u54C1 ${u.length+1}`;if(d.signal.aborted)return;u.push({key:`${Date.now()}-${Math.random()}`,photoBlob:L,thumbBlob:z,cutBlob:null,canvas:p?E:null,previewUrl:URL.createObjectURL(z||L),name:D,cat:l[0]||"\u5176\u4ED6",aiStatus:p?"\u6392\u961F\u8BC6\u522B":"\u5DF2\u5C31\u7EEA",aiDone:!1,aiSkipped:!p})}catch{r(`\u8DF3\u8FC7\u65E0\u6CD5\u8BFB\u53D6\u7684\u56FE\u7247\uFF1A${v.name}`)}}f=!1,!d.signal.aborted&&(e.querySelector("#bcAddPhotos").disabled=!1,T(),S())}},M.click()},w.onclick=async()=>{let M=g.value.trim();if(!M){r("\u8BF7\u5148\u586B\u5199\u7EDF\u4E00\u5B58\u653E\u4F4D\u7F6E"),g.focus();return}if(f||!u.length)return;let v=u.findIndex(E=>E.buy&&E.end&&E.buy>E.end);if(v!==-1){let E=m.querySelectorAll(".bcRow")[v];E.querySelector("details").open=!0,E.querySelector(".bcEnd").focus(),r(`\u7B2C ${v+1} \u4EF6\u7269\u54C1\u7684\u5230\u671F\u65E5\u671F\u65E9\u4E8E\u8D2D\u4E70\u65E5\u671F`);return}if(p&&u.some(E=>!E.aiDone&&!E.aiSkipped)&&!confirm("\u8FD8\u6709\u7167\u7247\u6B63\u5728\u8BC6\u522B\u3002\u76F4\u63A5\u4FDD\u5B58\u5C06\u8DF3\u8FC7\u672A\u5B8C\u6210\u7684\u8BC6\u522B\uFF0C\u7EE7\u7EED\u5417\uFF1F"))return;let b=e.querySelector("#bcShare").checked;d.abort(),w.disabled=!0,w.textContent="\u6B63\u5728\u6279\u91CF\u5199\u5165\u2026";try{let E=await dn(),R=new Date().toISOString(),L=y.value||"",z=await new Promise((N,k)=>{let H=E.transaction("data","readwrite"),q=H.objectStore("data"),W=null;H.oncomplete=()=>N(W),H.onabort=()=>k(H.error||Error("\u6279\u91CF\u5199\u5165\u5931\u8D25")),H.onerror=()=>k(H.error||Error("\u6279\u91CF\u5199\u5165\u5931\u8D25"));let le=q.get(1);le.onsuccess=()=>{try{let we=Ut(le.result||t()),ke=we.next,J=[];for(let ie of u){let F=ke++,j=!!ie.cutBlob;J.push({id:F,uid:`item-${Date.now().toString(36)}-${F}-${Math.random().toString(36).slice(2,5)}`,updatedAt:R,owner:we.family?.activeMember||"\u6211",createdAt:R,shared:b,k:0,name:ie.name.trim()||`\u672A\u547D\u540D\u7269\u54C1 #${F}`,loc:M,spaceId:L,status:"normal",lentTo:"",returnBy:"",locHistory:[],finish:"prism",cat:ie.cat||"\u5176\u4ED6",buy:ie.buy||"",end:ie.end||"",opened:!1,openedAt:"",paoMonths:0,remindDays:0,qty:1,purchaseQty:ie.buy?1:void 0,unit:"",minQty:0,price:"",memo:"",fav:!1,hasPhoto:!0,hasCut:j,hasExtra:!1,useCut:j,photoRev:1,demo:!1}),q.put(ie.photoBlob,Ae("photo",F)),ie.thumbBlob&&q.put(ie.thumbBlob,Ae("thumb",F)),ie.cutBlob&&q.put(ie.cutBlob,Ae("cut",F))}W=Ut({...we,rev:(we.rev||1)+1,next:ke,items:[...J.reverse(),...we.items]}),q.put(W,1)}catch(we){H.abort(),k(we)}}});await Hs(z.items,z.spaces),Sr(z.rev);let D=u.length;e.close(),s(z,`\u2726 \u5DF2\u6279\u91CF\u5165\u5E93 ${D} \u5F20\u6536\u85CF\u5361`)}catch(E){r("\u6279\u91CF\u5165\u5E93\u5931\u8D25\uFF1A"+E.message),w.disabled=!1,w.textContent=`\u2726 \u6279\u91CF\u751F\u6210 ${u.length} \u5F20\u6536\u85CF\u5361`}}}var G0=60,Vs=null,hu=new Set;typeof window<"u"&&(window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Vs=n;for(let e of hu)e(!0)}),window.addEventListener("appinstalled",()=>{Vs=null;for(let n of hu)n(!1)}));function Ao(){if(typeof window>"u")return"node";let n=window.Capacitor;if(n&&typeof n.getPlatform=="function"){let e=n.getPlatform();if(e==="android"||e==="ios")return e}return typeof matchMedia=="function"&&(matchMedia("(display-mode: standalone)").matches||window.navigator?.standalone)?"pwa":location.protocol==="file:"?"file":"web"}function ti(){let n=Ao();return n==="android"||n==="ios"}function Df(){return!!Vs}async function Nf(){if(!Vs)return"unavailable";Vs.prompt();let n=await Vs.userChoice;Vs=null;for(let e of hu)e(!1);return n?.outcome||"dismissed"}function Dn(n="light"){try{let e=window.Capacitor?.Plugins?.Haptics;if(e?.impact){e.impact({style:n==="medium"?"MEDIUM":"LIGHT"});return}typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(n==="medium"?18:10)}catch{}}function Uf(n){try{let e=window.Capacitor?.Plugins?.App;if(e?.addListener)return e.addListener("backButton",n)}catch{}return null}async function Bf(){if(typeof navigator>"u"||!("serviceWorker"in navigator)||location.protocol!=="http:"&&location.protocol!=="https:"||ti())return null;try{return await navigator.serviceWorker.register("./sw.js",{scope:"./"})}catch{return null}}function uu(n,e){let t=2166136261,i=String(n);for(let r=0;r<i.length;r++)t^=i.charCodeAt(r),t=Math.imul(t,16777619);let s=(t>>>0)%2147483e3+1;for(;e.has(s);)s=s>=2147483e3?1:s+1;return e.add(s),s}function Ff(n,e=nt(),t=nt()===e?Date.now():Date.parse(`${e}T00:00:00`),i={},s=!0){let r=n.reminderTime||"09:00",o=(d,h)=>{let f=`${d}T${r}`;if(!s||d!==e||Date.parse(f)>t)return f;if(i[h]?.day===d)return i[h].at;let p=new Date(t+6e4);return new Date(+p-p.getTimezoneOffset()*6e4).toISOString().slice(0,19)},a=[],l=new Set,c=new Map((n.items||[]).map(d=>[d.id,d]));for(let d of n.items||[]){let h=d.status||"normal";if(h==="used"||h==="archived")continue;let f=d.uid||`item-${d.id}`,p=_t(d,n.dueThreshold||30);if(p.date){let y=Ct(p.date,e),g=d.cat==="\u836F\u54C1"?"\u{1F48A}":d.cat==="\u7F8E\u5986"?"\u{1F9F4}":"\u23F3",m=p.source==="pao"?"\u5F00\u5C01\u4F7F\u7528\u671F":"\u6709\u6548\u671F",x=y<=p.threshold?e:p.remindDate||p.date,w=y<0?`${p.date}T${r}`:o(x,`expiry:${f}:${p.date}`),T=y<0||Date.parse(w)<=t;a.push({id:uu(`expiry:${f}:${p.date}`,l),key:`expiry:${f}:${p.date}`,kind:"expiry",at:w,title:y<0?`${g} \u7269\u54C1\u5DF2\u8FC7\u671F`:`${g} \u7269\u54C1\u5373\u5C06\u8FC7\u671F`,body:`${d.name}\uFF08${m}\uFF09${jt(p.date,x)}
\u5B58\u653E\u4F4D\u7F6E\uFF1A${d.loc}`,itemId:d.id,urgent:y<=7,isPast:T})}if(h==="lent"&&d.returnBy){let y=Ct(d.returnBy,e),g=ks(d.returnBy,-3),m=y>3?g:y<0?d.returnBy:e,x=o(m,`lent:${f}:${d.returnBy}`);a.push({id:uu(`lent:${f}:${d.returnBy}`,l),key:`lent:${f}:${d.returnBy}`,kind:"lent",at:x,title:"\u{1F7E1} \u501F\u51FA\u5F52\u8FD8\u63D0\u9192",body:`${d.name}\uFF08\u501F\u7ED9 ${d.lentTo||"\u670B\u53CB"}\uFF09\u9884\u8BA1 ${d.returnBy} \u5F52\u8FD8`,itemId:d.id,urgent:y<=3,isPast:y<0||Date.parse(x)<=t})}}for(let d of n.notes||[]){if(d.done||!d.when)continue;let h=Date.parse(d.when);if(!Number.isFinite(h))continue;let f=d.uid||`note-${d.id}`,p=d.link?c.get(d.link):null,y=d.when;Date.parse(y)<=t&&d.repeat&&d.repeat!=="none"&&(y=Kh(d.when,d.repeat,t));let g=Date.parse(y)<=t;a.push({id:uu(`note:${f}:${d.when}`,l),key:`note:${f}:${d.when}`,kind:"note",at:y,repeat:d.repeat||"none",title:"\u{1F4DD} mythings \u5907\u5FD8\u63D0\u9192",body:p?`${d.text}
\u5173\u8054\u7269\u54C1\uFF1A${p.name}\uFF08${p.loc}\uFF09`:d.text,noteId:d.id,urgent:Date.parse(y)<=t+864e5,isPast:g})}a.sort((d,h)=>Number(d.isPast)-Number(h.isPast)||d.at.localeCompare(h.at));let u=0;for(let d of a)d.isPast?d.scheduleState="past":!s||u<G0?(d.scheduleState="scheduled",u++):d.scheduleState="deferred";return a}var kf="mythings-native-booked-v1",Of=null;function zf(){try{return JSON.parse(localStorage.getItem(kf))||{}}catch{return Of||{}}}function Pf(n){Of=n;try{localStorage.setItem(kf,JSON.stringify(n))}catch{}}function Ja(n){let e=ti();return Ff(n,nt(),Date.now(),e?zf():{},e)}var du=Promise.resolve();function Hf(n){return du=du.then(()=>Lf(n),()=>Lf(n)),du}async function Lf(n){let e=window.Capacitor?.Plugins?.LocalNotifications,t=zf(),i=0,s=[];if(!e)return{mode:"native",scheduled:0,error:!0};try{let r=await e.getPending(),o=async p=>{p.length&&await e.cancel({notifications:p.map(y=>({id:y.id}))})},a=r?.notifications||[];if(!n.notificationsEnabled)return await o(a),Pf({}),{mode:"native",scheduled:0,deferred:0,total:s.length};let l=await e.requestPermissions(),c=Date.now();s=Ff(n,nt(),c,t);let u=s.filter(p=>p.scheduleState==="scheduled");if(i=s.filter(p=>p.scheduleState==="deferred").length,l?.display!=="granted")return{mode:"native",scheduled:0,deferred:i,total:s.length,denied:!0};let d={};for(let p of s)p.isPast&&t[p.key]?.day===nt()&&(d[p.key]=t[p.key]);let h=u.map(p=>{let y=new Date(p.at);if(!Number.isFinite(y.getTime())||y.getTime()<=c)return null;p.kind!=="note"&&(d[p.key]={day:p.at.slice(0,10),at:p.at});let g=p.repeat==="daily"?{every:"day"}:p.repeat==="weekly"?{every:"week"}:p.repeat==="monthly"?{every:"month"}:p.repeat==="yearly"?{every:"year"}:{};return{id:p.id,title:p.title,body:p.body,schedule:{at:y,allowWhileIdle:!0,...g}}}).filter(Boolean),f=new Set(h.map(p=>p.id));return await o(a.filter(p=>!f.has(p.id))),h.length&&await e.schedule({notifications:h}),Pf(d),{mode:"native",scheduled:h.length,deferred:i,total:s.length}}catch{return{mode:"native",scheduled:0,deferred:i,total:s.length,error:!0}}}var $f=0;function Eo(n=180){$f=Date.now()+n}typeof document<"u"&&document.addEventListener("click",n=>{Date.now()<$f&&!n.target.closest?.("#toast, .undoBtn")&&(n.preventDefault(),n.stopPropagation())},!0);function Vf(n,e,t=new Set){let i=r=>String(r||"").split("\xB7")[0].trim(),s="\u7CBE\u9009\u987A\u5B50";if(n?.cat&&n.cat===e?.cat&&n.cat!=="\u5176\u4ED6"?s=`${n.cat}\u987A\u5B50`:i(n?.loc)&&i(n?.loc)===i(e?.loc)?s=`${i(n.loc)}\u987A\u5B50`:n?.name&&(s=`${String(n.name).slice(0,6)}\u5957\u7EC4`),!t.has(s))return s;for(let r=2;r<99;r++){let o=`${s} ${r}`;if(!t.has(o))return o}return s}function Gf(n,{onPrev:e,onNext:t}){if(!n)return;let i=null,s=0,r=0,o=0,a=0,l=0,c=!1,u=!1,d=()=>n.querySelector(".deckSlot.offset-0"),h=()=>n.querySelector(".deckSlot.offset-1");n.onpointerdown=p=>{u||p.button>0||p.target.closest(".fav, .pickBox")||(i=p.pointerId,s=p.clientX,r=p.clientY,o=Date.now(),a=0,l=0,c=!1)},n.onpointermove=p=>{if(p.pointerId!==i||u)return;if(a=p.clientX-s,l=p.clientY-r,!c)if(Math.abs(a)>10&&Math.abs(a)>Math.abs(l)*1.15){c=!0;try{n.setPointerCapture(i)}catch{}}else if(Math.abs(l)>16){i=null;return}else return;let y=d(),g=h();if(y&&(y.style.transition="none",y.style.transform=`translate3d(${a.toFixed(1)}px, ${(l*.22).toFixed(1)}px, 0) rotate(${(a*.045).toFixed(2)}deg)`),g){let m=Math.min(1,Math.abs(a)/140);g.style.transition="none",g.style.transform=`translate(${(18*(1-m)).toFixed(1)}px, ${(14*(1-m)).toFixed(1)}px) rotate(${(3*(1-m)).toFixed(2)}deg) scale(${(.95+.05*m).toFixed(3)})`,g.style.opacity=String((.82+.18*m).toFixed(2))}n.dataset.swipeDir=a<-48?"next":a>48?"prev":""};let f=p=>{if(p.pointerId!==i||(i=null,!c))return;c=!1,Eo(300);let y=Math.max(1,Date.now()-o),g=a/y,m=d(),x=h();if(n.dataset.swipeDir="",(Math.abs(a)>70||Math.abs(g)>.45)&&m){u=!0;let T=a<0?-1:1;Dn("light"),m.style.transition="transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.2s",m.style.transform=`translate3d(${T*380}px, ${(l*.35).toFixed(1)}px, 0) rotate(${T*18}deg)`,m.style.opacity="0",setTimeout(()=>{u=!1,T<0?t():e()},175)}else m&&(m.style.transition="transform 0.28s cubic-bezier(0.2, 0.9, 0.3, 1)",m.style.transform=""),x&&(x.style.transition="transform 0.28s cubic-bezier(0.2, 0.9, 0.3, 1), opacity 0.28s",x.style.transform="",x.style.opacity="")};n.onpointerup=f,n.onpointercancel=f}function Wf(n,{onStep:e}){n&&n.querySelectorAll(".comboFanStage").forEach(t=>{let s=t.closest(".comboStack")?.dataset.comboStack;if(!s)return;let r=null,o=0,a=0,l=0,c=!1;t.onpointerdown=d=>{d.button>0||(r=d.pointerId,o=d.clientX,a=d.clientY,l=0,c=!1)},t.onpointermove=d=>{if(d.pointerId!==r)return;l=d.clientX-o;let h=d.clientY-a;if(!c)if(Math.abs(l)>12&&Math.abs(l)>Math.abs(h)*1.25){c=!0;try{t.setPointerCapture(r)}catch{}}else if(Math.abs(h)>14){r=null;return}else return;let f=t.querySelector(".comboLayer.isFront");if(f){f.style.transition="none";let p=Math.max(-46,Math.min(46,l*.45));f.style.transform=`translate3d(${p.toFixed(1)}px, -5px, 0) rotate(${(p*.14).toFixed(2)}deg) scale(1.01)`}};let u=d=>{if(d.pointerId!==r)return;r=null;let h=t.querySelector(".comboLayer.isFront");h&&(h.style.transition="",h.style.transform=""),c&&(c=!1,Eo(280),Math.abs(l)>32&&(Dn("light"),e(s,l<0?1:-1)))};t.onpointerup=u,t.onpointercancel=u})}function qf(n,{enabled:e=!0,onMergeCards:t,onAddToCombo:i}){if(!n||!e)return;let s=null,r=null,o=null,a=null,l=null,c=()=>{l?.el&&l.el.classList.remove("dropMergeTarget","dropJoinTarget"),l=null,a&&(a.hidden=!0)},u=()=>{clearTimeout(r),r=null,c(),s?.card&&s.card.classList.remove("draggingSource"),o?.remove(),o=null,a?.remove(),a=null,s=null,window.removeEventListener("pointermove",f),window.removeEventListener("pointerup",p),window.removeEventListener("pointercancel",p)},d=(y,g,m,x)=>{let w=y.getBoundingClientRect();Dn("medium"),y.classList.add("draggingSource"),o=y.cloneNode(!0),o.classList.add("dragCardGhost"),o.style.width=`${w.width}px`,o.style.height=`${w.height}px`,o.style.left="0",o.style.top="0",o.style.transform=`translate3d(${(m-w.width/2).toFixed(1)}px, ${(x-w.height/2).toFixed(1)}px, 0) scale(0.84) rotate(3deg)`,document.body.append(o),a=document.createElement("div"),a.className="dragActionBadge",a.hidden=!0,document.body.append(a),s.dragging=!0,s.width=w.width,s.height=w.height,s.itemId=g},h=(y,g)=>{let m=document.elementsFromPoint(y,g),x=null;for(let w of m){let T=w.closest?.(".comboStack");if(T&&T.dataset.comboStack){x={type:"combo",el:T,groupId:T.dataset.comboStack};break}let A=w.closest?.(".card");if(A&&A!==s.card){let _=Number(A.querySelector(".open[data-show]")?.dataset.show||0);if(_&&_!==s.itemId){x={type:"card",el:A,targetId:_};break}}}l?.el!==x?.el&&(c(),x&&(l=x,x.el.classList.add(x.type==="combo"?"dropJoinTarget":"dropMergeTarget"),a&&(a.textContent=x.type==="combo"?"\u2726 \u677E\u624B\u52A0\u5165\u987A\u5B50":"\u2726 \u677E\u624B\u5408\u6210\u987A\u5B50",a.hidden=!1),Dn("light"))),a&&!a.hidden&&(a.style.transform=`translate3d(${y.toFixed(1)}px, ${(g-68).toFixed(1)}px, 0) translateX(-50%)`)},f=y=>{if(!s||y.pointerId!==s.pointerId)return;let g=y.clientX-s.startX,m=y.clientY-s.startY,x=Math.hypot(g,m);if(!s.dragging){if(s.pointerType==="touch"){x>10&&u();return}if(x>16)d(s.card,s.itemId,y.clientX,y.clientY);else return}y.preventDefault(),o&&(o.style.transform=`translate3d(${(y.clientX-s.width/2).toFixed(1)}px, ${(y.clientY-s.height/2).toFixed(1)}px, 0) scale(0.84) rotate(${Math.max(-10,Math.min(10,g*.05)).toFixed(1)}deg)`),h(y.clientX,y.clientY)},p=y=>{if(!s||y.pointerId!==s.pointerId)return;let g=s.dragging,m=s.itemId,x=l;u(),g&&Eo(180),g&&(x?.type==="card"?t?.(m,x.targetId):x?.type==="combo"&&i?.(m,x.groupId))};n.querySelectorAll(".grid > .card").forEach(y=>{let g=y.querySelector(".open[data-show]"),m=Number(g?.dataset.show||0);m&&y.addEventListener("pointerdown",x=>{x.button>0||x.target.closest(".fav, .pickBox")||(u(),s={pointerId:x.pointerId,pointerType:x.pointerType,card:y,itemId:m,startX:x.clientX,startY:x.clientY,dragging:!1},x.pointerType==="touch"&&(r=setTimeout(()=>{s&&!s.dragging&&d(y,m,s.startX,s.startY)},320)),window.addEventListener("pointermove",f,{passive:!1}),window.addEventListener("pointerup",p),window.addEventListener("pointercancel",p))})})}function Xf(n,{activeIdx:e,count:t,onSelect:i,onExtract:s}){if(!n||t<=0)return;let r=null,o=0,a=0,l=0,c=0,u="",d=null,h=n.querySelector("#comboPullHint");n.onpointerdown=p=>{p.button>0||(r=p.pointerId,o=p.clientX,a=p.clientY,l=0,c=0,u="",d=p.target.closest(".spreadCard.active"))},n.onpointermove=p=>{if(p.pointerId===r){if(l=p.clientX-o,c=p.clientY-a,!u)if(d&&c<-18&&Math.abs(c)>Math.abs(l)*1.2){u="extract";try{n.setPointerCapture(r)}catch{}}else if(Math.abs(l)>18&&Math.abs(l)>Math.abs(c)*1.35){u="swipe";try{n.setPointerCapture(r)}catch{}}else return;if(u==="extract"&&d){let y=Math.max(-110,Math.min(0,c));d.style.transition="none",d.style.transform=`translate3d(${(l*.25).toFixed(1)}px, ${(y-20).toFixed(1)}px, 0) scale(1.06)`,h&&(h.hidden=!1,h.classList.toggle("ready",y<-65),h.textContent=y<-65?"\u2191 \u677E\u624B\u79FB\u51FA\u7EC4\u5408\u53D8\u5355\u5361":"\u2191 \u7EE7\u7EED\u4E0A\u62C9\u79FB\u51FA\u672C\u7EC4")}}};let f=p=>{if(p.pointerId!==r)return;r=null,h&&(h.hidden=!0,h.classList.remove("ready")),d&&(d.style.transition="",d.style.transform="");let y=u;u="",d=null,y==="extract"?(Eo(300),c<-65&&(Dn("medium"),s?.())):y==="swipe"&&(Eo(280),Math.abs(l)>40&&(Dn("light"),i?.(e+(l<0?1:-1))))};n.onpointerup=f,n.onpointercancel=f}var Lp=0,Ju=1,Dp=2;var Qu=1,Vc=2,Li=3,ci=0,Qt=1,En=2,as=0,js=1,ed=2,td=3,nd=4,Np=5,Ts=100,Up=101,Bp=102,Fp=103,kp=104,Op=200,zp=201,Hp=202,$p=203,wc=204,Tc=205,Vp=206,Gp=207,Wp=208,qp=209,Xp=210,Yp=211,jp=212,Zp=213,Kp=214,Gc=0,Wc=1,qc=2,Zs=3,Xc=4,Yc=5,jc=6,Zc=7,Kc=0,Jp=1,Qp=2,cs=0,em=1,tm=2,nm=3,im=4,sm=5,rm=6,om=7,zu="attached",am="detached",id=300,rr=301,or=302,Jc=303,Qc=304,fa=306,As=1e3,wi=1001,Hr=1002,Kt=1003,el=1004;var ar=1005;var fn=1006,to=1007;var ui=1008;var di=1009,sd=1010,rd=1011,no=1012,tl=1013,Rs=1014,jn=1015,io=1016,nl=1017,il=1018,so=1020,od=35902,ad=35899,cd=1021,ld=1022,Bn=1023,$r=1026,ro=1027,sl=1028,rl=1029,ud=1030,ol=1031;var al=1033,pa=33776,ma=33777,ga=33778,ya=33779,cl=35840,ll=35841,ul=35842,dl=35843,hl=36196,fl=37492,pl=37496,ml=37808,gl=37809,yl=37810,vl=37811,xl=37812,bl=37813,_l=37814,Sl=37815,Ml=37816,wl=37817,Tl=37818,Al=37819,El=37820,Cl=37821,Rl=36492,Il=36494,Pl=36495,Ll=36283,Dl=36284,Nl=36285,Ul=36286;var Ks=2300,Js=2301,Mc=2302,Hu=2400,$u=2401,Vu=2402,cm=2500;var dd=0,va=1,oo=2,lm=3200,um=3201;var Bl=0,dm=1,ls="",It="srgb",Jt="srgb-linear",ko="linear",ft="srgb";var Ys=7680;var Gu=519,hm=512,fm=513,pm=514,hd=515,mm=516,gm=517,ym=518,vm=519,Ac=35044;var fd="300 es",oi=2e3,Oo=2001;var Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yf=1234567,Bo=Math.PI/180,Qs=180/Math.PI;function ai(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function pd(n,e){return(n%e+e)%e}function W0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function q0(n,e,t){return n!==e?(t-n)/(e-n):0}function Fo(n,e,t){return(1-t)*n+t*e}function X0(n,e,t,i){return Fo(n,e,1-Math.exp(-t*i))}function Y0(n,e=1){return e-Math.abs(pd(n,e*2)-e)}function j0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Z0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function K0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function J0(n,e){return n+Math.random()*(e-n)}function Q0(n){return n*(.5-Math.random())}function ey(n){n!==void 0&&(Yf=n);let e=Yf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ty(n){return n*Bo}function ny(n){return n*Qs}function iy(n){return(n&n-1)===0&&n!==0}function sy(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ry(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function oy(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),d=r((e-i)/2),h=o((e-i)/2),f=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*d,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ri(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ht(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var md={DEG2RAD:Bo,RAD2DEG:Qs,generateUUID:ai,clamp:it,euclideanModulo:pd,mapLinear:W0,inverseLerp:q0,lerp:Fo,damp:X0,pingpong:Y0,smoothstep:j0,smootherstep:Z0,randInt:K0,randFloat:J0,randFloatSpread:Q0,seededRandom:ey,degToRad:ty,radToDeg:ny,isPowerOfTwo:iy,ceilPowerOfTwo:sy,floorPowerOfTwo:ry,setQuaternionFromProperEuler:oy,normalize:ht,denormalize:ri},Qe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[o+0],f=r[o+1],p=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=p,e[t+3]=y;return}if(d!==y||l!==h||c!==f||u!==p){let g=1-a,m=l*h+c*f+u*p+d*y,x=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let A=Math.sqrt(w),_=Math.atan2(A,m*x);g=Math.sin(g*_)/A,a=Math.sin(a*_)/A}let T=a*x;if(l=l*g+h*T,c=c*g+f*T,u=u*g+p*T,d=d*g+y*T,g===1-a){let A=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=A,c*=A,u*=A,d*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),d=a(r/2),h=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fu.copy(this).projectOnVector(e),this.sub(fu)}reflect(e){return this.sub(fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fu=new V,jf=new pn,Je=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],p=i[8],y=s[0],g=s[3],m=s[6],x=s[1],w=s[4],T=s[7],A=s[2],_=s[5],S=s[8];return r[0]=o*y+a*x+l*A,r[3]=o*g+a*w+l*_,r[6]=o*m+a*T+l*S,r[1]=c*y+u*x+d*A,r[4]=c*g+u*w+d*_,r[7]=c*m+u*T+d*S,r[2]=h*y+f*x+p*A,r[5]=h*g+f*w+p*_,r[8]=h*m+f*T+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,p=t*d+i*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=d*y,e[1]=(s*c-u*i)*y,e[2]=(a*i-s*o)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pu.makeScale(e,t)),this}rotate(e){return this.premultiply(pu.makeRotation(-e)),this}translate(e,t){return this.premultiply(pu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pu=new Je;function gd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Vr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xm(){let n=Vr("canvas");return n.style.display="block",n}var Zf={};function Gr(n){n in Zf||(Zf[n]=!0,console.warn(n))}function bm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Kf=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ay(){let n={enabled:!0,workingColorSpace:Jt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Jt]:{primaries:e,whitePoint:i,transfer:ko,toXYZ:Kf,fromXYZ:Jf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:Kf,fromXYZ:Jf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),n}var ot=ay();function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ar,Ec=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ar===void 0&&(Ar=Vr("canvas")),Ar.width=e.width,Ar.height=e.height;let s=Ar.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ar}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ki(t[i]/255)*255):t[i]=Ki(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cy=0,Wr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mu(s[o].image)):r.push(mu(s[o]))}else r=mu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function mu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ec.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ly=0,gu=new V,Ht=class n extends Ji{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=wi,s=wi,r=fn,o=ui,a=Bn,l=di,c=n.DEFAULT_ANISOTROPY,u=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ly++}),this.uuid=ai(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gu).x}get height(){return this.source.getSize(gu).y}get depth(){return this.source.getSize(gu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==id)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case As:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case Hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case As:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case Hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=id;Ht.DEFAULT_ANISOTROPY=1;var lt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,T=(f+1)/2,A=(m+1)/2,_=(u+h)/4,S=(d+y)/4,M=(p+g)/4;return w>T&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=_/i,r=S/i):T>A?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=_/s,r=M/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=S/r,s=M/r),this.set(i,s,r,t),this}let x=Math.sqrt((g-p)*(g-p)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(d-y)/x,this.z=(h-u)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cc=class extends Ji{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Ht(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Wr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends Cc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},zo=class extends Ht{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rc=class extends Ht{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qa.copy(i.boundingBox)),Qa.applyMatrix4(e.matrixWorld),this.union(Qa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Co),ec.subVectors(this.max,Co),Er.subVectors(e.a,Co),Cr.subVectors(e.b,Co),Rr.subVectors(e.c,Co),vs.subVectors(Cr,Er),xs.subVectors(Rr,Cr),Gs.subVectors(Er,Rr);let t=[0,-vs.z,vs.y,0,-xs.z,xs.y,0,-Gs.z,Gs.y,vs.z,0,-vs.x,xs.z,0,-xs.x,Gs.z,0,-Gs.x,-vs.y,vs.x,0,-xs.y,xs.x,0,-Gs.y,Gs.x,0];return!yu(t,Er,Cr,Rr,ec)||(t=[1,0,0,0,1,0,0,0,1],!yu(t,Er,Cr,Rr,ec))?!1:(tc.crossVectors(vs,xs),t=[tc.x,tc.y,tc.z],yu(t,Er,Cr,Rr,ec))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wi=[new V,new V,new V,new V,new V,new V,new V,new V],ni=new V,Qa=new sn,Er=new V,Cr=new V,Rr=new V,vs=new V,xs=new V,Gs=new V,Co=new V,ec=new V,tc=new V,Ws=new V;function yu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ws.fromArray(n,r);let a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=e.dot(Ws),c=t.dot(Ws),u=i.dot(Ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var uy=new sn,Ro=new V,vu=new V,wn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):uy.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ro.subVectors(e,this.center);let t=Ro.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ro,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ro.copy(e.center).add(vu)),this.expandByPoint(Ro.copy(e.center).sub(vu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qi=new V,xu=new V,nc=new V,bs=new V,bu=new V,ic=new V,_u=new V,Es=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){xu.copy(e).add(t).multiplyScalar(.5),nc.copy(t).sub(e).normalize(),bs.copy(this.origin).sub(xu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(nc),a=bs.dot(this.direction),l=-bs.dot(nc),c=bs.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let y=1/u;d*=y,h*=y,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(xu).addScaledVector(nc,h),f}intersectSphere(e,t){qi.subVectors(e.center,this.origin);let i=qi.dot(this.direction),s=qi.dot(qi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,i,s,r){bu.subVectors(t,e),ic.subVectors(i,e),_u.crossVectors(bu,ic);let o=this.direction.dot(_u),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bs.subVectors(this.origin,e);let l=a*this.direction.dot(ic.crossVectors(bs,ic));if(l<0)return null;let c=a*this.direction.dot(bu.cross(bs));if(c<0||l+c>o)return null;let u=-a*bs.dot(_u);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class n{constructor(e,t,i,s,r,o,a,l,c,u,d,h,f,p,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,d,h,f,p,y,g)}set(e,t,i,s,r,o,a,l,c,u,d,h,f,p,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ir.setFromMatrixColumn(e,0).length(),r=1/Ir.setFromMatrixColumn(e,1).length(),o=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,y=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-y*c,t[9]=-a*l,t[2]=y-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,y=c*d;t[0]=h+y*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=y+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,y=c*d;t[0]=h-y*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,y=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=y-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-y*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+y,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dy,e,hy)}lookAt(e,t,i){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),_s.crossVectors(i,Nn),_s.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),_s.crossVectors(i,Nn)),_s.normalize(),sc.crossVectors(Nn,_s),s[0]=_s.x,s[4]=sc.x,s[8]=Nn.x,s[1]=_s.y,s[5]=sc.y,s[9]=Nn.y,s[2]=_s.z,s[6]=sc.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],p=i[2],y=i[6],g=i[10],m=i[14],x=i[3],w=i[7],T=i[11],A=i[15],_=s[0],S=s[4],M=s[8],v=s[12],b=s[1],E=s[5],R=s[9],L=s[13],z=s[2],D=s[6],N=s[10],k=s[14],H=s[3],q=s[7],W=s[11],le=s[15];return r[0]=o*_+a*b+l*z+c*H,r[4]=o*S+a*E+l*D+c*q,r[8]=o*M+a*R+l*N+c*W,r[12]=o*v+a*L+l*k+c*le,r[1]=u*_+d*b+h*z+f*H,r[5]=u*S+d*E+h*D+f*q,r[9]=u*M+d*R+h*N+f*W,r[13]=u*v+d*L+h*k+f*le,r[2]=p*_+y*b+g*z+m*H,r[6]=p*S+y*E+g*D+m*q,r[10]=p*M+y*R+g*N+m*W,r[14]=p*v+y*L+g*k+m*le,r[3]=x*_+w*b+T*z+A*H,r[7]=x*S+w*E+T*D+A*q,r[11]=x*M+w*R+T*N+A*W,r[15]=x*v+w*L+T*k+A*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],y=e[7],g=e[11],m=e[15];return p*(+r*l*d-s*c*d-r*a*h+i*c*h+s*a*f-i*l*f)+y*(+t*l*f-t*c*h+r*o*h-s*o*f+s*c*u-r*l*u)+g*(+t*c*d-t*a*f-r*o*d+i*o*f+r*a*u-i*c*u)+m*(-s*a*u-t*l*d+t*a*h+s*o*d-i*o*h+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],y=e[13],g=e[14],m=e[15],x=d*g*c-y*h*c+y*l*f-a*g*f-d*l*m+a*h*m,w=p*h*c-u*g*c-p*l*f+o*g*f+u*l*m-o*h*m,T=u*y*c-p*d*c+p*a*f-o*y*f-u*a*m+o*d*m,A=p*d*l-u*y*l-p*a*h+o*y*h+u*a*g-o*d*g,_=t*x+i*w+s*T+r*A;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=x*S,e[1]=(y*h*r-d*g*r-y*s*f+i*g*f+d*s*m-i*h*m)*S,e[2]=(a*g*r-y*l*r+y*s*c-i*g*c-a*s*m+i*l*m)*S,e[3]=(d*l*r-a*h*r-d*s*c+i*h*c+a*s*f-i*l*f)*S,e[4]=w*S,e[5]=(u*g*r-p*h*r+p*s*f-t*g*f-u*s*m+t*h*m)*S,e[6]=(p*l*r-o*g*r-p*s*c+t*g*c+o*s*m-t*l*m)*S,e[7]=(o*h*r-u*l*r+u*s*c-t*h*c-o*s*f+t*l*f)*S,e[8]=T*S,e[9]=(p*d*r-u*y*r-p*i*f+t*y*f+u*i*m-t*d*m)*S,e[10]=(o*y*r-p*a*r+p*i*c-t*y*c-o*i*m+t*a*m)*S,e[11]=(u*a*r-o*d*r-u*i*c+t*d*c+o*i*f-t*a*f)*S,e[12]=A*S,e[13]=(u*y*s-p*d*s+p*i*h-t*y*h-u*i*g+t*d*g)*S,e[14]=(p*a*s-o*y*s-p*i*l+t*y*l+o*i*g-t*a*g)*S,e[15]=(o*d*s-u*a*s+u*i*l-t*d*l-o*i*h+t*a*h)*S,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,p=r*d,y=o*u,g=o*d,m=a*d,x=l*c,w=l*u,T=l*d,A=i.x,_=i.y,S=i.z;return s[0]=(1-(y+m))*A,s[1]=(f+T)*A,s[2]=(p-w)*A,s[3]=0,s[4]=(f-T)*_,s[5]=(1-(h+m))*_,s[6]=(g+x)*_,s[7]=0,s[8]=(p+w)*S,s[9]=(g-x)*S,s[10]=(1-(h+y))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ir.set(s[0],s[1],s[2]).length(),o=Ir.set(s[4],s[5],s[6]).length(),a=Ir.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ii.copy(this);let c=1/r,u=1/o,d=1/a;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=d,ii.elements[9]*=d,ii.elements[10]*=d,t.setFromRotationMatrix(ii),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=oi,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===oi)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Oo)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=oi,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===oi)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===Oo)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ir=new V,ii=new Ke,dy=new V(0,0,0),hy=new V(1,1,1),_s=new V,sc=new V,Nn=new V,Qf=new Ke,ep=new pn,Yn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Qf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ep.setFromEuler(this),this.setFromQuaternion(ep,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fy=0,tp=new V,Pr=new pn,Xi=new Ke,rc=new V,Io=new V,py=new V,my=new pn,np=new V(1,0,0),ip=new V(0,1,0),sp=new V(0,0,1),rp={type:"added"},gy={type:"removed"},Lr={type:"childadded",child:null},Su={type:"childremoved",child:null},St=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new Yn,i=new pn,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Je}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(np,e)}rotateY(e){return this.rotateOnAxis(ip,e)}rotateZ(e){return this.rotateOnAxis(sp,e)}translateOnAxis(e,t){return tp.copy(e).applyQuaternion(this.quaternion),this.position.add(tp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(np,e)}translateY(e){return this.translateOnAxis(ip,e)}translateZ(e){return this.translateOnAxis(sp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?rc.copy(e):rc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Io,rc,this.up):Xi.lookAt(rc,Io,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(Xi),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rp),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gy),Su.child=e,this.dispatchEvent(Su),Su.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rp),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,e,py),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,my,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};St.DEFAULT_UP=new V(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new V,Yi=new V,Mu=new V,ji=new V,Dr=new V,Nr=new V,op=new V,wu=new V,Tu=new V,Au=new V,Eu=new lt,Cu=new lt,Ru=new lt,ws=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){si.subVectors(s,t),Yi.subVectors(i,t),Mu.subVectors(e,t);let o=si.dot(si),a=si.dot(Yi),l=si.dot(Mu),c=Yi.dot(Yi),u=Yi.dot(Mu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(a,ji.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Eu.setScalar(0),Cu.setScalar(0),Ru.setScalar(0),Eu.fromBufferAttribute(e,t),Cu.fromBufferAttribute(e,i),Ru.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Eu,r.x),o.addScaledVector(Cu,r.y),o.addScaledVector(Ru,r.z),o}static isFrontFacing(e,t,i,s){return si.subVectors(i,t),Yi.subVectors(e,t),si.cross(Yi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),si.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Dr.subVectors(s,i),Nr.subVectors(r,i),wu.subVectors(e,i);let l=Dr.dot(wu),c=Nr.dot(wu);if(l<=0&&c<=0)return t.copy(i);Tu.subVectors(e,s);let u=Dr.dot(Tu),d=Nr.dot(Tu);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Dr,o);Au.subVectors(e,r);let f=Dr.dot(Au),p=Nr.dot(Au);if(p>=0&&f<=p)return t.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Nr,a);let g=u*p-f*d;if(g<=0&&d-u>=0&&f-p>=0)return op.subVectors(r,s),a=(d-u)/(d-u+(f-p)),t.copy(s).addScaledVector(op,a);let m=1/(g+y+h);return o=y*m,a=h*m,t.copy(i).addScaledVector(Dr,o).addScaledVector(Nr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},oc={h:0,s:0,l:0};function Iu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ot.workingColorSpace){if(e=pd(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Iu(o,r,e+1/3),this.g=Iu(o,r,e),this.b=Iu(o,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let i=_m[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return ot.workingToColorSpace(nn.copy(this),e),Math.round(it(nn.r*255,0,255))*65536+Math.round(it(nn.g*255,0,255))*256+Math.round(it(nn.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(nn.copy(this),t);let i=nn.r,s=nn.g,r=nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=It){ot.workingToColorSpace(nn.copy(this),e);let t=nn.r,i=nn.g,s=nn.b;return e!==It?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+t,Ss.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ss),e.getHSL(oc);let i=Fo(Ss.h,oc.h,t),s=Fo(Ss.s,oc.s,t),r=Fo(Ss.l,oc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new ze;ze.NAMES=_m;var yy=0,mn=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yy++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=js,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Tc,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(i.blending=this.blending),this.side!==ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wc&&(i.blendSrc=this.blendSrc),this.blendDst!==Tc&&(i.blendDst=this.blendDst),this.blendEquation!==Ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rn=class extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new V,ac=new Qe,vy=0,zt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ac,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ac.fromBufferAttribute(this,t),ac.applyMatrix3(e),this.setXY(t,ac.x,ac.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ri(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ac&&(e.usage=this.usage),e}};var Ho=class extends zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var $o=class extends zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Pt=class extends zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},xy=0,Xn=new Ke,Pu=new St,Ur=new V,Un=new sn,Po=new sn,qt=new V,on=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xy++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gd(e)?$o:Ho)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,i){return Xn.makeTranslation(e,t,i),this.applyMatrix4(Xn),this}scale(e,t,i){return Xn.makeScale(e,t,i),this.applyMatrix4(Xn),this}lookAt(e){return Pu.lookAt(e),Pu.updateMatrix(),this.applyMatrix4(Pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Po.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(Un.min,Po.min),Un.expandByPoint(qt),qt.addVectors(Un.max,Po.max),Un.expandByPoint(qt)):(Un.expandByPoint(Po.min),Un.expandByPoint(Po.max))}Un.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)qt.fromBufferAttribute(a,c),l&&(Ur.fromBufferAttribute(e,c),qt.add(Ur)),s=Math.max(s,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let M=0;M<i.count;M++)a[M]=new V,l[M]=new V;let c=new V,u=new V,d=new V,h=new Qe,f=new Qe,p=new Qe,y=new V,g=new V;function m(M,v,b){c.fromBufferAttribute(i,M),u.fromBufferAttribute(i,v),d.fromBufferAttribute(i,b),h.fromBufferAttribute(r,M),f.fromBufferAttribute(r,v),p.fromBufferAttribute(r,b),u.sub(c),d.sub(c),f.sub(h),p.sub(h);let E=1/(f.x*p.y-p.x*f.y);isFinite(E)&&(y.copy(u).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(E),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(E),a[M].add(y),a[v].add(y),a[b].add(y),l[M].add(g),l[v].add(g),l[b].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let M=0,v=x.length;M<v;++M){let b=x[M],E=b.start,R=b.count;for(let L=E,z=E+R;L<z;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let w=new V,T=new V,A=new V,_=new V;function S(M){A.fromBufferAttribute(s,M),_.copy(A);let v=a[M];w.copy(v),w.sub(A.multiplyScalar(A.dot(v))).normalize(),T.crossVectors(_,v);let E=T.dot(l[M])<0?-1:1;o.setXYZW(M,w.x,w.y,w.z,E)}for(let M=0,v=x.length;M<v;++M){let b=x[M],E=b.start,R=b.count;for(let L=E,z=E+R;L<z;L+=3)S(e.getX(L+0)),S(e.getX(L+1)),S(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,u=new V,d=new V;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),y=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*u;for(let m=0;m<u;m++)h[p++]=c[f++]}return new zt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ap=new Ke,qs=new Es,cc=new wn,cp=new V,lc=new V,uc=new V,dc=new V,Lu=new V,hc=new V,lp=new V,fc=new V,et=class extends St{constructor(e=new on,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){hc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(Lu.fromBufferAttribute(d,e),o?hc.addScaledVector(Lu,u):hc.addScaledVector(Lu.sub(t),u))}t.add(hc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cc.copy(i.boundingSphere),cc.applyMatrix4(r),qs.copy(e.ray).recast(e.near),!(cc.containsPoint(qs.origin)===!1&&(qs.intersectSphere(cc,cp)===null||qs.origin.distanceToSquared(cp)>(e.far-e.near)**2))&&(ap.copy(r).invert(),qs.copy(e.ray).applyMatrix4(ap),!(i.boundingBox!==null&&qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let g=h[p],m=o[g.materialIndex],x=Math.max(g.start,f.start),w=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let T=x,A=w;T<A;T+=3){let _=a.getX(T),S=a.getX(T+1),M=a.getX(T+2);s=pc(this,m,e,i,c,u,d,_,S,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let x=a.getX(g),w=a.getX(g+1),T=a.getX(g+2);s=pc(this,o,e,i,c,u,d,x,w,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let g=h[p],m=o[g.materialIndex],x=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let T=x,A=w;T<A;T+=3){let _=T,S=T+1,M=T+2;s=pc(this,m,e,i,c,u,d,_,S,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let x=g,w=g+1,T=g+2;s=pc(this,o,e,i,c,u,d,x,w,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function by(n,e,t,i,s,r,o,a){let l;if(e.side===Qt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ci,a),l===null)return null;fc.copy(a),fc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(fc);return c<t.near||c>t.far?null:{distance:c,point:fc.clone(),object:n}}function pc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,lc),n.getVertexPosition(l,uc),n.getVertexPosition(c,dc);let u=by(n,e,t,i,lc,uc,dc,lp);if(u){let d=new V;ws.getBarycoord(lp,lc,uc,dc,d),s&&(u.uv=ws.getInterpolatedAttribute(s,a,l,c,d,new Qe)),r&&(u.uv1=ws.getInterpolatedAttribute(r,a,l,c,d,new Qe)),o&&(u.normal=ws.getInterpolatedAttribute(o,a,l,c,d,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new V,materialIndex:0};ws.getNormal(lc,uc,dc,h.normal),u.face=h,u.barycoord=d}return u}var Ei=class n extends on{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(d,2));function p(y,g,m,x,w,T,A,_,S,M,v){let b=T/S,E=A/M,R=T/2,L=A/2,z=_/2,D=S+1,N=M+1,k=0,H=0,q=new V;for(let W=0;W<N;W++){let le=W*E-L;for(let we=0;we<D;we++){let ke=we*b-R;q[y]=ke*x,q[g]=le*w,q[m]=z,c.push(q.x,q.y,q.z),q[y]=0,q[g]=0,q[m]=_>0?1:-1,u.push(q.x,q.y,q.z),d.push(we/S),d.push(1-W/M),k+=1}}for(let W=0;W<M;W++)for(let le=0;le<S;le++){let we=h+le+D*W,ke=h+le+D*(W+1),J=h+(le+1)+D*(W+1),ie=h+(le+1)+D*W;l.push(we,ke,ie),l.push(ke,J,ie),H+=6}a.addGroup(f,H,v),f+=H,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function an(n){let e={};for(let t=0;t<n.length;t++){let i=cr(n[t]);for(let s in i)e[s]=i[s]}return e}function _y(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Sm={clone:cr,merge:an},Sy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,My=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sy,this.fragmentShader=My,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=_y(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Vo=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ms=new V,up=new Qe,dp=new Qe,kt=class extends Vo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z)}getViewSize(e,t){return this.getViewBounds(e,up,dp),t.subVectors(dp,up)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Br=-90,Fr=1,Ic=class extends St{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(Br,Fr,e,t);s.layers=this.layers,this.add(s);let r=new kt(Br,Fr,e,t);r.layers=this.layers,this.add(r);let o=new kt(Br,Fr,e,t);o.layers=this.layers,this.add(o);let a=new kt(Br,Fr,e,t);a.layers=this.layers,this.add(a);let l=new kt(Br,Fr,e,t);l.layers=this.layers,this.add(l);let c=new kt(Br,Fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Go=class extends Ht{constructor(e=[],t=rr,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pc=class extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Go(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ei(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qt,blending:as});r.uniforms.tEquirect.value=t;let o=new et(s,r),a=t.minFilter;return t.minFilter===ui&&(t.minFilter=fn),new Ic(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ot=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},wy={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Wo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qi=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ac,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hn=new V,jr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ri(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ri(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var hp=new V,fp=new lt,pp=new lt,Ty=new V,mp=new Ke,mc=new V,Du=new wn,gp=new Ke,Nu=new Es,qo=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zu,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,mc),this.boundingBox.expandByPoint(mc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,mc),this.boundingSphere.expandByPoint(mc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Du.copy(this.boundingSphere),Du.applyMatrix4(s),e.ray.intersectsSphere(Du)!==!1&&(gp.copy(s).invert(),Nu.copy(e.ray).applyMatrix4(gp),!(this.boundingBox!==null&&Nu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Nu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===am?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;fp.fromBufferAttribute(s.attributes.skinIndex,e),pp.fromBufferAttribute(s.attributes.skinWeight,e),hp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=pp.getComponent(r);if(o!==0){let a=fp.getComponent(r);mp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Ty.copy(hp).applyMatrix4(mp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Zr=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xo=class extends Ht{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Kt,u=Kt,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yp=new Ke,Ay=new Ke,Yo=class n{constructor(e=[],t=[]){this.uuid=ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Ay;yp.multiplyMatrices(a,t[r]),yp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Xo(t,e,e,Bn,jn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Zr),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Cs=class extends zt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},kr=new Ke,vp=new Ke,gc=[],xp=new sn,Ey=new Ke,Lo=new et,Do=new wn,er=class extends et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ey)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,kr),xp.copy(e.boundingBox).applyMatrix4(kr),this.boundingBox.union(xp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,kr),Do.copy(e.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Do)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Lo.geometry=this.geometry,Lo.material=this.material,Lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(i),e.ray.intersectsSphere(Do)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),vp.multiplyMatrices(i,kr),Lo.matrixWorld=vp,Lo.raycast(e,gc);for(let o=0,a=gc.length;o<a;o++){let l=gc[o];l.instanceId=r,l.object=this,t.push(l)}gc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xo(new Float32Array(s*this.count),s,this.count,sl,jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uu=new V,Cy=new V,Ry=new Je,Mi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Uu.subVectors(i,t).cross(Cy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Uu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ry.getNormalMatrix(e),s=this.coplanarPoint(Uu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xs=new wn,Iy=new Qe(.5,.5),yc=new V,Kr=class{constructor(e=new Mi,t=new Mi,i=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=oi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],y=r[9],g=r[10],m=r[11],x=r[12],w=r[13],T=r[14],A=r[15];if(s[0].setComponents(c-o,f-u,m-p,A-x).normalize(),s[1].setComponents(c+o,f+u,m+p,A+x).normalize(),s[2].setComponents(c+a,f+d,m+y,A+w).normalize(),s[3].setComponents(c-a,f-d,m-y,A-w).normalize(),i)s[4].setComponents(l,h,g,T).normalize(),s[5].setComponents(c-l,f-h,m-g,A-T).normalize();else if(s[4].setComponents(c-l,f-h,m-g,A-T).normalize(),t===oi)s[5].setComponents(c+l,f+h,m+g,A+T).normalize();else if(t===Oo)s[5].setComponents(l,h,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);let t=Iy.distanceTo(e.center);return Xs.radius=.7071067811865476+t,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(yc.x=s.normal.x>0?e.max.x:e.min.x,yc.y=s.normal.y>0?e.max.y:e.min.y,yc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Jr=class extends mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Lc=new V,Dc=new V,bp=new Ke,No=new Es,vc=new wn,Bu=new V,_p=new V,tr=class extends St{constructor(e=new on,t=new Jr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Lc.fromBufferAttribute(t,s-1),Dc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Lc.distanceTo(Dc);e.setAttribute("lineDistance",new Pt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vc.copy(i.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,e.ray.intersectsSphere(vc)===!1)return;bp.copy(s).invert(),No.copy(e.ray).applyMatrix4(bp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let y=f,g=p-1;y<g;y+=c){let m=u.getX(y),x=u.getX(y+1),w=xc(this,e,No,l,m,x,y);w&&t.push(w)}if(this.isLineLoop){let y=u.getX(p-1),g=u.getX(f),m=xc(this,e,No,l,y,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=f,g=p-1;y<g;y+=c){let m=xc(this,e,No,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=xc(this,e,No,l,p-1,f,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xc(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Lc.fromBufferAttribute(a,s),Dc.fromBufferAttribute(a,r),t.distanceSqToSegment(Lc,Dc,Bu,_p)>i)return;Bu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Bu);if(!(c<e.near||c>e.far))return{distance:c,point:_p.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Sp=new V,Mp=new V,jo=class extends tr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Sp.fromBufferAttribute(t,s),Mp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Sp.distanceTo(Mp);e.setAttribute("lineDistance",new Pt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Zo=class extends tr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Qr=class extends mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wp=new Ke,Wu=new Es,bc=new wn,_c=new V,Ko=class extends St{constructor(e=new on,t=new Qr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bc.copy(i.boundingSphere),bc.applyMatrix4(s),bc.radius+=r,e.ray.intersectsSphere(bc)===!1)return;wp.copy(s).invert(),Wu.copy(e.ray).applyMatrix4(wp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=h,y=f;p<y;p++){let g=c.getX(p);_c.fromBufferAttribute(d,g),Tp(_c,g,l,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=h,y=f;p<y;p++)_c.fromBufferAttribute(d,p),Tp(_c,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tp(n,e,t,i,s,r,o){let a=Wu.distanceSqToPoint(n);if(a<t){let l=new V;Wu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Jo=class extends Ht{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qo=class extends Ht{constructor(e,t,i=Rs,s,r,o,a=Kt,l=Kt,c,u=$r,d=1){if(u!==$r&&u!==ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ea=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ta=class n extends on{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,y=[],g=i/2,m=0;x(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(f,2));function x(){let T=new V,A=new V,_=0,S=(t-e)/i;for(let M=0;M<=r;M++){let v=[],b=M/r,E=b*(t-e)+e;for(let R=0;R<=s;R++){let L=R/s,z=L*l+a,D=Math.sin(z),N=Math.cos(z);A.x=E*D,A.y=-b*i+g,A.z=E*N,d.push(A.x,A.y,A.z),T.set(D,S,N).normalize(),h.push(T.x,T.y,T.z),f.push(L,1-b),v.push(p++)}y.push(v)}for(let M=0;M<s;M++)for(let v=0;v<r;v++){let b=y[v][M],E=y[v+1][M],R=y[v+1][M+1],L=y[v][M+1];(e>0||v!==0)&&(u.push(b,E,L),_+=3),(t>0||v!==r-1)&&(u.push(E,R,L),_+=3)}c.addGroup(m,_,0),m+=_}function w(T){let A=p,_=new Qe,S=new V,M=0,v=T===!0?e:t,b=T===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,g*b,0),h.push(0,b,0),f.push(.5,.5),p++;let E=p;for(let R=0;R<=s;R++){let z=R/s*l+a,D=Math.cos(z),N=Math.sin(z);S.x=v*N,S.y=g*b,S.z=v*D,d.push(S.x,S.y,S.z),h.push(0,b,0),_.x=D*.5+.5,_.y=N*.5*b+.5,f.push(_.x,_.y),p++}for(let R=0;R<s;R++){let L=A+R,z=E+R;T===!0?u.push(z,z+1,L):u.push(z+1,z,L),M+=3}c.addGroup(m,M,T===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var es=class n extends on{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,f=[],p=[],y=[],g=[];for(let m=0;m<u;m++){let x=m*h-o;for(let w=0;w<c;w++){let T=w*d-r;p.push(T,-x,0),y.push(0,0,1),g.push(w/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let w=x+c*m,T=x+c*(m+1),A=x+1+c*(m+1),_=x+1+c*m;f.push(w,T,_),f.push(T,A,_)}this.setIndex(f),this.setAttribute("position",new Pt(p,3)),this.setAttribute("normal",new Pt(y,3)),this.setAttribute("uv",new Pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var na=class n extends on{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new V,h=new V,f=[],p=[],y=[],g=[];for(let m=0;m<=i;m++){let x=[],w=m/i,T=0;m===0&&o===0?T=.5/t:m===i&&l===Math.PI&&(T=-.5/t);for(let A=0;A<=t;A++){let _=A/t;d.x=-e*Math.cos(s+_*r)*Math.sin(o+w*a),d.y=e*Math.cos(o+w*a),d.z=e*Math.sin(s+_*r)*Math.sin(o+w*a),p.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),g.push(_+T,1-w),x.push(c++)}u.push(x)}for(let m=0;m<i;m++)for(let x=0;x<t;x++){let w=u[m][x+1],T=u[m][x],A=u[m+1][x],_=u[m+1][x+1];(m!==0||o>0)&&f.push(w,T,_),(m!==i-1||l<Math.PI)&&f.push(T,A,_)}this.setIndex(f),this.setAttribute("position",new Pt(p,3)),this.setAttribute("normal",new Pt(y,3)),this.setAttribute("uv",new Pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ia=class n extends on{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new V,d=new V,h=new V;for(let f=0;f<=i;f++)for(let p=0;p<=s;p++){let y=p/s*r,g=f/i*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(y),d.y=(e+t*Math.cos(g))*Math.sin(y),d.z=t*Math.sin(g),a.push(d.x,d.y,d.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(p/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=s;p++){let y=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,x=(s+1)*f+p;o.push(y,g,x),o.push(g,m,x)}this.setIndex(o),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(l,3)),this.setAttribute("uv",new Pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Dt=class extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tn=class extends Dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var sa=class extends mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nc=class extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uc=class extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Py(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ly(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Ap(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function Mm(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var ts=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bc=class extends ts{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hu,endingEnd:Hu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $u:r=e,a=2*t-i;break;case Vu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $u:o=e,l=2*i-t;break;case Vu:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),y=p*p,g=y*p,m=-h*g+2*h*y-h*p,x=(1+h)*g+(-1.5-2*h)*y+(-.5+h)*p+1,w=(-1-f)*g+(1.5+f)*y+.5*p,T=f*g-f*y;for(let A=0;A!==a;++A)r[A]=m*o[u+A]+x*o[c+A]+w*o[l+A]+T*o[d+A];return r}},Fc=class extends ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},kc=class extends ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},An=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sc(t,this.TimeBufferType),this.values=Sc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Sc(e.times,Array),values:Sc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ks:t=this.InterpolantFactoryMethodDiscrete;break;case Js:t=this.InterpolantFactoryMethodLinear;break;case Mc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Js;case this.InterpolantFactoryMethodSmooth:return Mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Py(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Mc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,h=d-i,f=d+i;for(let p=0;p!==i;++p){let y=t[d+p];if(y!==t[h+p]||y!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Js;var ns=class extends An{constructor(e,t,i){super(e,t,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Ks;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends An{constructor(e,t,i,s){super(e,t,i,s)}};ra.prototype.ValueTypeName="color";var Ci=class extends An{constructor(e,t,i,s){super(e,t,i,s)}};Ci.prototype.ValueTypeName="number";var Oc=class extends ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ri=class extends An{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Oc(this.times,this.values,this.getValueSize(),e)}};Ri.prototype.ValueTypeName="quaternion";Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends An{constructor(e,t,i){super(e,t,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Ks;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends An{constructor(e,t,i,s){super(e,t,i,s)}};Ii.prototype.ValueTypeName="vector";var oa=class{constructor(e="",t=-1,i=[],s=cm){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(Ny(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(An.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Ly(l);l=Ap(l,1,u),c=Ap(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ci(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let d=u[1],h=s[d];h||(s[d]=h=[]),h.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(d,h,f,p,y){if(f.length!==0){let g=[],m=[];Mm(f,g,m,p),g.length!==0&&y.push(new d(h,g,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let d=0;d<c.length;d++){let h=c[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},p;for(p=0;p<h.length;p++)if(h[p].morphTargets)for(let y=0;y<h[p].morphTargets.length;y++)f[h[p].morphTargets[y]]=-1;for(let y in f){let g=[],m=[];for(let x=0;x!==h[p].morphTargets.length;++x){let w=h[p];g.push(w.time),m.push(w.morphTarget===y?1:0)}s.push(new Ci(".morphTargetInfluence["+y+"]",g,m))}l=f.length*o}else{let f=".bones["+t[d].name+"]";i(Ii,f+".position",h,"pos",s),i(Ri,f+".quaternion",h,"rot",s),i(Ii,f+".scale",h,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Dy(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ci;case"vector":case"vector2":case"vector3":case"vector4":return Ii;case"color":return ra;case"quaternion":return Ri;case"bool":case"boolean":return ns;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Ny(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Dy(n.type);if(n.times===void 0){let t=[],i=[];Mm(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Ti={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},zc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},wm=new zc,Pi=class{constructor(e){this.manager=e!==void 0?e:wm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zi={},qu=class extends Error{constructor(e,t){super(e),this.response=t}},eo=class extends Pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ti.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Zi[e]!==void 0){Zi[e].push({onLoad:t,onProgress:i,onError:s});return}Zi[e]=[],Zi[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Zi[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,p=f!==0,y=0,g=new ReadableStream({start(m){x();function x(){d.read().then(({done:w,value:T})=>{if(w)m.close();else{y+=T.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:f});for(let _=0,S=u.length;_<S;_++){let M=u[_];M.onProgress&&M.onProgress(A)}m.enqueue(T),x()}},w=>{m.error(w)})}}});return new Response(g)}else throw new qu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Ti.add(`file:${e}`,c);let u=Zi[e];delete Zi[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Zi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Zi[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Or=new WeakMap,Hc=class extends Pi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ti.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Or.get(o);d===void 0&&(d=[],Or.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Vr("img");function l(){u(),t&&t(this);let d=Or.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Or.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),Ti.remove(`image:${e}`);let h=Or.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}Or.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ti.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var nr=class extends Pi{constructor(e){super(e)}load(e,t,i,s){let r=new Ht,o=new Hc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},ir=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},aa=class extends ir{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fu=new Ke,Ep=new V,Cp=new V,ca=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ep.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ep),Cp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cp),t.updateMatrixWorld(),Fu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xu=class extends ca{constructor(){super(new kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Qs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},la=class extends ir{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Xu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Rp=new Ke,Uo=new V,ku=new V,Yu=class extends ca{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qe(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Uo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Uo),ku.copy(i.position),ku.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ku),i.updateMatrixWorld(),s.makeTranslation(-Uo.x,-Uo.y,-Uo.z),Rp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rp,i.coordinateSystem,i.reversedDepth)}},sr=class extends ir{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Yu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ss=class extends Vo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ju=class extends ca{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new ju}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var os=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ou=new WeakMap,ua=class extends Pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ti.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Ou.has(o)===!0)s&&s(Ou.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ti.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ou.set(l,c),Ti.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ti.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $c=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},da=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var vd="\\[\\]\\.:\\/",Uy=new RegExp("["+vd+"]","g"),xd="[^"+vd+"]",By="[^"+vd.replace("\\.","")+"]",Fy=/((?:WC+[\/:])*)/.source.replace("WC",xd),ky=/(WCOD+)?/.source.replace("WCOD",By),Oy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xd),zy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xd),Hy=new RegExp("^"+Fy+ky+Oy+zy+"$"),$y=["material","materials","bones","map"],Zu=class{constructor(e,t,i){let s=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Uy,"")}static parseTrackName(e){let t=Hy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$y.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Zu;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iw=new Float32Array(1);var Ip=new Ke,ha=class{constructor(e,t,i=0,s=1/0){this.ray=new Es(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ip.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ip),this}intersectObject(e,t=!0,i=[]){return Ku(e,this,i,t),i.sort(Pp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ku(e[s],this,i,t);return i.sort(Pp),i}};function Pp(n,e){return n.distance-e.distance}function Ku(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Ku(r[o],e,t,!0)}}function bd(n,e,t,i){let s=Vy(i);switch(t){case cd:return n*e;case sl:return n*e/s.components*s.byteLength;case rl:return n*e/s.components*s.byteLength;case ud:return n*e*2/s.components*s.byteLength;case ol:return n*e*2/s.components*s.byteLength;case ld:return n*e*3/s.components*s.byteLength;case Bn:return n*e*4/s.components*s.byteLength;case al:return n*e*4/s.components*s.byteLength;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ga:case ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ll:case dl:return Math.max(n,16)*Math.max(e,8)/4;case cl:case ul:return Math.max(n,8)*Math.max(e,8)/2;case hl:case fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case yl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _l:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Al:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case El:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Rl:case Il:case Pl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ll:case Dl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Nl:case Ul:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vy(n){switch(n){case di:case sd:return{byteLength:1,components:1};case no:case rd:case io:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case Rs:case tl:case jn:return{byteLength:4,components:1};case od:case ad:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ym(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Wy(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<d.length;f++){let p=d[h],y=d[f];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++h,d[h]=y)}d.length=h+1;for(let f=0,p=d.length;f<p;f++){let y=d[f];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var qy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Yy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ky=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Qy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ev=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,tv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,rv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ov=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,mv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,gv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,yv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,vv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_v=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Tv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Av=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ev=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Nv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,kv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ov=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$v=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Gv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,tx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ox=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ax=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,cx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,px=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_x=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Rx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ix=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ox=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Jx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,eb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ob=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ab=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ub=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,db=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,hb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,bb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_b=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Mb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tt={alphahash_fragment:qy,alphahash_pars_fragment:Xy,alphamap_fragment:Yy,alphamap_pars_fragment:jy,alphatest_fragment:Zy,alphatest_pars_fragment:Ky,aomap_fragment:Jy,aomap_pars_fragment:Qy,batching_pars_vertex:ev,batching_vertex:tv,begin_vertex:nv,beginnormal_vertex:iv,bsdfs:sv,iridescence_fragment:rv,bumpmap_pars_fragment:ov,clipping_planes_fragment:av,clipping_planes_pars_fragment:cv,clipping_planes_pars_vertex:lv,clipping_planes_vertex:uv,color_fragment:dv,color_pars_fragment:hv,color_pars_vertex:fv,color_vertex:pv,common:mv,cube_uv_reflection_fragment:gv,defaultnormal_vertex:yv,displacementmap_pars_vertex:vv,displacementmap_vertex:xv,emissivemap_fragment:bv,emissivemap_pars_fragment:_v,colorspace_fragment:Sv,colorspace_pars_fragment:Mv,envmap_fragment:wv,envmap_common_pars_fragment:Tv,envmap_pars_fragment:Av,envmap_pars_vertex:Ev,envmap_physical_pars_fragment:kv,envmap_vertex:Cv,fog_vertex:Rv,fog_pars_vertex:Iv,fog_fragment:Pv,fog_pars_fragment:Lv,gradientmap_pars_fragment:Dv,lightmap_pars_fragment:Nv,lights_lambert_fragment:Uv,lights_lambert_pars_fragment:Bv,lights_pars_begin:Fv,lights_toon_fragment:Ov,lights_toon_pars_fragment:zv,lights_phong_fragment:Hv,lights_phong_pars_fragment:$v,lights_physical_fragment:Vv,lights_physical_pars_fragment:Gv,lights_fragment_begin:Wv,lights_fragment_maps:qv,lights_fragment_end:Xv,logdepthbuf_fragment:Yv,logdepthbuf_pars_fragment:jv,logdepthbuf_pars_vertex:Zv,logdepthbuf_vertex:Kv,map_fragment:Jv,map_pars_fragment:Qv,map_particle_fragment:ex,map_particle_pars_fragment:tx,metalnessmap_fragment:nx,metalnessmap_pars_fragment:ix,morphinstance_vertex:sx,morphcolor_vertex:rx,morphnormal_vertex:ox,morphtarget_pars_vertex:ax,morphtarget_vertex:cx,normal_fragment_begin:lx,normal_fragment_maps:ux,normal_pars_fragment:dx,normal_pars_vertex:hx,normal_vertex:fx,normalmap_pars_fragment:px,clearcoat_normal_fragment_begin:mx,clearcoat_normal_fragment_maps:gx,clearcoat_pars_fragment:yx,iridescence_pars_fragment:vx,opaque_fragment:xx,packing:bx,premultiplied_alpha_fragment:_x,project_vertex:Sx,dithering_fragment:Mx,dithering_pars_fragment:wx,roughnessmap_fragment:Tx,roughnessmap_pars_fragment:Ax,shadowmap_pars_fragment:Ex,shadowmap_pars_vertex:Cx,shadowmap_vertex:Rx,shadowmask_pars_fragment:Ix,skinbase_vertex:Px,skinning_pars_vertex:Lx,skinning_vertex:Dx,skinnormal_vertex:Nx,specularmap_fragment:Ux,specularmap_pars_fragment:Bx,tonemapping_fragment:Fx,tonemapping_pars_fragment:kx,transmission_fragment:Ox,transmission_pars_fragment:zx,uv_pars_fragment:Hx,uv_pars_vertex:$x,uv_vertex:Vx,worldpos_vertex:Gx,background_vert:Wx,background_frag:qx,backgroundCube_vert:Xx,backgroundCube_frag:Yx,cube_vert:jx,cube_frag:Zx,depth_vert:Kx,depth_frag:Jx,distanceRGBA_vert:Qx,distanceRGBA_frag:eb,equirect_vert:tb,equirect_frag:nb,linedashed_vert:ib,linedashed_frag:sb,meshbasic_vert:rb,meshbasic_frag:ob,meshlambert_vert:ab,meshlambert_frag:cb,meshmatcap_vert:lb,meshmatcap_frag:ub,meshnormal_vert:db,meshnormal_frag:hb,meshphong_vert:fb,meshphong_frag:pb,meshphysical_vert:mb,meshphysical_frag:gb,meshtoon_vert:yb,meshtoon_frag:vb,points_vert:xb,points_frag:bb,shadow_vert:_b,shadow_frag:Sb,sprite_vert:Mb,sprite_frag:wb},Me={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Di={basic:{uniforms:an([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:an([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ze(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:an([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:an([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:an([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new ze(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:an([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:an([Me.points,Me.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:an([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:an([Me.common,Me.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:an([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:an([Me.sprite,Me.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:an([Me.common,Me.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:an([Me.lights,Me.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Di.physical={uniforms:an([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Fl={r:0,b:0,g:0},lr=new Yn,Tb=new Ke;function Ab(n,e,t,i,s,r,o){let a=new ze(0),l=r===!0?0:1,c,u,d=null,h=0,f=null;function p(w){let T=w.isScene===!0?w.background:null;return T&&T.isTexture&&(T=(w.backgroundBlurriness>0?t:e).get(T)),T}function y(w){let T=!1,A=p(w);A===null?m(a,l):A&&A.isColor&&(m(A,1),T=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(w,T){let A=p(T);A&&(A.isCubeTexture||A.mapping===fa)?(u===void 0&&(u=new et(new Ei(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:cr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,S,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),lr.copy(T.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Tb.makeRotationFromEuler(lr)),u.material.toneMapped=ot.getTransfer(A.colorSpace)!==ft,(d!==A||h!==A.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=A,h=A.version,f=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new et(new es(2,2),new li({name:"BackgroundMaterial",uniforms:cr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ot.getTransfer(A.colorSpace)!==ft,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||h!==A.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=A,h=A.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,T){w.getRGB(Fl,yd(n)),i.buffers.color.setClear(Fl.r,Fl.g,Fl.b,T,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,T=1){a.set(w),l=T,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(a,l)},render:y,addToRenderList:g,dispose:x}}function Eb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(b,E,R,L,z){let D=!1,N=d(L,R,E);r!==N&&(r=N,c(r.object)),D=f(b,L,R,z),D&&p(b,L,R,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,T(b,E,R,L),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,E,R){let L=R.wireframe===!0,z=i[b.id];z===void 0&&(z={},i[b.id]=z);let D=z[E.id];D===void 0&&(D={},z[E.id]=D);let N=D[L];return N===void 0&&(N=h(l()),D[L]=N),N}function h(b){let E=[],R=[],L=[];for(let z=0;z<t;z++)E[z]=0,R[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:L,object:b,attributes:{},index:null}}function f(b,E,R,L){let z=r.attributes,D=E.attributes,N=0,k=R.getAttributes();for(let H in k)if(k[H].location>=0){let W=z[H],le=D[H];if(le===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(le=b.instanceColor)),W===void 0||W.attribute!==le||le&&W.data!==le.data)return!0;N++}return r.attributesNum!==N||r.index!==L}function p(b,E,R,L){let z={},D=E.attributes,N=0,k=R.getAttributes();for(let H in k)if(k[H].location>=0){let W=D[H];W===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(W=b.instanceColor));let le={};le.attribute=W,W&&W.data&&(le.data=W.data),z[H]=le,N++}r.attributes=z,r.attributesNum=N,r.index=L}function y(){let b=r.newAttributes;for(let E=0,R=b.length;E<R;E++)b[E]=0}function g(b){m(b,0)}function m(b,E){let R=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;R[b]=1,L[b]===0&&(n.enableVertexAttribArray(b),L[b]=1),z[b]!==E&&(n.vertexAttribDivisor(b,E),z[b]=E)}function x(){let b=r.newAttributes,E=r.enabledAttributes;for(let R=0,L=E.length;R<L;R++)E[R]!==b[R]&&(n.disableVertexAttribArray(R),E[R]=0)}function w(b,E,R,L,z,D,N){N===!0?n.vertexAttribIPointer(b,E,R,z,D):n.vertexAttribPointer(b,E,R,L,z,D)}function T(b,E,R,L){y();let z=L.attributes,D=R.getAttributes(),N=E.defaultAttributeValues;for(let k in D){let H=D[k];if(H.location>=0){let q=z[k];if(q===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),q!==void 0){let W=q.normalized,le=q.itemSize,we=e.get(q);if(we===void 0)continue;let ke=we.buffer,J=we.type,ie=we.bytesPerElement,F=J===n.INT||J===n.UNSIGNED_INT||q.gpuType===tl;if(q.isInterleavedBufferAttribute){let j=q.data,re=j.stride,xe=q.offset;if(j.isInstancedInterleavedBuffer){for(let ye=0;ye<H.locationSize;ye++)m(H.location+ye,j.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ye=0;ye<H.locationSize;ye++)g(H.location+ye);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let ye=0;ye<H.locationSize;ye++)w(H.location+ye,le/H.locationSize,J,W,re*ie,(xe+le/H.locationSize*ye)*ie,F)}else{if(q.isInstancedBufferAttribute){for(let j=0;j<H.locationSize;j++)m(H.location+j,q.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let j=0;j<H.locationSize;j++)g(H.location+j);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let j=0;j<H.locationSize;j++)w(H.location+j,le/H.locationSize,J,W,le*ie,le/H.locationSize*j*ie,F)}}else if(N!==void 0){let W=N[k];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(H.location,W);break;case 3:n.vertexAttrib3fv(H.location,W);break;case 4:n.vertexAttrib4fv(H.location,W);break;default:n.vertexAttrib1fv(H.location,W)}}}}x()}function A(){M();for(let b in i){let E=i[b];for(let R in E){let L=E[R];for(let z in L)u(L[z].object),delete L[z];delete E[R]}delete i[b]}}function _(b){if(i[b.id]===void 0)return;let E=i[b.id];for(let R in E){let L=E[R];for(let z in L)u(L[z].object),delete L[z];delete E[R]}delete i[b.id]}function S(b){for(let E in i){let R=i[E];if(R[b.id]===void 0)continue;let L=R[b.id];for(let z in L)u(L[z].object),delete L[z];delete R[b.id]}}function M(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:v,dispose:A,releaseStatesOfGeometry:_,releaseStatesOfProgram:S,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function Cb(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let f=0;for(let p=0;p<d;p++)f+=u[p];t.update(f,i,1)}function l(c,u,d,h){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],u[p],h[p]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,d);let p=0;for(let y=0;y<d;y++)p+=u[y]*h[y];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Rb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Bn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let M=S===io&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==di&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==jn&&!M)}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:T,vertexTextures:A,maxSamples:_}}function Ib(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Mi,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let x=r?0:i,w=x*4,T=m.clippingState||null;l.value=T,T=u(p,h,w,f);for(let A=0;A!==w;++A)T[A]=t[A];m.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,p){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=f+y*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,T=f;w!==y;++w,T+=4)o.copy(d[w]).applyMatrix4(x,a),o.normal.toArray(g,T),g[T+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function Pb(n){let e=new WeakMap;function t(o,a){return a===Jc?o.mapping=rr:a===Qc&&(o.mapping=or),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Jc||a===Qc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Pc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var co=4,Tm=[.125,.215,.35,.446,.526,.582],hr=20,_d=new ss,Am=new ze,Sd=null,Md=0,wd=0,Td=!1,dr=(1+Math.sqrt(5))/2,ao=1/dr,Em=[new V(-dr,ao,0),new V(dr,ao,0),new V(-ao,0,dr),new V(ao,0,dr),new V(0,dr,-ao),new V(0,dr,ao),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Lb=new V,Is=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Lb}=r;Sd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),wd=this._renderer.getActiveMipmapLevel(),Td=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Im(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sd,Md,wd),this._renderer.xr.enabled=Td,e.scissorTest=!1,kl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rr||e.mapping===or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),wd=this._renderer.getActiveMipmapLevel(),Td=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:io,format:Bn,colorSpace:Jt,depthBuffer:!1},s=Cm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cm(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Db(r)),this._blurMaterial=Nb(r,e,t)}return s}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,_d)}_sceneToCubeUV(e,t,i,s,r){let l=new kt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(Am),d.toneMapping=cs,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let y=new rn({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),g=new et(new Ei,y),m=!1,x=e.background;x?x.isColor&&(y.color.copy(x),e.background=null,m=!0):(y.color.copy(Am),m=!0);for(let w=0;w<6;w++){let T=w%3;T===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[w],r.y,r.z)):T===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[w]));let A=this._cubeSize;kl(s,T*A,w>2?A:0,A,A),d.setRenderTarget(s),m&&d.render(g,l),d.render(e,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===rr||e.mapping===or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Im()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;kl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,_d)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Em[(s-r-1)%Em.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new et(this._lodPlanes[s],c),h=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*hr-1),y=r/p,g=isFinite(r)?1+Math.floor(u*y):hr;g>hr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hr}`);let m=[],x=0;for(let S=0;S<hr;++S){let M=S/y,v=Math.exp(-M*M/2);m.push(v),S===0?x+=v:S<g&&(x+=2*v)}for(let S=0;S<m.length;S++)m[S]=m[S]/x;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:w}=this;h.dTheta.value=p,h.mipInt.value=w-i;let T=this._sizeLods[s],A=3*T*(s>w-co?s-w+co:0),_=4*(this._cubeSize-T);kl(t,A,_,3*T,2*T),l.setRenderTarget(t),l.render(d,_d)}};function Db(n){let e=[],t=[],i=[],s=n,r=n-co+1+Tm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-co?l=Tm[o-n+co-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,p=6,y=3,g=2,m=1,x=new Float32Array(y*p*f),w=new Float32Array(g*p*f),T=new Float32Array(m*p*f);for(let _=0;_<f;_++){let S=_%3*2/3-1,M=_>2?0:-1,v=[S,M,0,S+2/3,M,0,S+2/3,M+1,0,S,M,0,S+2/3,M+1,0,S,M+1,0];x.set(v,y*p*_),w.set(h,g*p*_);let b=[_,_,_,_,_,_];T.set(b,m*p*_)}let A=new on;A.setAttribute("position",new zt(x,y)),A.setAttribute("uv",new zt(w,g)),A.setAttribute("faceIndex",new zt(T,m)),e.push(A),s>co&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Cm(n,e,t){let i=new Ai(n,e,t);return i.texture.mapping=fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function kl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Nb(n,e,t){let i=new Float32Array(hr),s=new V(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ud(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Rm(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ud(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Im(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ud(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Ud(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ub(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Jc||l===Qc,u=l===rr||l===or;if(c||u){let d=e.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Is(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Is(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Bb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Gr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Fb(n,e,t,i){let s={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",o),delete s[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let f in h)e.update(h[f],n.ARRAY_BUFFER)}function c(d){let h=[],f=d.index,p=d.attributes.position,y=0;if(f!==null){let x=f.array;y=f.version;for(let w=0,T=x.length;w<T;w+=3){let A=x[w+0],_=x[w+1],S=x[w+2];h.push(A,_,_,S,S,A)}}else if(p!==void 0){let x=p.array;y=p.version;for(let w=0,T=x.length/3-1;w<T;w+=3){let A=w+0,_=w+1,S=w+2;h.push(A,_,_,S,S,A)}}else return;let g=new(gd(h)?$o:Ho)(h,1);g.version=y;let m=r.get(d);m&&e.remove(m),r.set(d,g)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function kb(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*o),t.update(f,i,1)}function c(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,h*o,p),t.update(f,i,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,i,1)}function d(h,f,p,y){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)c(h[m]/o,f[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,h,0,y,0,p);let m=0;for(let x=0;x<p;x++)m+=f[x]*y[x];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Ob(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function zb(n,e,t){let i=new WeakMap,s=new lt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let v=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",v)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),y===!0&&(w=3);let T=a.attributes.position.count*w,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let _=new Float32Array(T*A*4*d),S=new zo(_,T,A,d);S.type=jn,S.needsUpdate=!0;let M=w*4;for(let b=0;b<d;b++){let E=g[b],R=m[b],L=x[b],z=T*A*4*b;for(let D=0;D<E.count;D++){let N=D*M;f===!0&&(s.fromBufferAttribute(E,D),_[z+N+0]=s.x,_[z+N+1]=s.y,_[z+N+2]=s.z,_[z+N+3]=0),p===!0&&(s.fromBufferAttribute(R,D),_[z+N+4]=s.x,_[z+N+5]=s.y,_[z+N+6]=s.z,_[z+N+7]=0),y===!0&&(s.fromBufferAttribute(L,D),_[z+N+8]=s.x,_[z+N+9]=s.y,_[z+N+10]=s.z,_[z+N+11]=L.itemSize===4?s.w:1)}}h={count:d,texture:S,size:new Qe(T,A)},i.set(a,h),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Hb(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var jm=new Ht,Pm=new Qo(1,1),Zm=new zo,Km=new Rc,Jm=new Go,Lm=[],Dm=[],Nm=new Float32Array(16),Um=new Float32Array(9),Bm=new Float32Array(4);function ho(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Lm[s];if(r===void 0&&(r=new Float32Array(s),Lm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zl(n,e){let t=Dm[e];t===void 0&&(t=new Int32Array(e),Dm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $b(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function Gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function Wb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function qb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if($t(t,i))return;Bm.set(i),n.uniformMatrix2fv(this.addr,!1,Bm),Vt(t,i)}}function Xb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if($t(t,i))return;Um.set(i),n.uniformMatrix3fv(this.addr,!1,Um),Vt(t,i)}}function Yb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if($t(t,i))return;Nm.set(i),n.uniformMatrix4fv(this.addr,!1,Nm),Vt(t,i)}}function jb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Zb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function Kb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function Jb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function Qb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function t_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function n_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function i_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Pm.compareFunction=hd,r=Pm):r=jm,t.setTexture2D(e||r,s)}function s_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Km,s)}function r_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Jm,s)}function o_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Zm,s)}function a_(n){switch(n){case 5126:return $b;case 35664:return Vb;case 35665:return Gb;case 35666:return Wb;case 35674:return qb;case 35675:return Xb;case 35676:return Yb;case 5124:case 35670:return jb;case 35667:case 35671:return Zb;case 35668:case 35672:return Kb;case 35669:case 35673:return Jb;case 5125:return Qb;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return o_}}function c_(n,e){n.uniform1fv(this.addr,e)}function l_(n,e){let t=ho(e,this.size,2);n.uniform2fv(this.addr,t)}function u_(n,e){let t=ho(e,this.size,3);n.uniform3fv(this.addr,t)}function d_(n,e){let t=ho(e,this.size,4);n.uniform4fv(this.addr,t)}function h_(n,e){let t=ho(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function f_(n,e){let t=ho(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function p_(n,e){let t=ho(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function m_(n,e){n.uniform1iv(this.addr,e)}function g_(n,e){n.uniform2iv(this.addr,e)}function y_(n,e){n.uniform3iv(this.addr,e)}function v_(n,e){n.uniform4iv(this.addr,e)}function x_(n,e){n.uniform1uiv(this.addr,e)}function b_(n,e){n.uniform2uiv(this.addr,e)}function __(n,e){n.uniform3uiv(this.addr,e)}function S_(n,e){n.uniform4uiv(this.addr,e)}function M_(n,e,t){let i=this.cache,s=e.length,r=zl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||jm,r[o])}function w_(n,e,t){let i=this.cache,s=e.length,r=zl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Km,r[o])}function T_(n,e,t){let i=this.cache,s=e.length,r=zl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Jm,r[o])}function A_(n,e,t){let i=this.cache,s=e.length,r=zl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Zm,r[o])}function E_(n){switch(n){case 5126:return c_;case 35664:return l_;case 35665:return u_;case 35666:return d_;case 35674:return h_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return y_;case 35669:case 35673:return v_;case 5125:return x_;case 36294:return b_;case 36295:return __;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return A_}}var Ed=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=a_(t.type)}},Cd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E_(t.type)}},Rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ad=/(\w+)(\])?(\[|\.)?/g;function Fm(n,e){n.seq.push(e),n.map[e.id]=e}function C_(n,e,t){let i=n.name,s=i.length;for(Ad.lastIndex=0;;){let r=Ad.exec(i),o=Ad.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fm(t,c===void 0?new Ed(a,n,e):new Cd(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Rd(a),Fm(t,d)),t=d}}}var lo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);C_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function km(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var R_=37297,I_=0;function P_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Om=new Je;function L_(n){ot._getMatrix(Om,ot.workingColorSpace,n);let e=`mat3( ${Om.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case ko:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function zm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+P_(n.getShaderSource(e),a)}else return r}function D_(n,e){let t=L_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function N_(n,e){let t;switch(e){case em:t="Linear";break;case tm:t="Reinhard";break;case nm:t="Cineon";break;case im:t="ACESFilmic";break;case rm:t="AgX";break;case om:t="Neutral";break;case sm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ol=new V;function U_(){ot.getLuminanceCoefficients(Ol);let n=Ol.x.toFixed(4),e=Ol.y.toFixed(4),t=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function F_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function k_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function xa(n){return n!==""}function Hm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $m(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var O_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Id(n){return n.replace(O_,H_)}var z_=new Map;function H_(n,e){let t=tt[e];if(t===void 0){let i=z_.get(e);if(i!==void 0)t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Id(t)}var $_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vm(n){return n.replace($_,V_)}function V_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gm(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function G_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Qu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Vc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function W_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rr:case or:e="ENVMAP_TYPE_CUBE";break;case fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function q_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case or:e="ENVMAP_MODE_REFRACTION";break}return e}function X_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Kc:e="ENVMAP_BLENDING_MULTIPLY";break;case Jp:e="ENVMAP_BLENDING_MIX";break;case Qp:e="ENVMAP_BLENDING_ADD";break}return e}function Y_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function j_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=G_(t),c=W_(t),u=q_(t),d=X_(t),h=Y_(t),f=B_(t),p=F_(r),y=s.createProgram(),g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xa).join(`
`),m.length>0&&(m+=`
`)):(g=[Gm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),m=[Gm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?tt.tonemapping_pars_fragment:"",t.toneMapping!==cs?N_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,D_("linearToOutputTexel",t.outputColorSpace),U_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),o=Id(o),o=Hm(o,t),o=$m(o,t),a=Id(a),a=Hm(a,t),a=$m(a,t),o=Vm(o),a=Vm(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=x+g+o,T=x+m+a,A=km(s,s.VERTEX_SHADER,w),_=km(s,s.FRAGMENT_SHADER,T);s.attachShader(y,A),s.attachShader(y,_),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function S(E){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(y)||"",L=s.getShaderInfoLog(A)||"",z=s.getShaderInfoLog(_)||"",D=R.trim(),N=L.trim(),k=z.trim(),H=!0,q=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,A,_);else{let W=zm(s,A,"vertex"),le=zm(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+W+`
`+le)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||k==="")&&(q=!1);q&&(E.diagnostics={runnable:H,programLog:D,vertexShader:{log:N,prefix:g},fragmentShader:{log:k,prefix:m}})}s.deleteShader(A),s.deleteShader(_),M=new lo(s,y),v=k_(s,y)}let M;this.getUniforms=function(){return M===void 0&&S(this),M};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,R_)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I_++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=_,this}var Z_=0,Pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ld(e),t.set(e,i)),i}},Ld=class{constructor(e){this.id=Z_++,this.code=e,this.usedTimes=0}};function K_(n,e,t,i,s,r,o){let a=new qr,l=new Pd,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,b,E,R,L){let z=R.fog,D=L.geometry,N=v.isMeshStandardMaterial?R.environment:null,k=(v.isMeshStandardMaterial?t:e).get(v.envMap||N),H=k&&k.mapping===fa?k.image.height:null,q=p[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,le=W!==void 0?W.length:0,we=0;D.morphAttributes.position!==void 0&&(we=1),D.morphAttributes.normal!==void 0&&(we=2),D.morphAttributes.color!==void 0&&(we=3);let ke,J,ie,F;if(q){let dt=Di[q];ke=dt.vertexShader,J=dt.fragmentShader}else ke=v.vertexShader,J=v.fragmentShader,l.update(v),ie=l.getVertexShaderID(v),F=l.getFragmentShaderID(v);let j=n.getRenderTarget(),re=n.state.buffers.depth.getReversed(),xe=L.isInstancedMesh===!0,ye=L.isBatchedMesh===!0,oe=!!v.map,Re=!!v.matcap,U=!!k,qe=!!v.aoMap,Ne=!!v.lightMap,ne=!!v.bumpMap,fe=!!v.normalMap,He=!!v.displacementMap,K=!!v.emissiveMap,pe=!!v.metalnessMap,Fe=!!v.roughnessMap,Ze=v.anisotropy>0,P=v.clearcoat>0,C=v.dispersion>0,Y=v.iridescence>0,te=v.sheen>0,$=v.transmission>0,O=Ze&&!!v.anisotropyMap,me=P&&!!v.clearcoatMap,ae=P&&!!v.clearcoatNormalMap,ve=P&&!!v.clearcoatRoughnessMap,Ce=Y&&!!v.iridescenceMap,ue=Y&&!!v.iridescenceThicknessMap,be=te&&!!v.sheenColorMap,Be=te&&!!v.sheenRoughnessMap,Le=!!v.specularMap,_e=!!v.specularColorMap,Ge=!!v.specularIntensityMap,G=$&&!!v.transmissionMap,he=$&&!!v.thicknessMap,de=!!v.gradientMap,Se=!!v.alphaMap,ce=v.alphaTest>0,se=!!v.alphaHash,Ue=!!v.extensions,Xe=cs;v.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Xe=n.toneMapping);let bt={shaderID:q,shaderType:v.type,shaderName:v.name,vertexShader:ke,fragmentShader:J,defines:v.defines,customVertexShaderID:ie,customFragmentShaderID:F,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:ye,batchingColor:ye&&L._colorsTexture!==null,instancing:xe,instancingColor:xe&&L.instanceColor!==null,instancingMorph:xe&&L.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Jt,alphaToCoverage:!!v.alphaToCoverage,map:oe,matcap:Re,envMap:U,envMapMode:U&&k.mapping,envMapCubeUVHeight:H,aoMap:qe,lightMap:Ne,bumpMap:ne,normalMap:fe,displacementMap:h&&He,emissiveMap:K,normalMapObjectSpace:fe&&v.normalMapType===dm,normalMapTangentSpace:fe&&v.normalMapType===Bl,metalnessMap:pe,roughnessMap:Fe,anisotropy:Ze,anisotropyMap:O,clearcoat:P,clearcoatMap:me,clearcoatNormalMap:ae,clearcoatRoughnessMap:ve,dispersion:C,iridescence:Y,iridescenceMap:Ce,iridescenceThicknessMap:ue,sheen:te,sheenColorMap:be,sheenRoughnessMap:Be,specularMap:Le,specularColorMap:_e,specularIntensityMap:Ge,transmission:$,transmissionMap:G,thicknessMap:he,gradientMap:de,opaque:v.transparent===!1&&v.blending===js&&v.alphaToCoverage===!1,alphaMap:Se,alphaTest:ce,alphaHash:se,combine:v.combine,mapUv:oe&&y(v.map.channel),aoMapUv:qe&&y(v.aoMap.channel),lightMapUv:Ne&&y(v.lightMap.channel),bumpMapUv:ne&&y(v.bumpMap.channel),normalMapUv:fe&&y(v.normalMap.channel),displacementMapUv:He&&y(v.displacementMap.channel),emissiveMapUv:K&&y(v.emissiveMap.channel),metalnessMapUv:pe&&y(v.metalnessMap.channel),roughnessMapUv:Fe&&y(v.roughnessMap.channel),anisotropyMapUv:O&&y(v.anisotropyMap.channel),clearcoatMapUv:me&&y(v.clearcoatMap.channel),clearcoatNormalMapUv:ae&&y(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&y(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&y(v.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&y(v.iridescenceThicknessMap.channel),sheenColorMapUv:be&&y(v.sheenColorMap.channel),sheenRoughnessMapUv:Be&&y(v.sheenRoughnessMap.channel),specularMapUv:Le&&y(v.specularMap.channel),specularColorMapUv:_e&&y(v.specularColorMap.channel),specularIntensityMapUv:Ge&&y(v.specularIntensityMap.channel),transmissionMapUv:G&&y(v.transmissionMap.channel),thicknessMapUv:he&&y(v.thicknessMap.channel),alphaMapUv:Se&&y(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(fe||Ze),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(oe||Se),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:L.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:we,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:oe&&v.map.isVideoTexture===!0&&ot.getTransfer(v.map.colorSpace)===ft,decodeVideoTextureEmissive:K&&v.emissiveMap.isVideoTexture===!0&&ot.getTransfer(v.emissiveMap.colorSpace)===ft,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===En,flipSided:v.side===Qt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ue&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&v.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return bt.vertexUv1s=c.has(1),bt.vertexUv2s=c.has(2),bt.vertexUv3s=c.has(3),c.clear(),bt}function m(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)b.push(E),b.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(x(b,v),w(b,v),b.push(n.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function x(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function w(v,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),v.push(a.mask)}function T(v){let b=p[v.type],E;if(b){let R=Di[b];E=Sm.clone(R.uniforms)}else E=v.uniforms;return E}function A(v,b){let E;for(let R=0,L=u.length;R<L;R++){let z=u[R];if(z.cacheKey===b){E=z,++E.usedTimes;break}}return E===void 0&&(E=new j_(n,b,v,r),u.push(E)),E}function _(v){if(--v.usedTimes===0){let b=u.indexOf(v);u[b]=u[u.length-1],u.pop(),v.destroy()}}function S(v){l.remove(v)}function M(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:T,acquireProgram:A,releaseProgram:_,releaseShaderCache:S,programs:u,dispose:M}}function J_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Q_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Wm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function qm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,h,f,p,y,g){let m=n[e];return m===void 0?(m={id:d.id,object:d,geometry:h,material:f,groupOrder:p,renderOrder:d.renderOrder,z:y,group:g},n[e]=m):(m.id=d.id,m.object=d,m.geometry=h,m.material=f,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=y,m.group=g),e++,m}function a(d,h,f,p,y,g){let m=o(d,h,f,p,y,g);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(d,h,f,p,y,g){let m=o(d,h,f,p,y,g);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(d,h){t.length>1&&t.sort(d||Q_),i.length>1&&i.sort(h||Wm),s.length>1&&s.sort(h||Wm)}function u(){for(let d=e,h=n.length;d<h;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function eS(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new qm,n.set(i,[o])):s>=r.length?(o=new qm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function tS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new ze};break;case"SpotLight":t={position:new V,direction:new V,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function nS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var iS=0;function sS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rS(n){let e=new tS,t=nS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new Ke,o=new Ke;function a(c){let u=0,d=0,h=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let f=0,p=0,y=0,g=0,m=0,x=0,w=0,T=0,A=0,_=0,S=0;c.sort(sS);for(let v=0,b=c.length;v<b;v++){let E=c[v],R=E.color,L=E.intensity,z=E.distance,D=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=R.r*L,d+=R.g*L,h+=R.b*L;else if(E.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(E.sh.coefficients[N],L);S++}else if(E.isDirectionalLight){let N=e.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,H=t.get(E);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=D,i.directionalShadowMatrix[f]=E.shadow.matrix,x++}i.directional[f]=N,f++}else if(E.isSpotLight){let N=e.get(E);N.position.setFromMatrixPosition(E.matrixWorld),N.color.copy(R).multiplyScalar(L),N.distance=z,N.coneCos=Math.cos(E.angle),N.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),N.decay=E.decay,i.spot[y]=N;let k=E.shadow;if(E.map&&(i.spotLightMap[A]=E.map,A++,k.updateMatrices(E),E.castShadow&&_++),i.spotLightMatrix[y]=k.matrix,E.castShadow){let H=t.get(E);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,i.spotShadow[y]=H,i.spotShadowMap[y]=D,T++}y++}else if(E.isRectAreaLight){let N=e.get(E);N.color.copy(R).multiplyScalar(L),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),i.rectArea[g]=N,g++}else if(E.isPointLight){let N=e.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),N.distance=E.distance,N.decay=E.decay,E.castShadow){let k=E.shadow,H=t.get(E);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,H.shadowCameraNear=k.camera.near,H.shadowCameraFar=k.camera.far,i.pointShadow[p]=H,i.pointShadowMap[p]=D,i.pointShadowMatrix[p]=E.shadow.matrix,w++}i.point[p]=N,p++}else if(E.isHemisphereLight){let N=e.get(E);N.skyColor.copy(E.color).multiplyScalar(L),N.groundColor.copy(E.groundColor).multiplyScalar(L),i.hemi[m]=N,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let M=i.hash;(M.directionalLength!==f||M.pointLength!==p||M.spotLength!==y||M.rectAreaLength!==g||M.hemiLength!==m||M.numDirectionalShadows!==x||M.numPointShadows!==w||M.numSpotShadows!==T||M.numSpotMaps!==A||M.numLightProbes!==S)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=T+A-_,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=S,M.directionalLength=f,M.pointLength=p,M.spotLength=y,M.rectAreaLength=g,M.hemiLength=m,M.numDirectionalShadows=x,M.numPointShadows=w,M.numSpotShadows=T,M.numSpotMaps=A,M.numLightProbes=S,i.version=iS++)}function l(c,u){let d=0,h=0,f=0,p=0,y=0,g=u.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let w=c[m];if(w.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(w.isSpotLight){let T=i.spot[f];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(w.isRectAreaLight){let T=i.rectArea[p];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),p++}else if(w.isPointLight){let T=i.point[h];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),h++}else if(w.isHemisphereLight){let T=i.hemi[y];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:i}}function Xm(n){let e=new rS(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function oS(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Xm(n),e.set(s,[a])):r>=o.length?(a=new Xm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var aS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function lS(n,e,t){let i=new Kr,s=new Qe,r=new Qe,o=new lt,a=new Nc({depthPacking:um}),l=new Uc,c={},u=t.maxTextureSize,d={[ci]:Qt,[Qt]:ci,[En]:En},h=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:aS,fragmentShader:cS}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new on;p.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new et(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qu;let m=this.type;this.render=function(_,S,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;let v=n.getRenderTarget(),b=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),R=n.state;R.setBlending(as),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=m!==Li&&this.type===Li,z=m===Li&&this.type!==Li;for(let D=0,N=_.length;D<N;D++){let k=_[D],H=k.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let q=H.getFrameExtents();if(s.multiply(q),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,H.mapSize.y=r.y)),H.map===null||L===!0||z===!0){let le=this.type!==Li?{minFilter:Kt,magFilter:Kt}:{};H.map!==null&&H.map.dispose(),H.map=new Ai(s.x,s.y,le),H.map.texture.name=k.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let W=H.getViewportCount();for(let le=0;le<W;le++){let we=H.getViewport(le);o.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),R.viewport(o),H.updateMatrices(k,le),i=H.getFrustum(),T(S,M,H.camera,k,this.type)}H.isPointLightShadow!==!0&&this.type===Li&&x(H,M),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(v,b,E)};function x(_,S){let M=e.update(y);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Ai(s.x,s.y)),h.uniforms.shadow_pass.value=_.map.texture,h.uniforms.resolution.value=_.mapSize,h.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(S,null,M,h,y,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(S,null,M,f,y,null)}function w(_,S,M,v){let b=null,E=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(E!==void 0)b=E;else if(b=M.isPointLight===!0?l:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let R=b.uuid,L=S.uuid,z=c[R];z===void 0&&(z={},c[R]=z);let D=z[L];D===void 0&&(D=b.clone(),z[L]=D,S.addEventListener("dispose",A)),b=D}if(b.visible=S.visible,b.wireframe=S.wireframe,v===Li?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:d[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let R=n.properties.get(b);R.light=M}return b}function T(_,S,M,v,b){if(_.visible===!1)return;if(_.layers.test(S.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&b===Li)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let L=e.update(_),z=_.material;if(Array.isArray(z)){let D=L.groups;for(let N=0,k=D.length;N<k;N++){let H=D[N],q=z[H.materialIndex];if(q&&q.visible){let W=w(_,q,v,b);_.onBeforeShadow(n,_,S,M,L,W,H),n.renderBufferDirect(M,null,L,W,_,H),_.onAfterShadow(n,_,S,M,L,W,H)}}}else if(z.visible){let D=w(_,z,v,b);_.onBeforeShadow(n,_,S,M,L,D,null),n.renderBufferDirect(M,null,L,D,_,null),_.onAfterShadow(n,_,S,M,L,D,null)}}let R=_.children;for(let L=0,z=R.length;L<z;L++)T(R[L],S,M,v,b)}function A(_){_.target.removeEventListener("dispose",A);for(let M in c){let v=c[M],b=_.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}var uS={[Gc]:Wc,[qc]:jc,[Xc]:Zc,[Zs]:Yc,[Wc]:Gc,[jc]:qc,[Zc]:Xc,[Yc]:Zs};function dS(n,e){function t(){let G=!1,he=new lt,de=null,Se=new lt(0,0,0,0);return{setMask:function(ce){de!==ce&&!G&&(n.colorMask(ce,ce,ce,ce),de=ce)},setLocked:function(ce){G=ce},setClear:function(ce,se,Ue,Xe,bt){bt===!0&&(ce*=Xe,se*=Xe,Ue*=Xe),he.set(ce,se,Ue,Xe),Se.equals(he)===!1&&(n.clearColor(ce,se,Ue,Xe),Se.copy(he))},reset:function(){G=!1,de=null,Se.set(-1,0,0,0)}}}function i(){let G=!1,he=!1,de=null,Se=null,ce=null;return{setReversed:function(se){if(he!==se){let Ue=e.get("EXT_clip_control");se?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),he=se;let Xe=ce;ce=null,this.setClear(Xe)}},getReversed:function(){return he},setTest:function(se){se?j(n.DEPTH_TEST):re(n.DEPTH_TEST)},setMask:function(se){de!==se&&!G&&(n.depthMask(se),de=se)},setFunc:function(se){if(he&&(se=uS[se]),Se!==se){switch(se){case Gc:n.depthFunc(n.NEVER);break;case Wc:n.depthFunc(n.ALWAYS);break;case qc:n.depthFunc(n.LESS);break;case Zs:n.depthFunc(n.LEQUAL);break;case Xc:n.depthFunc(n.EQUAL);break;case Yc:n.depthFunc(n.GEQUAL);break;case jc:n.depthFunc(n.GREATER);break;case Zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=se}},setLocked:function(se){G=se},setClear:function(se){ce!==se&&(he&&(se=1-se),n.clearDepth(se),ce=se)},reset:function(){G=!1,de=null,Se=null,ce=null,he=!1}}}function s(){let G=!1,he=null,de=null,Se=null,ce=null,se=null,Ue=null,Xe=null,bt=null;return{setTest:function(dt){G||(dt?j(n.STENCIL_TEST):re(n.STENCIL_TEST))},setMask:function(dt){he!==dt&&!G&&(n.stencilMask(dt),he=dt)},setFunc:function(dt,Oi,yi){(de!==dt||Se!==Oi||ce!==yi)&&(n.stencilFunc(dt,Oi,yi),de=dt,Se=Oi,ce=yi)},setOp:function(dt,Oi,yi){(se!==dt||Ue!==Oi||Xe!==yi)&&(n.stencilOp(dt,Oi,yi),se=dt,Ue=Oi,Xe=yi)},setLocked:function(dt){G=dt},setClear:function(dt){bt!==dt&&(n.clearStencil(dt),bt=dt)},reset:function(){G=!1,he=null,de=null,Se=null,ce=null,se=null,Ue=null,Xe=null,bt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,f=[],p=null,y=!1,g=null,m=null,x=null,w=null,T=null,A=null,_=null,S=new ze(0,0,0),M=0,v=!1,b=null,E=null,R=null,L=null,z=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,k=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=k>=1):H.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=k>=2);let q=null,W={},le=n.getParameter(n.SCISSOR_BOX),we=n.getParameter(n.VIEWPORT),ke=new lt().fromArray(le),J=new lt().fromArray(we);function ie(G,he,de,Se){let ce=new Uint8Array(4),se=n.createTexture();n.bindTexture(G,se),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<de;Ue++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(he+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return se}let F={};F[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),F[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),F[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(Zs),ne(!1),fe(Ju),j(n.CULL_FACE),qe(as);function j(G){u[G]!==!0&&(n.enable(G),u[G]=!0)}function re(G){u[G]!==!1&&(n.disable(G),u[G]=!1)}function xe(G,he){return d[G]!==he?(n.bindFramebuffer(G,he),d[G]=he,G===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=he),G===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=he),!0):!1}function ye(G,he){let de=f,Se=!1;if(G){de=h.get(he),de===void 0&&(de=[],h.set(he,de));let ce=G.textures;if(de.length!==ce.length||de[0]!==n.COLOR_ATTACHMENT0){for(let se=0,Ue=ce.length;se<Ue;se++)de[se]=n.COLOR_ATTACHMENT0+se;de.length=ce.length,Se=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,Se=!0);Se&&n.drawBuffers(de)}function oe(G){return p!==G?(n.useProgram(G),p=G,!0):!1}let Re={[Ts]:n.FUNC_ADD,[Up]:n.FUNC_SUBTRACT,[Bp]:n.FUNC_REVERSE_SUBTRACT};Re[Fp]=n.MIN,Re[kp]=n.MAX;let U={[Op]:n.ZERO,[zp]:n.ONE,[Hp]:n.SRC_COLOR,[wc]:n.SRC_ALPHA,[Xp]:n.SRC_ALPHA_SATURATE,[Wp]:n.DST_COLOR,[Vp]:n.DST_ALPHA,[$p]:n.ONE_MINUS_SRC_COLOR,[Tc]:n.ONE_MINUS_SRC_ALPHA,[qp]:n.ONE_MINUS_DST_COLOR,[Gp]:n.ONE_MINUS_DST_ALPHA,[Yp]:n.CONSTANT_COLOR,[jp]:n.ONE_MINUS_CONSTANT_COLOR,[Zp]:n.CONSTANT_ALPHA,[Kp]:n.ONE_MINUS_CONSTANT_ALPHA};function qe(G,he,de,Se,ce,se,Ue,Xe,bt,dt){if(G===as){y===!0&&(re(n.BLEND),y=!1);return}if(y===!1&&(j(n.BLEND),y=!0),G!==Np){if(G!==g||dt!==v){if((m!==Ts||T!==Ts)&&(n.blendEquation(n.FUNC_ADD),m=Ts,T=Ts),dt)switch(G){case js:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ed:n.blendFunc(n.ONE,n.ONE);break;case td:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ed:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case td:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}x=null,w=null,A=null,_=null,S.set(0,0,0),M=0,g=G,v=dt}return}ce=ce||he,se=se||de,Ue=Ue||Se,(he!==m||ce!==T)&&(n.blendEquationSeparate(Re[he],Re[ce]),m=he,T=ce),(de!==x||Se!==w||se!==A||Ue!==_)&&(n.blendFuncSeparate(U[de],U[Se],U[se],U[Ue]),x=de,w=Se,A=se,_=Ue),(Xe.equals(S)===!1||bt!==M)&&(n.blendColor(Xe.r,Xe.g,Xe.b,bt),S.copy(Xe),M=bt),g=G,v=!1}function Ne(G,he){G.side===En?re(n.CULL_FACE):j(n.CULL_FACE);let de=G.side===Qt;he&&(de=!de),ne(de),G.blending===js&&G.transparent===!1?qe(as):qe(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Se=G.stencilWrite;a.setTest(Se),Se&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),K(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):re(n.SAMPLE_ALPHA_TO_COVERAGE)}function ne(G){b!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),b=G)}function fe(G){G!==Lp?(j(n.CULL_FACE),G!==E&&(G===Ju?n.cullFace(n.BACK):G===Dp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):re(n.CULL_FACE),E=G}function He(G){G!==R&&(N&&n.lineWidth(G),R=G)}function K(G,he,de){G?(j(n.POLYGON_OFFSET_FILL),(L!==he||z!==de)&&(n.polygonOffset(he,de),L=he,z=de)):re(n.POLYGON_OFFSET_FILL)}function pe(G){G?j(n.SCISSOR_TEST):re(n.SCISSOR_TEST)}function Fe(G){G===void 0&&(G=n.TEXTURE0+D-1),q!==G&&(n.activeTexture(G),q=G)}function Ze(G,he,de){de===void 0&&(q===null?de=n.TEXTURE0+D-1:de=q);let Se=W[de];Se===void 0&&(Se={type:void 0,texture:void 0},W[de]=Se),(Se.type!==G||Se.texture!==he)&&(q!==de&&(n.activeTexture(de),q=de),n.bindTexture(G,he||F[G]),Se.type=G,Se.texture=he)}function P(){let G=W[q];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function te(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function O(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function me(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ae(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ue(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function be(G){ke.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),ke.copy(G))}function Be(G){J.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),J.copy(G))}function Le(G,he){let de=c.get(he);de===void 0&&(de=new WeakMap,c.set(he,de));let Se=de.get(G);Se===void 0&&(Se=n.getUniformBlockIndex(he,G.name),de.set(G,Se))}function _e(G,he){let Se=c.get(he).get(G);l.get(he)!==Se&&(n.uniformBlockBinding(he,Se,G.__bindingPointIndex),l.set(he,Se))}function Ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},q=null,W={},d={},h=new WeakMap,f=[],p=null,y=!1,g=null,m=null,x=null,w=null,T=null,A=null,_=null,S=new ze(0,0,0),M=0,v=!1,b=null,E=null,R=null,L=null,z=null,ke.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:re,bindFramebuffer:xe,drawBuffers:ye,useProgram:oe,setBlending:qe,setMaterial:Ne,setFlipSided:ne,setCullFace:fe,setLineWidth:He,setPolygonOffset:K,setScissorTest:pe,activeTexture:Fe,bindTexture:Ze,unbindTexture:P,compressedTexImage2D:C,compressedTexImage3D:Y,texImage2D:Ce,texImage3D:ue,updateUBOMapping:Le,uniformBlockBinding:_e,texStorage2D:ae,texStorage3D:ve,texSubImage2D:te,texSubImage3D:$,compressedTexSubImage2D:O,compressedTexSubImage3D:me,scissor:be,viewport:Be,reset:Ge}}function hS(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,C){return f?new OffscreenCanvas(P,C):Vr("canvas")}function y(P,C,Y){let te=1,$=Ze(P);if(($.width>Y||$.height>Y)&&(te=Y/Math.max($.width,$.height)),te<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let O=Math.floor(te*$.width),me=Math.floor(te*$.height);d===void 0&&(d=p(O,me));let ae=C?p(O,me):d;return ae.width=O,ae.height=me,ae.getContext("2d").drawImage(P,0,0,O,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+O+"x"+me+")."),ae}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){n.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,C,Y,te,$=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let O=C;if(C===n.RED&&(Y===n.FLOAT&&(O=n.R32F),Y===n.HALF_FLOAT&&(O=n.R16F),Y===n.UNSIGNED_BYTE&&(O=n.R8)),C===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(O=n.R8UI),Y===n.UNSIGNED_SHORT&&(O=n.R16UI),Y===n.UNSIGNED_INT&&(O=n.R32UI),Y===n.BYTE&&(O=n.R8I),Y===n.SHORT&&(O=n.R16I),Y===n.INT&&(O=n.R32I)),C===n.RG&&(Y===n.FLOAT&&(O=n.RG32F),Y===n.HALF_FLOAT&&(O=n.RG16F),Y===n.UNSIGNED_BYTE&&(O=n.RG8)),C===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(O=n.RG8UI),Y===n.UNSIGNED_SHORT&&(O=n.RG16UI),Y===n.UNSIGNED_INT&&(O=n.RG32UI),Y===n.BYTE&&(O=n.RG8I),Y===n.SHORT&&(O=n.RG16I),Y===n.INT&&(O=n.RG32I)),C===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(O=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(O=n.RGB16UI),Y===n.UNSIGNED_INT&&(O=n.RGB32UI),Y===n.BYTE&&(O=n.RGB8I),Y===n.SHORT&&(O=n.RGB16I),Y===n.INT&&(O=n.RGB32I)),C===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(O=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(O=n.RGBA16UI),Y===n.UNSIGNED_INT&&(O=n.RGBA32UI),Y===n.BYTE&&(O=n.RGBA8I),Y===n.SHORT&&(O=n.RGBA16I),Y===n.INT&&(O=n.RGBA32I)),C===n.RGB&&(Y===n.UNSIGNED_INT_5_9_9_9_REV&&(O=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(O=n.R11F_G11F_B10F)),C===n.RGBA){let me=$?ko:ot.getTransfer(te);Y===n.FLOAT&&(O=n.RGBA32F),Y===n.HALF_FLOAT&&(O=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(O=me===ft?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(O=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(O=n.RGB5_A1)}return(O===n.R16F||O===n.R32F||O===n.RG16F||O===n.RG32F||O===n.RGBA16F||O===n.RGBA32F)&&e.get("EXT_color_buffer_float"),O}function T(P,C){let Y;return P?C===null||C===Rs||C===so?Y=n.DEPTH24_STENCIL8:C===jn?Y=n.DEPTH32F_STENCIL8:C===no&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Rs||C===so?Y=n.DEPTH_COMPONENT24:C===jn?Y=n.DEPTH_COMPONENT32F:C===no&&(Y=n.DEPTH_COMPONENT16),Y}function A(P,C){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Kt&&P.minFilter!==fn?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function _(P){let C=P.target;C.removeEventListener("dispose",_),M(C),C.isVideoTexture&&u.delete(C)}function S(P){let C=P.target;C.removeEventListener("dispose",S),b(C)}function M(P){let C=i.get(P);if(C.__webglInit===void 0)return;let Y=P.source,te=h.get(Y);if(te){let $=te[C.__cacheKey];$.usedTimes--,$.usedTimes===0&&v(P),Object.keys(te).length===0&&h.delete(Y)}i.remove(P)}function v(P){let C=i.get(P);n.deleteTexture(C.__webglTexture);let Y=P.source,te=h.get(Y);delete te[C.__cacheKey],o.memory.textures--}function b(P){let C=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(C.__webglFramebuffer[te]))for(let $=0;$<C.__webglFramebuffer[te].length;$++)n.deleteFramebuffer(C.__webglFramebuffer[te][$]);else n.deleteFramebuffer(C.__webglFramebuffer[te]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[te])}else{if(Array.isArray(C.__webglFramebuffer))for(let te=0;te<C.__webglFramebuffer.length;te++)n.deleteFramebuffer(C.__webglFramebuffer[te]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let te=0;te<C.__webglColorRenderbuffer.length;te++)C.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[te]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Y=P.textures;for(let te=0,$=Y.length;te<$;te++){let O=i.get(Y[te]);O.__webglTexture&&(n.deleteTexture(O.__webglTexture),o.memory.textures--),i.remove(Y[te])}i.remove(P)}let E=0;function R(){E=0}function L(){let P=E;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),E+=1,P}function z(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function D(P,C){let Y=i.get(P);if(P.isVideoTexture&&pe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let te=P.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(Y,P,C);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+C)}function N(P,C){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){F(Y,P,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+C)}function k(P,C){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){F(Y,P,C);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+C)}function H(P,C){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){j(Y,P,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+C)}let q={[As]:n.REPEAT,[wi]:n.CLAMP_TO_EDGE,[Hr]:n.MIRRORED_REPEAT},W={[Kt]:n.NEAREST,[el]:n.NEAREST_MIPMAP_NEAREST,[ar]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[to]:n.LINEAR_MIPMAP_NEAREST,[ui]:n.LINEAR_MIPMAP_LINEAR},le={[hm]:n.NEVER,[vm]:n.ALWAYS,[fm]:n.LESS,[hd]:n.LEQUAL,[pm]:n.EQUAL,[ym]:n.GEQUAL,[mm]:n.GREATER,[gm]:n.NOTEQUAL};function we(P,C){if(C.type===jn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===fn||C.magFilter===to||C.magFilter===ar||C.magFilter===ui||C.minFilter===fn||C.minFilter===to||C.minFilter===ar||C.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,q[C.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,q[C.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,q[C.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,W[C.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,W[C.minFilter]),C.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,le[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Kt||C.minFilter!==ar&&C.minFilter!==ui||C.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function ke(P,C){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",_));let te=C.source,$=h.get(te);$===void 0&&($={},h.set(te,$));let O=z(C);if(O!==P.__cacheKey){$[O]===void 0&&($[O]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),$[O].usedTimes++;let me=$[P.__cacheKey];me!==void 0&&($[P.__cacheKey].usedTimes--,me.usedTimes===0&&v(C)),P.__cacheKey=O,P.__webglTexture=$[O].texture}return Y}function J(P,C,Y){return Math.floor(Math.floor(P/Y)/C)}function ie(P,C,Y,te){let O=P.updateRanges;if(O.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,Y,te,C.data);else{O.sort((ue,be)=>ue.start-be.start);let me=0;for(let ue=1;ue<O.length;ue++){let be=O[me],Be=O[ue],Le=be.start+be.count,_e=J(Be.start,C.width,4),Ge=J(be.start,C.width,4);Be.start<=Le+1&&_e===Ge&&J(Be.start+Be.count-1,C.width,4)===_e?be.count=Math.max(be.count,Be.start+Be.count-be.start):(++me,O[me]=Be)}O.length=me+1;let ae=n.getParameter(n.UNPACK_ROW_LENGTH),ve=n.getParameter(n.UNPACK_SKIP_PIXELS),Ce=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let ue=0,be=O.length;ue<be;ue++){let Be=O[ue],Le=Math.floor(Be.start/4),_e=Math.ceil(Be.count/4),Ge=Le%C.width,G=Math.floor(Le/C.width),he=_e,de=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ge),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),t.texSubImage2D(n.TEXTURE_2D,0,Ge,G,he,de,Y,te,C.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ae),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function F(P,C,Y){let te=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(te=n.TEXTURE_3D);let $=ke(P,C),O=C.source;t.bindTexture(te,P.__webglTexture,n.TEXTURE0+Y);let me=i.get(O);if(O.version!==me.__version||$===!0){t.activeTexture(n.TEXTURE0+Y);let ae=ot.getPrimaries(ot.workingColorSpace),ve=C.colorSpace===ls?null:ot.getPrimaries(C.colorSpace),Ce=C.colorSpace===ls||ae===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let ue=y(C.image,!1,s.maxTextureSize);ue=Fe(C,ue);let be=r.convert(C.format,C.colorSpace),Be=r.convert(C.type),Le=w(C.internalFormat,be,Be,C.colorSpace,C.isVideoTexture);we(te,C);let _e,Ge=C.mipmaps,G=C.isVideoTexture!==!0,he=me.__version===void 0||$===!0,de=O.dataReady,Se=A(C,ue);if(C.isDepthTexture)Le=T(C.format===ro,C.type),he&&(G?t.texStorage2D(n.TEXTURE_2D,1,Le,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,Le,ue.width,ue.height,0,be,Be,null));else if(C.isDataTexture)if(Ge.length>0){G&&he&&t.texStorage2D(n.TEXTURE_2D,Se,Le,Ge[0].width,Ge[0].height);for(let ce=0,se=Ge.length;ce<se;ce++)_e=Ge[ce],G?de&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,_e.width,_e.height,be,Be,_e.data):t.texImage2D(n.TEXTURE_2D,ce,Le,_e.width,_e.height,0,be,Be,_e.data);C.generateMipmaps=!1}else G?(he&&t.texStorage2D(n.TEXTURE_2D,Se,Le,ue.width,ue.height),de&&ie(C,ue,be,Be)):t.texImage2D(n.TEXTURE_2D,0,Le,ue.width,ue.height,0,be,Be,ue.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){G&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,Le,Ge[0].width,Ge[0].height,ue.depth);for(let ce=0,se=Ge.length;ce<se;ce++)if(_e=Ge[ce],C.format!==Bn)if(be!==null)if(G){if(de)if(C.layerUpdates.size>0){let Ue=bd(_e.width,_e.height,C.format,C.type);for(let Xe of C.layerUpdates){let bt=_e.data.subarray(Xe*Ue/_e.data.BYTES_PER_ELEMENT,(Xe+1)*Ue/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Xe,_e.width,_e.height,1,be,bt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,_e.width,_e.height,ue.depth,be,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Le,_e.width,_e.height,ue.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?de&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,_e.width,_e.height,ue.depth,be,Be,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Le,_e.width,_e.height,ue.depth,0,be,Be,_e.data)}else{G&&he&&t.texStorage2D(n.TEXTURE_2D,Se,Le,Ge[0].width,Ge[0].height);for(let ce=0,se=Ge.length;ce<se;ce++)_e=Ge[ce],C.format!==Bn?be!==null?G?de&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,_e.width,_e.height,be,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Le,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?de&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,_e.width,_e.height,be,Be,_e.data):t.texImage2D(n.TEXTURE_2D,ce,Le,_e.width,_e.height,0,be,Be,_e.data)}else if(C.isDataArrayTexture)if(G){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,Le,ue.width,ue.height,ue.depth),de)if(C.layerUpdates.size>0){let ce=bd(ue.width,ue.height,C.format,C.type);for(let se of C.layerUpdates){let Ue=ue.data.subarray(se*ce/ue.data.BYTES_PER_ELEMENT,(se+1)*ce/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,ue.width,ue.height,1,be,Be,Ue)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,be,Be,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,ue.width,ue.height,ue.depth,0,be,Be,ue.data);else if(C.isData3DTexture)G?(he&&t.texStorage3D(n.TEXTURE_3D,Se,Le,ue.width,ue.height,ue.depth),de&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,be,Be,ue.data)):t.texImage3D(n.TEXTURE_3D,0,Le,ue.width,ue.height,ue.depth,0,be,Be,ue.data);else if(C.isFramebufferTexture){if(he)if(G)t.texStorage2D(n.TEXTURE_2D,Se,Le,ue.width,ue.height);else{let ce=ue.width,se=ue.height;for(let Ue=0;Ue<Se;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,Le,ce,se,0,be,Be,null),ce>>=1,se>>=1}}else if(Ge.length>0){if(G&&he){let ce=Ze(Ge[0]);t.texStorage2D(n.TEXTURE_2D,Se,Le,ce.width,ce.height)}for(let ce=0,se=Ge.length;ce<se;ce++)_e=Ge[ce],G?de&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,be,Be,_e):t.texImage2D(n.TEXTURE_2D,ce,Le,be,Be,_e);C.generateMipmaps=!1}else if(G){if(he){let ce=Ze(ue);t.texStorage2D(n.TEXTURE_2D,Se,Le,ce.width,ce.height)}de&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,Be,ue)}else t.texImage2D(n.TEXTURE_2D,0,Le,be,Be,ue);g(C)&&m(te),me.__version=O.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function j(P,C,Y){if(C.image.length!==6)return;let te=ke(P,C),$=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let O=i.get($);if($.version!==O.__version||te===!0){t.activeTexture(n.TEXTURE0+Y);let me=ot.getPrimaries(ot.workingColorSpace),ae=C.colorSpace===ls?null:ot.getPrimaries(C.colorSpace),ve=C.colorSpace===ls||me===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Ce=C.isCompressedTexture||C.image[0].isCompressedTexture,ue=C.image[0]&&C.image[0].isDataTexture,be=[];for(let se=0;se<6;se++)!Ce&&!ue?be[se]=y(C.image[se],!0,s.maxCubemapSize):be[se]=ue?C.image[se].image:C.image[se],be[se]=Fe(C,be[se]);let Be=be[0],Le=r.convert(C.format,C.colorSpace),_e=r.convert(C.type),Ge=w(C.internalFormat,Le,_e,C.colorSpace),G=C.isVideoTexture!==!0,he=O.__version===void 0||te===!0,de=$.dataReady,Se=A(C,Be);we(n.TEXTURE_CUBE_MAP,C);let ce;if(Ce){G&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Ge,Be.width,Be.height);for(let se=0;se<6;se++){ce=be[se].mipmaps;for(let Ue=0;Ue<ce.length;Ue++){let Xe=ce[Ue];C.format!==Bn?Le!==null?G?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue,0,0,Xe.width,Xe.height,Le,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue,Ge,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue,0,0,Xe.width,Xe.height,Le,_e,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue,Ge,Xe.width,Xe.height,0,Le,_e,Xe.data)}}}else{if(ce=C.mipmaps,G&&he){ce.length>0&&Se++;let se=Ze(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Ge,se.width,se.height)}for(let se=0;se<6;se++)if(ue){G?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,be[se].width,be[se].height,Le,_e,be[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ge,be[se].width,be[se].height,0,Le,_e,be[se].data);for(let Ue=0;Ue<ce.length;Ue++){let bt=ce[Ue].image[se].image;G?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue+1,0,0,bt.width,bt.height,Le,_e,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue+1,Ge,bt.width,bt.height,0,Le,_e,bt.data)}}else{G?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Le,_e,be[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ge,Le,_e,be[se]);for(let Ue=0;Ue<ce.length;Ue++){let Xe=ce[Ue];G?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue+1,0,0,Le,_e,Xe.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue+1,Ge,Le,_e,Xe.image[se])}}}g(C)&&m(n.TEXTURE_CUBE_MAP),O.__version=$.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function re(P,C,Y,te,$,O){let me=r.convert(Y.format,Y.colorSpace),ae=r.convert(Y.type),ve=w(Y.internalFormat,me,ae,Y.colorSpace),Ce=i.get(C),ue=i.get(Y);if(ue.__renderTarget=C,!Ce.__hasExternalTextures){let be=Math.max(1,C.width>>O),Be=Math.max(1,C.height>>O);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?t.texImage3D($,O,ve,be,Be,C.depth,0,me,ae,null):t.texImage2D($,O,ve,be,Be,0,me,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),K(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,$,ue.__webglTexture,0,He(C)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,$,ue.__webglTexture,O),t.bindFramebuffer(n.FRAMEBUFFER,null)}function xe(P,C,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),C.depthBuffer){let te=C.depthTexture,$=te&&te.isDepthTexture?te.type:null,O=T(C.stencilBuffer,$),me=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=He(C);K(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,O,C.width,C.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,O,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,O,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,P)}else{let te=C.textures;for(let $=0;$<te.length;$++){let O=te[$],me=r.convert(O.format,O.colorSpace),ae=r.convert(O.type),ve=w(O.internalFormat,me,ae,O.colorSpace),Ce=He(C);Y&&K(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,ve,C.width,C.height):K(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,ve,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ve,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=i.get(C.depthTexture);te.__renderTarget=C,(!te.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),D(C.depthTexture,0);let $=te.__webglTexture,O=He(C);if(C.depthTexture.format===$r)K(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(C.depthTexture.format===ro)K(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function oe(P){let C=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let te=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),te){let $=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,te.removeEventListener("dispose",$)};te.addEventListener("dispose",$),C.__depthDisposeCallback=$}C.__boundDepthTexture=te}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let te=P.texture.mipmaps;te&&te.length>0?ye(C.__webglFramebuffer[0],P):ye(C.__webglFramebuffer,P)}else if(Y){C.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[te]),C.__webglDepthbuffer[te]===void 0)C.__webglDepthbuffer[te]=n.createRenderbuffer(),xe(C.__webglDepthbuffer[te],P,!1);else{let $=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=C.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,O)}}else{let te=P.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),xe(C.__webglDepthbuffer,P,!1);else{let $=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,O)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(P,C,Y){let te=i.get(P);C!==void 0&&re(te.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&oe(P)}function U(P){let C=P.texture,Y=i.get(P),te=i.get(C);P.addEventListener("dispose",S);let $=P.textures,O=P.isWebGLCubeRenderTarget===!0,me=$.length>1;if(me||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=C.version,o.memory.textures++),O){Y.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer[ae]=[];for(let ve=0;ve<C.mipmaps.length;ve++)Y.__webglFramebuffer[ae][ve]=n.createFramebuffer()}else Y.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ae=0;ae<C.mipmaps.length;ae++)Y.__webglFramebuffer[ae]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(me)for(let ae=0,ve=$.length;ae<ve;ae++){let Ce=i.get($[ae]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&K(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ae=0;ae<$.length;ae++){let ve=$[ae];Y.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ae]);let Ce=r.convert(ve.format,ve.colorSpace),ue=r.convert(ve.type),be=w(ve.internalFormat,Ce,ue,ve.colorSpace,P.isXRRenderTarget===!0),Be=He(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,be,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),xe(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(O){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),we(n.TEXTURE_CUBE_MAP,C);for(let ae=0;ae<6;ae++)if(C.mipmaps&&C.mipmaps.length>0)for(let ve=0;ve<C.mipmaps.length;ve++)re(Y.__webglFramebuffer[ae][ve],P,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ve);else re(Y.__webglFramebuffer[ae],P,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);g(C)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let ae=0,ve=$.length;ae<ve;ae++){let Ce=$[ae],ue=i.get(Ce),be=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(be=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,ue.__webglTexture),we(be,Ce),re(Y.__webglFramebuffer,P,Ce,n.COLOR_ATTACHMENT0+ae,be,0),g(Ce)&&m(be)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ae=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,te.__webglTexture),we(ae,C),C.mipmaps&&C.mipmaps.length>0)for(let ve=0;ve<C.mipmaps.length;ve++)re(Y.__webglFramebuffer[ve],P,C,n.COLOR_ATTACHMENT0,ae,ve);else re(Y.__webglFramebuffer,P,C,n.COLOR_ATTACHMENT0,ae,0);g(C)&&m(ae),t.unbindTexture()}P.depthBuffer&&oe(P)}function qe(P){let C=P.textures;for(let Y=0,te=C.length;Y<te;Y++){let $=C[Y];if(g($)){let O=x(P),me=i.get($).__webglTexture;t.bindTexture(O,me),m(O),t.unbindTexture()}}}let Ne=[],ne=[];function fe(P){if(P.samples>0){if(K(P)===!1){let C=P.textures,Y=P.width,te=P.height,$=n.COLOR_BUFFER_BIT,O=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(P),ae=C.length>1;if(ae)for(let Ce=0;Ce<C.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer);let ve=P.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Ce=0;Ce<C.length;Ce++){if(P.resolveDepthBuffer&&(P.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[Ce]);let ue=i.get(C[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,Y,te,0,0,Y,te,$,n.NEAREST),l===!0&&(Ne.length=0,ne.length=0,Ne.push(n.COLOR_ATTACHMENT0+Ce),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ne.push(O),ne.push(O),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ne)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let Ce=0;Ce<C.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,me.__webglColorRenderbuffer[Ce]);let ue=i.get(C[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let C=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function He(P){return Math.min(s.maxSamples,P.samples)}function K(P){let C=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function pe(P){let C=o.render.frame;u.get(P)!==C&&(u.set(P,C),P.update())}function Fe(P,C){let Y=P.colorSpace,te=P.format,$=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Jt&&Y!==ls&&(ot.getTransfer(Y)===ft?(te!==Bn||$!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),C}function Ze(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=R,this.setTexture2D=D,this.setTexture2DArray=N,this.setTexture3D=k,this.setTextureCube=H,this.rebindTextures=Re,this.setupRenderTarget=U,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=re,this.useMultisampledRTT=K}function fS(n,e){function t(i,s=ls){let r,o=ot.getTransfer(s);if(i===di)return n.UNSIGNED_BYTE;if(i===nl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===il)return n.UNSIGNED_SHORT_5_5_5_1;if(i===od)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ad)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sd)return n.BYTE;if(i===rd)return n.SHORT;if(i===no)return n.UNSIGNED_SHORT;if(i===tl)return n.INT;if(i===Rs)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===io)return n.HALF_FLOAT;if(i===cd)return n.ALPHA;if(i===ld)return n.RGB;if(i===Bn)return n.RGBA;if(i===$r)return n.DEPTH_COMPONENT;if(i===ro)return n.DEPTH_STENCIL;if(i===sl)return n.RED;if(i===rl)return n.RED_INTEGER;if(i===ud)return n.RG;if(i===ol)return n.RG_INTEGER;if(i===al)return n.RGBA_INTEGER;if(i===pa||i===ma||i===ga||i===ya)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cl||i===ll||i===ul||i===dl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hl||i===fl||i===pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hl||i===fl)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===pl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ml||i===gl||i===yl||i===vl||i===xl||i===bl||i===_l||i===Sl||i===Ml||i===wl||i===Tl||i===Al||i===El||i===Cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ml)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_l)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ml)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Al)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===El)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rl||i===Il||i===Pl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Rl)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ll||i===Dl||i===Nl||i===Ul)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===so?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var pS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Dd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new li({vertexShader:pS,fragmentShader:mS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new es(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nd=class extends Ji{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,y=typeof XRWebGLBinding<"u",g=new Dd,m={},x=t.getContextAttributes(),w=null,T=null,A=[],_=[],S=new Qe,M=null,v=new kt;v.viewport=new lt;let b=new kt;b.viewport=new lt;let E=[v,b],R=new $c,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let j=A[F];return j===void 0&&(j=new Xr,A[F]=j),j.getTargetRaySpace()},this.getControllerGrip=function(F){let j=A[F];return j===void 0&&(j=new Xr,A[F]=j),j.getGripSpace()},this.getHand=function(F){let j=A[F];return j===void 0&&(j=new Xr,A[F]=j),j.getHandSpace()};function D(F){let j=_.indexOf(F.inputSource);if(j===-1)return;let re=A[j];re!==void 0&&(re.update(F.inputSource,F.frame,c||o),re.dispatchEvent({type:F.type,data:F.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",k);for(let F=0;F<A.length;F++){let j=_[F];j!==null&&(_[F]=null,A[F].disconnect(j))}L=null,z=null,g.reset();for(let F in m)delete m[F];e.setRenderTarget(w),f=null,h=null,d=null,s=null,T=null,ie.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",k),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(S),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,xe=null,ye=null;x.depth&&(ye=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=x.stencil?ro:$r,xe=x.stencil?so:Rs);let oe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(oe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new Ai(h.textureWidth,h.textureHeight,{format:Bn,type:di,depthTexture:new Qo(h.textureWidth,h.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let re={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Ai(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:di,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(F){for(let j=0;j<F.removed.length;j++){let re=F.removed[j],xe=_.indexOf(re);xe>=0&&(_[xe]=null,A[xe].disconnect(re))}for(let j=0;j<F.added.length;j++){let re=F.added[j],xe=_.indexOf(re);if(xe===-1){for(let oe=0;oe<A.length;oe++)if(oe>=_.length){_.push(re),xe=oe;break}else if(_[oe]===null){_[oe]=re,xe=oe;break}if(xe===-1)break}let ye=A[xe];ye&&ye.connect(re)}}let H=new V,q=new V;function W(F,j,re){H.setFromMatrixPosition(j.matrixWorld),q.setFromMatrixPosition(re.matrixWorld);let xe=H.distanceTo(q),ye=j.projectionMatrix.elements,oe=re.projectionMatrix.elements,Re=ye[14]/(ye[10]-1),U=ye[14]/(ye[10]+1),qe=(ye[9]+1)/ye[5],Ne=(ye[9]-1)/ye[5],ne=(ye[8]-1)/ye[0],fe=(oe[8]+1)/oe[0],He=Re*ne,K=Re*fe,pe=xe/(-ne+fe),Fe=pe*-ne;if(j.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Fe),F.translateZ(pe),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ye[10]===-1)F.projectionMatrix.copy(j.projectionMatrix),F.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ze=Re+pe,P=U+pe,C=He-Fe,Y=K+(xe-Fe),te=qe*U/P*Ze,$=Ne*U/P*Ze;F.projectionMatrix.makePerspective(C,Y,te,$,Ze,P),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function le(F,j){j===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(j.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let j=F.near,re=F.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(re=g.depthFar)),R.near=b.near=v.near=j,R.far=b.far=v.far=re,(L!==R.near||z!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,z=R.far),R.layers.mask=F.layers.mask|6,v.layers.mask=R.layers.mask&3,b.layers.mask=R.layers.mask&5;let xe=F.parent,ye=R.cameras;le(R,xe);for(let oe=0;oe<ye.length;oe++)le(ye[oe],xe);ye.length===2?W(R,v,b):R.projectionMatrix.copy(v.projectionMatrix),we(F,R,xe)};function we(F,j,re){re===null?F.matrix.copy(j.matrixWorld):(F.matrix.copy(re.matrixWorld),F.matrix.invert(),F.matrix.multiply(j.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(j.projectionMatrix),F.projectionMatrixInverse.copy(j.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Qs*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(F){l=F,h!==null&&(h.fixedFoveation=F),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=F)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(F){return m[F]};let ke=null;function J(F,j){if(u=j.getViewerPose(c||o),p=j,u!==null){let re=u.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let xe=!1;re.length!==R.cameras.length&&(R.cameras.length=0,xe=!0);for(let U=0;U<re.length;U++){let qe=re[U],Ne=null;if(f!==null)Ne=f.getViewport(qe);else{let fe=d.getViewSubImage(h,qe);Ne=fe.viewport,U===0&&(e.setRenderTargetTextures(T,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(T))}let ne=E[U];ne===void 0&&(ne=new kt,ne.layers.enable(U),ne.viewport=new lt,E[U]=ne),ne.matrix.fromArray(qe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(qe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),U===0&&(R.matrix.copy(ne.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),xe===!0&&R.cameras.push(ne)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let U=d.getDepthInformation(re[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(ye&&ye.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let U=0;U<re.length;U++){let qe=re[U].camera;if(qe){let Ne=m[qe];Ne||(Ne=new ea,m[qe]=Ne);let ne=d.getCameraImage(qe);Ne.sourceTexture=ne}}}}for(let re=0;re<A.length;re++){let xe=_[re],ye=A[re];xe!==null&&ye!==void 0&&ye.update(xe,j,c||o)}ke&&ke(F,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),p=null}let ie=new Ym;ie.setAnimationLoop(J),this.setAnimationLoop=function(F){ke=F},this.dispose=function(){}}},ur=new Yn,gS=new Ke;function yS(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,yd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,w,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&f(g,m,T)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,x,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Qt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Qt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=e.get(m),w=x.envMap,T=x.envMapRotation;w&&(g.envMap.value=w,ur.copy(T),ur.x*=-1,ur.y*=-1,ur.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),g.envMapRotation.value.setFromMatrix4(gS.makeRotationFromEuler(ur)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=w*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let x=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vS(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,w){let T=w.program;i.uniformBlockBinding(x,T)}function c(x,w){let T=s[x.id];T===void 0&&(p(x),T=u(x),s[x.id]=T,x.addEventListener("dispose",g));let A=w.program;i.updateUBOMapping(x,A);let _=e.render.frame;r[x.id]!==_&&(h(x),r[x.id]=_)}function u(x){let w=d();x.__bindingPointIndex=w;let T=n.createBuffer(),A=x.__size,_=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,A,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,T),T}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){let w=s[x.id],T=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let _=0,S=T.length;_<S;_++){let M=Array.isArray(T[_])?T[_]:[T[_]];for(let v=0,b=M.length;v<b;v++){let E=M[v];if(f(E,_,v,A)===!0){let R=E.__offset,L=Array.isArray(E.value)?E.value:[E.value],z=0;for(let D=0;D<L.length;D++){let N=L[D],k=y(N);typeof N=="number"||typeof N=="boolean"?(E.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,R+z,E.__data)):N.isMatrix3?(E.__data[0]=N.elements[0],E.__data[1]=N.elements[1],E.__data[2]=N.elements[2],E.__data[3]=0,E.__data[4]=N.elements[3],E.__data[5]=N.elements[4],E.__data[6]=N.elements[5],E.__data[7]=0,E.__data[8]=N.elements[6],E.__data[9]=N.elements[7],E.__data[10]=N.elements[8],E.__data[11]=0):(N.toArray(E.__data,z),z+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(x,w,T,A){let _=x.value,S=w+"_"+T;if(A[S]===void 0)return typeof _=="number"||typeof _=="boolean"?A[S]=_:A[S]=_.clone(),!0;{let M=A[S];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return A[S]=_,!0}else if(M.equals(_)===!1)return M.copy(_),!0}return!1}function p(x){let w=x.uniforms,T=0,A=16;for(let S=0,M=w.length;S<M;S++){let v=Array.isArray(w[S])?w[S]:[w[S]];for(let b=0,E=v.length;b<E;b++){let R=v[b],L=Array.isArray(R.value)?R.value:[R.value];for(let z=0,D=L.length;z<D;z++){let N=L[z],k=y(N),H=T%A,q=H%k.boundary,W=H+q;T+=q,W!==0&&A-W<k.storage&&(T+=A-W),R.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=T,T+=k.storage}}}let _=T%A;return _>0&&(T+=A-_),x.__size=T,x.__cache={},this}function y(x){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=48,w.storage=48):x.isMatrix4?(w.boundary=64,w.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),w}function g(x){let w=x.target;w.removeEventListener("dispose",g);let T=o.indexOf(w.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var uo=class{constructor(e={}){let{canvas:t=xm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),y=new Int32Array(4),g=null,m=null,x=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1;this._outputColorSpace=It;let _=0,S=0,M=null,v=-1,b=null,E=new lt,R=new lt,L=null,z=new ze(0),D=0,N=t.width,k=t.height,H=1,q=null,W=null,le=new lt(0,0,N,k),we=new lt(0,0,N,k),ke=!1,J=new Kr,ie=!1,F=!1,j=new Ke,re=new V,xe=new lt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function Re(){return M===null?H:1}let U=i;function qe(I,X){return t.getContext(I,X)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",ce,!1),U===null){let X="webgl2";if(U=qe(X,I),U===null)throw qe(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Ne,ne,fe,He,K,pe,Fe,Ze,P,C,Y,te,$,O,me,ae,ve,Ce,ue,be,Be,Le,_e,Ge;function G(){Ne=new Bb(U),Ne.init(),Le=new fS(U,Ne),ne=new Rb(U,Ne,e,Le),fe=new dS(U,Ne),ne.reversedDepthBuffer&&h&&fe.buffers.depth.setReversed(!0),He=new Ob(U),K=new J_,pe=new hS(U,Ne,fe,K,ne,Le,He),Fe=new Pb(T),Ze=new Ub(T),P=new Wy(U),_e=new Eb(U,P),C=new Fb(U,P,He,_e),Y=new Hb(U,C,P,He),ue=new zb(U,ne,pe),ae=new Ib(K),te=new K_(T,Fe,Ze,Ne,ne,_e,ae),$=new yS(T,K),O=new eS,me=new oS(Ne),Ce=new Ab(T,Fe,Ze,fe,Y,f,l),ve=new lS(T,Y,ne),Ge=new vS(U,He,ne,fe),be=new Cb(U,Ne,He),Be=new kb(U,Ne,He),He.programs=te.programs,T.capabilities=ne,T.extensions=Ne,T.properties=K,T.renderLists=O,T.shadowMap=ve,T.state=fe,T.info=He}G();let he=new Nd(T,U);this.xr=he,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let I=Ne.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ne.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(I){I!==void 0&&(H=I,this.setSize(N,k,!1))},this.getSize=function(I){return I.set(N,k)},this.setSize=function(I,X,Q=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=I,k=X,t.width=Math.floor(I*H),t.height=Math.floor(X*H),Q===!0&&(t.style.width=I+"px",t.style.height=X+"px"),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(N*H,k*H).floor()},this.setDrawingBufferSize=function(I,X,Q){N=I,k=X,H=Q,t.width=Math.floor(I*Q),t.height=Math.floor(X*Q),this.setViewport(0,0,I,X)},this.getCurrentViewport=function(I){return I.copy(E)},this.getViewport=function(I){return I.copy(le)},this.setViewport=function(I,X,Q,ee){I.isVector4?le.set(I.x,I.y,I.z,I.w):le.set(I,X,Q,ee),fe.viewport(E.copy(le).multiplyScalar(H).round())},this.getScissor=function(I){return I.copy(we)},this.setScissor=function(I,X,Q,ee){I.isVector4?we.set(I.x,I.y,I.z,I.w):we.set(I,X,Q,ee),fe.scissor(R.copy(we).multiplyScalar(H).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(I){fe.setScissorTest(ke=I)},this.setOpaqueSort=function(I){q=I},this.setTransparentSort=function(I){W=I},this.getClearColor=function(I){return I.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,Q=!0){let ee=0;if(I){let Z=!1;if(M!==null){let ge=M.texture.format;Z=ge===al||ge===ol||ge===rl}if(Z){let ge=M.texture.type,Te=ge===di||ge===Rs||ge===no||ge===so||ge===nl||ge===il,De=Ce.getClearColor(),Pe=Ce.getClearAlpha(),Ve=De.r,We=De.g,Oe=De.b;Te?(p[0]=Ve,p[1]=We,p[2]=Oe,p[3]=Pe,U.clearBufferuiv(U.COLOR,0,p)):(y[0]=Ve,y[1]=We,y[2]=Oe,y[3]=Pe,U.clearBufferiv(U.COLOR,0,y))}else ee|=U.COLOR_BUFFER_BIT}X&&(ee|=U.DEPTH_BUFFER_BIT),Q&&(ee|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Ce.dispose(),O.dispose(),me.dispose(),K.dispose(),Fe.dispose(),Ze.dispose(),Y.dispose(),_e.dispose(),Ge.dispose(),te.dispose(),he.dispose(),he.removeEventListener("sessionstart",yi),he.removeEventListener("sessionend",Vh),Bs.stop()};function de(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let I=He.autoReset,X=ve.enabled,Q=ve.autoUpdate,ee=ve.needsUpdate,Z=ve.type;G(),He.autoReset=I,ve.enabled=X,ve.autoUpdate=Q,ve.needsUpdate=ee,ve.type=Z}function ce(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function se(I){let X=I.target;X.removeEventListener("dispose",se),Ue(X)}function Ue(I){Xe(I),K.remove(I)}function Xe(I){let X=K.get(I).programs;X!==void 0&&(X.forEach(function(Q){te.releaseProgram(Q)}),I.isShaderMaterial&&te.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,Q,ee,Z,ge){X===null&&(X=ye);let Te=Z.isMesh&&Z.matrixWorld.determinant()<0,De=c0(I,X,Q,ee,Z);fe.setMaterial(ee,Te);let Pe=Q.index,Ve=1;if(ee.wireframe===!0){if(Pe=C.getWireframeAttribute(Q),Pe===void 0)return;Ve=2}let We=Q.drawRange,Oe=Q.attributes.position,rt=We.start*Ve,pt=(We.start+We.count)*Ve;ge!==null&&(rt=Math.max(rt,ge.start*Ve),pt=Math.min(pt,(ge.start+ge.count)*Ve)),Pe!==null?(rt=Math.max(rt,0),pt=Math.min(pt,Pe.count)):Oe!=null&&(rt=Math.max(rt,0),pt=Math.min(pt,Oe.count));let Rt=pt-rt;if(Rt<0||Rt===1/0)return;_e.setup(Z,ee,De,Q,Pe);let Mt,yt=be;if(Pe!==null&&(Mt=P.get(Pe),yt=Be,yt.setIndex(Mt)),Z.isMesh)ee.wireframe===!0?(fe.setLineWidth(ee.wireframeLinewidth*Re()),yt.setMode(U.LINES)):yt.setMode(U.TRIANGLES);else if(Z.isLine){let $e=ee.linewidth;$e===void 0&&($e=1),fe.setLineWidth($e*Re()),Z.isLineSegments?yt.setMode(U.LINES):Z.isLineLoop?yt.setMode(U.LINE_LOOP):yt.setMode(U.LINE_STRIP)}else Z.isPoints?yt.setMode(U.POINTS):Z.isSprite&&yt.setMode(U.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))yt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let $e=Z._multiDrawStarts,At=Z._multiDrawCounts,ct=Z._multiDrawCount,Pn=Pe?P.get(Pe).bytesPerElement:1,gr=K.get(ee).currentProgram.getUniforms();for(let Ln=0;Ln<ct;Ln++)gr.setValue(U,"_gl_DrawID",Ln),yt.render($e[Ln]/Pn,At[Ln])}else if(Z.isInstancedMesh)yt.renderInstances(rt,Rt,Z.count);else if(Q.isInstancedBufferGeometry){let $e=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,At=Math.min(Q.instanceCount,$e);yt.renderInstances(rt,Rt,At)}else yt.render(rt,Rt)};function bt(I,X,Q){I.transparent===!0&&I.side===En&&I.forceSinglePass===!1?(I.side=Qt,I.needsUpdate=!0,La(I,X,Q),I.side=ci,I.needsUpdate=!0,La(I,X,Q),I.side=En):La(I,X,Q)}this.compile=function(I,X,Q=null){Q===null&&(Q=I),m=me.get(Q),m.init(X),w.push(m),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),I!==Q&&I.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights();let ee=new Set;return I.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ge=Z.material;if(ge)if(Array.isArray(ge))for(let Te=0;Te<ge.length;Te++){let De=ge[Te];bt(De,Q,Z),ee.add(De)}else bt(ge,Q,Z),ee.add(ge)}),m=w.pop(),ee},this.compileAsync=function(I,X,Q=null){let ee=this.compile(I,X,Q);return new Promise(Z=>{function ge(){if(ee.forEach(function(Te){K.get(Te).currentProgram.isReady()&&ee.delete(Te)}),ee.size===0){Z(I);return}setTimeout(ge,10)}Ne.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let dt=null;function Oi(I){dt&&dt(I)}function yi(){Bs.stop()}function Vh(){Bs.start()}let Bs=new Ym;Bs.setAnimationLoop(Oi),typeof self<"u"&&Bs.setContext(self),this.setAnimationLoop=function(I){dt=I,he.setAnimationLoop(I),I===null?Bs.stop():Bs.start()},he.addEventListener("sessionstart",yi),he.addEventListener("sessionend",Vh),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(X),X=he.getCamera()),I.isScene===!0&&I.onBeforeRender(T,I,X,M),m=me.get(I,w.length),m.init(X),w.push(m),j.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),J.setFromProjectionMatrix(j,oi,X.reversedDepth),F=this.localClippingEnabled,ie=ae.init(this.clippingPlanes,F),g=O.get(I,x.length),g.init(),x.push(g),he.enabled===!0&&he.isPresenting===!0){let ge=T.xr.getDepthSensingMesh();ge!==null&&eu(ge,X,-1/0,T.sortObjects)}eu(I,X,0,T.sortObjects),g.finish(),T.sortObjects===!0&&g.sort(q,W),oe=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,oe&&Ce.addToRenderList(g,I),this.info.render.frame++,ie===!0&&ae.beginShadows();let Q=m.state.shadowsArray;ve.render(Q,I,X),ie===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=g.opaque,Z=g.transmissive;if(m.setupLights(),X.isArrayCamera){let ge=X.cameras;if(Z.length>0)for(let Te=0,De=ge.length;Te<De;Te++){let Pe=ge[Te];Wh(ee,Z,I,Pe)}oe&&Ce.render(I);for(let Te=0,De=ge.length;Te<De;Te++){let Pe=ge[Te];Gh(g,I,Pe,Pe.viewport)}}else Z.length>0&&Wh(ee,Z,I,X),oe&&Ce.render(I),Gh(g,I,X);M!==null&&S===0&&(pe.updateMultisampleRenderTarget(M),pe.updateRenderTargetMipmap(M)),I.isScene===!0&&I.onAfterRender(T,I,X),_e.resetDefaultState(),v=-1,b=null,w.pop(),w.length>0?(m=w[w.length-1],ie===!0&&ae.setGlobalState(T.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function eu(I,X,Q,ee){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)Q=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||J.intersectsSprite(I)){ee&&xe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(j);let Te=Y.update(I),De=I.material;De.visible&&g.push(I,Te,De,Q,xe.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||J.intersectsObject(I))){let Te=Y.update(I),De=I.material;if(ee&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),xe.copy(I.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),xe.copy(Te.boundingSphere.center)),xe.applyMatrix4(I.matrixWorld).applyMatrix4(j)),Array.isArray(De)){let Pe=Te.groups;for(let Ve=0,We=Pe.length;Ve<We;Ve++){let Oe=Pe[Ve],rt=De[Oe.materialIndex];rt&&rt.visible&&g.push(I,Te,rt,Q,xe.z,Oe)}}else De.visible&&g.push(I,Te,De,Q,xe.z,null)}}let ge=I.children;for(let Te=0,De=ge.length;Te<De;Te++)eu(ge[Te],X,Q,ee)}function Gh(I,X,Q,ee){let Z=I.opaque,ge=I.transmissive,Te=I.transparent;m.setupLightsView(Q),ie===!0&&ae.setGlobalState(T.clippingPlanes,Q),ee&&fe.viewport(E.copy(ee)),Z.length>0&&Pa(Z,X,Q),ge.length>0&&Pa(ge,X,Q),Te.length>0&&Pa(Te,X,Q),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Wh(I,X,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ee.id]===void 0&&(m.state.transmissionRenderTarget[ee.id]=new Ai(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?io:di,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let ge=m.state.transmissionRenderTarget[ee.id],Te=ee.viewport||E;ge.setSize(Te.z*T.transmissionResolutionScale,Te.w*T.transmissionResolutionScale);let De=T.getRenderTarget(),Pe=T.getActiveCubeFace(),Ve=T.getActiveMipmapLevel();T.setRenderTarget(ge),T.getClearColor(z),D=T.getClearAlpha(),D<1&&T.setClearColor(16777215,.5),T.clear(),oe&&Ce.render(Q);let We=T.toneMapping;T.toneMapping=cs;let Oe=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),m.setupLightsView(ee),ie===!0&&ae.setGlobalState(T.clippingPlanes,ee),Pa(I,Q,ee),pe.updateMultisampleRenderTarget(ge),pe.updateRenderTargetMipmap(ge),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let pt=0,Rt=X.length;pt<Rt;pt++){let Mt=X[pt],yt=Mt.object,$e=Mt.geometry,At=Mt.material,ct=Mt.group;if(At.side===En&&yt.layers.test(ee.layers)){let Pn=At.side;At.side=Qt,At.needsUpdate=!0,qh(yt,Q,ee,$e,At,ct),At.side=Pn,At.needsUpdate=!0,rt=!0}}rt===!0&&(pe.updateMultisampleRenderTarget(ge),pe.updateRenderTargetMipmap(ge))}T.setRenderTarget(De,Pe,Ve),T.setClearColor(z,D),Oe!==void 0&&(ee.viewport=Oe),T.toneMapping=We}function Pa(I,X,Q){let ee=X.isScene===!0?X.overrideMaterial:null;for(let Z=0,ge=I.length;Z<ge;Z++){let Te=I[Z],De=Te.object,Pe=Te.geometry,Ve=Te.group,We=Te.material;We.allowOverride===!0&&ee!==null&&(We=ee),De.layers.test(Q.layers)&&qh(De,X,Q,Pe,We,Ve)}}function qh(I,X,Q,ee,Z,ge){I.onBeforeRender(T,X,Q,ee,Z,ge),I.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Z.onBeforeRender(T,X,Q,ee,I,ge),Z.transparent===!0&&Z.side===En&&Z.forceSinglePass===!1?(Z.side=Qt,Z.needsUpdate=!0,T.renderBufferDirect(Q,X,ee,Z,I,ge),Z.side=ci,Z.needsUpdate=!0,T.renderBufferDirect(Q,X,ee,Z,I,ge),Z.side=En):T.renderBufferDirect(Q,X,ee,Z,I,ge),I.onAfterRender(T,X,Q,ee,Z,ge)}function La(I,X,Q){X.isScene!==!0&&(X=ye);let ee=K.get(I),Z=m.state.lights,ge=m.state.shadowsArray,Te=Z.state.version,De=te.getParameters(I,Z.state,ge,X,Q),Pe=te.getProgramCacheKey(De),Ve=ee.programs;ee.environment=I.isMeshStandardMaterial?X.environment:null,ee.fog=X.fog,ee.envMap=(I.isMeshStandardMaterial?Ze:Fe).get(I.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,Ve===void 0&&(I.addEventListener("dispose",se),Ve=new Map,ee.programs=Ve);let We=Ve.get(Pe);if(We!==void 0){if(ee.currentProgram===We&&ee.lightsStateVersion===Te)return Yh(I,De),We}else De.uniforms=te.getUniforms(I),I.onBeforeCompile(De,T),We=te.acquireProgram(De,Pe),Ve.set(Pe,We),ee.uniforms=De.uniforms;let Oe=ee.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Oe.clippingPlanes=ae.uniform),Yh(I,De),ee.needsLights=u0(I),ee.lightsStateVersion=Te,ee.needsLights&&(Oe.ambientLightColor.value=Z.state.ambient,Oe.lightProbe.value=Z.state.probe,Oe.directionalLights.value=Z.state.directional,Oe.directionalLightShadows.value=Z.state.directionalShadow,Oe.spotLights.value=Z.state.spot,Oe.spotLightShadows.value=Z.state.spotShadow,Oe.rectAreaLights.value=Z.state.rectArea,Oe.ltc_1.value=Z.state.rectAreaLTC1,Oe.ltc_2.value=Z.state.rectAreaLTC2,Oe.pointLights.value=Z.state.point,Oe.pointLightShadows.value=Z.state.pointShadow,Oe.hemisphereLights.value=Z.state.hemi,Oe.directionalShadowMap.value=Z.state.directionalShadowMap,Oe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Oe.spotShadowMap.value=Z.state.spotShadowMap,Oe.spotLightMatrix.value=Z.state.spotLightMatrix,Oe.spotLightMap.value=Z.state.spotLightMap,Oe.pointShadowMap.value=Z.state.pointShadowMap,Oe.pointShadowMatrix.value=Z.state.pointShadowMatrix),ee.currentProgram=We,ee.uniformsList=null,We}function Xh(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=lo.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function Yh(I,X){let Q=K.get(I);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function c0(I,X,Q,ee,Z){X.isScene!==!0&&(X=ye),pe.resetTextureUnits();let ge=X.fog,Te=ee.isMeshStandardMaterial?X.environment:null,De=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Jt,Pe=(ee.isMeshStandardMaterial?Ze:Fe).get(ee.envMap||Te),Ve=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,We=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Oe=!!Q.morphAttributes.position,rt=!!Q.morphAttributes.normal,pt=!!Q.morphAttributes.color,Rt=cs;ee.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Rt=T.toneMapping);let Mt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,yt=Mt!==void 0?Mt.length:0,$e=K.get(ee),At=m.state.lights;if(ie===!0&&(F===!0||I!==b)){let un=I===b&&ee.id===v;ae.setState(ee,I,un)}let ct=!1;ee.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==At.state.version||$e.outputColorSpace!==De||Z.isBatchedMesh&&$e.batching===!1||!Z.isBatchedMesh&&$e.batching===!0||Z.isBatchedMesh&&$e.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&$e.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&$e.instancing===!1||!Z.isInstancedMesh&&$e.instancing===!0||Z.isSkinnedMesh&&$e.skinning===!1||!Z.isSkinnedMesh&&$e.skinning===!0||Z.isInstancedMesh&&$e.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&$e.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&$e.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&$e.instancingMorph===!1&&Z.morphTexture!==null||$e.envMap!==Pe||ee.fog===!0&&$e.fog!==ge||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ae.numPlanes||$e.numIntersection!==ae.numIntersection)||$e.vertexAlphas!==Ve||$e.vertexTangents!==We||$e.morphTargets!==Oe||$e.morphNormals!==rt||$e.morphColors!==pt||$e.toneMapping!==Rt||$e.morphTargetsCount!==yt)&&(ct=!0):(ct=!0,$e.__version=ee.version);let Pn=$e.currentProgram;ct===!0&&(Pn=La(ee,X,Z));let gr=!1,Ln=!1,bo=!1,Et=Pn.getUniforms(),Hn=$e.uniforms;if(fe.useProgram(Pn.program)&&(gr=!0,Ln=!0,bo=!0),ee.id!==v&&(v=ee.id,Ln=!0),gr||b!==I){fe.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Et.setValue(U,"projectionMatrix",I.projectionMatrix),Et.setValue(U,"viewMatrix",I.matrixWorldInverse);let bn=Et.map.cameraPosition;bn!==void 0&&bn.setValue(U,re.setFromMatrixPosition(I.matrixWorld)),ne.logarithmicDepthBuffer&&Et.setValue(U,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Et.setValue(U,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,Ln=!0,bo=!0)}if(Z.isSkinnedMesh){Et.setOptional(U,Z,"bindMatrix"),Et.setOptional(U,Z,"bindMatrixInverse");let un=Z.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Et.setValue(U,"boneTexture",un.boneTexture,pe))}Z.isBatchedMesh&&(Et.setOptional(U,Z,"batchingTexture"),Et.setValue(U,"batchingTexture",Z._matricesTexture,pe),Et.setOptional(U,Z,"batchingIdTexture"),Et.setValue(U,"batchingIdTexture",Z._indirectTexture,pe),Et.setOptional(U,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Et.setValue(U,"batchingColorTexture",Z._colorsTexture,pe));let $n=Q.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&ue.update(Z,Q,Pn),(Ln||$e.receiveShadow!==Z.receiveShadow)&&($e.receiveShadow=Z.receiveShadow,Et.setValue(U,"receiveShadow",Z.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Hn.envMap.value=Pe,Hn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&X.environment!==null&&(Hn.envMapIntensity.value=X.environmentIntensity),Ln&&(Et.setValue(U,"toneMappingExposure",T.toneMappingExposure),$e.needsLights&&l0(Hn,bo),ge&&ee.fog===!0&&$.refreshFogUniforms(Hn,ge),$.refreshMaterialUniforms(Hn,ee,H,k,m.state.transmissionRenderTarget[I.id]),lo.upload(U,Xh($e),Hn,pe)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(lo.upload(U,Xh($e),Hn,pe),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Et.setValue(U,"center",Z.center),Et.setValue(U,"modelViewMatrix",Z.modelViewMatrix),Et.setValue(U,"normalMatrix",Z.normalMatrix),Et.setValue(U,"modelMatrix",Z.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let un=ee.uniformsGroups;for(let bn=0,tu=un.length;bn<tu;bn++){let Fs=un[bn];Ge.update(Fs,Pn),Ge.bind(Fs,Pn)}}return Pn}function l0(I,X){I.ambientLightColor.needsUpdate=X,I.lightProbe.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function u0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(I,X,Q){let ee=K.get(I);ee.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),K.get(I.texture).__webglTexture=X,K.get(I.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){let Q=K.get(I);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0};let d0=U.createFramebuffer();this.setRenderTarget=function(I,X=0,Q=0){M=I,_=X,S=Q;let ee=!0,Z=null,ge=!1,Te=!1;if(I){let Pe=K.get(I);if(Pe.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(U.FRAMEBUFFER,null),ee=!1;else if(Pe.__webglFramebuffer===void 0)pe.setupRenderTarget(I);else if(Pe.__hasExternalTextures)pe.rebindTextures(I,K.get(I.texture).__webglTexture,K.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Oe=I.depthTexture;if(Pe.__boundDepthTexture!==Oe){if(Oe!==null&&K.has(Oe)&&(I.width!==Oe.image.width||I.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(I)}}let Ve=I.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Te=!0);let We=K.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(We[X])?Z=We[X][Q]:Z=We[X],ge=!0):I.samples>0&&pe.useMultisampledRTT(I)===!1?Z=K.get(I).__webglMultisampledFramebuffer:Array.isArray(We)?Z=We[Q]:Z=We,E.copy(I.viewport),R.copy(I.scissor),L=I.scissorTest}else E.copy(le).multiplyScalar(H).floor(),R.copy(we).multiplyScalar(H).floor(),L=ke;if(Q!==0&&(Z=d0),fe.bindFramebuffer(U.FRAMEBUFFER,Z)&&ee&&fe.drawBuffers(I,Z),fe.viewport(E),fe.scissor(R),fe.setScissorTest(L),ge){let Pe=K.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pe.__webglTexture,Q)}else if(Te){let Pe=X;for(let Ve=0;Ve<I.textures.length;Ve++){let We=K.get(I.textures[Ve]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ve,We.__webglTexture,Q,Pe)}}else if(I!==null&&Q!==0){let Pe=K.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pe.__webglTexture,Q)}v=-1},this.readRenderTargetPixels=function(I,X,Q,ee,Z,ge,Te,De=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=K.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Te!==void 0&&(Pe=Pe[Te]),Pe){fe.bindFramebuffer(U.FRAMEBUFFER,Pe);try{let Ve=I.textures[De],We=Ve.format,Oe=Ve.type;if(!ne.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-ee&&Q>=0&&Q<=I.height-Z&&(I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+De),U.readPixels(X,Q,ee,Z,Le.convert(We),Le.convert(Oe),ge))}finally{let Ve=M!==null?K.get(M).__webglFramebuffer:null;fe.bindFramebuffer(U.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(I,X,Q,ee,Z,ge,Te,De=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=K.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Te!==void 0&&(Pe=Pe[Te]),Pe)if(X>=0&&X<=I.width-ee&&Q>=0&&Q<=I.height-Z){fe.bindFramebuffer(U.FRAMEBUFFER,Pe);let Ve=I.textures[De],We=Ve.format,Oe=Ve.type;if(!ne.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,rt),U.bufferData(U.PIXEL_PACK_BUFFER,ge.byteLength,U.STREAM_READ),I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+De),U.readPixels(X,Q,ee,Z,Le.convert(We),Le.convert(Oe),0);let pt=M!==null?K.get(M).__webglFramebuffer:null;fe.bindFramebuffer(U.FRAMEBUFFER,pt);let Rt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await bm(U,Rt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,rt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ge),U.deleteBuffer(rt),U.deleteSync(Rt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,Q=0){let ee=Math.pow(2,-Q),Z=Math.floor(I.image.width*ee),ge=Math.floor(I.image.height*ee),Te=X!==null?X.x:0,De=X!==null?X.y:0;pe.setTexture2D(I,0),U.copyTexSubImage2D(U.TEXTURE_2D,Q,0,0,Te,De,Z,ge),fe.unbindTexture()};let h0=U.createFramebuffer(),f0=U.createFramebuffer();this.copyTextureToTexture=function(I,X,Q=null,ee=null,Z=0,ge=null){ge===null&&(Z!==0?(Gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=Z,Z=0):ge=0);let Te,De,Pe,Ve,We,Oe,rt,pt,Rt,Mt=I.isCompressedTexture?I.mipmaps[ge]:I.image;if(Q!==null)Te=Q.max.x-Q.min.x,De=Q.max.y-Q.min.y,Pe=Q.isBox3?Q.max.z-Q.min.z:1,Ve=Q.min.x,We=Q.min.y,Oe=Q.isBox3?Q.min.z:0;else{let $n=Math.pow(2,-Z);Te=Math.floor(Mt.width*$n),De=Math.floor(Mt.height*$n),I.isDataArrayTexture?Pe=Mt.depth:I.isData3DTexture?Pe=Math.floor(Mt.depth*$n):Pe=1,Ve=0,We=0,Oe=0}ee!==null?(rt=ee.x,pt=ee.y,Rt=ee.z):(rt=0,pt=0,Rt=0);let yt=Le.convert(X.format),$e=Le.convert(X.type),At;X.isData3DTexture?(pe.setTexture3D(X,0),At=U.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(pe.setTexture2DArray(X,0),At=U.TEXTURE_2D_ARRAY):(pe.setTexture2D(X,0),At=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,X.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,X.unpackAlignment);let ct=U.getParameter(U.UNPACK_ROW_LENGTH),Pn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),gr=U.getParameter(U.UNPACK_SKIP_PIXELS),Ln=U.getParameter(U.UNPACK_SKIP_ROWS),bo=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Mt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Mt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ve),U.pixelStorei(U.UNPACK_SKIP_ROWS,We),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Oe);let Et=I.isDataArrayTexture||I.isData3DTexture,Hn=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){let $n=K.get(I),un=K.get(X),bn=K.get($n.__renderTarget),tu=K.get(un.__renderTarget);fe.bindFramebuffer(U.READ_FRAMEBUFFER,bn.__webglFramebuffer),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,tu.__webglFramebuffer);for(let Fs=0;Fs<Pe;Fs++)Et&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,K.get(I).__webglTexture,Z,Oe+Fs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,K.get(X).__webglTexture,ge,Rt+Fs)),U.blitFramebuffer(Ve,We,Te,De,rt,pt,Te,De,U.DEPTH_BUFFER_BIT,U.NEAREST);fe.bindFramebuffer(U.READ_FRAMEBUFFER,null),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Z!==0||I.isRenderTargetTexture||K.has(I)){let $n=K.get(I),un=K.get(X);fe.bindFramebuffer(U.READ_FRAMEBUFFER,h0),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,f0);for(let bn=0;bn<Pe;bn++)Et?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$n.__webglTexture,Z,Oe+bn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,$n.__webglTexture,Z),Hn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,un.__webglTexture,ge,Rt+bn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,un.__webglTexture,ge),Z!==0?U.blitFramebuffer(Ve,We,Te,De,rt,pt,Te,De,U.COLOR_BUFFER_BIT,U.NEAREST):Hn?U.copyTexSubImage3D(At,ge,rt,pt,Rt+bn,Ve,We,Te,De):U.copyTexSubImage2D(At,ge,rt,pt,Ve,We,Te,De);fe.bindFramebuffer(U.READ_FRAMEBUFFER,null),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Hn?I.isDataTexture||I.isData3DTexture?U.texSubImage3D(At,ge,rt,pt,Rt,Te,De,Pe,yt,$e,Mt.data):X.isCompressedArrayTexture?U.compressedTexSubImage3D(At,ge,rt,pt,Rt,Te,De,Pe,yt,Mt.data):U.texSubImage3D(At,ge,rt,pt,Rt,Te,De,Pe,yt,$e,Mt):I.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ge,rt,pt,Te,De,yt,$e,Mt.data):I.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ge,rt,pt,Mt.width,Mt.height,yt,Mt.data):U.texSubImage2D(U.TEXTURE_2D,ge,rt,pt,Te,De,yt,$e,Mt);U.pixelStorei(U.UNPACK_ROW_LENGTH,ct),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,gr),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ln),U.pixelStorei(U.UNPACK_SKIP_IMAGES,bo),ge===0&&X.generateMipmaps&&U.generateMipmap(At),fe.unbindTexture()},this.initRenderTarget=function(I){K.get(I).__webglFramebuffer===void 0&&pe.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?pe.setTextureCube(I,0):I.isData3DTexture?pe.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?pe.setTexture2DArray(I,0):pe.setTexture2D(I,0),fe.unbindTexture()},this.resetState=function(){_=0,S=0,M=null,fe.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var ba=new V;function Zn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ba.copy(e),ba[i]=0,ba.normalize();let c=.5*o/(o+a),u=1-ba.angleTo(n)/l;return Math.sign(ba[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Cn=class n extends Ei{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new V,c=new V,u=new V(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,y=new V,g=.5/o;for(let m=0,x=0;m<d.length;m+=3,x+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[m+0]=u.x*Math.sign(l.x)+c.x*r,d[m+1]=u.y*Math.sign(l.y)+c.y*r,d[m+2]=u.z*Math.sign(l.z)+c.z*r,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/p)){case 0:y.set(1,0,0),f[x+0]=Zn(y,c,"z","y",r,i),f[x+1]=1-Zn(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),f[x+0]=1-Zn(y,c,"z","y",r,i),f[x+1]=1-Zn(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),f[x+0]=1-Zn(y,c,"x","z",r,e),f[x+1]=Zn(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),f[x+0]=1-Zn(y,c,"x","z",r,e),f[x+1]=1-Zn(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),f[x+0]=1-Zn(y,c,"x","y",r,e),f[x+1]=1-Zn(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),f[x+0]=Zn(y,c,"x","y",r,e),f[x+1]=1-Zn(y,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var po=class extends Qi{constructor(){super();let e=new Ei;e.deleteAttribute("uv");let t=new Dt({side:Qt}),i=new Dt,s=new sr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new et(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new er(e,i,6),a=new St;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new et(e,fo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new et(e,fo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new et(e,fo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new et(e,fo(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new et(e,fo(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new et(e,fo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function fo(n){return new sa({color:0,emissive:16777215,emissiveIntensity:n})}function Bd(n,e){if(e===dd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===oo||e===va){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===oo)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Hl=class extends Pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new ih(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=os.extractUrlBase(e);o=os.resolveURL(c,this.path)}else o=os.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new eo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===sg){try{o[st.KHR_BINARY_GLTF]=new sh(e)}catch(d){s&&s(d);return}r=JSON.parse(o[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new dh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case st.KHR_MATERIALS_UNLIT:o[d]=new Hd;break;case st.KHR_DRACO_MESH_COMPRESSION:o[d]=new rh(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:o[d]=new oh;break;case st.KHR_MESH_QUANTIZATION:o[d]=new ah;break;default:h.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function xS(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},zd=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ze(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Jt);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new rs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new sr(u),c.distance=d;break;case"spot":c=new la(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ni(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},Hd=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return rn}extendParams(e,t,i){let s=[];e.color=new ze(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Jt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(s)}},$d=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Vd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Qe(a,a)}return Promise.all(r)}},Gd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Wd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},qd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Jt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,It)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Xd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Yd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(a[0],a[1],a[2],Jt),Promise.all(r)}},jd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Zd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(a[0],a[1],a[2],Jt),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,It)),Promise.all(r)}},Kd=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Jd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Qd=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},eh=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},th=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},nh=class{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}},ih=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Kn.TRIANGLES&&c.mode!==Kn.TRIANGLE_STRIP&&c.mode!==Kn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),d=u.isGroup?u.children:[u],h=c[0].count,f=[];for(let p of d){let y=new Ke,g=new V,m=new pn,x=new V(1,1,1),w=new er(p.geometry,p.material,h);for(let T=0;T<h;T++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,T),l.SCALE&&x.fromBufferAttribute(l.SCALE,T),w.setMatrixAt(T,y.compose(g,m,x));for(let T in l)if(T==="_COLOR_0"){let A=l[T];w.instanceColor=new Cs(A.array,A.itemSize,A.normalized)}else T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"&&p.geometry.setAttribute(T,l[T]);St.prototype.copy.call(w,p),this.parser.assignFinalMaterial(w),f.push(w)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},sg="glTF",_a=12,eg={JSON:1313821514,BIN:5130562},sh=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_a),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-_a,r=new DataView(e,_a),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===eg.JSON){let c=new Uint8Array(e,_a+o,a);this.content=i.decode(c)}else if(l===eg.BIN){let c=_a+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},rh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let d=lh[u]||u.toLowerCase();a[d]=o[u]}for(let u in e.attributes){let d=lh[u]||u.toLowerCase();if(o[u]!==void 0){let h=i.accessors[e.attributes[u]],f=mo[h.componentType];c[d]=f.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let y=f.attributes[p],g=l[p];g!==void 0&&(y.normalized=g)}d(f)},a,c,Jt,h)})})}},oh=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ah=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},$l=class extends ts{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,d=(i-t)/u,h=d*d,f=h*d,p=e*c,y=p-c,g=-2*f+3*h,m=f-h,x=1-g,w=m-h+d;for(let T=0;T!==a;T++){let A=o[y+T+a],_=o[y+T+l]*u,S=o[p+T+a],M=o[p+T]*u;r[T]=x*A+w*_+g*S+m*M}return r}},bS=new pn,ch=class extends $l{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return bS.fromArray(r).normalize().toArray(r),r}},Kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},mo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tg={9728:Kt,9729:fn,9984:el,9985:to,9986:ar,9987:ui},ng={33071:wi,33648:Hr,10497:As},Fd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_S={CUBICSPLINE:void 0,LINEAR:Js,STEP:Ks},kd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function SS(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Dt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ci})),n.DefaultMaterial}function fr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ni(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function MS(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let d=e[c];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];if(i){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;o.push(h)}if(s){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;a.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],d=c[1],h=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=d),r&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function wS(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function TS(n){let e,t=n.extensions&&n.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Od(t.attributes):e=n.indices+":"+Od(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Od(n.targets[i]);return e}function Od(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function uh(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function AS(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ES=new Ke,dh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new xS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new nr(this.options.manager):this.textureLoader=new ua(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new eo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return fr(r,a,s),Ni(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(os.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Fd[s.type],a=mo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new zt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Fd[s.type],c=mo[s.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,h=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,y,g;if(f&&f!==d){let m=Math.floor(h/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,w=t.cache.get(x);w||(y=new c(a,m*f,s.count*f/u),w=new Yr(y,f/u),t.cache.add(x,w)),g=new jr(w,l,h%f/u,p)}else a===null?y=new c(s.count*l):y=new c(a,h,s.count*l),g=new zt(y,l,p);if(s.sparse!==void 0){let m=Fd.SCALAR,x=mo[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,T=s.sparse.values.byteOffset||0,A=new x(o[1],w,s.sparse.count*m),_=new c(o[2],T,s.sparse.count*l);a!==null&&(g=new zt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,M=A.length;S<M;S++){let v=A[S];if(g.setX(v,_[S*l]),l>=2&&g.setY(v,_[S*l+1]),l>=3&&g.setZ(v,_[S*l+2]),l>=4&&g.setW(v,_[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=tg[h.magFilter]||fn,u.minFilter=tg[h.minFilter]||ui,u.wrapS=ng[h.wrapS]||As,u.wrapT=ng[h.wrapT]||As,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Kt&&u.minFilter!==fn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let h=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(d){return new Promise(function(h,f){let p=h;t.isImageBitmapLoader===!0&&(p=function(y){let g=new Ht(y);g.needsUpdate=!0,h(g)}),t.load(os.resolveURL(d,r.path),p,void 0,f)})}).then(function(d){return c===!0&&a.revokeObjectURL(l),Ni(d,o),d.userData.mimeType=o.mimeType||AS(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Qr,mn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Jr,mn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Dt}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){let d=s[st.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new ze(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Jt),a.opacity=h[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,It)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=En);let u=r.alphaMode||kd.OPAQUE;if(u===kd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===kd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==rn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Qe(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==rn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==rn){let d=r.emissiveFactor;a.emissive=new ze().setRGB(d[0],d[1],d[2],Jt)}return r.emissiveTexture!==void 0&&o!==rn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,It)),Promise.all(c).then(function(){let d=new o(a);return r.name&&(d.name=r.name),Ni(d,r),t.associations.set(d,{materials:e}),r.extensions&&fr(s,d,r),d})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return ig(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=TS(c),d=s[u];if(d)o.push(d.promise);else{let h;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=ig(new on,c,t),s[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?SS(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let f=0,p=u.length;f<p;f++){let y=u[f],g=o[f],m,x=c[f];if(g.mode===Kn.TRIANGLES||g.mode===Kn.TRIANGLE_STRIP||g.mode===Kn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new qo(y,x):new et(y,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Kn.TRIANGLE_STRIP?m.geometry=Bd(m.geometry,va):g.mode===Kn.TRIANGLE_FAN&&(m.geometry=Bd(m.geometry,oo));else if(g.mode===Kn.LINES)m=new jo(y,x);else if(g.mode===Kn.LINE_STRIP)m=new tr(y,x);else if(g.mode===Kn.LINE_LOOP)m=new Zo(y,x);else if(g.mode===Kn.POINTS)m=new Ko(y,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&wS(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ni(m,r),g.extensions&&fr(s,m,g),t.assignFinalMaterial(m),d.push(m)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&fr(s,d[0],r),d[0];let h=new Ot;r.extensions&&fr(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);return h})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new kt(md.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new ss(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ni(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let d=o[c];if(d){a.push(d);let h=new Ke;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Yo(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){let f=s.channels[d],p=s.samplers[f.sampler],y=f.target,g=y.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,x=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",x)),c.push(p),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],p=d[2],y=d[3],g=d[4],m=[];for(let w=0,T=h.length;w<T;w++){let A=h[w],_=f[w],S=p[w],M=y[w],v=g[w];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let b=i._createAnimationTracks(A,_,S,M,v);if(b)for(let E=0;E<b.length;E++)m.push(b[E])}let x=new oa(r,void 0,m);return Ni(x,s),x})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],d=c[1],h=c[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,ES)});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Zr:c.length>1?u=new Ot:c.length===1?u=c[0]:u=new St,u!==c[0])for(let d=0,h=c.length;d<h;d++)u.add(c[d]);if(r.name&&(u.userData.name=r.name,u.name=o),Ni(u,r),r.extensions&&fr(i,u,r),r.matrix!==void 0){let d=new Ke;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Ot;i.name&&(r.name=s.createUniqueName(i.name)),Ni(r,i),i.extensions&&fr(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,d=l.length;u<d;u++)r.add(l[u]);let c=u=>{let d=new Map;for(let[h,f]of s.associations)(h instanceof mn||h instanceof Ht)&&d.set(h,f);return u.traverse(h=>{let f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Ps[r.path]===Ps.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(a);let c;switch(Ps[r.path]){case Ps.weights:c=Ci;break;case Ps.rotation:c=Ri;break;case Ps.translation:case Ps.scale:c=Ii;break;default:switch(i.itemSize){case 1:c=Ci;break;case 2:case 3:default:c=Ii;break}break}let u=s.interpolation!==void 0?_S[s.interpolation]:Js,d=this._getArrayFromAccessor(i);for(let h=0,f=l.length;h<f;h++){let p=new c(l[h]+"."+Ps[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=uh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Ri?ch:$l;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function CS(n,e,t){let i=e.attributes,s=new sn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new V(l[0],l[1],l[2]),new V(c[0],c[1],c[2])),a.normalized){let u=uh(mo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new V,l=new V;for(let c=0,u=r.length;c<u;c++){let d=r[c];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,p=h.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),h.normalized){let y=uh(mo[h.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new wn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function ig(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=lh[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return ot.workingColorSpace!==Jt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Ni(n,e),CS(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?MS(n,e.targets,t):n})}var go,us,hi,Fn=2433844,fi=12042193,yo=16774635,rg=16745368,Vl=5726939,Sa=15313753;function og(n){n&&(Array.isArray(n)?n.forEach(e=>e?.dispose()):n.dispose())}function RS(n){n.traverse(e=>{e.geometry?.dispose(),og(e.material)})}function ag(n){let e=new Ot,t=(h=0,f=0,p=0,y=e)=>{let g=new Ot;return g.position.set(h,f,p),y.add(g),g};function i(h,f,p,y,g,m=e,x=.15){let w=new et(h,new Dt({color:f,roughness:.32,metalness:x}));return m.add(w),w.position.set(p,y,g),w}let s=(h,f,p,y,g,m=0,x=0,w=0,T,A)=>i(new Cn(h,f,p,5,y),g,m,x,w,T,A),r=(h,f,p,y=0,g=0,m=0,x,w)=>i(new ta(h,h,f,64),p,y,g,m,x,w),o=(...h)=>{let f=r(...h);return f.rotation.x=Math.PI/2,f},a=(h,f,p,y,g,m,x,w=Math.PI*2)=>i(new ia(h,f,20,80,w),p,y,g,m,x);if(n===0){a(1,.119,Fn,0,.2,0,e,Math.PI),a(1,.117,fi,0,.27,0,e,Math.PI);for(let h of[-1,1]){r(.079,.68,fi,h,.01,0);let f=t(h,-.56,0);f.rotation.z=h*.23,s(.42,1.3,1.04,.205,fi,0,0,0,f,.62),s(.38,1.22,1,.18,Fn,-h*.31,0,0,f),s(.12,.81,.62,.06,1118234,-h*.5,0,0,f),r(.09,.1,Fn,0,.65,.23,f)}}else if(n===1)s(2.85,1.66,1.2,.31,15895176,0,-.31),s(2.9,.34,1.24,.14,16759725,0,.23),s(.92,.35,.64,.09,yo,0,.01,.61),r(.45,.58,16761524,0,.62),r(.49,.12,Sa,0,.88,0,e,.8),s(1.19,.67,.95,.2,6501438,0,1.27);else if(n===2)s(3.1,1.94,1.25,.25,Fn),s(3.13,.47,1.28,.12,fi,0,.72,0,e,.7),s(1,.45,.96,.08,fi,0,1),r(.22,.22,Fn,-1,1.04),r(.15,.13,16738629,1,1),o(.76,.64,1578791,.13,-.05,.84),o(.72,.11,fi,.13,-.05,1.13),o(.69,.17,Fn,.13,-.05,1.23),o(.53,.05,591896,.13,-.05,1.33),o(.39,.04,2503531,.13,-.05,1.37,e,.75),o(.11,.02,7503045,-.01,.08,1.4),s(.49,.23,.08,.04,yo,.99,.72,.65);else if(n===3){s(2.96,1.26,.91,.42,yo,0,.18);for(let h of[-1,1])s(.87,1.78,.92,.4,yo,h*1.13,-.17).rotation.z=h*.36,o(.23,.22,Fn,h*.47,-.18,.49),o(.18,.06,4342356,h*.47,-.18,.61);s(.6,.17,.14,.05,Fn,-.99,.35,.49),s(.17,.59,.14,.05,Fn,-.99,.35,.49),[rg,Vl,Sa,4243091].forEach((h,f)=>o(.115,.15,h,.97+.22*Math.cos(f*1.57),.35+.22*Math.sin(f*1.57),.49)),s(.75,.43,.1,.05,Fn,0,.52,.45)}else if(n===4)s(1.28,3.4,.51,.24,16090428),s(1.95,2.11,.8,.45,fi,0,0,.21,e,.65),s(1.8,1.96,.39,.19,1315361,0,0,.49),a(.65,.066,rg,0,0,.7,e,5.3),a(.46,.067,12710212,0,0,.7,e,4.6),a(.27,.069,6348287,0,0,.7,e,3.6),r(.18,.19,fi,1,.35,.19).rotation.z=1.57;else if(n===5)for(let h of[-1,1]){let f=t(h*.42,h*.29,0);f.rotation.z=-.61,a(.55,.125,h<0?Sa:fi,0,.73,0,f),s(.31,1.47,.21,.08,h<0?Sa:fi,0,-.49,0,f,.68);for(let p=0;p<3;p++)s(.31,.19,.21,.03,h<0?Sa:fi,.14,-.61-p*.26,0,f)}else if(n===6){s(2,2.48,1.2,.54,5470565),a(.34,.084,Fn,0,1.19,0,e,3.14),s(1.68,1.09,.69,.27,8296833,0,-.54,.51),s(1.43,.06,.1,.03,Fn,0,-.28,.85),s(.5,.34,.1,.03,13404242,0,.61,.6);for(let h of[-1,1])s(.32,2.1,.61,.15,Fn,h*.57,.01,-.6)}else r(.93,1.94,yo,0,-.25),r(.72,.45,yo,0,.73),r(.88,.58,Vl,0,1.06),r(.94,1.21,11652863,0,-.25),s(.76,.26,.12,.04,Vl,0,-.25,.94),s(.26,.76,.12,.04,Vl,0,-.25,.94);e.rotation.set(.18,[-.65,-.39,-.46,.38,-.5,.35,-.48,-.37][n]||-.4,[-.16,.12,.09,-.17,-.21,.1,.09,-.18][n]||0);let l=new sn().setFromObject(e,!0),c=l.getSize(new V),u=Math.max(c.x,c.y)||1,d=new Ot;return d.add(e),e.position.sub(l.getCenter(new V)),d.scale.setScalar(3.48/u),d}function cg(n){return ag(n)}var IS=new V(0,1,0),PS=new V(1,0,0);function hh(n,e){if(!go){go=new uo({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),go.setSize(600,600,!1),us=new Qi;let l=new Is(go),c=new po;us.environment=l.fromScene(c).texture,us.environmentIntensity=.85,l.dispose(),c.dispose(),hi=new ss(-2,2,2,-2,.1,40),hi.position.z=10;let u=new rs(16774637,1.7);u.position.set(-4,6,5),us.add(u)}for(;us.children.length>1;){let l=us.children[1];RS(l),us.remove(l)}let t=e||ag(n);us.add(t),hi.zoom=1,hi.updateProjectionMatrix();let i=()=>go.render(us,hi),s=(l,c)=>{let u=new pn().setFromAxisAngle(IS,l),d=new pn().setFromAxisAngle(PS,c);t.quaternion.premultiply(u).premultiply(d).normalize(),i()},r=(l=0,c=0)=>{t.rotation.set(c,l,0),i()},o=l=>(hi.zoom=Math.max(.55,Math.min(2.5,hi.zoom*l)),hi.updateProjectionMatrix(),i(),hi.zoom),a=()=>{t.quaternion.identity(),hi.zoom=1,hi.updateProjectionMatrix(),i()};return i(),{canvas:go.domElement,draw:r,rotate:s,zoom:o,reset:a}}async function lg(n){let{scene:e}=await new Hl().parseAsync(n,""),t=new sn().setFromObject(e),i=t.getSize(new V),s=Math.max(i.x,i.y,i.z);if(!Number.isFinite(s)||s<=0)throw Error("\u6A21\u578B\u51E0\u4F55\u5C3A\u5BF8\u5F02\u5E38");e.position.sub(t.getCenter(new V)),e.traverse(o=>{o.isMesh&&(o.geometry.computeVertexNormals(),og(o.material),o.material=new Dt({vertexColors:!0,roughness:1,color:12829635,envMapIntensity:.55,metalness:0,side:En}))});let r=new Ot;return r.add(e),r.scale.setScalar(3.36/s),hh(0,r)}function fh(){return typeof window<"u"&&"DeviceOrientationEvent"in window}async function ug(){if(!fh())return"unsupported";if(typeof DeviceOrientationEvent.requestPermission=="function")try{return await DeviceOrientationEvent.requestPermission()}catch{return"denied"}return"granted"}function dg(n,e){let t=null,i=null,s=r=>{if(e?.matches||typeof r.beta!="number"||typeof r.gamma!="number")return;t===null&&(t=r.beta,i=r.gamma);let o=Math.max(-25,Math.min(25,r.beta-t)),l=.5+Math.max(-25,Math.min(25,r.gamma-i))/50,c=.5+o/50,u=12,d=(l-.5)*16,h=(c-.5)*16;n.style.setProperty("--x",`${(l*100).toFixed(1)}%`),n.style.setProperty("--y",`${(c*100).toFixed(1)}%`),n.style.setProperty("--rx",`${((.5-c)*u).toFixed(2)}deg`),n.style.setProperty("--ry",`${((l-.5)*u).toFixed(2)}deg`),n.style.setProperty("--px",`${d.toFixed(2)}px`),n.style.setProperty("--py",`${h.toFixed(2)}px`),n.style.setProperty("--sx",`${(-d*1.15).toFixed(2)}px`),n.style.setProperty("--sy",`${(12-h*.9).toFixed(2)}px`),n.style.setProperty("--angle",`${(110+l*35).toFixed(1)}deg`)};return window.addEventListener("deviceorientation",s),()=>{window.removeEventListener("deviceorientation",s);for(let r of["rx","ry","x","y","px","py","sx","sy","angle"])n.style.removeProperty("--"+r)}}var hg={prism:{bg1:"#e8eff9",bg2:"#f5f8fc",bg3:"#ffffff",ink:"#1b2434",line:"rgba(148,163,184,0.34)"},ice:{bg1:"#f3f8ff",bg2:"#d4e5fb",bg3:"#c2daf8",ink:"#14253d",line:"rgba(59,105,158,0.28)"},rose:{bg1:"#f8fafc",bg2:"#e4e9f0",bg3:"#cfd8e3",ink:"#1d2430",line:"rgba(100,116,139,0.32)"},gold:{bg1:"#11151d",bg2:"#242b38",bg3:"#0f131a",ink:"#eef3fa",line:"rgba(203,216,235,0.28)"}};function fg(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}function LS(n){return new Promise((e,t)=>{let i=new Image;i.crossOrigin="anonymous",i.onload=()=>e(i),i.onerror=t,i.src=n})}async function DS(n,{artSource:e,dueThreshold:t=30}={}){let r=document.createElement("canvas");r.width=900,r.height=1320;let o=r.getContext("2d"),a=n.finish||"prism",l={...hg[a]||hg.prism};if(a==="prism"&&zi[n.k]){let[q,W]=zi[n.k].split(" ");l.bg1=`#${q}`,l.bg2=`#${W}`}let c=o.createLinearGradient(0,0,900,1320);c.addColorStop(0,a==="gold"?"#0b0e15":"#edf2f8"),c.addColorStop(1,a==="gold"?"#171d2a":"#f7f9fc"),o.fillStyle=c,o.fillRect(0,0,900,1320);let u=64,d=900-u*2,h=1320-u*2-48,f=o.createLinearGradient(u,u,u+d,u+h);a==="gold"?(f.addColorStop(0,"#525b6d"),f.addColorStop(.32,"#dce5f2"),f.addColorStop(.65,"#353c4b"),f.addColorStop(1,"#c0ccde")):a==="ice"?(f.addColorStop(0,"#6d96c4"),f.addColorStop(.35,"#f7fbff"),f.addColorStop(.7,"#95bde5"),f.addColorStop(1,"#648cb8")):a==="rose"?(f.addColorStop(0,"#8e99aa"),f.addColorStop(.35,"#ffffff"),f.addColorStop(.7,"#bcc6d6"),f.addColorStop(1,"#838fa1")):(f.addColorStop(0,"#ffffff"),f.addColorStop(.32,"#d7e0ec"),f.addColorStop(.68,"#f8fafd"),f.addColorStop(1,"#c6d2e2")),o.save(),o.shadowColor="rgba(20, 16, 48, 0.22)",o.shadowBlur=42,o.shadowOffsetY=18,fg(o,u,u,d,h,46),o.fillStyle=f,o.fill(),o.restore();let p=12,y=u+p,g=u+p,m=d-p*2,x=h-p*2;o.save(),fg(o,y,g,m,x,38),o.clip();let w=o.createLinearGradient(y,g,y+m,g+x);w.addColorStop(0,l.bg1),w.addColorStop(.62,l.bg2),w.addColorStop(1,l.bg3),o.fillStyle=w,o.fillRect(y,g,m,x);let T=o.createLinearGradient(y,g,y+m,g+x);T.addColorStop(.18,"rgba(255,255,255,0)"),T.addColorStop(.42,a==="gold"?"rgba(210,226,248,0.16)":"rgba(255,255,255,0.44)"),T.addColorStop(.54,a==="gold"?"rgba(255,255,255,0.22)":"rgba(176,208,246,0.26)"),T.addColorStop(.76,"rgba(255,255,255,0)"),o.fillStyle=T,o.fillRect(y,g,m,x);let A=900/2,_=g+470;o.strokeStyle=l.line,o.lineWidth=2;for(let q of[240,265,295])o.beginPath(),o.arc(A,_,q,0,Math.PI*2),o.stroke();o.fillStyle=l.ink,o.globalAlpha=.84,o.font="600 28px monospace",o.fillText(`\u2726 #${String(n.id).padStart(4,"0")}`,y+44,g+66),o.font="700 32px Arial, sans-serif";let S="mythings",M=o.measureText(S).width;o.fillText(S,y+m-44-M,g+66),o.globalAlpha=1;let v={x:y+74,y:g+130,w:m-148,h:660};try{let q=null;if(e instanceof HTMLCanvasElement?q=e:typeof e=="string"&&e&&(q=await LS(e)),q){let W=q.naturalWidth||q.width||1,le=q.naturalHeight||q.height||1,we=Math.min(v.w/W,v.h/le),ke=W*we,J=le*we;o.save(),o.shadowColor="rgba(24, 16, 62, 0.26)",o.shadowBlur=24,o.shadowOffsetY=16,o.drawImage(q,v.x+(v.w-ke)/2,v.y+(v.h-J)/2,ke,J),o.restore()}}catch{}o.fillStyle=a==="gold"?"rgba(226,232,240,0.45)":"rgba(100,116,139,0.28)",o.font="30px Arial",o.fillText("\u2726",y+62,g+240),o.font="22px Arial",o.fillText("\u2726",y+m-92,g+640),o.fillStyle=l.ink,o.font='700 46px "Microsoft YaHei", system-ui, sans-serif';let b=String(n.name||"").slice(0,18);o.fillText(b,y+44,g+x-196),o.globalAlpha=.82,o.font='500 28px "Microsoft YaHei", system-ui, sans-serif',o.fillText(`\u{1F4CD} ${String(n.loc||"").slice(0,26)}`,y+44,g+x-142);let E=bi(n,t),R=_t(n,t),L=[`${E.badge} ${E.label}`,R.date?`${R.source==="pao"?"\u5F00\u5C01\u5230\u671F":"\u5230\u671F"} ${R.date} (${jt(R.date)})`:""].filter(Boolean).join("  \xB7  ");o.font='500 23px "Microsoft YaHei", system-ui, sans-serif',o.fillText(L,y+44,g+x-96),o.globalAlpha=1,o.strokeStyle=l.line,o.lineWidth=2,o.beginPath(),o.moveTo(y+44,g+x-68),o.lineTo(y+m-44,g+x-68),o.stroke();let z=Math.max(0,ms.indexOf(a));o.fillStyle=l.ink,o.globalAlpha=.86,o.font='600 24px "Microsoft YaHei", system-ui, sans-serif',o.fillText(n.cat||"\u5176\u4ED6",y+44,g+x-28);let D=`\u2727  ${gs[z]}  \u2727`,N=o.measureText(D).width;o.fillText(D,y+m-44-N,g+x-28),o.restore(),o.fillStyle=a==="gold"?"rgba(255,240,201,0.55)":"rgba(60,58,86,0.55)",o.font='500 22px system-ui, "Microsoft YaHei", sans-serif';let k="mythings \xB7 \u6211\u7684\u5B9E\u4F53\u7269\u54C1 3D \u95EA\u5361\u6536\u85CF\u518C",H=o.measureText(k).width;return o.fillText(k,(900-H)/2,1286),new Promise((q,W)=>{r.toBlob(le=>le?q(le):W(Error("\u6D77\u62A5\u5BFC\u51FA\u5931\u8D25")),"image/png")})}async function pg(n,e){let t=await DS(n,e),i=`${vr(n.name,`card-${n.id}`)}-poster.png`,s=new File([t],i,{type:"image/png"});if(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches&&typeof navigator<"u"&&navigator.canShare&&navigator.canShare({files:[s]}))try{return await navigator.share({title:n.name,text:`${n.name} \xB7 mythings \u6536\u85CF\u5361`,files:[s]}),"shared"}catch{}let o=document.createElement("a");return o.href=URL.createObjectURL(t),o.download=i,o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),3e4),"downloaded"}var ds=null;function vo(n){let[e,t]=(zi[n.k]||zi[0]).split(" ");return`--c:#${e};--d:#${t}`}function pi(n,e=!1){if(n.hasPhoto){if(n.useCut&&n.hasCut){let i=ei("cut",n.id);if(i)return i}if(!e){let i=ei("thumb",n.id);if(i)return i}let t=ei("photo",n.id);if(t)return t}return`${n.k??0}.png`}function pr(n,{preferFull:e=!1,eager:t=!1,dueThreshold:i=30}={}){let s=n.hasPhoto?n.useCut&&n.hasCut?"photo cut":"photo":"",r=n.status||"normal",o=_t(n,i),a=r!=="used"&&r!=="archived"&&o.date&&Ct(o.date)<=o.threshold,l=xi(r),c=r!=="normal"?`<span class="statusPill status-${r}">${l.badge} ${r==="lent"&&n.lentTo?`\u501F\u7ED9 ${B(n.lentTo)}`:l.label}</span>`:"",u=a?o.source==="pao"?`\u5F00\u5C01\xB7${jt(o.date)}`:jt(o.date):"";return`<div class="art"><img draggable="false" loading="${e||t?"eager":"lazy"}" decoding="async" alt="" class="${s}" src="${pi(n,e)}">${c}${a?`<span class="badge">${u}</span>`:""}</div>`}function ph(n,e,t=!1){n.onpointermove=i=>{if(e.matches||!t&&i.pointerType==="touch")return;let s=n.getBoundingClientRect(),r=Math.max(0,Math.min(1,(i.clientX-s.left)/s.width)),o=Math.max(0,Math.min(1,(i.clientY-s.top)/s.height)),a=t?9:14,l=t?13:10,c=(r-.5)*l,u=(o-.5)*l;for(let[d,h]of Object.entries({x:r*100+"%",y:o*100+"%",rx:(.5-o)*a+"deg",ry:(r-.5)*a+"deg",px:c.toFixed(2)+"px",py:u.toFixed(2)+"px",sx:(-c*1.15).toFixed(2)+"px",sy:(12-u*.9).toFixed(2)+"px",angle:110+r*35+"deg"}))n.style.setProperty("--"+d,h)},n.onpointerleave=n.onpointercancel=()=>{for(let i of["rx","ry","x","y","px","py","sx","sy","angle"])n.style.removeProperty("--"+i)},n.onpointerup=i=>{i.pointerType==="touch"&&n.onpointerleave()}}function mg(n,e){let{modal:t,state:i,motion:s,openModal:r,toast:o,onEdit:a,onBind:l,onRemove:c,onMarkOpened:u,onFind:d,onAdjustQty:h}=e,f=String(n.id).padStart(4,"0"),p=i.notes.filter(F=>F.link===n.id),y=`<div class="serial"><b>\u2726</b> #${f}</div>`,g=Math.max(0,ms.indexOf(n.finish||"prism")),m=bi(n,i.dueThreshold||30),x=m.exp,w=xi(n.status||"normal"),T=`${m.badge} ${m.label}`;if(n.status==="lent"){let F=[n.lentTo?`\u501F\u7ED9 ${n.lentTo}`:"\u5DF2\u501F\u51FA"];n.returnBy&&F.push(`\u9884\u8BA1 ${n.returnBy} \u5F52\u8FD8`),T=`${w.badge} ${F.join(" \xB7 ")}`}let A=[["\u72B6\u6001",T],["\u5B58\u653E\u4F4D\u7F6E",n.loc],["\u5206\u7C7B",n.cat],["\u8D2D\u4E70\u65E5\u671F",n.buy||"\u672A\u586B\u5199"],["\u5305\u88C5\u5230\u671F",n.end?`${n.end} \xB7 ${jt(n.end)}`:"\u672A\u8BBE\u7F6E"]],_=(i.groups||[]).find(F=>(F.itemUids||[]).includes(n.uid));if(_&&A.splice(3,0,["\u6240\u5C5E\u7EC4\u5408",`${_.name}\uFF08${_.itemUids.length} \u5F20\u987A\u5B50\uFF09`]),n.opened||n.paoMonths>0){let F=n.opened?`\u5DF2\u5F00\u5C01\uFF08${n.openedAt||"\u672A\u586B\u65E5\u671F"}${n.paoMonths?` \xB7 ${n.paoMonths}\u4E2A\u6708 \u2192 ${x.paoEnd}`:""}\uFF09`:`\u672A\u5F00\u5C01${n.paoMonths?`\uFF08\u5F00\u5C01\u540E\u53EF\u7528 ${n.paoMonths} \u4E2A\u6708\uFF09`:""}`;A.push(["\u5F00\u5C01\u7BA1\u7406",F])}if(x.date&&A.push(["\u751F\u6548\u5230\u671F",`${x.date}\uFF08${x.source==="pao"?"\u6309\u5F00\u5C01\u671F\u8F83\u65E9":"\u6309\u5305\u88C5\u671F"} \xB7 \u63D0\u9192\u65E5 ${x.remindDate}\uFF09`]),n.qty!=null&&(Number(n.qty)!==1||n.minQty>0||n.unit)){let F=n.minQty>0&&Number(n.qty)<=n.minQty?`\uFF08\u26A0\uFE0F \u4F4E\u4E8E\u8865\u8D27\u7EBF ${n.minQty}\uFF09`:n.minQty>0?`\uFF08\u8865\u8D27\u7EBF ${n.minQty}\uFF09`:"";A.push(["\u5E93\u5B58\u6570\u91CF",`${n.qty}${n.unit||""}${F}`])}n.price!==""&&n.price!=null&&A.push(["\u8D2D\u5165\u4EF7\u683C",`\xA5${n.price}`]),(n.owner||n.shared===!1)&&A.push(["\u5F52\u5C5E\u4E0E\u5171\u4EAB",`${n.owner||"\u6211"} \xB7 ${n.shared===!1?"\u{1F512} \u4EC5\u4E2A\u4EBA\u79C1\u5BC6":"\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5BB6\u5EAD\u5171\u4EAB"}`]),n.memo&&A.push(["\u5907\u6CE8",n.memo]);let S=Array.isArray(n.locHistory)?[...n.locHistory].reverse():[];r("\u6536\u85CF\u5361",`
    <div class="tilt ${n.finish||"prism"}" style="${vo(n)}">
      <div class="turn">
        <section class="side front" aria-label="\u5361\u7247\u6B63\u9762">
          <div class="face">
            <div class="row between">${y}<span class="stamp">mythings</span></div>
            ${pr(n,{preferFull:!0,dueThreshold:i.dueThreshold})}
            <div class="caption"><h2>${B(n.name)}</h2><span class="loc">${vt(6)}${B(n.loc)}</span></div>
            <div class="row between edition"><span>${B(n.cat)}</span><span>\u2727\u3000${gs[g]}\u3000\u2727</span></div>
          </div>
        </section>
        <section class="side back" aria-label="\u5361\u7247\u80CC\u9762" inert>
          <div class="face">
            <div class="row between">${y}<span class="stamp">mythings</span></div>
            <div class="records">
              <h2>${B(n.name)}</h2>
              ${h?`<div class="cardQtyBar">
                      <span>\u5E93\u5B58\uFF1A<b>${n.qty??1}${B(n.unit||"")}</b></span>
                      <div class="row" style="margin:0">
                        <button type="button" id="cardQtyMinus" class="qtyMini">\uFF0D1</button>
                        <button type="button" id="cardQtyPlus" class="qtyMini">\uFF0B1</button>
                      </div>
                    </div>`:""}
              ${A.map(([F,j])=>`<div class="field"><span>${F}</span><b>${B(j)}</b></div>`).join("")}
              ${n.hasExtra?'<div class="extraWrap"><img id="extraPreview" alt="\u9644\u4EF6\u7167\u7247"></div>':""}
              ${S.length?`<details class="locHistoryBox">
                      <summary>\u4F4D\u7F6E\u53D8\u66F4\u5386\u53F2 \xB7 ${S.length}</summary>
                      <ul class="historyList">
                        ${S.map(F=>`<li><span>${B(F.from)} \u2192 <b>${B(F.to)}</b></span><small>${B((F.at||"").slice(0,16).replace("T"," "))}</small></li>`).join("")}
                      </ul>
                    </details>`:""}
              <h4>\u5173\u8054\u5907\u5FD8 \xB7 ${p.length}</h4>
              ${p.map(F=>`<button class="task" data-note="${F.id}">${F.done?"\u2713":"\u25CB"} ${B(F.text)}</button>`).join("")}
            </div>
            <div class="row between actions">
              <button id="edit">\u7F16\u8F91\u7269\u54C1</button>
              ${!n.opened&&u?'<button id="markOpened">\u6807\u8BB0\u5F00\u5C01</button>':""}
              <button id="bind">\u5173\u8054\u5907\u5FD8</button>
              <button class="danger" id="remove">\u5220\u9664</button>
            </div>
          </div>
        </section>
      </div>
    </div>
    <div class="hint">${n.hasPhoto?n.useCut&&n.hasCut?"2.5D \u60AC\u6D6E\u62A0\u56FE\u5361 \xB7 \u503E\u659C\u611F\u53D7\u7ACB\u4F53\u666F\u6DF1 \xB7 \u8F7B\u70B9\u7FFB\u9762":"\u672C\u5730\u5B9E\u62CD\u7167\u7247\u5361 \xB7 \u8F7B\u70B9\u7FFB\u9762\u67E5\u770B\u8BE6\u60C5":"\u62D6\u52A8\u65CB\u8F6C\u6A21\u578B \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u8F7B\u70B9\u7FFB\u9762"}</div>
    <div class="viewerButtons">
      <button id="flip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3 13a9 9 0 0 1 16-7l2 3m0-6v6h-6M21 11a9 9 0 0 1-16 7l-2-3m0 6v-6h6"/></svg><span>\u7FFB\u9762\u67E5\u770B\u8BE6\u60C5</span></button>
      ${d?`<button type="button" id="findItemBtn" class="viewerPill" title="\u8FDB\u5165\u7269\u54C1\u5BFB\u627E\u5F15\u5BFC\u6A21\u5F0F">${at("compass")}\u5BFB\u627E</button>`:""}
      <button type="button" id="sharePoster" class="viewerPill" title="\u751F\u6210\u5E76\u5206\u4EAB\u9AD8\u6E05\u6536\u85CF\u5361\u6D77\u62A5">\u5206\u4EAB\u6D77\u62A5</button>
      ${fh()?'<button type="button" id="gyroToggle" class="viewerPill" aria-pressed="false" title="\u7528\u624B\u673A\u503E\u659C\u611F\u5E94\u9A71\u52A8\u956D\u5C04\u53CD\u5149">\u9640\u87BA\u4EEA</button>':""}
      <div id="viewTools" hidden>
        <button type="button" id="zoomOut" aria-label="\u7F29\u5C0F" title="\u7F29\u5C0F">\uFF0D</button>
        <button type="button" id="zoomIn" aria-label="\u653E\u5927" title="\u653E\u5927">\uFF0B</button>
        <button type="button" id="resetView" title="\u91CD\u7F6E\u89C6\u89D2">\u91CD\u7F6E</button>
      </div>
      ${n.hasPhoto?'<div id="modelBar"><button id="build3d" disabled>\u751F\u6210 3D</button><button id="cancel3d" hidden>\u53D6\u6D88</button><button id="download3d" hidden>\u4E0B\u8F7D GLB</button></div>':""}
    </div>`),t.classList.add("viewer");let M=t.querySelector(".tilt"),v=t.querySelector(".front"),b=t.querySelector(".back"),E=t.querySelector(".hint"),R=t.querySelector("#viewTools");ph(M,s,!0);let L=null,z=t.onclose,{sequence:D}=e;if(D){t.querySelector("h2").insertAdjacentHTML("afterend",`<div class="viewerSequence">
      <button type="button" data-step="-1" aria-label="\u4E0A\u4E00\u5F20\u5361\u7247">${at("right")}</button>
      <span aria-live="polite">${D.index+1} / ${D.total}</span>
      <button type="button" data-step="1" aria-label="\u4E0B\u4E00\u5F20\u5361\u7247">${at("right")}</button>
    </div>`);let j=re=>{D.step(re),t.querySelector(`[data-step="${re}"]`)?.focus({preventScroll:!0})};t.querySelectorAll("[data-step]").forEach(re=>{re.onclick=()=>j(Number(re.dataset.step))}),t.onkeydown=re=>{re.defaultPrevented||re.target.tagName==="CANVAS"||re.altKey||re.ctrlKey||re.metaKey||re.key!=="ArrowLeft"&&re.key!=="ArrowRight"||(re.preventDefault(),j(re.key==="ArrowLeft"?-1:1))}}t.onclose=()=>{t.onkeydown=null,L?.(),L=null,z?.()};let N=t.querySelector("#gyroToggle");N&&(N.onclick=async()=>{if(L){L(),L=null,N.setAttribute("aria-pressed","false"),N.textContent="\u9640\u87BA\u4EEA";return}if(await ug()!=="granted"){o("\u672A\u83B7\u5F97\u8BBE\u5907\u9640\u87BA\u4EEA\u6743\u9650");return}!M.isConnected||!t.open||(L=dg(M,s),N.setAttribute("aria-pressed","true"),N.textContent="\u611F\u5E94\u4E2D",o("\u503E\u659C\u624B\u673A\u5373\u53EF\u4F53\u9A8C\u956D\u5C04\u5149\u6548"))});let k=t.querySelector("#sharePoster");k.onclick=async()=>{k.disabled=!0,k.textContent="\u751F\u6210\u4E2D\u2026";try{let j=t.querySelector(".front .art canvas")||pi(n,!0),re=await pg(n,{artSource:j,dueThreshold:i.dueThreshold||30});o(re==="shared"?"\u6D77\u62A5\u5DF2\u8C03\u7528\u7CFB\u7EDF\u5206\u4EAB":"\u9AD8\u6E05\u6536\u85CF\u5361\u6D77\u62A5\u5DF2\u4E0B\u8F7D")}catch(F){o("\u6D77\u62A5\u751F\u6210\u5931\u8D25\uFF1A"+(F?.message||""))}finally{k.disabled=!1,k.textContent="\u5206\u4EAB\u6D77\u62A5"}},n.hasExtra&&Sn("extra",n.id).then(F=>{let j=b.querySelector("#extraPreview");j&&F&&(j.src=F)}),t.querySelector("#edit").onclick=()=>a(n);let H=t.querySelector("#cardQtyMinus"),q=t.querySelector("#cardQtyPlus");H&&h&&(H.onclick=()=>h(n.id,-1,!0)),q&&h&&(q.onclick=()=>h(n.id,1,!0));let W=t.querySelector("#findItemBtn");W&&d&&(W.onclick=()=>d(n));let le=t.querySelector("#markOpened");le&&(le.onclick=()=>u(n)),t.querySelector("#bind").onclick=()=>l(n),t.querySelector("#remove").onclick=()=>c(n);let we=!1;function ke(){Dn("light");let F=M.classList.toggle("reversed");v.inert=F,b.inert=!F,t.querySelector("#flip span").textContent=F?"\u7FFB\u56DE\u6B63\u9762":"\u7FFB\u9762\u67E5\u770B\u8BE6\u60C5",E.style.visibility=F?"hidden":"visible"}t.querySelector("#flip").onclick=ke,v.addEventListener("pointerdown",()=>we=!1,!0),v.onclick=()=>{we||ke()};function J(F){let{canvas:j,rotate:re,zoom:xe,reset:ye}=F,oe=t.querySelector(".art img");oe&&oe.replaceWith(j),j.tabIndex=0,j.setAttribute("aria-label",`${n.name} 3D \u89C6\u56FE\uFF0C\u53EF\u62D6\u52A8\u6216\u4F7F\u7528\u65B9\u5411\u952E\u65CB\u8F6C`);let Re=new Map,U=null,qe=0;j.onpointerdown=ne=>{if(j.setPointerCapture(ne.pointerId),Re.set(ne.pointerId,{x:ne.clientX,y:ne.clientY}),Re.size===1)U={x:ne.clientX,y:ne.clientY,startX:ne.clientX,startY:ne.clientY};else if(Re.size===2){we=!0;let[fe,He]=[...Re.values()];qe=Math.hypot(He.x-fe.x,He.y-fe.y)}},j.onpointermove=ne=>{if(!Re.has(ne.pointerId))return;if(Re.set(ne.pointerId,{x:ne.clientX,y:ne.clientY}),Re.size===2){let[He,K]=[...Re.values()],pe=Math.hypot(K.x-He.x,K.y-He.y);qe>0&&pe>0&&xe(pe/qe),qe=pe;return}if(!U)return;if(Math.hypot(ne.clientX-U.startX,ne.clientY-U.startY)>5&&(we=!0),we){let He=ne.clientX-U.x,K=ne.clientY-U.y;re(He*.015,K*.015),U.x=ne.clientX,U.y=ne.clientY}};let Ne=ne=>{Re.delete(ne.pointerId),Re.size<2&&(qe=0),Re.size===0&&(U=null)};j.onpointerup=Ne,j.onpointercancel=Ne,j.onwheel=ne=>{ne.preventDefault(),xe(ne.deltaY<0?1.12:.89)},j.onkeydown=ne=>{ne.key==="ArrowLeft"?(ne.preventDefault(),re(-.18,0)):ne.key==="ArrowRight"?(ne.preventDefault(),re(.18,0)):ne.key==="ArrowUp"?(ne.preventDefault(),re(0,-.18)):ne.key==="ArrowDown"?(ne.preventDefault(),re(0,.18)):ne.key==="+"||ne.key==="="?(ne.preventDefault(),xe(1.15)):ne.key==="-"?(ne.preventDefault(),xe(.87)):ne.key==="0"&&(ne.preventDefault(),ye())},R.hidden=!1,t.querySelector("#zoomIn").onclick=()=>xe(1.18),t.querySelector("#zoomOut").onclick=()=>xe(.84),t.querySelector("#resetView").onclick=()=>ye()}function ie(){let F=t.querySelector("#modelBar"),j=t.querySelector("#build3d"),re=t.querySelector("#cancel3d"),xe=t.querySelector("#download3d"),ye=null,oe=!1,Re=()=>t.open&&F.isConnected;function U(ne){E.textContent=ne,j.disabled=!1,j.textContent=ye?oe?"\u67E5\u770B\u7167\u7247":"\u67E5\u770B 3D":"\u751F\u6210 3D",re.hidden=!0,xe.hidden=!ye}async function qe(){if(Re())try{let ne=await lg(ye);if(!Re())return;J(ne),oe=!0,U("\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u80CC\u9762\u7531 AI \u63A8\u6D4B")}catch{U("\u5F53\u524D\u8BBE\u5907\u65E0\u6CD5\u9884\u89C8\uFF0C\u53EF\u4E0B\u8F7D\u6A21\u578B")}}async function Ne(ne){j.disabled=!0,j.textContent="\u751F\u6210\u4E2D\u2026",re.hidden=!1,E.textContent=ne.stageText||"\u6B63\u5728\u672C\u673A\u5EFA\u6A21\uFF0C\u53EF\u5173\u95ED\u5361\u7247\uFF0C\u4FDD\u6301\u9875\u9762\u6253\u5F00",ne.onStage=fe=>{Re()&&(E.textContent=fe)};try{ye=await ne.job,await qe(),Re()||o("3D \u6A21\u578B\u5DF2\u4FDD\u5B58\uFF0C\u91CD\u65B0\u6253\u5F00\u5361\u7247\u5373\u53EF\u67E5\u770B")}catch(fe){let He=fe instanceof TypeError||fe.message==="\u542F\u52A8\u670D\u52A1"?"\u8BF7\u53CC\u51FB\u9879\u76EE\u4E2D\u7684\u300C\u542F\u52A8mythings.cmd\u300D\u540E\u91CD\u8BD5":fe.message;Re()?U(He):o(He)}}re.onclick=async()=>{!ds||ds.id!==n.id||(re.disabled=!0,E.textContent="\u6B63\u5728\u53D6\u6D88\u5EFA\u6A21\u2026",ds.controller?.abort(),await vf().catch(()=>{}),re.disabled=!1)},j.onclick=()=>{if(oe){t.querySelector(".art").outerHTML=pr(n,{preferFull:!0,dueThreshold:i.dueThreshold}),R.hidden=!0,oe=!1,U("\u7167\u7247\u5361 \xB7 \u70B9\u51FB\u7167\u7247\u7FFB\u9762");return}if(ye)return qe();if(ds){U("\u8BF7\u7B49\u5F85\u4E0A\u4E00\u4EF6\u7269\u54C1\u751F\u6210\u5B8C\u6210");return}let ne=new AbortController,fe={id:n.id,controller:ne,stageText:"",onStage:null};fe.job=bf(n,{signal:ne.signal,onProgress:(He,K)=>{let pe=yf(He,K);fe.stageText=pe,fe.onStage?.(pe)}}).finally(()=>{ds===fe&&(ds=null)}),ds=fe,Ne(fe)},xe.onclick=()=>{let ne=document.createElement("a");ne.href=URL.createObjectURL(new Blob([ye],{type:"model/gltf-binary"})),ne.download=vr(n.name,`item-${n.id}`)+".glb",ne.click(),setTimeout(()=>URL.revokeObjectURL(ne.href),3e4)},ds?.id===n.id?Ne(ds):df(n.id).then(ne=>{Re()&&(ne?(ye=ne,qe()):U(n.hasCut?"\u4F7F\u7528\u62A0\u56FE\u5728\u672C\u673A\u5EFA\u6A21 \xB7 \u80CC\u9762\u7531 AI \u63A8\u6D4B":"\u5EFA\u8BAE\u4F7F\u7528\u80CC\u666F\u5E72\u51C0\u7684\u5355\u4EF6\u7269\u54C1\u7167\u7247"))}).catch(()=>U("\u65E0\u6CD5\u8BFB\u53D6\u6A21\u578B\u7F13\u5B58"))}if(n.hasPhoto)ie();else try{J(hh(n.k))}catch{E.textContent="\u9759\u6001\u9884\u89C8 \xB7 \u8F7B\u70B9\u7FFB\u9762"}}function Ma(n,e){if(!n||!Array.isArray(n.itemUids))return[];let t=[];for(let i of n.itemUids){let s=e.get(i);s&&t.push(s)}return t}function gg(n,e=[],t="mixed"){let i=t==="single"||t==="groups"?t:"mixed";if(i==="single")return{entries:n.map(c=>({type:"item",item:c})),ungroupedItems:[]};let s=new Map(n.map(c=>[c.uid||`item-${c.id}`,c])),r=new Map,o=new Map;for(let c of e||[]){let u=[];for(let d of c.itemUids||[]){let h=s.get(d);h&&u.push(h)}if(u.length>0){r.set(c.id,{group:c,items:u});for(let d of u)o.set(d.uid||`item-${d.id}`,c)}}if(i==="groups"){let c=[...r.values()].map(({group:d,items:h})=>({type:"combo",group:d,items:h})),u=n.filter(d=>!o.has(d.uid||`item-${d.id}`));return{entries:c,ungroupedItems:u}}let a=[],l=new Set;for(let c of n){let u=c.uid||`item-${c.id}`,d=o.get(u),h=d?r.get(d.id):null;h&&h.items.length>=2?l.has(d.id)||(l.add(d.id),a.push({type:"combo",group:h.group,items:h.items})):a.push({type:"item",item:c})}return{entries:a,ungroupedItems:[]}}function mh(n=[],e,t,i=new Date().toISOString()){if(!e)return n;let s=(n||[]).map(r=>!r.itemUids?.includes(e)||r.id===t?r:{...r,itemUids:r.itemUids.filter(o=>o!==e),updatedAt:i}).filter(r=>r.itemUids.length>0);return t?s.map(r=>r.id!==t||r.itemUids.includes(e)?r:{...r,itemUids:[...r.itemUids,e],updatedAt:i}):s}function NS(n,e,t=5){if(n<=t)return Array.from({length:n},(r,o)=>o);let i=Math.floor(t/2),s=e-i;return s<0&&(s=0),s+t>n&&(s=n-t),Array.from({length:t},(r,o)=>s+o)}function yg(n,e,t=0,{dueThreshold:i=30}={}){let s=e.length,r=s?(t%s+s)%s:0,o=e[r],a=NS(s,r,5),l=a.length,c=(l-1)/2,u=l<=2?22:l===3?23:l===4?17:14,d=a.map((f,p)=>{let y=e[f],g=f-r,m=p-c,x=g===0,w=x?20:12-Math.abs(g);return`<button
        type="button"
        class="comboLayer ${y.finish||"prism"} ${x?"isFront":"isPeek"}"
        style="${vo(y)};--pos:${m};--rel:${g};--abs:${Math.abs(g)};--step:${u}%;z-index:${w}"
        data-combo-id="${B(n.id)}"
        data-combo-layer="${f}"
        aria-label="${x?`\u5C55\u5F00\u7EC4\u5408\u300C${B(n.name)}\u300D\uFF0C\u5F53\u524D\u9009\u4E2D ${B(y.name)}`:`\u5207\u6362\u9884\u89C8\u7EC4\u5408\u4E2D\u7684 ${B(y.name)}`}"
      >
        <div class="face">
          <div class="serial">${at("sparkle")} #${String(y.id).padStart(4,"0")}</div>
          ${pr(y,{dueThreshold:i})}
          <div class="cardLabel">
            <div class="name">${B(y.name)}</div>
            <span class="loc">${vt(6)}${B(y.loc)}</span>
          </div>
        </div>
      </button>`}).join(""),h=e.map((f,p)=>{let y=p===r;return`<button
        type="button"
        class="comboPill ${y?"on":""}"
        data-combo-pick="${B(n.id)}"
        data-combo-index="${p}"
        aria-pressed="${y}"
        title="${B(f.name)}"
      >${B(f.name)}</button>`}).join("");return`<div class="comboStack" data-combo-stack="${B(n.id)}">
    <div class="comboTopBar">
      <button type="button" class="comboTitleBtn" data-open-combo="${B(n.id)}">
        <span class="comboCountBadge">\u987A\u5B50 \xB7 ${s} \u5F20</span>
        <b class="comboTitle">${B(n.name)}</b>
      </button>
      <button type="button" class="comboOpenPill" data-open-combo="${B(n.id)}" title="\u5C55\u5F00\u67E5\u770B\u6574\u7EC4\u624B\u724C">\u5C55\u5F00 \u203A</button>
    </div>
    <div class="comboFanStage">${d}</div>
    <div class="comboQuickBar">
      <button type="button" class="comboStepBtn" data-combo-step="${B(n.id)}" data-delta="-1" aria-label="\u4E0A\u4E00\u5F20">\u2039</button>
      <div class="comboPills ${s<=4?"fitPills":""}">${h}</div>
      <button type="button" class="comboStepBtn" data-combo-step="${B(n.id)}" data-delta="1" aria-label="\u4E0B\u4E00\u5F20">\u203A</button>
    </div>
    <div class="comboMetaLine">
      <span>\u5F53\u524D\uFF1A<b>${B(o.name)}</b></span>
      <button type="button" class="comboDirect3d" data-combo-3d="${B(n.id)}" data-item-id="${o.id}">3D \u95EA\u5361</button>
    </div>
  </div>`}function vg(n,e){let{modal:t,getState:i,openModal:s,getActiveIdx:r,setActiveIdx:o,onOpenItemInCombo:a,onFindItem:l,onEditGroup:c,onCommitMutate:u,toast:d}=e,h=()=>{let f=i(),p=(f.groups||[]).find(R=>R.id===n);if(!p){t.open&&t.close();return}let y=new Map((f.items||[]).map(R=>[R.uid||`item-${R.id}`,R])),g=Ma(p,y);if(!g.length){t.open&&t.close();return}let x=(r(p.id)%g.length+g.length)%g.length;o(p.id,x);let w=g[x],T=bi(w,f.dueThreshold||30),A=g.map((R,L)=>{let z=L-x,D=L===x;return`<button
          type="button"
          class="spreadCard ${R.finish||"prism"} ${D?"active":""}"
          style="${vo(R)};--rel:${z};--abs:${Math.abs(z)};z-index:${D?40:30-Math.abs(z)}"
          data-spread-idx="${L}"
          aria-pressed="${D}"
          title="${D?"\u518D\u6B21\u70B9\u51FB\u6253\u5F00 3D \u95EA\u5361":`\u9009\u4E2D ${B(R.name)}`}"
        >
          <div class="face">
            <div class="serial">${at("sparkle")} #${String(R.id).padStart(4,"0")}</div>
            ${pr(R,{dueThreshold:f.dueThreshold})}
            <div class="cardLabel">
              <div class="name">${B(R.name)}</div>
              <span class="loc">${vt(6)}${B(R.loc)}</span>
            </div>
          </div>
        </button>`}).join("");s(p.name,`<div class="comboModalBody">
        <div class="comboModalTop">
          <div class="comboModalSub">
            <span class="comboCountBadge">\u987A\u5B50\u5957\u7EC4 \xB7 ${g.length} \u5F20</span>
            ${p.desc?`<span class="comboModalDesc">${B(p.desc)}</span>`:'<span class="comboModalDesc">\u70B9\u51FB\u4EFB\u610F\u5361\u7247\u5207\u6362\u9009\u4E2D\uFF0C\u518D\u6B21\u70B9\u51FB\u805A\u7126\u5361\u76F4\u63A5\u8FDB\u5165 3D \u95EA\u5361</span>'}
          </div>
          <div class="row wrapRow" style="margin:0">
            <button type="button" class="soft slim" id="comboEditBtn">\u7F16\u8F91\u7EC4\u5408</button>
            <button type="button" class="soft slim danger" id="comboDissolveBtn">\u89E3\u6563\u7EC4\u5408</button>
          </div>
        </div>

        <div class="comboSpreadWrap" id="comboSpreadWrap">
          <div id="comboPullHint" class="comboPullHint" hidden>\u2191 \u7EE7\u7EED\u4E0A\u62C9\u79FB\u51FA\u672C\u7EC4</div>
          <div class="comboSpread" id="comboSpread">${A}</div>
        </div>

        <div class="comboInspector">
          <div class="comboInspectorMeta">
            <span class="comboOrderTag">${x+1} / ${g.length}</span>
            <div>
              <h3>${B(w.name)}</h3>
              <small>${vt(6)} ${B(w.loc)} \xB7 ${B(w.cat)} \xB7 ${T.badge} ${T.label}</small>
            </div>
          </div>
          <div class="comboInspectorActions">
            <div class="row" style="margin:0">
              <button type="button" class="soft slim" id="comboPrevBtn" aria-label="\u4E0A\u4E00\u5F20">\u2190 \u4E0A\u4E00\u5F20</button>
              <button type="button" class="soft slim" id="comboNextBtn" aria-label="\u4E0B\u4E00\u5F20">\u4E0B\u4E00\u5F20 \u2192</button>
              ${g.length>1?`<button type="button" class="soft slim" id="comboMoveLeft" ${x===0?"disabled":""} title="\u5C06\u6B64\u5361\u5411\u5DE6\u79FB\u4E00\u4F4D">\u21E4 \u5DE6\u79FB</button>
                     <button type="button" class="soft slim" id="comboMoveRight" ${x===g.length-1?"disabled":""} title="\u5C06\u6B64\u5361\u5411\u53F3\u79FB\u4E00\u4F4D">\u53F3\u79FB \u21E5</button>`:""}
            </div>
            <div class="row" style="margin:0">
              <button type="button" class="soft slim" id="comboExtractBtn" title="\u5C06\u6B64\u5361\u79FB\u51FA\u7EC4\u5408\u53D8\u56DE\u5355\u5361">\u79FB\u51FA\u672C\u7EC4</button>
              <button type="button" class="soft slim" id="comboFindBtn">${at("compass")} \u5BFB\u627E</button>
              <button type="button" class="primary slim" id="comboOpen3dBtn">${at("sparkle")} \u67E5\u770B 3D \u95EA\u5361</button>
            </div>
          </div>
        </div>
      </div>`),t.classList.add("comboViewer");let _=t.onclose;t.onclose=()=>{t.classList.remove("comboViewer"),t.onkeydown=null,_?.()};let S=R=>{let L=(R%g.length+g.length)%g.length;o(p.id,L),h()};t.onkeydown=R=>{R.key==="ArrowLeft"?(R.preventDefault(),S(x-1)):R.key==="ArrowRight"&&(R.preventDefault(),S(x+1))},t.querySelectorAll("[data-spread-idx]").forEach(R=>{R.onclick=()=>{let L=Number(R.dataset.spreadIdx);L===x?a(p.id,g,x):S(L)}}),t.querySelector(".spreadCard.active")?.scrollIntoView({behavior:"instant",inline:"center",block:"nearest"});let M=async()=>{let R=w.uid||`item-${w.id}`,L=w.name,z={...p,itemUids:[...p.itemUids]},D=(p.itemUids||[]).filter(q=>q!==R),N=new Date().toISOString(),k=D.length<2;k&&t.close();let H=!k;if(await u(q=>({...q,groups:k?(q.groups||[]).filter(W=>W.id!==p.id):(q.groups||[]).map(W=>W.id===p.id?{...W,itemUids:D,updatedAt:N}:W)}),k?`\u5DF2\u79FB\u51FA\u300C${L}\u300D\uFF0C\u5269\u4F59\u4E0D\u8DB3 2 \u5F20\u81EA\u52A8\u6062\u590D\u4E3A\u5355\u5361`:`\u5DF2\u5C06\u300C${L}\u300D\u79FB\u51FA\u300C${p.name}\u300D`,{keepModal:H,undoAction:async()=>{let q=t.open&&t.classList.contains("comboViewer");await u(W=>({...W,groups:W.groups?.some(le=>le.id===z.id)?W.groups.map(le=>le.id===z.id?{...z,updatedAt:new Date().toISOString()}:le):[{...z,updatedAt:new Date().toISOString()},...W.groups||[]]}),`\u5DF2\u5C06\u300C${L}\u300D\u653E\u56DE\u7EC4\u5408`,{keepModal:q}),q&&(o(p.id,x),h())}}),H){o(p.id,Math.max(0,x-1)),h();let q=document.getElementById("toast");q&&t.open&&q.textContent&&t.append(q)}};t.querySelector("#comboExtractBtn").onclick=()=>M(),Xf(t.querySelector("#comboSpreadWrap"),{activeIdx:x,count:g.length,onSelect:R=>S(R),onExtract:()=>M()}),t.querySelector("#comboPrevBtn").onclick=()=>S(x-1),t.querySelector("#comboNextBtn").onclick=()=>S(x+1),t.querySelector("#comboOpen3dBtn").onclick=()=>a(p.id,g,x),t.querySelector("#comboFindBtn").onclick=()=>l(w),t.querySelector("#comboEditBtn").onclick=()=>c(p);let v=async R=>{let L=x+R;if(L<0||L>=g.length)return;let z=g.map(k=>k.uid||`item-${k.id}`),[D]=z.splice(x,1);z.splice(L,0,D),o(p.id,L);let N=new Date().toISOString();await u(k=>({...k,groups:(k.groups||[]).map(H=>H.id===p.id?{...H,itemUids:z,updatedAt:N}:H)}),"",{keepModal:!0}),h()},b=t.querySelector("#comboMoveLeft"),E=t.querySelector("#comboMoveRight");b&&(b.onclick=()=>v(-1)),E&&(E.onclick=()=>v(1)),t.querySelector("#comboDissolveBtn").onclick=async()=>{if(!confirm(`\u786E\u8BA4\u89E3\u6563\u7EC4\u5408\u300C${p.name}\u300D\uFF1F\u5176\u4E2D\u7684 ${g.length} \u4EF6\u7269\u54C1\u5361\u7247\u4F1A\u5168\u90E8\u4FDD\u7559\u4E3A\u72EC\u7ACB\u5355\u5361\u3002`))return;let R={...p,itemUids:[...p.itemUids]};t.close(),await u(L=>({...L,groups:(L.groups||[]).filter(z=>z.id!==p.id)}),`\u5DF2\u89E3\u6563\u7EC4\u5408\u300C${p.name}\u300D`,{undoAction:()=>u(L=>({...L,groups:L.groups?.some(z=>z.id===R.id)?L.groups:[{...R,updatedAt:new Date().toISOString()},...L.groups||[]]}),`\u5DF2\u6062\u590D\u7EC4\u5408\u300C${R.name}\u300D`)})}};h()}function xg(n,{editGroup:e=null,preselectedUids:t=[]}={}){let{modal:i,getState:s,openModal:r,onCommitMutate:o,toast:a,onAfterSave:l}=n,c=s(),u=c.items||[],d=new Map(u.map(_=>[_.uid||`item-${_.id}`,_])),h=new Map;for(let _ of c.groups||[])if(!(e&&_.id===e.id))for(let S of _.itemUids||[])h.set(S,_.name);let f=e?(e.itemUids||[]).filter(_=>d.has(_)):t.filter(_=>d.has(_)),p="";r(e?"\u7F16\u8F91\u95EA\u5361\u7EC4\u5408":"\u65B0\u5EFA\u95EA\u5361\u7EC4\u5408",`<form id="comboEditorForm">
      <label>\u7EC4\u5408\u540D\u79F0
        <input name="name" required maxlength="30" placeholder="\u4F8B\u5982 \u968F\u8EAB\u6570\u7801\u987A\u5B50 / \u62A4\u80A4\u4E00\u5957 / \u51FA\u5DEE\u88C5\u5907" value="${B(e?.name||"")}">
      </label>
      <label>\u7B80\u77ED\u5907\u6CE8\uFF08\u9009\u586B\uFF09
        <input name="desc" maxlength="80" placeholder="\u4F8B\u5982 \u8033\u673A \xB7 \u76F8\u673A \xB7 \u624B\u8868" value="${B(e?.desc||"")}">
      </label>
      <div class="comboOrderSection">
        <div class="row between" style="margin:12px 0 6px">
          <span style="font-size:13px;font-weight:600">\u5DF2\u9009\u987A\u5B50\u987A\u5E8F\uFF08<b id="comboSelCount">${f.length}</b> \u5F20\uFF0C\u81F3\u5C11\u9009 2 \u5F20\uFF09</span>
        </div>
        <div id="comboSelectedOrder" class="comboSelectedOrder"></div>
      </div>
      <div style="margin-top:12px">
        <input type="search" id="comboItemFilter" placeholder="\u641C\u7D22\u8981\u52A0\u5165\u7EC4\u5408\u7684\u5361\u7247\u2026">
        <div id="comboChecklist" class="comboChecklist"></div>
      </div>
      <p id="comboFormErr" class="formError" hidden></p>
      <button type="submit" class="primary wide">${e?"\u4FDD\u5B58\u7EC4\u5408\u4FEE\u6539":"\u2726 \u751F\u6210\u987A\u5B50\u7EC4\u5408"}</button>
    </form>`);let y=i.querySelector("#comboEditorForm"),g=i.querySelector("#comboSelCount"),m=i.querySelector("#comboSelectedOrder"),x=i.querySelector("#comboChecklist"),w=i.querySelector("#comboFormErr"),T=()=>{if(g.textContent=String(f.length),!f.length){m.innerHTML='<span class="scanHelp" style="margin:0">\u8BF7\u5728\u4E0B\u65B9\u52FE\u9009\u81F3\u5C11 2 \u5F20\u7269\u54C1\u5361\u7247\u7EC4\u6210\u987A\u5B50\u3002</span>';return}m.innerHTML=f.map((_,S)=>{let M=d.get(_);return M?`<div class="comboOrderChip">
          <span class="comboOrderNum">${S+1}</span>
          <b>${B(M.name)}</b>
          <button type="button" data-ord-move="${S}" data-delta="-1" ${S===0?"disabled":""} aria-label="\u524D\u79FB">\u2039</button>
          <button type="button" data-ord-move="${S}" data-delta="1" ${S===f.length-1?"disabled":""} aria-label="\u540E\u79FB">\u203A</button>
          <button type="button" data-ord-remove="${B(_)}" aria-label="\u79FB\u51FA">\xD7</button>
        </div>`:""}).join(""),m.querySelectorAll("[data-ord-move]").forEach(_=>{_.onclick=()=>{let S=Number(_.dataset.ordMove),M=S+Number(_.dataset.delta);if(M<0||M>=f.length)return;let[v]=f.splice(S,1);f.splice(M,0,v),T()}}),m.querySelectorAll("[data-ord-remove]").forEach(_=>{_.onclick=()=>{let S=_.dataset.ordRemove;f=f.filter(M=>M!==S),T(),A()}})},A=()=>{let _=p.trim().toLowerCase(),S=new Set(f),M=u.filter(v=>_?`${v.name} ${v.loc} ${v.cat}`.toLowerCase().includes(_):!0);if(!M.length){x.innerHTML='<p class="scanHelp" style="text-align:center;margin:12px 0">\u6CA1\u6709\u5339\u914D\u7684\u5361\u7247</p>';return}x.innerHTML=M.map(v=>{let b=v.uid||`item-${v.id}`,E=S.has(b),R=h.get(b);return`<label class="comboPickRow ${E?"checked":""}">
          <input type="checkbox" value="${B(b)}" ${E?"checked":""}>
          <span class="comboPickInfo">
            <b>${B(v.name)}</b>
            <small>${B(v.loc)} \xB7 ${B(v.cat)}${R?` \xB7 \u5F53\u524D\u5728\u300C${B(R)}\u300D`:""}</small>
          </span>
        </label>`}).join(""),x.querySelectorAll("input[type=checkbox]").forEach(v=>{v.onchange=()=>{let b=v.value;v.checked?f.includes(b)||f.push(b):f=f.filter(E=>E!==b),v.closest(".comboPickRow")?.classList.toggle("checked",v.checked),w.hidden=!0,T()}})};i.querySelector("#comboItemFilter").oninput=_=>{p=_.target.value,A()},T(),A(),y.onsubmit=async _=>{_.preventDefault();let S=y.name.value.trim(),M=y.desc.value.trim();if(!S){w.textContent="\u8BF7\u8F93\u5165\u7EC4\u5408\u540D\u79F0",w.hidden=!1;return}if(f.length<2){w.textContent="\u8BF7\u81F3\u5C11\u9009\u62E9 2 \u5F20\u5361\u7247\u7EC4\u6210\u987A\u5B50\u5957\u7EC4",w.hidden=!1;return}let v=new Date().toISOString(),b=new Set(f),E=e?e.id:`grp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`;await o(L=>{let z=(L.groups||[]).filter(N=>N.id!==E).map(N=>{let k=(N.itemUids||[]).filter(H=>!b.has(H));return k.length===(N.itemUids||[]).length?N:{...N,itemUids:k,updatedAt:v}}).filter(N=>N.itemUids.length>0),D={id:E,name:S,desc:M,itemUids:[...f],updatedAt:v};return{...L,groups:e?[...z.slice(0,Math.max(0,(L.groups||[]).findIndex(N=>N.id===E))),D,...z.slice(Math.max(0,(L.groups||[]).findIndex(N=>N.id===E)))]:[D,...z]}},e?`\u5DF2\u66F4\u65B0\u7EC4\u5408\u300C${S}\u300D`:`\u2726 \u5DF2\u751F\u6210\u987A\u5B50\u7EC4\u5408\u300C${S}\u300D\uFF08${f.length} \u5F20\uFF09`)&&l&&l(E)}}function US(n,e=[]){let t=new Map(e.map(a=>[a.id,a])),i=[],s=n.spaceId?t.get(n.spaceId):null;if(!s&&n.loc){let a=n.loc.replace(/\s*·\s*/g," \xB7 ").trim();s=e.find(l=>wt(e,l.id)===a)||null}if(s){let a=s,l=new Set;for(;a&&!l.has(a.id);)l.add(a.id),i.unshift({id:a.id,name:a.name,icon:a.icon||"\u{1F4E6}"}),a=a.parentId?t.get(a.parentId):null}else if(n.loc)for(let a of String(n.loc).split(/[·/\\>-]+/).map(l=>l.trim()).filter(Boolean))i.push({id:"",name:a,icon:"\u{1F4CD}"});let r=null,o=null;for(let a=i.length-1;a>=0;a--){let l=t.get(i[a].id);if(!l||!l.hasPhoto)continue;r=l;let c=l.pins||[];o=c.find(u=>Number(u.itemId)===Number(n.id))||(a+1<i.length?c.find(u=>u.childSpaceId===i[a+1].id):null)||null;break}return{steps:[{id:"",name:"\u6211\u7684\u5BB6",icon:"\u{1F3E0}"},...i],photoSpace:r,highlightPin:o}}function bg(n,e){let{modal:t,getState:i,openModal:s,onCommitMutate:r,onOpenDetail:o,toast:a}=e,c=i().spaces||[],u=US(n,c),d=xi(n.status||"normal");s("\u{1F9ED} \u7269\u54C1\u5BFB\u627E\u6A21\u5F0F",`<div class="finderPanel">
      <div class="finderHeader">
        <img src="${pi(n)}" alt="">
        <div>
          <h3>${B(n.name)}</h3>
          <small>${d.badge} ${d.label}${n.status==="lent"&&n.lentTo?` \xB7 \u501F\u7ED9 ${B(n.lentTo)}`:""}</small>
        </div>
      </div>

      <div class="finderSteps">
        <h4>\u{1F4CD} \u6700\u540E\u5B58\u653E\u8DEF\u5F84</h4>
        ${u.steps.map((y,g)=>`<div class="finderStep ${g===u.steps.length-1?"target":""}">
                <span>${B(y.icon)}</span><b>${B(y.name)}</b>
              </div>${g<u.steps.length-1?'<div class="finderArrow">\u2193</div>':""}`).join("")}
      </div>

      ${u.photoSpace?`<div class="finderPhotoBox">
              <h4>\u{1F4F7} ${B(u.photoSpace.name)} \u5B9E\u666F\u4F4D\u7F6E</h4>
              <div class="spaceStage">
                <img id="finderSpaceImg" alt="${B(u.photoSpace.name)} \u5B9E\u666F\u56FE">
                ${u.highlightPin?`<div class="pinMarker finderPulse" style="left:${u.highlightPin.x*100}%;top:${u.highlightPin.y*100}%">
                        <span class="pinDot"><span class="pinPulse"></span><span>${B(u.highlightPin.label||n.name)}</span></span>
                      </div>`:""}
              </div>
            </div>`:'<p class="scanHelp">\u63D0\u793A\uFF1A\u5728\u300C\u7A7A\u95F4\u300D\u9875\u4E3A\u623F\u95F4\u6216\u67DC\u5B50\u4E0A\u4F20\u5B9E\u666F\u7167\u7247\u5E76\u6807\u6CE8\u4F4D\u7F6E\u540E\uFF0C\u6B64\u5904\u5C06\u76F4\u63A5\u9AD8\u4EAE\u5B9E\u666F\u4F4D\u7F6E\u3002</p>'}

      <div id="finderMoveBox" class="settingGroup" hidden style="margin-top:12px">
        <label>\u9009\u62E9\u65B0\u7A7A\u95F4\uFF08\u9009\u586B\uFF09
          <select id="finderNewSpace">
            <option value="">\u4E0D\u7ED1\u5B9A\u7A7A\u95F4\u6811</option>
            ${c.map(y=>`<option value="${B(y.id)}" ${y.id===n.spaceId?"selected":""}>${B(y.icon)} ${B(wt(c,y.id))}</option>`).join("")}
          </select>
        </label>
        <label>\u65B0\u5B58\u653E\u4F4D\u7F6E<input id="finderNewLoc" maxlength="100" value="${B(n.loc)}"></label>
        <button type="button" class="primary wide" id="finderSaveMove">\u4FDD\u5B58\u65B0\u4F4D\u7F6E\u5E76\u8BB0\u5F55\u5386\u53F2</button>
      </div>

      <div class="row wrapRow" style="margin-top:14px">
        <button type="button" class="primary" id="finderFoundBtn" style="flex:1">\u627E\u5230\u4E86 \u2713</button>
        <button type="button" class="soft" id="finderMoveBtn">\u5DF2\u79FB\u52A8\u4F4D\u7F6E</button>
        <button type="button" class="soft" id="finderOpenCard">\u6253\u5F00\u95EA\u5361</button>
      </div>
    </div>`),u.photoSpace&&Sn("space-photo",u.photoSpace.id).then(y=>{let g=t.querySelector("#finderSpaceImg");g&&y&&(g.src=y)}),t.querySelector("#finderFoundBtn").onclick=async()=>{Dn("medium"),n.status==="lost"||n.status==="lent"?await r(y=>({...y,items:y.items.map(g=>g.id===n.id?{...g,status:"normal",lentTo:"",returnBy:"",updatedAt:new Date().toISOString()}:g)}),`\u2713 \u592A\u597D\u4E86\uFF01\u300C${n.name}\u300D\u5DF2\u6062\u590D\u4E3A\u6B63\u5E38\u72B6\u6001`):(t.close(),a(`\u2713 \u5DF2\u627E\u5230\u300C${n.name}\u300D\uFF08${n.loc}\uFF09`))};let h=t.querySelector("#finderMoveBox"),f=t.querySelector("#finderNewSpace"),p=t.querySelector("#finderNewLoc");f.onchange=()=>{if(f.value){let y=wt(c,f.value);y&&(p.value=y)}},t.querySelector("#finderMoveBtn").onclick=()=>{h.hidden=!h.hidden,h.hidden||p.focus()},t.querySelector("#finderSaveMove").onclick=async()=>{let y=p.value.trim();if(!y)return;let g=f.value||"",m=new Date().toISOString();await r(x=>({...x,items:x.items.map(w=>{if(w.id!==n.id)return w;let T=w.loc!==y?[...w.locHistory||[],{from:w.loc,to:y,at:m}].slice(-30):w.locHistory||[];return{...w,loc:y,spaceId:g,locHistory:T,updatedAt:m}})}),`\u5DF2\u66F4\u65B0\u300C${n.name}\u300D\u7684\u4F4D\u7F6E\u81F3 ${y}`)},t.querySelector("#finderOpenCard").onclick=()=>o(n)}async function _g(n={},e){let{modal:t,getState:i,setState:s,getAllLocations:r,coarsePointer:o,openModal:a,onSavedItem:l}=e,c=i(),u=n.k??0,d=n.id&&n.hasPhoto?await Sn("photo",n.id):"",h=n.id&&n.hasCut?await Sn("cut",n.id):"",f=n.id&&n.hasExtra?await Sn("extra",n.id):"",p=n.draftMedia||{},y=p.photoBlob||null,g=p.cutBlob||null,m=p.thumbBlob||null,x=null,w=!!y,T=!!g,A=!1,_=!!(h&&n.useCut),S=null,M=0,v=!1,b=c.categories||Yt,E=n.cat&&b.includes(n.cat)?n.cat:b[0],R=r(),L=c.spaces||[],z=c.groups||[],D=n.uid&&z.find($=>($.itemUids||[]).includes(n.uid))?.id||"",N=n.status||"normal",k=o.matches,H=n.shared??(n.id?!0:!!c.defaultShared);a(n.id?"\u7F16\u8F91\u7269\u54C1":"\u6DFB\u52A0\u7269\u54C1",`<form class="itemEditor">
      <input type="file" accept="image/*" hidden>
      <div class="captureZone">
        <div class="row capture">
          ${k?`<button type="button" class="primary" id="snap">${at("camera")}\u62CD\u7167\u8BC6\u522B</button>`:""}
          <button type="button" class="${k?"soft":"primary"}" id="pick">\u9009\u62E9\u7167\u7247</button>
        </div>
        <p class="scanHelp">${k?"\u62CD\u6E05\u4E3B\u4F53\u548C\u5305\u88C5\u65E5\u671F\uFF0C\u8BC6\u522B\u540E\u53EF\u4FEE\u6539\u3002":"\u53EF\u62D6\u5165\u6216\u7C98\u8D34\u7167\u7247\uFF0C\u81EA\u52A8\u8BC6\u522B\u7269\u54C1\u3001\u4F4D\u7F6E\u6807\u7B7E\u548C\u65E5\u671F\u3002"}</p>
      </div>
      <section id="photoTools" hidden>
        <div id="preview"><img alt="\u5361\u9762\u9884\u89C8"></div>
        <div class="versions">
          <button type="button" data-version>\u539F\u56FE</button>
          <button type="button" data-version>\u62A0\u56FE</button>
          <button type="button" id="retry">\u91CD\u65B0\u8BC6\u522B</button>
        </div>
        <div role="status" id="status"></div>
        <div id="choices"></div>
      </section>
      <div class="presetTitle">\u6216\u9009\u62E9\u7269\u54C1\u56FE\u6807\uFF0C\u81EA\u52A8\u586B\u5165\u540D\u79F0\u548C\u5206\u7C7B</div>
      <div class="icons">
        ${Da.map(($,O)=>`<button type="button" title="${$}"><img src="${O}.png" alt="${$}"></button>`).join("")}
      </div>
      <fieldset>
        <legend>\u5361\u9762\u6750\u8D28</legend>
        <div class="materials">
          ${ms.map(($,O)=>`<label class="${$}"><input type="radio" name="finish" value="${$}" ${(n.finish||"prism")===$?"checked":""}><span>${gs[O]}</span></label>`).join("")}
        </div>
      </fieldset>
      <label>\u7269\u54C1\u540D\u79F0<input name="item" required maxlength="60" placeholder="\u4F8B\u5982 \u65C5\u884C\u76F8\u673A" value="${B(n.name)}"></label>
      <label>\u5B58\u653E\u4F4D\u7F6E
        <input name="loc" list="locSuggestions" required maxlength="100" placeholder="\u4F8B\u5982 \u4E66\u623F\u7B2C\u4E8C\u5C42\u62BD\u5C49" value="${B(n.loc)}">
        <datalist id="locSuggestions">${R.map($=>`<option value="${B($)}">`).join("")}</datalist>
      </label>
      <label>\u5173\u8054\u7A7A\u95F4\uFF08\u9009\u586B\uFF09
        <select name="spaceId">
          <option value="">\u4E0D\u7ED1\u5B9A\u7A7A\u95F4\u6811</option>
          ${L.map($=>`<option value="${B($.id)}" ${n.spaceId===$.id?"selected":""}>${B($.icon)} ${B(wt(L,$.id))}</option>`).join("")}
        </select>
      </label>
      ${z.length?`<label>\u6240\u5C5E\u987A\u5B50\u7EC4\u5408\uFF08\u9009\u586B\uFF09
              <select name="groupId">
                <option value="">\u72EC\u7ACB\u5355\u5361\uFF08\u4E0D\u52A0\u5165\u7EC4\u5408\uFF09</option>
                ${z.map($=>`<option value="${B($.id)}" ${$.id===D?"selected":""}>${B($.name)}\uFF08${($.itemUids||[]).length} \u5F20\uFF09</option>`).join("")}
              </select>
            </label>`:""}
      <div class="row">
        <label>\u5206\u7C7B
          <select name="cat">${b.map($=>`<option ${E===$?"selected":""}>${B($)}</option>`).join("")}</select>
        </label>
        <label>\u7269\u54C1\u72B6\u6001
          <select name="status">
            ${ps.map($=>`<option value="${$.key}" ${N===$.key?"selected":""}>${$.badge} ${$.label}</option>`).join("")}
          </select>
        </label>
      </div>
      <div id="lentFields" class="row" ${N==="lent"?"":"hidden"}>
        <label>\u501F\u7ED9\u8C01<input name="lentTo" maxlength="40" placeholder="\u4F8B\u5982 \u5C0F\u660E" value="${B(n.lentTo||"")}"></label>
        <label>\u9884\u8BA1\u5F52\u8FD8<input type="date" name="returnBy" value="${n.returnBy||""}"></label>
      </div>
      <details id="dates">
        <summary></summary>
        <div class="row">
          <label>\u8D2D\u4E70\u65E5\u671F<input type="date" name="buy" value="${n.buy||""}"></label>
          <label>\u5305\u88C5\u5230\u671F\u65E5\u671F<input type="date" name="end" value="${n.end||""}"></label>
        </div>
        <label class="inlineCheck">
          <input type="checkbox" name="opened" ${n.opened?"checked":""}>
          \u5DF2\u5F00\u5C01\uFF08\u5316\u5986\u54C1 / \u836F\u54C1 / \u98DF\u54C1\u5F00\u5C01\u540E\u671F\u9650\u7BA1\u7406 PAO\uFF09
        </label>
        <div id="paoFields" class="row" ${n.opened||n.paoMonths?"":"hidden"}>
          <label>\u5F00\u5C01\u65E5\u671F<input type="date" name="openedAt" value="${n.openedAt||""}"></label>
          <label>\u5F00\u5C01\u540E\u4F7F\u7528\u671F\u9650
            <select name="paoMonths">
              ${iu.map($=>`<option value="${$.value}" ${Number(n.paoMonths||0)===$.value?"selected":""}>${$.label}</option>`).join("")}
              ${Number(n.paoMonths||0)>0&&!iu.some($=>$.value===Number(n.paoMonths))?`<option value="${Number(n.paoMonths)}" selected>${Number(n.paoMonths)} \u4E2A\u6708 (${Number(n.paoMonths)}M)</option>`:""}
            </select>
          </label>
        </div>
        <label>\u5355\u54C1\u63D0\u524D\u63D0\u9192\u5929\u6570\uFF08\u7559\u7A7A\u5219\u8DDF\u968F\u5168\u5C40 ${c.dueThreshold||30} \u5929\uFF09
          <input type="number" name="remindDays" min="1" max="365" placeholder="\u4F8B\u5982 \u98DF\u54C1\u586B 7\u3001\u836F\u54C1\u586B 60" value="${n.remindDays||""}">
        </label>
        <p id="paoPreview" class="scanHelp" style="margin-top:6px"></p>
      </details>
      <details id="moreFields" ${n.qty>1||n.minQty>0||n.unit||n.price||n.memo||n.hasExtra||n.shared===!1?"open":""}>
        <summary>\u66F4\u591A\u4FE1\u606F\uFF08\u6570\u91CF/\u8865\u8D27\u7EBF\u3001\u4EF7\u683C\u3001\u5F52\u5C5E\u6210\u5458\u3001\u5907\u6CE8\u3001\u9644\u56FE\uFF09</summary>
        <div class="row">
          <label>\u6570\u91CF<input type="number" name="qty" min="0" max="9999" value="${n.qty??1}"></label>
          <label>\u5355\u4F4D<input name="unit" maxlength="10" placeholder="\u5305/\u74F6/\u652F" value="${B(n.unit||"")}"></label>
          <label>\u6700\u4F4E\u8865\u8D27\u7EBF<input type="number" name="minQty" min="0" max="9999" placeholder="0=\u4E0D\u76D1\u63A7" value="${n.minQty||""}"></label>
        </div>
        <label>\u5355\u4EF7\uFF08\u5143\uFF09<input type="number" name="price" min="0" step="0.01" placeholder="\u9009\u586B" value="${B(n.price??"")}"></label>
        <div class="row">
          <label>\u5F52\u5C5E\u6210\u5458
            <select name="owner">
              ${(c.family?.members||["\u6211","\u5BB6\u4EBA"]).map($=>`<option value="${B($)}" ${(n.owner||c.family?.activeMember||"\u6211")===$?"selected":""}>${B($)}</option>`).join("")}
            </select>
          </label>
          <label>\u5171\u4EAB\u8303\u56F4
            <select name="shared">
              <option value="1" ${H?"selected":""}>\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5BB6\u5EAD\u5171\u4EAB</option>
              <option value="0" ${H?"":"selected"}>\u{1F512} \u4EC5\u4E2A\u4EBA\u79C1\u5BC6</option>
            </select>
          </label>
        </div>
        <label>\u5907\u6CE8<textarea name="memo" rows="2" maxlength="300" placeholder="\u578B\u53F7\u3001\u5E8F\u5217\u53F7\u3001\u4F7F\u7528\u8BF4\u660E\u7B49">${B(n.memo||"")}</textarea></label>
        <div class="row extraRow">
          <button type="button" class="soft slim" id="pickExtra">${f?"\u66F4\u6362\u9644\u56FE/\u51ED\u8BC1":"\u6DFB\u52A0\u9644\u56FE/\u51ED\u8BC1"}</button>
          <button type="button" class="soft slim danger" id="clearExtra" ${f?"":"hidden"}>\u79FB\u9664\u9644\u56FE</button>
          <img id="extraThumb" class="extraThumb" alt="" ${f?`src="${f}"`:"hidden"}>
        </div>
      </details>
      <p id="formError" class="formError" hidden></p>
      <div class="captureFooter"><button class="primary wide" type="submit">\u4FDD\u5B58\u5361\u7247</button></div>
    </form>`);let q=$=>t.querySelector($),W=q("form"),le=q("[type=file]"),we=[...t.querySelectorAll(".icons button")],ke=new Set(n.id?["item","loc","cat","buy","end"]:n.loc?["loc"]:[]);for(let $ of p.manual||[])ke.add($);n.name&&ke.add("item");let J=new Set,ie=q("#pick"),F=q("#photoTools"),j=q("#status"),re=q("#choices"),xe=q("#preview"),ye=W.querySelector("[type=submit]"),oe=q("#dates"),Re=q("#formError"),U=q("#lentFields"),qe=[],Ne=$=>{let O=URL.createObjectURL($);return qe.push(O),O};y&&(d=Ne(y),g&&(h=Ne(g)),_=!!(g&&n.useCut),n.buy&&ke.add("buy"),n.end&&ke.add("end"),j.textContent=p.recognizing?"\u7167\u7247\u5DF2\u5E26\u5165\uFF0C\u4E4B\u524D\u7684\u8BC6\u522B\u5C1A\u672A\u5B8C\u6210\uFF0C\u53EF\u70B9\u51FB\u91CD\u65B0\u8BC6\u522B":"\u7167\u7247\u548C\u5DF2\u586B\u5199\u7684\u4FE1\u606F\u5DF2\u5E26\u5165\uFF0C\u8BF7\u6838\u5BF9\u540E\u4FDD\u5B58");function ne($){Re.textContent=$,Re.hidden=!$}function fe(){oe.querySelector("summary").textContent=W.buy.value||W.end.value||W.opened.checked?"\u8D2D\u4E70\u3001\u5230\u671F\u4E0E\u5F00\u5C01\u671F\u9650\uFF08\u9009\u586B\uFF09":"\u6DFB\u52A0\u8D2D\u4E70\u3001\u5230\u671F\u6216\u5F00\u5C01\u671F\u9650\uFF08\u9009\u586B\uFF09";let $=q("#paoPreview");if($){let O=_t({end:W.end.value,opened:W.opened.checked,openedAt:W.openedAt.value,paoMonths:Number(W.paoMonths.value)||0,remindDays:Number(W.remindDays.value)||0},c.dueThreshold||30);$.textContent=O.date?`\u751F\u6548\u5230\u671F\u65E5\uFF1A${O.date}\uFF08${O.source==="pao"?"\u6309\u5F00\u5C01\u671F\u9650\u8F83\u65E9":"\u6309\u5305\u88C5\u5230\u671F"}\uFF09\xB7 \u63D0\u9192\u65E5\uFF1A${O.remindDate}`:""}}W.opened.onchange=()=>{q("#paoFields").hidden=!W.opened.checked&&!Number(W.paoMonths.value),W.opened.checked&&!W.openedAt.value&&(W.openedAt.value=nt()),W.opened.checked&&!Number(W.paoMonths.value)&&(W.paoMonths.value="12"),fe()},W.openedAt.oninput=W.paoMonths.onchange=W.remindDays.oninput=fe,W.spaceId.onchange=()=>{if(W.spaceId.value){let $=wt(L,W.spaceId.value);$&&(W.loc.value=$,ke.add("loc"),J.delete("loc"),W.loc.classList.remove("autofilled"))}},W.status.onchange=()=>{U.hidden=W.status.value!=="lent"};for(let $ of["item","loc","cat","buy","end"]){let O=W.elements.namedItem($);O.oninput=O.onchange=()=>{ke.add($),J.delete($),O.classList.remove("autofilled"),ne(""),fe()}}function He($,O){if(!O||ke.has($))return;let me=W.elements.namedItem($);$==="cat"&&!b.includes(O)||(me.value=O,J.add($),me.classList.add("autofilled"),($==="buy"||$==="end")&&(oe.open=!0,fe()))}function K(){for(let $ of J){let O=W.elements.namedItem($);O.value=$==="cat"?b.includes("\u5176\u4ED6")?"\u5176\u4ED6":b[0]:"",O.classList.remove("autofilled")}J.clear(),fe()}oe.open=!!(n.buy||n.end||n.opened||n.paoMonths||n.remindDays),fe();function pe(){if(we.forEach(($,O)=>{let me=O===u&&!d;$.classList.toggle("selected",me),$.setAttribute("aria-pressed",String(me))}),F.hidden=!d,ie.innerHTML=d?`<img width="32" height="32" style="object-fit:cover;border-radius:6px" src="${d}"> \u66F4\u6362\u7167\u7247`:`${at(k?"photos":"camera")}\u9009\u62E9\u7167\u7247`,!!d){xe.className=W.querySelector("[name=finish]:checked").value,xe.querySelector("img").src=_&&h?h:d;for(let[$,O]of[...F.querySelectorAll("[data-version]")].entries())O.disabled=!!$&&!h,O.setAttribute("aria-pressed",String(!!$===_))}}W.querySelectorAll("[name=finish]").forEach($=>$.onchange=pe),F.querySelectorAll("[data-version]").forEach(($,O)=>{$.onclick=()=>{_=!!O,pe()}});function Fe(){M++,v=!1,S?.abort(),ye.disabled=!1,re.replaceChildren(),j.textContent=""}t.onclose=()=>{Fe();for(let $ of qe)URL.revokeObjectURL($);qe.length=0};function Ze($){W.item.value=$.name,W.item.oninput(),ke.has("cat")||He("cat",$.category)}async function P($){let O=M;v=!0,S=new AbortController;let me=S.signal,ae=i(),ve=ae.privacyMode==="cloud"&&ae.aiConfig?.mode==="cloud"&&!!ae.aiConfig?.apiKey;j.textContent=ve?"\u6B63\u5728\u672C\u5730\u62A0\u56FE\u5E76\u8C03\u7528\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\u2026\uFF08\u53EF\u5148\u76F4\u63A5\u4FDD\u5B58\uFF09":"\u6B63\u5728\u672C\u673A\u8BC6\u522B\u7269\u54C1\u3001\u4F4D\u7F6E\u548C\u6807\u7B7E\u2026\uFF08\u53EF\u5148\u76F4\u63A5\u4FDD\u5B58\uFF09";let Ce=br($,me),ue=Tr($,ce=>{O===M&&(ce?(g=Zt(ce),h=g?Ne(g):"",T=!0,_=!!h):(g=null,h="",T=!0,_=!1),pe())},me),be=ve?Oa($,ae.aiConfig,b,me):Promise.resolve(null),[Be,Le,_e]=await Promise.allSettled([ue,Ce,be]);if(O!==M||me.aborted)return;v=!1;let Ge=Be.status==="fulfilled"?Be.value?.items||[]:[],G=Ge[0],he=Le.status==="fulfilled"?Le.value||{}:{},de=_e.status==="fulfilled"&&_e.value?_e.value:{};if(K(),He("item",de.item||he.item||G?.name),He("cat",de.cat||he.cat||G?.category),He("loc",de.loc||he.loc||(Be.status==="fulfilled"?Be.value?.location:"")),He("buy",de.buy||he.buy),He("end",de.end||he.end),de.paoMonths&&Number(W.paoMonths.value)===0){let ce=String(de.paoMonths);if(![...W.paoMonths.options].some(se=>se.value===ce)){let se=document.createElement("option");se.value=ce,se.textContent=`${de.paoMonths} \u4E2A\u6708 (${de.paoMonths}M)`,W.paoMonths.append(se)}W.paoMonths.value=ce,oe.open=!0,q("#paoFields").hidden=!1,fe()}de.memo&&!W.memo.value&&(W.memo.value=de.memo);let Se=[];ve&&_e.status==="fulfilled"&&Object.keys(de).length?Se.push("\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\u5B8C\u6210"):ve&&_e.status==="rejected"&&Se.push("\u4E91\u7AEF\u6682\u4E0D\u53EF\u7528\uFF0C\u5DF2\u56DE\u9000\u672C\u5730\u8BC6\u522B"),J.size&&Se.push(`\u5DF2\u81EA\u52A8\u586B\u5199 ${J.size} \u9879\uFF0C\u8BF7\u6838\u5BF9`),W.item.value||Se.push("\u8BF7\u624B\u52A8\u586B\u5199\u540D\u79F0"),W.loc.value||Se.push("\u8BF7\u624B\u52A8\u586B\u5199\u5B58\u653E\u4F4D\u7F6E"),Se.length||Se.push("\u5DF2\u4FDD\u7559\u624B\u52A8\u586B\u5199\u7684\u5185\u5BB9"),(Be.status==="rejected"||Le.status==="rejected")&&Se.push("\u90E8\u5206\u8BC6\u522B\u4E0D\u53EF\u7528"),j.textContent=Se.join(" \xB7 "),re.replaceChildren();for(let ce of Ge){if(W.item.value===ce.name)continue;let se=document.createElement("button");se.type="button",se.textContent=ce.name,se.onclick=()=>Ze(ce),re.append(se)}}we.forEach(($,O)=>{$.onclick=()=>{if(Fe(),d="",h="",y=null,g=null,m=null,w=!0,T=!0,_=!1,u=O,le.value="",K(),He("item",Da[O]),!ke.has("cat")){let me=Yt[nu[O]];b.includes(me)&&(W.cat.value=me)}pe()}}),pe();let C=Ka(W,te);ie.onclick=()=>C();let Y=q("#snap");Y&&(Y.onclick=()=>C(!0)),q("#retry").onclick=async()=>{if(!d)return;Fe();let $=M,O=new Image;O.src=d,await O.decode(),M===$&&P(O)},q("#pickExtra").onclick=()=>{let $=document.createElement("input");$.type="file",$.accept="image/*",$.onchange=async()=>{if($.files?.length)try{let O=await createImageBitmap($.files[0]),me=document.createElement("canvas"),ae=Math.min(1,1400/Math.max(O.width,O.height));me.width=Math.max(1,Math.round(O.width*ae)),me.height=Math.max(1,Math.round(O.height*ae)),me.getContext("2d").drawImage(O,0,0,me.width,me.height),O.close(),x=await vi(me,"image/webp",.88),f=Ne(x),A=!0;let ve=q("#extraThumb");ve.src=f,ve.hidden=!1,q("#clearExtra").hidden=!1,q("#pickExtra").textContent="\u66F4\u6362\u9644\u56FE/\u51ED\u8BC1"}catch{ne("\u65E0\u6CD5\u8BFB\u53D6\u9644\u56FE\uFF0C\u8BF7\u6362\u7528 JPG \u6216 PNG\u3002")}},$.click()},q("#clearExtra").onclick=()=>{x=null,f="",A=!0,q("#extraThumb").hidden=!0,q("#clearExtra").hidden=!0,q("#pickExtra").textContent="\u6DFB\u52A0\u9644\u56FE/\u51ED\u8BC1"};async function te($){Fe();let O=M;ye.disabled=!0,ne("");try{let{canvas:me,photo:ae,thumb:ve}=await Za($);if(O!==M)return;y=ae,m=ve,d=Ne(y),h="",g=null,w=!0,T=!0,_=!1,K(),!ke.has("cat")&&b.includes("\u5176\u4ED6")&&(W.cat.value="\u5176\u4ED6"),pe(),P(me)}catch{O===M&&ne("\u65E0\u6CD5\u8BFB\u53D6\u7167\u7247\uFF0C\u8BF7\u6362\u7528 JPG\u3001PNG \u6216 WebP \u683C\u5F0F\u3002")}finally{O===M&&(ye.disabled=!1),le.value=""}}W.onsubmit=async $=>{if($.preventDefault(),ye.disabled)return;ne("");let O=Object.fromEntries(new FormData(W)),me=String(O.item||"").trim(),ae=String(O.loc||"").trim();if(!me||!ae){ne("\u8BF7\u8F93\u5165\u7269\u54C1\u540D\u79F0\u548C\u5B58\u653E\u4F4D\u7F6E");return}if(O.buy&&O.end&&O.buy>O.end){oe.open=!0,ne("\u5230\u671F\u65E5\u671F\u4E0D\u80FD\u65E9\u4E8E\u8D2D\u4E70\u65E5\u671F");return}let ve=i();if(!n.id){let ce=await Ha(ve.rev);ce&&(s(ce),ve=ce)}let Ce=n.id||ve.next,ue=!!d,be=!!h,Be=!!f,Le=w||T?(n.photoRev||0)+1:n.photoRev||0,_e=O.status||"normal",Ge=Array.isArray(n.locHistory)?n.locHistory:[],G=n.id&&n.loc&&n.loc!==ae?[...Ge,{from:n.loc,to:ae,at:new Date().toISOString()}].slice(-30):Ge,he={id:Ce,uid:n.uid||`item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,updatedAt:new Date().toISOString(),createdAt:n.id?n.createdAt||"":new Date().toISOString(),owner:String(O.owner||ve.family?.activeMember||"\u6211"),shared:O.shared!=="0",k:u,name:me,loc:ae,spaceId:String(O.spaceId||""),status:_e,lentTo:_e==="lent"?String(O.lentTo||"").trim():"",returnBy:_e==="lent"?String(O.returnBy||""):"",locHistory:G,finish:O.finish||"prism",cat:O.cat,buy:O.buy||"",end:O.end||"",opened:W.opened.checked,openedAt:W.opened.checked?O.openedAt||nt():O.openedAt||"",paoMonths:Math.max(0,Math.round(Number(O.paoMonths)||0)),remindDays:Math.max(0,Math.round(Number(O.remindDays)||0)),qty:Math.max(0,Math.round(Number(O.qty??1))),unit:String(O.unit||"").trim(),minQty:Math.max(0,Math.round(Number(O.minQty)||0)),price:O.price!==""?String(O.price).trim():"",memo:String(O.memo||"").trim(),fav:!!n.fav,hasPhoto:ue,hasCut:be,hasExtra:Be,useCut:be&&_,photoRev:Le,demo:!1},de={id:Ce};w&&(de.photo=ue?y:null,de.thumb=ue?m:null),T&&(de.cut=be?g:null),A&&(de.extra=Be?x:null);let Se=v;Fe(),ye.disabled=!0;try{await l({isEdit:!!n.id,item:he,mediaChanges:de,wasRecognizing:Se,groupId:"groupId"in O?String(O.groupId||""):void 0})}finally{ye.disabled=!1}}}function wa(n){let e=[],t=[],i=[];for(let s of n.items||[]){if(s.status==="archived")continue;let r=Number(s.qty??1),o=Number(s.minQty||0);r<=0||s.status==="used"?e.push(s):o>0&&r<=o?t.push(s):o>0&&i.push(s)}return{outOfStock:e,lowStock:t,healthy:i,needCount:e.length+t.length}}function BS(n){let e=["\u{1F6D2} mythings \u8865\u8D27\u8D2D\u7269\u6E05\u5355"];if(n.outOfStock.length){e.push(`
\u3010\u5DF2\u7528\u5B8C \xB7 \u9700\u8D2D\u4E70\u3011`);for(let t of n.outOfStock){let i=Math.max(1,Number(t.minQty||1));e.push(`- [ ] ${t.name}\uFF08\u5EFA\u8BAE\u8865\u8DB3 ${i}${t.unit||"\u4EF6"} \xB7 \u539F\u4F4D\u4E8E ${t.loc}\uFF09`)}}if(n.lowStock.length){e.push(`
\u3010\u5E93\u5B58\u504F\u4F4E \xB7 \u5EFA\u8BAE\u8865\u8D27\u3011`);for(let t of n.lowStock)e.push(`- [ ] ${t.name}\uFF08\u5F53\u524D\u4EC5\u5269 ${t.qty}${t.unit||"\u4EF6"}\uFF0C\u8B66\u6212\u7EBF ${t.minQty}${t.unit||"\u4EF6"}\uFF09`)}return e.length===1&&e.push("\u5F53\u524D\u6240\u6709\u5DF2\u76D1\u63A7\u6D88\u8017\u54C1\u5E93\u5B58\u5145\u8DB3\uFF01"),e.join(`
`)}function Sg(n){let{modal:e,getState:t,openModal:i,onAdjustQty:s,onRestockItem:r,onOpenItem:o,toast:a}=n;i("\u{1F6D2} \u7269\u54C1\u6D88\u8017\u4E0E\u8865\u8D27\u6E05\u5355",'<div id="restockBody" class="settings"></div>');let l=e.querySelector("#restockBody"),c=()=>{let u=t(),d=wa(u),h=(f,p,y)=>`
      <div class="entry compact restockRow ${y}">
        <button type="button" data-restock-show="${f.id}">
          <img src="${pi(f)}" alt="">
          <span>${B(f.name)}<small>${B(f.loc)} \xB7 ${p}</small></span>
        </button>
        <div class="qtyStepper">
          <button type="button" class="soft slim" data-qty-step="${f.id}" data-delta="-1" aria-label="\u51CF\u5C11 1">\uFF0D</button>
          <b>${f.qty??1}${B(f.unit||"")}</b>
          <button type="button" class="soft slim" data-qty-step="${f.id}" data-delta="1" aria-label="\u589E\u52A0 1">\uFF0B</button>
          ${y!=="ok"?`<button type="button" class="primary slim" data-refill="${f.id}">\u8865\u8DB3</button>`:""}
        </div>
      </div>`;l.innerHTML=`
      <div class="row between wrapRow" style="margin:0">
        <span class="scanHelp" style="margin:0">\u5DF2\u7528\u5B8C <b>${d.outOfStock.length}</b> \xB7 \u5EFA\u8BAE\u8865\u8D27 <b>${d.lowStock.length}</b> \xB7 \u6B63\u5E38\u76D1\u63A7 ${d.healthy.length}</span>
        <button type="button" class="primary slim" id="copyShoppingList">\u{1F4CB} \u590D\u5236\u8D2D\u7269\u6E05\u5355</button>
      </div>

      ${d.outOfStock.length?`<div class="reminderGroup expired"><h3>\u{1F534} \u5DF2\u7528\u5B8C\uFF08${d.outOfStock.length}\uFF09</h3>${d.outOfStock.map(f=>h(f,"\u5DF2\u7528\u5B8C","out")).join("")}</div>`:""}
      ${d.lowStock.length?`<div class="reminderGroup urgent"><h3>\u{1F7E0} \u5EFA\u8BAE\u8865\u8D27\uFF08${d.lowStock.length}\uFF09</h3>${d.lowStock.map(f=>h(f,`${Number(f.qty??1)<f.minQty?"\u4F4E\u4E8E":"\u5DF2\u8FBE"}\u8B66\u6212\u7EBF ${f.minQty}${f.unit||""}`,"low")).join("")}</div>`:""}
      ${d.healthy.length?`<div class="reminderGroup"><h3>\u{1F7E2} \u5E93\u5B58\u6B63\u5E38\uFF08${d.healthy.length}\uFF09</h3>${d.healthy.map(f=>h(f,`\u8B66\u6212\u7EBF ${f.minQty}${f.unit||""}`,"ok")).join("")}</div>`:""}
      ${!d.outOfStock.length&&!d.lowStock.length&&!d.healthy.length?'<p class="hint">\u5728\u7F16\u8F91\u7269\u54C1\u7684\u300C\u66F4\u591A\u4FE1\u606F\u300D\u4E2D\u8BBE\u7F6E\u300C\u6700\u4F4E\u8865\u8D27\u5E93\u5B58\u300D\uFF08\u5982\u62BD\u7EB8\u8BBE\u4E3A 2\uFF09\uFF0C\u5373\u53EF\u81EA\u52A8\u8DDF\u8E2A\u6D88\u8017\u5E76\u751F\u6210\u8D2D\u7269\u6E05\u5355\u3002</p>':""}`,l.querySelector("#copyShoppingList").onclick=async()=>{let f=BS(d);try{await navigator.clipboard.writeText(f),a("\u8D2D\u7269\u6E05\u5355\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F")}catch{a("\u8D2D\u7269\u6E05\u5355\u5DF2\u751F\u6210\uFF08\u6D4F\u89C8\u5668\u526A\u8D34\u677F\u53D7\u9650\uFF09")}},l.querySelectorAll("[data-restock-show]").forEach(f=>{f.onclick=()=>o(Number(f.dataset.restockShow))}),l.querySelectorAll("[data-qty-step]").forEach(f=>{f.onclick=async()=>{await s(Number(f.dataset.qtyStep),Number(f.dataset.delta)),c()}}),l.querySelectorAll("[data-refill]").forEach(f=>{f.onclick=async()=>{await r(Number(f.dataset.refill)),c()}})};c()}function gh(n){let e=new Map,t=new Map,i=new Map,s=new Map,r=new Map,o=new Map;for(let a of n?.items||[])e.set(a.id,a),a.uid&&t.set(a.uid,a);for(let a of n?.notes||[]){if(!a.link)continue;let l=i.get(a.link);l||(l=[],i.set(a.link,l)),l.push(a)}for(let a of n?.spaces||[])s.set(a.id,a);for(let a of n?.groups||[]){o.set(a.id,a);for(let l of a.itemUids||[])r.set(l,a)}return{itemsById:e,itemsByUid:t,notesByItemId:i,spacesById:s,groupByItemUid:r,groupsById:o}}function Mg({onEmergencyBackup:n}={}){if(typeof window>"u")return;let e=!1,t=i=>{if(e||!document.body)return;e=!0;let s=document.createElement("div");s.id="crashRecoveryBar",s.className="crashBar",s.setAttribute("role","alert"),s.innerHTML=`
      <span>\u26A0\uFE0F \u9875\u9762\u9047\u5230\u610F\u5916\u9519\u8BEF\uFF08${B(String(i||"\u672A\u77E5\u5F02\u5E38").slice(0,80))}\uFF09\uFF0C\u4F60\u7684\u672C\u5730\u6570\u636E\u4ECD\u5B89\u5168\u4FDD\u5B58\u5728 IndexedDB \u4E2D\u3002</span>
      <div class="row" style="margin:0">
        <button type="button" class="soft slim" id="crashExportBtn">\u5BFC\u51FA\u7D27\u6025\u5907\u4EFD</button>
        <button type="button" class="primary slim" id="crashReloadBtn">\u5237\u65B0\u6062\u590D</button>
        <button type="button" class="soft slim" id="crashDismissBtn">\u5FFD\u7565</button>
      </div>`,document.body.prepend(s),s.querySelector("#crashReloadBtn").onclick=()=>location.reload(),s.querySelector("#crashDismissBtn").onclick=()=>{s.remove(),e=!1},s.querySelector("#crashExportBtn").onclick=async()=>{try{await n?.()}catch{}}};window.addEventListener("error",i=>{let s=i?.message||i?.error?.message||"";!s||/ResizeObserver/i.test(s)||t(s)}),window.addEventListener("unhandledrejection",i=>{let s=i?.reason?.message||String(i?.reason||"");!s||/AbortError/i.test(s)||t(s)})}var FS=[["\u7F8E\u5986",/化妆品|护肤品?|彩妆|美妆|面霜|精华|口红|防晒|香水/],["\u836F\u54C1",/药品?|吃药|保健品|维生素|药箱/],["\u6570\u7801",/数码|电子产品?|电器|充电|耳机|相机|手机|电脑/],["\u65E5\u7528",/日用品?|生活用品?|日用|厨具|清洁/]],kS=/我的|家里|屋里|有没有|还有没有|还有|放在哪里|在哪里|在哪儿|在哪|放哪了?|放哪儿了?|在什么地方|什么位置|什么东西|哪些东西|哪些|有没有买|还回来了吗|还了吗|归还了吗|借给朋友的|借给别人的|借出去的?|上次|请问|帮我查一下|帮我找一下|查一下|找一下|看看|一下|一共|总共|多少|多少钱|总价|花了|过期了?|要过期|快过期|即将过期|已过期|下个月|下月|这个月|本月|本周|这周|今天|明天|未完成|待办|备忘|提醒|闲置的?|已用完的?|用完的?|已归档的?|归档的?|找不到的?|丢失的?|遗失的?|里有什么|里面有什么|有什么|的|了|吗|呢|啊|[？?！!，,。.\s]/g,Ta=["\u54EA\u4E9B\u5316\u5986\u54C1\u4E0B\u4E2A\u6708\u8981\u8FC7\u671F\uFF1F","\u501F\u51FA\u53BB\u7684\u4E1C\u897F\u6709\u54EA\u4E9B\uFF1F","\u5367\u5BA4\u91CC\u6709\u4EC0\u4E48\uFF1F","\u5BB6\u91CC\u4E00\u5171\u6709\u591A\u5C11\u4E1C\u897F\uFF1F","\u4ECA\u5929\u6709\u4EC0\u4E48\u5F85\u529E\uFF1F"];function OS(n,e=[]){for(let t of e)if(t&&n.includes(t))return t;for(let[t,i]of FS)if(i.test(n))return t;return""}function wg(n,e=[],t=""){let i=String(n||"").toLowerCase();for(let s of e)s&&(i=i.replaceAll(s.toLowerCase()," "));return t&&(i=i.replaceAll(t.toLowerCase()," ")),i=i.replace(kS," ").trim(),i.split(/\s+/).map(s=>s.trim()).filter(s=>s.length>=1)}function Tg(n,e=0){let[t,i]=n.split("-").map(Number),s=t*12+(i-1)+e,r=Math.floor(s/12),o=s%12,a=`${r}-${String(o+1).padStart(2,"0")}-01`,l=new Date(Date.UTC(r,o+1,0)).getUTCDate(),c=`${r}-${String(o+1).padStart(2,"0")}-${String(l).padStart(2,"0")}`;return{start:a,end:c,label:`${r}\u5E74${o+1}\u6708`}}function yh(n,e,t=[]){if(!e.length)return 0;let i=t.filter(o=>o.link===n.id).map(o=>o.text).join(" "),s=[n.name,n.loc,n.cat,n.memo||"",n.lentTo||"",i].join(" ").toLowerCase(),r=0;for(let o of e)if(n.name.toLowerCase().includes(o))r+=4;else if(s.includes(o))r+=2;else{let a=0;for(let l of o)l.trim()&&s.includes(l)&&a++;o.length>=2&&a>=Math.ceil(o.length*.6)&&(r+=1)}return r}function vh(n){let e=String(n||"").trim();return e?/[？?]|在哪|放哪|有没有|还有|过期|借出|借给|还回来|找不到|闲置|用完|归档|有什么|多少|多少钱|待办|备忘/.test(e):!1}function xh(n,e,t=nt()){let i=String(n||"").trim();if(!i)return null;let s=e.items||[],r=e.notes||[],o=e.spaces||[],a=e.dueThreshold||30;if(/待办|备忘|提醒事项|记得做/.test(i)&&!/过期/.test(i)){let g=!/全部|已完成/.test(i),m=r.filter(w=>g?!w.done:!0);return{intent:"notes",answer:m.length?`\u5171\u6709 ${m.length} \u6761${g?"\u672A\u5B8C\u6210\u5F85\u529E":"\u5907\u5FD8"}\uFF1A${m.slice(0,3).map(w=>`\u300C${w.text}\u300D`).join("\u3001")}${m.length>3?" \u7B49":""}`:"\u76EE\u524D\u6CA1\u6709\u672A\u5B8C\u6210\u7684\u5F85\u529E\u5907\u5FD8\u3002",items:[],notes:m}}if(/(一共|总共).*(多少|几件)|花了多少钱|总价值|总金额/.test(i)){let g=s.reduce((w,T)=>w+(Number(T.qty)||1),0),m=s.reduce((w,T)=>{let A=Number(T.price);return Number.isFinite(A)&&A>0?w+A*(Number(T.qty)||1):w},0);return{intent:"summary",answer:`\u5F53\u524D\u5171\u6536\u5F55 ${s.length} \u79CD\u7269\u54C1\uFF08\u5408\u8BA1 ${g} \u4EF6\uFF09\uFF0C\u5206\u5E03\u4E8E ${o.length} \u4E2A\u7A7A\u95F4${m>0?`\uFF0C\u5DF2\u8BB0\u5F55\u603B\u4F30\u503C \xA5${m.toFixed(2)}`:""}\u3002`,items:s.slice(0,4),notes:[]}}let l=OS(i,e.categories||[]);if(/过期|临期|到期|保质期/.test(i)){let g=`${a} \u5929\u5185\u5373\u5C06\u8FC7\u671F\u6216\u5DF2\u8FC7\u671F`,m=(A,_)=>_<=A.threshold;if(/已过期/.test(i))g="\u5DF2\u8FC7\u671F",m=(A,_)=>_<0;else if(/下个月|下月/.test(i)){let A=Tg(t,1);g=`${A.label}\uFF08\u4E0B\u4E2A\u6708\uFF09\u5230\u671F`,m=_=>_.date>=A.start&&_.date<=A.end}else if(/这个月|本月/.test(i)){let A=Tg(t,0);g=`${A.label}\uFF08\u672C\u6708\uFF09\u5230\u671F`,m=_=>_.date>=A.start&&_.date<=A.end}else/本周|这周|7天|七天/.test(i)&&(g="7 \u5929\u5185\u5230\u671F",m=(A,_)=>_>=0&&_<=7);let x=s.filter(A=>{let _=A.status||"normal";if(_==="used"||_==="archived"||l&&A.cat!==l)return!1;let S=_t(A,a);return S.date?m(S,Ct(S.date,t)):!1}).sort((A,_)=>Ct(_t(A,a).date,t)-Ct(_t(_,a).date,t)),w=l?`\u300C${l}\u300D\u5206\u7C7B\u4E2D`:"";return{intent:"expiry",answer:x.length?`${w}\u5171\u6709 ${x.length} \u4EF6\u7269\u54C1${g}\uFF1A${x.slice(0,4).map(A=>{let _=_t(A,a);return`${A.name}\uFF08${_.date}\uFF0C${jt(_.date,t)}\uFF09`}).join("\uFF1B")}`:`${w}\u6682\u672A\u53D1\u73B0${g}\u7684\u7269\u54C1\u3002`,items:x,notes:[]}}let c=/借出|借给|还回来|归还/.test(i)?"lent":/找不到|丢了|遗失/.test(i)?"lost":/闲置/.test(i)?"idle":/已用完|用完了/.test(i)?"used":/已归档|归档/.test(i)?"archived":"";if(c){let g=wg(i,[],l),m=s.filter(T=>(T.status||"normal")===c);if(g.length){let T=m.filter(A=>yh(A,g,r)>0);T.length&&(m=T)}let x=xi(c);if(c==="lent"){if(m.length)return{intent:"status",answer:`\u5F53\u524D\u6709 ${m.length} \u4EF6\u501F\u51FA\u672A\u8FD8\uFF1A${m.slice(0,4).map(_=>`${_.name}\uFF08${_.lentTo?`\u501F\u7ED9 ${_.lentTo}`:"\u5DF2\u501F\u51FA"}${_.returnBy?`\uFF0C\u9884\u8BA1 ${_.returnBy} \u5F52\u8FD8`:""}\uFF09`).join("\uFF1B")}\u3002`,items:m,notes:[]};let T=g.length?s.filter(A=>yh(A,g,r)>0):[];if(T.length){let A=T[0];return{intent:"status",answer:`\u300C${A.name}\u300D\u76EE\u524D\u72B6\u6001\u4E3A\u300C${xi(A.status||"normal").label}\u300D\uFF0C\u5B58\u653E\u5728\u300C${A.loc}\u300D\uFF08\u672A\u6807\u8BB0\u4E3A\u501F\u51FA\uFF09\u3002`,items:T,notes:[]}}return{intent:"status",answer:"\u76EE\u524D\u6CA1\u6709\u6807\u8BB0\u4E3A\u300C\u501F\u51FA\u300D\u7684\u7269\u54C1\u3002",items:[],notes:[]}}return{intent:"status",answer:m.length?`\u72B6\u6001\u4E3A\u300C${x.badge} ${x.label}\u300D\u7684\u7269\u54C1\u5171 ${m.length} \u4EF6\uFF1A${m.slice(0,4).map(T=>T.name).join("\u3001")}`:`\u76EE\u524D\u6CA1\u6709\u72B6\u6001\u4E3A\u300C${x.label}\u300D\u7684\u7269\u54C1\u3002`,items:m,notes:[]}}let u=o.filter(g=>g.name&&i.includes(g.name));if(u.length&&/有什么|放了什么|里面|物品/.test(i)){u.sort((T,A)=>wt(o,A.id).length-wt(o,T.id).length);let g=u[0],m=wt(o,g.id),x=s.filter(T=>_i(T,o,g.id));return{intent:"space",answer:x.length?`\u300C${m}\u300D\u5171\u6709 ${x.length} \u4EF6\u7269\u54C1\uFF1A${x.slice(0,5).map(T=>T.name).join("\u3001")}${x.length>5?" \u7B49":""}\u3002`:`\u300C${m}\u300D\u76EE\u524D\u8FD8\u6CA1\u6709\u6536\u5F55\u7269\u54C1\u3002`,items:x,notes:[]}}let d=wg(i,u.map(g=>g.name),l),f=s.map(g=>({item:g,score:yh(g,d,r)+(l&&g.cat===l?2:0)+(u.some(m=>_i(g,o,m.id))?2:0)})).filter(g=>g.score>0).sort((g,m)=>m.score-g.score).map(g=>g.item);if(!f.length)return{intent:"lookup",answer:`\u5728\u4F60\u7684\u6536\u85CF\u4E2D\u6CA1\u6709\u627E\u5230\u4E0E\u300C${d.join(" ")||i}\u300D\u5339\u914D\u7684\u7269\u54C1\u3002`,items:[],notes:[]};if(/有没有|还有没有|还有/.test(i)){let g=f.filter(x=>x.status!=="used"&&x.status!=="lost");return{intent:"stock",answer:g.length?`\u6709\uFF01\u627E\u5230 ${g.length} \u4EF6\u53EF\u7528\u7269\u54C1\uFF1A${g.slice(0,3).map(x=>`${x.name}\uFF08\u6570\u91CF ${x.qty||1}\uFF0C\u4F4D\u4E8E\u300C${x.loc}\u300D\uFF09`).join("\uFF1B")}\u3002`:`\u627E\u5230 ${f.length} \u6761\u76F8\u5173\u8BB0\u5F55\uFF0C\u4F46\u72B6\u6001\u5747\u4E3A\u300C\u5DF2\u7528\u5B8C\u300D\u6216\u300C\u627E\u4E0D\u5230\u300D\u3002`,items:f,notes:[]}}let p=f[0];return{intent:"lookup",answer:f.length===1?`\u300C${p.name}\u300D\u5B58\u653E\u5728\u300C${p.loc}\u300D\uFF08\u72B6\u6001\uFF1A${xi(p.status||"normal").label}\uFF09\u3002`:`\u627E\u5230 ${f.length} \u4EF6\u76F8\u5173\u7269\u54C1\uFF1A${f.slice(0,3).map(g=>`${g.name} \u2192 ${g.loc}`).join("\uFF1B")}${f.length>3?" \u7B49":""}\u3002`,items:f,notes:[]}}var Ag="mythings-notified-v1";function Ls(){return ti()?!!window.Capacitor?.Plugins?.LocalNotifications:typeof Notification<"u"&&location.protocol!=="file:"}function bh(){return ti()?"native":Ls()?Notification.permission:"unsupported"}async function _h(){return ti()?(await window.Capacitor?.Plugins?.LocalNotifications?.requestPermissions?.())?.display==="granted"?"granted":"denied":Ls()?Notification.permission==="granted"?"granted":Notification.requestPermission():"unsupported"}async function Ui(n){if(ti())return Hf(n);let e=Ao();if(n?.notificationsEnabled&&bh()!=="granted")return{mode:e,dispatched:0,denied:!0};try{return{mode:e,dispatched:$S(n)}}catch{return{mode:e,dispatched:0,error:!0}}}function zS(){try{let n=JSON.parse(localStorage.getItem(Ag)||"{}"),e=new Set(Array.isArray(n.persistent)?n.persistent.slice(-500):[]);return{daily:n.day===nt()&&Array.isArray(n.ids)?new Set(n.ids):new Set,persistent:e}}catch{return{daily:new Set,persistent:new Set}}}function HS(n){try{localStorage.setItem(Ag,JSON.stringify({day:nt(),ids:[...n.daily].slice(-500),persistent:[...n.persistent].slice(-500)}))}catch{}}async function Gl(){if(ti())try{let n=window.Capacitor?.Plugins?.LocalNotifications;return!n||(await n.requestPermissions()).display!=="granted"?!1:(await n.schedule({notifications:[{id:2147483647,title:"mythings \u63D0\u9192\u6D4B\u8BD5",body:"\u7CFB\u7EDF\u901A\u77E5\u5DF2\u5F00\u542F"}]}),!0)}catch{return!1}if(!Ls()||Notification.permission!=="granted")return!1;try{return new Notification("mythings \u63D0\u9192\u6D4B\u8BD5",{body:"\u684C\u9762\u63D0\u9192\u5DF2\u5F00\u542F\uFF01\u9875\u9762\u8FD0\u884C\u65F6\u5C06\u81EA\u52A8\u63A8\u9001\u7269\u54C1\u5230\u671F\u4E0E\u5907\u5FD8\u63D0\u9192\u3002"}),!0}catch{return!1}}function $S(n){if(ti()||!n?.notificationsEnabled||!Ls()||Notification.permission!=="granted")return 0;let e=zS(),t=new Date,i=+t>=Date.parse(`${nt()}T${n.reminderTime||"09:00"}`),s=0;for(let r of n.items||[]){let o=r.status||"normal";if(o==="used"||o==="archived")continue;if(!i)break;if(o==="lent"&&r.returnBy){let p=Ct(r.returnBy);if(p<=3){let y=`lent:${r.uid||r.id}:${r.returnBy}`,g=p<0?e.persistent:e.daily;g.has(y)||(new Notification("\u{1F7E1} \u501F\u51FA\u5F52\u8FD8\u63D0\u9192",{body:`${r.name}\uFF08\u501F\u7ED9 ${r.lentTo||"\u670B\u53CB"}\uFF09\u9884\u8BA1 ${r.returnBy} \u5F52\u8FD8`}),g.add(y),s++)}}let a=_t(r,n.dueThreshold||30);if(!a.date)continue;let l=Ct(a.date);if(l>a.threshold)continue;let c=l<0?`item-expired:${r.uid||r.id}:${a.date}`:`item:${r.uid||r.id}:${a.date}`,u=l<0?e.persistent:e.daily;if(u.has(c))continue;u.add(c);let d=r.cat==="\u836F\u54C1"?"\u{1F48A}":r.cat==="\u7F8E\u5986"?"\u{1F9F4}":"\u23F3",h=l<0?`${d} \u7269\u54C1\u5DF2\u8FC7\u671F`:`${d} \u7269\u54C1\u5373\u5C06\u8FC7\u671F`,f=a.source==="pao"?"\u5F00\u5C01\u4F7F\u7528\u671F":"\u6709\u6548\u671F";new Notification(h,{body:`${r.name}\uFF08${f}\uFF09${jt(a.date)}
\u5B58\u653E\u4F4D\u7F6E\uFF1A${r.loc}`}),s++}for(let r of n.notes||[]){if(r.done||!r.when)continue;let o=Date.parse(r.when);if(!Number.isFinite(o)||o>t.getTime())continue;let a=`note:${r.uid||r.id}:${r.when}`,c=!!(r.repeat&&r.repeat!=="none")?e.daily:e.persistent;if(c.has(a))continue;c.add(a);let u=(n.items||[]).find(d=>d.id===r.link);new Notification("\u{1F4DD} mythings \u5907\u5FD8\u63D0\u9192",{body:u?`${r.text}
\u5173\u8054\u7269\u54C1\uFF1A${u.name}\uFF08${u.loc}\uFF09`:r.text}),s++}return s>0&&HS(e),s}var Eg=[{key:"private",label:"\u{1F512} \u4EC5\u81EA\u5DF1\u53EF\u89C1"},{key:"family",label:"\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5BB6\u5EAD\u5171\u4EAB"},{key:"member",label:"\u{1F464} \u6307\u5B9A\u6210\u5458\u53EF\u89C1"}],Sh=n=>(n||[]).map(e=>[e.id,e.uid||`item-${e.id}`]);function Wl(n,{targetMember:e=""}={}){let t=n.items||[],i=n.notes||[],s=t.filter(c=>c.shared!==!1),r=t.length-s.length,o=new Set(s.map(c=>c.id)),a=i.filter(c=>{let u=c.visibility==="member"&&e&&c.visibleTo===e;return!(c.visibility!=="family"&&!u||c.link&&!o.has(c.link))}),l=i.length-a.length;return{sharedItems:s,sharedNotes:a,excludedPrivateItems:r,excludedPrivateNotes:l}}async function Cg(n,{sharedBy:e="",targetMember:t=""}={}){let i=n.family?.name||"\u6211\u7684\u5BB6",s=e||n.family?.activeMember||"\u6211",{sharedItems:r,sharedNotes:o}=Wl(n,{targetMember:t}),a=new Map(Sh(n.items)),l=new Map(Sh(r).map(([u,d])=>[d,u])),c={};for(let u of r){let d={};if(u.hasPhoto){let h=await Lt(Ae("photo",u.id));h instanceof Blob&&(d.photo=await ys(h))}if(u.hasCut){let h=await Lt(Ae("cut",u.id));h instanceof Blob&&(d.cut=await ys(h))}Object.keys(d).length&&(c[String(u.id)]=d)}return{format:"mythings-family-share",version:1,exportedAt:new Date().toISOString(),familyName:i,sharedBy:s,targetMember:t||"",members:n.family?.members||["\u6211","\u5BB6\u4EBA"],spaces:(n.spaces||[]).map(u=>({...Gn(u,a,l),hasPhoto:!1})),groups:(n.groups||[]).map(u=>({...u,itemUids:(u.itemUids||[]).filter(d=>l.has(d))})).filter(u=>u.itemUids.length>=2),categories:n.categories||[],items:r.map(u=>({...u,hasExtra:!1})),notes:o,media:c}}function Rg(n){if(!n||typeof n!="object"||n.format!=="mythings-family-share")throw Error("\u4E0D\u662F\u6709\u6548\u7684 mythings \u5BB6\u5EAD\u5171\u4EAB\u5305");if(n.version!==1)throw Error(`\u4E0D\u652F\u6301\u7684\u5BB6\u5EAD\u5171\u4EAB\u5305\u7248\u672C\uFF1A${n.version}`);if(!Array.isArray(n.items))throw Error("\u5BB6\u5EAD\u5171\u4EAB\u5305\u7F3A\u5C11\u7269\u54C1\u5217\u8868");for(let[e,t]of n.items.entries())if(!t||typeof t!="object"||!t.name||typeof t.loc!="string")throw Error(`\u5BB6\u5EAD\u5171\u4EAB\u5305\u7B2C ${e+1} \u4EF6\u7269\u54C1\u6570\u636E\u4E0D\u5B8C\u6574`);return n}function VS(n,e){let t=Rg(e),i=Math.max(Number(n.next)||1,...(n.items||[]).map(_=>Number(_.id)||0),0)+1,s=[...n.items||[]],r=new Map(s.map((_,S)=>[_.uid||`legacy-${_.id}`,S])),o=new Map,a=[],l=0,c=0;for(let _ of t.items){if(_.shared===!1)continue;let S=_.uid||`family-${t.sharedBy}-${_.id}`,M=r.get(S),v=_.owner||t.sharedBy||"\u5BB6\u4EBA";if(M!==void 0){let b=s[M];if(b.shared===!1)continue;let E=Date.parse(_.updatedAt||"")||0,R=Date.parse(b.updatedAt||"")||0;o.set(_.id,b.id),E>R&&(s[M]={..._,id:b.id,uid:S,owner:v,shared:!0,demo:!1},a.push({remoteId:_.id,targetId:b.id}),c++)}else{let b=i++;s.unshift({..._,id:b,uid:S,owner:v,shared:!0,demo:!1}),r.clear(),s.forEach((E,R)=>r.set(E.uid||`legacy-${E.id}`,R)),o.set(_.id,b),a.push({remoteId:_.id,targetId:b}),l++}}let u=new Map(Sh(t.items)),d=new Map([...o].map(([_,S])=>[u.get(_),S])),h=new Map((n.spaces||[]).map(_=>[_.id,_]));for(let _ of t.spaces||[])_?.id&&!h.has(_.id)&&h.set(_.id,{...Gn(_,u,d),hasPhoto:!1});let f=[...n.notes||[]],p=new Map(f.map((_,S)=>[_.uid||`note-${_.id}`,S])),y=[],g=Date.now();for(let _ of Wl(t,{targetMember:t.targetMember}).sharedNotes){if(_.link&&!o.has(_.link))continue;let S=_.uid||`fnote-${_.id}`,M=_.link&&o.has(_.link)?o.get(_.link):0,v=_.visibility==="member"?"member":"family",b=p.get(S);if(b!==void 0){if(b<0)continue;let E=f[b];if(E.visibility==="private")continue;let R=Date.parse(_.updatedAt||"")||0,L=Date.parse(E.updatedAt||"")||0;R>L&&(f[b]={...E,..._,id:E.id,uid:S,visibility:v,link:M});continue}p.set(S,-1),y.push({..._,id:g++,uid:S,visibility:v,link:M})}let m=y.length?[...y.reverse(),...f]:f,x=[...new Set([...n.family?.members||["\u6211","\u5BB6\u4EBA"],...t.members||[],t.sharedBy].filter(Boolean))],w=new Map((n.groups||[]).map(_=>[_.id,_])),T=new Map(s.map(_=>[_.uid,_.shared!==!1])),A=new Set((n.groups||[]).flatMap(_=>_.itemUids||[]));for(let _ of t.groups||[]){if(!_?.id)continue;let S=(_.itemUids||[]).filter(v=>T.get(v)===!0);if(S.length<2)continue;let M=w.get(_.id);if(M){let v=Date.parse(_.updatedAt||"")||0,b=Date.parse(M.updatedAt||"")||0;if(v>b){let E=(M.itemUids||[]).filter(R=>T.get(R)===!1);w.set(_.id,{..._,itemUids:[...new Set([...S,...E])]})}}else{let v=S.filter(b=>!A.has(b));v.length>=2&&(v.forEach(b=>A.add(b)),w.set(_.id,{..._,itemUids:v}))}}return{state:{...n,version:3,next:i,categories:[...new Set([...n.categories||[],...t.categories||[]])],spaces:[...h.values()],groups:[...w.values()],family:{name:n.family?.name||t.familyName||"\u6211\u7684\u5BB6",activeMember:n.family?.activeMember||"\u6211",members:x},items:s,notes:m},mediaJobs:a,stats:{added:l,updated:c,sharedBy:t.sharedBy||"\u5BB6\u4EBA"}}}async function Ig(n,e){let t=JSON.parse(e),i=Rg(t),{state:s,mediaJobs:r,stats:o}=VS(n,i),a=[],l=new Map(s.items.map(d=>[d.id,d])),c=new Map(n.items.map(d=>[d.id,d]));for(let{remoteId:d,targetId:h}of r){for(let y of["photo","thumb","cut","mesh"])a.push([Ae(y,h),null]);let f=i.media?.[String(d)]||{},p=l.get(h);if(p.hasPhoto&&!f.photo||p.hasCut&&!f.cut)throw Error(`\u5171\u4EAB\u5305\u4E2D\u300C${p.name}\u300D\u7684\u7167\u7247\u4E0D\u5B8C\u6574\uFF0C\u672A\u5BFC\u5165`);if(p.hasExtra=!!c.get(h)?.hasExtra,f.photo){let y=Zt(f.photo);if(!y)throw Error("\u5171\u4EAB\u5305\u7167\u7247\u65E0\u6548");a.push([Ae("photo",h),y]);let g=await Vn(y).catch(()=>null);g&&a.push([Ae("thumb",h),g])}if(f.cut){let y=Zt(f.cut);if(!y)throw Error("\u5171\u4EAB\u5305\u62A0\u56FE\u65E0\u6548");a.push([Ae("cut",h),y])}}let u=Ut({...s,rev:(n.rev||1)+1});if(!await Mr(n.rev||1,u,a))throw Error("\u672C\u5730\u6570\u636E\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u5BFC\u5165\u5BB6\u5EAD\u5171\u4EAB\u5305");return{state:u,stats:o}}function Pg(){return`mythings-family-${nt()}.json`}function Lg(n,e){let{state:t,indexes:i,noteQuery:s,noteOnlyTodo:r,onChangeQuery:o,onToggleTodoOnly:a,toast:l}=e,c=s.trim().toLowerCase(),u=[...t.notes].filter(p=>{if(r&&p.done)return!1;if(!c)return!0;let y=p.link?i.itemsById.get(p.link):null;return[p.text,p.when||"",y?.name||"",y?.loc||""].join(" ").toLowerCase().includes(c)}).sort((p,y)=>Number(p.done)-Number(y.done)||(p.when||"z").localeCompare(y.when||"z")),d=`
    <div class="subbar notesBar">
      <div class="search slimSearch">${vt(4)}<input id="noteSearch" type="search" placeholder="\u641C\u7D22\u5907\u5FD8\u6216\u5173\u8054\u7269\u54C1" value="${B(s)}"></div>
      <button type="button" class="soft slim ${r?"on":""}" id="toggleTodoOnly">\u4EC5\u770B\u5F85\u529E</button>
      <button type="button" class="soft slim" id="exportNotesIcs">\u5BFC\u51FA .ics</button>
    </div>`,h=u.map(p=>{let y=Na(p.repeat),g=p.link?i.itemsById.get(p.link):null,m=p.visibility==="family"?'<em class="visBadge">\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5171\u4EAB</em>':p.visibility==="member"?`<em class="visBadge">\u{1F464} ${B(p.visibleTo||"\u6210\u5458")}</em>`:"";return`<div class="entry">
        <button data-note="${p.id}">
          <span class="${p.done?"done":""}">${B(p.text)}${y.key!=="none"?`<em class="repeatBadge">\u{1F501} ${y.label}</em>`:""}${m}<small>${p.when?B(p.when.replace("T"," ")):""}</small></span>
        </button>
        ${g?`<button data-show="${p.link}">${B(g.name)}</button>`:""}
        <button class="soft" data-toggle="${p.id}">${p.done?"\u64A4\u9500":"\u5B8C\u6210"}</button>
      </div>`}).join("");n.innerHTML=d+(h||'<p class="hint">\u8FD8\u6CA1\u6709\u5339\u914D\u7684\u5907\u5FD8\uFF0C\u70B9\u51FB\u300C\u65B0\u5EFA\u5907\u5FD8\u300D\u8BB0\u5F55\u4E00\u4EF6\u4E8B</p>');let f=n.querySelector("#noteSearch");f.oninput=p=>o(p.target.value),n.querySelector("#toggleTodoOnly").onclick=()=>a(),n.querySelector("#exportNotesIcs").onclick=()=>{let p=qa(t);Gi(new Blob([p],{type:"text/calendar;charset=utf-8"}),`mythings-reminders-${nt()}.ics`),l("\u65E5\u5386\u6587\u4EF6\u5DF2\u5BFC\u51FA")}}function Dg(n={},e){let{modal:t,state:i,openModal:s,onSaveNote:r,onDeleteNote:o}=e,a=n.repeat||"none",l=n.visibility||"private",c=i.family?.members||["\u6211","\u5BB6\u4EBA"];s(n.id?"\u7F16\u8F91\u5907\u5FD8":"\u65B0\u5EFA\u5907\u5FD8",`<form>
      <label>\u8BB0\u5F97\u505A\u4EC0\u4E48<input name="task" required maxlength="160" value="${B(n.text)}"></label>
      <div class="row">
        <label>\u8BA1\u5212\u65F6\u95F4<input type="datetime-local" name="when" value="${n.when||""}"></label>
        <label>\u91CD\u590D\u5468\u671F
          <select name="repeat">
            ${yr.map(d=>`<option value="${d.key}" ${a===d.key?"selected":""}>${d.label}</option>`).join("")}
          </select>
        </label>
      </div>
      <div class="row">
        <label>\u9690\u79C1\u6743\u9650\uFF08\u5BB6\u5EAD\u5171\u4EAB\u9694\u79BB\uFF09
          <select name="visibility">
            ${Eg.map(d=>`<option value="${d.key}" ${l===d.key?"selected":""}>${d.label}</option>`).join("")}
          </select>
        </label>
        <label id="visibleToWrap" ${l==="member"?"":"hidden"}>\u6307\u5B9A\u53EF\u89C1\u6210\u5458
          <select name="visibleTo">
            ${c.map(d=>`<option value="${B(d)}" ${(n.visibleTo||c[0])===d?"selected":""}>${B(d)}</option>`).join("")}
          </select>
        </label>
      </div>
      <label>\u5173\u8054\u7269\u54C1
        <select name="link">
          <option value="0">\u4E0D\u5173\u8054</option>
          ${i.items.map(d=>`<option value="${d.id}" ${d.id===n.link?"selected":""}>${B(d.name)} \xB7 ${B(d.loc)}</option>`).join("")}
        </select>
      </label>
      <button class="primary wide" type="submit">\u4FDD\u5B58\u5907\u5FD8</button>
    </form>
    ${n.id?'<button class="wide danger" id="del">\u5220\u9664\u5907\u5FD8</button>':""}`);let u=t.querySelector("form");u.visibility.onchange=()=>{t.querySelector("#visibleToWrap").hidden=u.visibility.value!=="member"},n.id&&(t.querySelector("#del").onclick=()=>o(n)),u.onsubmit=d=>{d.preventDefault();let h=u.task.value.trim();if(!h)return;let f=u.visibility?.value||"private",p={id:n.id||Date.now()+Math.floor(Math.random()*1e3),uid:n.uid||`note-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`,updatedAt:new Date().toISOString(),text:h,when:u.when.value,repeat:u.repeat.value||"none",visibility:f,visibleTo:f==="member"&&u.visibleTo?.value||"",link:Number(u.link.value),done:!!n.done};r(p)}}var GS=[["homeQuickAdd","camera","\u5FEB\u901F\u8BB0\u5F55","\u62CD\u7167\u8BC6\u522B\u7269\u54C1"],["homeBatchCapture","photos","\u6279\u91CF\u5165\u5E93","\u4E00\u6B21\u6DFB\u52A0\u591A\u5F20"],["enterRoom3dHome","cube","3D \u623F\u95F4","\u8D70\u8FDB\u6536\u85CF\u7A7A\u95F4"],["homeRestockBtn","cart","\u8865\u8D27\u6E05\u5355","\u67E5\u770B\u4F4E\u5E93\u5B58"],["homeReportBtn","chart","\u5E74\u5EA6\u62A5\u544A","\u56DE\u987E\u6211\u7684\u6536\u85CF"]];function Ug(n,e){let t=new Date,i=t.toLocaleDateString("zh-CN",{month:"long",day:"numeric",weekday:"long"}),s=t.getHours()>=18||t.getHours()<6;return`<div class="homeHero">
    <div class="heroIntro">
      <div class="heroMeta">${at(s?"moon":"sun")}${Jh()}<i></i>${i}</div>
      <h1>\u4ECA\u5929\u60F3\u627E\u4EC0\u4E48<span>\uFF1F</span></h1>
    </div>
    <div class="homeSearch search">
      ${vt(4)}
      <input type="search" id="homeSearchInput" aria-label="\u641C\u7D22\u7269\u54C1\u6216\u63D0\u95EE" placeholder="\u641C\u7D22\u7269\u54C1\u3001\u4F4D\u7F6E\uFF0C\u6216\u95EE\u300C\u8033\u673A\u5728\u54EA\uFF1F\u300D" value="${B(n)}" autocomplete="off" enterkeyhint="search">
      <button type="button" id="resetSearch" aria-label="\u6E05\u7A7A\u641C\u7D22" ${n?"":"hidden"}>${vt(7)}</button>
      <kbd aria-hidden="true">/</kbd>
      <button type="button" class="voiceBtn" id="homeVoiceBtn" aria-label="\u8BED\u97F3\u641C\u7D22" title="\u8BED\u97F3\u641C\u7D22">${at("mic")}</button>
    </div>
    <div class="nlPrompts">${Mh(e)}</div>
    <button class="heroDeck" type="button" data-page="0" aria-label="\u6253\u5F00\u5168\u90E8\u6536\u85CF\u5361">
      <img src="icons/collection.svg" alt="" fetchpriority="high">
    </button>
  </div>
  <div id="homeContent"></div>`}function Mh(n){return`<span>\u8BD5\u8BD5</span>${[0,1,2].map(t=>Ta[(n+t)%Ta.length]).map(t=>`<button data-nl-prompt="${B(t)}">${B(t)}</button>`).join("")}
    <button id="nextPrompt" aria-label="\u6362\u4E00\u7EC4\u95EE\u9898" title="\u6362\u4E00\u7EC4\u95EE\u9898">${at("refresh")}</button>`}function Ng(n,e,t,i){return`<button class="panelHeading" data-page="${n}">
    ${vt(i)}<b>${e}</b><span>${t}</span>${at("right")}
  </button>`}function Bg(n,e,t,i){let s=n.notes.filter(c=>!c.done).sort((c,u)=>(c.when||"z").localeCompare(u.when||"z")),r=n.items.filter(c=>c.status==="lent"||c.status==="lost"),o=wa(n),a=t?n.items.filter(c=>c.fav):n.items,l=n.spaces.filter(c=>!c.parentId).slice(0,6);return`<div class="shortcutStrip">
    ${GS.map(([c,u,d,h])=>`<button type="button" id="${c}">
      <span class="actionSymbol ${u}">${at(u)}</span>
      <span>${d}<small>${u==="cart"&&o.needCount?`${o.needCount} \u4EF6\u5F85\u8865\u8D27`:h}</small></span>
    </button>`).join("")}
  </div>
  <div class="homeLayout">
    <div class="shelf">
      <div class="shelfHead">
        <div role="group" aria-label="\u6536\u85CF\u5C55\u793A">
          <button data-shelf="recent" aria-pressed="${!t}">\u6700\u8FD1\u6536\u85CF</button>
          <button data-shelf="favorites" aria-pressed="${t}">\u7279\u522B\u6536\u85CF</button>
        </div>
        <button class="goAll" data-page="0">\u5168\u90E8 ${n.items.length} \u4EF6 ${at("right")}</button>
      </div>
      ${a.length?`<div class="grid recentCards">${a.slice(0,8).map(i).join("")}</div>`:t?`<div class="shelfEmpty">${vt(5)}\u70B9\u51FB\u5361\u7247\u4E0A\u7684\u7231\u5FC3\uFF0C\u5373\u53EF\u52A0\u5165\u7279\u522B\u6536\u85CF\u3002</div>`:`<div class="shelfEmpty">${at("photos")}\u8FD8\u6CA1\u6709\u6536\u85CF\u5361<button id="firstQuickAdd" class="primary">\u62CD\u7167\u8BB0\u5F55\u7B2C\u4E00\u4EF6\u7269\u54C1</button></div>`}
    </div>
    <aside class="homeRail" aria-label="\u63D0\u9192\u548C\u5907\u5FD8">
      <div class="railPanel expires">
        ${Ng(1,"\u5230\u671F\u63D0\u9192",e.length,1)}
        <div class="railItems">
          ${e.length?e.slice(0,3).map(({item:c,exp:u,diff:d})=>`<button data-show="${c.id}" class="dueRow">
            <img src="${pi(c)}" alt="">
            <span>${B(c.name)}<small>${B(c.loc)}</small></span>
            <em class="${d<=3?"urgent":""}">${u.source==="pao"?"\u5F00\u5C01 \xB7 ":""}${jt(u.date)}</em>
          </button>`).join(""):"<p>\u6682\u65E0\u4E34\u671F\u6216\u8FC7\u671F\u7269\u54C1</p>"}
        </div>
      </div>
      <div class="railPanel tasks">
        ${Ng(2,"\u5F85\u529E\u5907\u5FD8",s.length,2)}
        <div class="railItems">
          ${s.length?s.slice(0,3).map(c=>`<div class="todoRow">
            <button class="finishNote" aria-label="\u5B8C\u6210\u5907\u5FD8 ${B(c.text)}" data-toggle="${c.id}"></button>
            <button data-note="${c.id}"><span>${B(c.text)}<small>${B(c.when?.replace("T"," ")||"")}</small></span></button>
          </div>`).join(""):"<p>\u6682\u65F6\u6CA1\u6709\u5F85\u529E\u4E8B\u9879</p>"}
          <button id="homeNewNote">${vt(3)}\u65B0\u5EFA\u5907\u5FD8</button>
        </div>
      </div>
    </aside>
  </div>
  ${r.length?`<div class="homeBlock"><h3>\u501F\u51FA\u4E0E\u5F85\u5BFB\u627E</h3>
    <div class="subSpaceChips">${r.map(c=>`<button class="spaceChip" data-show="${c.id}">
      ${at("compass")}<b>${B(c.name)}</b><small>${c.status==="lent"?c.lentTo?`\u501F\u7ED9 ${B(c.lentTo)}`:"\u5DF2\u501F\u51FA":"\u627E\u4E0D\u5230"}</small>
    </button>`).join("")}</div></div>`:""}
  <div class="homeBlock spaceOverview">
    <div class="row between"><h3>\u6211\u7684\u7A7A\u95F4</h3><button class="goAll" data-page="spaces">\u7BA1\u7406\u7A7A\u95F4 ${at("right")}</button></div>
    <div class="subSpaceChips">${l.map(c=>`<button class="spaceChip" data-jump-space="${B(c.id)}">
      <span>${B(c.icon)}</span><b>${B(c.name)}</b></button>`).join("")}</div>
  </div>`}function Fg(n,e,t){let{state:i,onOpenSettings:s,onOpenRestock:r,toast:o}=t,a=e.filter(S=>S.diff<0),l=e.filter(S=>S.diff>=0&&S.diff<=7),c=e.filter(S=>S.diff>7),u=i.items.filter(S=>S.status==="lent"&&S.returnBy).map(S=>({item:S,diff:Ct(S.returnBy)})).sort((S,M)=>S.diff-M.diff),d=wa(i),h=(S,M,v)=>v.length?`<div class="reminderGroup ${M}">
          <h3>${S}\uFF08${v.length}\uFF09</h3>
          ${v.map(({item:b,exp:E})=>`<div class="entry">
                <button data-show="${b.id}">
                  <img loading="lazy" decoding="async" src="${pi(b)}">
                  <span>${B(b.name)}<small>${B(b.loc)} \xB7 ${E.source==="pao"?`\u5F00\u5C01\u5230\u671F ${E.date} (${b.paoMonths}M)`:`\u5305\u88C5\u5230\u671F ${E.date}`}</small></span>
                </button>
                <span class="danger">${jt(E.date)}</span>
                <button type="button" class="soft slim" data-mark-used="${b.id}" title="\u6807\u8BB0\u4E3A\u5DF2\u7528\u5B8C\u5E76\u79FB\u51FA\u8FC7\u671F\u63D0\u9192">\u5DF2\u7528\u5B8C</button>
              </div>`).join("")}
        </div>`:"",f=u.length?`<div class="reminderGroup lent">
        <h3>\u{1F7E1} \u501F\u51FA\u5F52\u8FD8\u8DDF\u8E2A\uFF08${u.length}\uFF09</h3>
        ${u.map(({item:S})=>`<div class="entry">
              <button data-show="${S.id}">
                <img loading="lazy" decoding="async" src="${pi(S)}">
                <span>${B(S.name)}<small>\u501F\u7ED9 ${B(S.lentTo||"\u672A\u586B\u5199")} \xB7 \u9884\u8BA1 ${S.returnBy} \u5F52\u8FD8</small></span>
              </button>
              <span class="danger">${jt(S.returnBy)}</span>
              <button type="button" class="soft slim" data-mark-returned="${S.id}">\u5DF2\u5F52\u8FD8</button>
            </div>`).join("")}
      </div>`:"",p=Ja(i),y=p.filter(S=>S.scheduleState==="scheduled"),g=p.filter(S=>S.scheduleState==="deferred"),x=`
    <details class="reminderCenter">
      <summary>
        <span>\u{1F514} \u63D0\u9192\u7BA1\u7406\u4E2D\u5FC3 \xB7 \u8BA1\u5212\u63D0\u9192 <b>${y.length}</b> \u6761${g.length?`\uFF08\u53E6\u6709 ${g.length} \u6761\u987A\u5EF6\uFF09`:""}${d.needCount?` \xB7 \u{1F6D2} \u9700\u8865\u8D27 ${d.needCount} \u4EF6`:""}</span>
      </summary>
      <div class="reminderCenterBody">
        <div class="row wrapRow" style="margin:0 0 10px">
          <button type="button" class="soft slim" id="resyncNotifyBtn">\u91CD\u65B0\u540C\u6B65\u63D0\u9192\u961F\u5217</button>
          <button type="button" class="soft slim" id="centerTestNotify">\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5</button>
          <button type="button" class="soft slim" id="centerRestockBtn">\u{1F6D2} \u8865\u8D27\u8D2D\u7269\u6E05\u5355 (${d.needCount})</button>
          <button type="button" class="soft slim" id="openNotifySettings">\u901A\u77E5\u8BBE\u7F6E</button>
        </div>
        ${p.length?p.slice(0,12).map(S=>{let M=S.scheduleState==="scheduled"?"\u8BA1\u5212\u63D0\u9192":S.scheduleState==="deferred"?"\u23F3 \u987A\u5EF6":"\u5DF2\u8FC7\u70B9";return`<div class="field" style="padding:7px 0"><span>${B(S.title)} \xB7 ${B(S.body.split(`
`)[0].slice(0,32))} <small>[${M}]</small></span><b>${B(S.at.replace("T"," "))}</b></div>`}).join(""):'<p class="hint">\u5F53\u524D\u6CA1\u6709\u5F85\u89E6\u53D1\u7684\u63D0\u9192\u8BA1\u5212</p>'}
      </div>
    </details>`+h("\u{1F534} \u5DF2\u8FC7\u671F","expired",a)+h("\u{1F7E0} 7 \u5929\u5185\u7D27\u6025\u5904\u7406","urgent",l)+h("\u{1F7E1} \u5373\u5C06\u5230\u671F","upcoming",c)+f;n.innerHTML=x||'<p class="hint">\u6682\u65E0\u4E34\u671F\u3001\u8FC7\u671F\u6216\u5F85\u5F52\u8FD8\u7269\u54C1</p>';let w=n.querySelector("#resyncNotifyBtn");w&&(w.onclick=async()=>{let S=await Ui(i);o(i.notificationsEnabled?S.denied?"\u7CFB\u7EDF\u672A\u6388\u4E88\u901A\u77E5\u6743\u9650":S.error?"\u7CFB\u7EDF\u63D0\u9192\u6392\u7A0B\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5":S.mode==="native"?`\u5DF2\u5411\u7CFB\u7EDF\u63D0\u4EA4 ${S.scheduled} \u6761\u63D0\u9192`:`\u9875\u9762\u5DF2\u53D1\u9001 ${S.dispatched} \u6761\u63D0\u9192\uFF0C\u8BF7\u4FDD\u6301\u9875\u9762\u8FD0\u884C`:"\u901A\u77E5\u672A\u5F00\u542F\uFF0C\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u5F00\u542F")});let T=n.querySelector("#centerTestNotify");T&&(T.onclick=async()=>{await Gl()?o("\u5DF2\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5"):o("\u8BF7\u5728\u300C\u6570\u636E\u4E0E\u8BBE\u7F6E\u300D\u4E2D\u5148\u5F00\u542F\u901A\u77E5\u6743\u9650\uFF08\u9700 127.0.0.1 \u6216\u539F\u751F App\uFF09")});let A=n.querySelector("#centerRestockBtn");A&&(A.onclick=()=>r());let _=n.querySelector("#openNotifySettings");_&&(_.onclick=()=>s())}function kg(n){if(!n.createdAt)return n.buy;if(!String(n.createdAt).includes("T"))return n.createdAt;let e=new Date(n.createdAt);return Number.isFinite(+e)?new Date(+e-e.getTimezoneOffset()*6e4).toISOString().slice(0,10):n.buy}function WS(n,e=new Date().getFullYear(),t={},i=nt()){let s=String(e),r=n.items||[],o=R=>!!R&&(e==="all"||String(R).slice(0,4)===s),a=e==="all"?r:r.filter(R=>o(kg(R))),l=R=>Math.max(0,Number(R??1)||0),c=R=>Math.max(0,Number(R.price)||0),u=r.filter(R=>!["used","archived"].includes(R.status)&&l(R.qty)>0),d=a.length,h=u.reduce((R,L)=>R+l(L.qty),0),f=u.reduce((R,L)=>R+c(L)*l(L.qty),0),p=r.filter(R=>o(R.buy)),y=p.reduce((R,L)=>R+c(L)*l(L.purchaseQty??L.qty),0),g=(R,L)=>Array.isArray(R.statusHistory)&&R.statusHistory.some(z=>o(z?.date)&&L(z)),m=r.filter(R=>g(R,L=>L.status==="used")).length,x=r.filter(R=>g(R,L=>L.hadExpiry)).length,w=u.filter(R=>R.buy&&Ct(R.buy,i)<=0).sort((R,L)=>R.buy.localeCompare(L.buy)),T=w.filter(R=>Ct(R.buy,i)<=-365).length,A=new Map,_=new Map;for(let R of a){let L=R.cat||"\u5176\u4ED6";A.set(L,(A.get(L)||0)+1);let z=String(R.loc||"\u672A\u5206\u7C7B\u4F4D\u7F6E").split("\xB7")[0].trim()||"\u672A\u5206\u7C7B\u4F4D\u7F6E";_.set(z,(_.get(z)||0)+1)}let S=[...A.entries()].sort((R,L)=>L[1]-R[1]).slice(0,5).map(([R,L])=>({cat:R,count:L,pct:d?Math.round(L/d*100):0})),M=[..._.entries()].sort((R,L)=>L[1]-R[1]).slice(0,3).map(([R,L])=>({loc:R,count:L})),b=[...a].sort((R,L)=>{let z=+!!L.fav-+!!R.fav,D=(Number(L.price)||0)-(Number(R.price)||0);return D!==0?D:z})[0]||null,E=xr(n,t);return{year:e==="all"?"\u5168\u90E8\u65F6\u95F4":s,totalItems:d,allItemsCount:r.length,totalQty:h,totalValue:Math.round(f*100)/100,purchaseValue:Math.round(y*100)/100,purchaseCount:p.length,usedCount:m,longestCompanion:w[0]||null,companionOverYear:T,handledExpiryCount:x,meshCount:t.meshCount||0,spaceCount:(n.spaces||[]).length,topCategories:S,topSpaces:M,treasuredItem:b,achievements:E}}async function qS(n){let i=document.createElement("canvas");i.width=1080,i.height=1920;let s=i.getContext("2d"),r=s.createLinearGradient(0,0,1080,1920);r.addColorStop(0,"#131126"),r.addColorStop(.45,"#251d4a"),r.addColorStop(1,"#10192e"),s.fillStyle=r,s.fillRect(0,0,1080,1920);let o=s.createRadialGradient(220,300,20,220,300,420);o.addColorStop(0,"rgba(155, 118, 255, 0.36)"),o.addColorStop(1,"rgba(155, 118, 255, 0)"),s.fillStyle=o,s.fillRect(0,0,1080,1920);let a=s.createRadialGradient(860,1380,20,860,1380,460);a.addColorStop(0,"rgba(104, 212, 255, 0.25)"),a.addColorStop(1,"rgba(104, 212, 255, 0)"),s.fillStyle=a,s.fillRect(0,0,1080,1920),s.fillStyle="#d3c6ff",s.font="700 34px Arial, sans-serif",s.fillText("\u2726  mythings",86,126),s.fillStyle="#ffffff",s.font='800 68px "Microsoft YaHei", system-ui, sans-serif',s.fillText(`\u6211\u7684 ${n.year} \u6536\u85CF\u62A5\u544A`,86,232),s.fillStyle="rgba(235, 232, 255, 0.72)",s.font='500 30px "Microsoft YaHei", system-ui, sans-serif',s.fillText("\u628A\u751F\u6D3B\u91CC\u7684\u6BCF\u4E00\u4EF6\u7269\u54C1\uFF0C\u73CD\u85CF\u6210\u53D1\u5149\u7684 3D \u95EA\u5361",86,292),[{val:String(n.totalItems),label:"\u65B0\u589E\u6536\u85CF\u5361",accent:"#c9b8ff"},{val:`\xA5${n.purchaseValue.toLocaleString("zh-CN")}`,label:"\u5DF2\u8BB0\u5F55\u8D2D\u4E70\u91D1\u989D\uFF08\u4F30\u7B97\uFF09",accent:"#ffd89a"},{val:String(n.usedCount),label:"\u6807\u8BB0\u7528\u5B8C\u7684\u7269\u54C1",accent:"#9ae8ff"},{val:String(n.handledExpiryCount),label:"\u7528\u5B8C\u6216\u5F52\u6863\u7684\u6548\u671F\u7269\u54C1",accent:"#ffb5d2"}].forEach((h,f)=>{let p=f%2,y=Math.floor(f/2),g=86+p*468,m=360+y*246;s.fillStyle="rgba(255, 255, 255, 0.08)",s.strokeStyle="rgba(255, 255, 255, 0.16)",s.lineWidth=2,s.beginPath(),s.roundRect(g,m,440,214,30),s.fill(),s.stroke(),s.fillStyle=h.accent,s.font='800 64px Arial, "Microsoft YaHei", sans-serif',s.fillText(h.val,g+38,m+108,365),s.fillStyle="rgba(240, 238, 255, 0.82)",s.font='500 28px "Microsoft YaHei", system-ui, sans-serif',s.fillText(h.label,g+38,m+166)}),s.fillStyle="#ffffff",s.font='700 38px "Microsoft YaHei", system-ui, sans-serif',s.fillText("\u{1F4CA} \u6536\u85CF\u5206\u7C7B\u5206\u5E03",86,932);let c=988,u=["#9c82ff","#71d6ff","#ff9db8","#ffd27f","#8be5c2"];for(let[h,f]of n.topCategories.entries())s.fillStyle="rgba(255,255,255,0.88)",s.font='600 28px "Microsoft YaHei", system-ui, sans-serif',s.fillText(`${f.cat}`,86,c+28),s.fillStyle="rgba(255,255,255,0.12)",s.beginPath(),s.roundRect(240,c+4,600,30,15),s.fill(),s.fillStyle=u[h%u.length],s.beginPath(),s.roundRect(240,c+4,Math.max(24,600*f.pct/100),30,15),s.fill(),s.fillStyle="rgba(240,238,255,0.82)",s.fillText(`${f.count} \u4EF6 (${f.pct}%)`,864,c+28),c+=68;let d=1368;return s.fillStyle="rgba(255, 255, 255, 0.09)",s.strokeStyle="rgba(244, 193, 116, 0.48)",s.lineWidth=3,s.beginPath(),s.roundRect(86,d,908,230,32),s.fill(),s.stroke(),s.fillStyle="#ffd996",s.font='700 30px "Microsoft YaHei", system-ui, sans-serif',s.fillText("\u{1F31F} \u6700\u73CD\u8D35\u7684\u6536\u85CF\u4EE3\u8868",128,d+68),s.fillStyle="#ffffff",s.font='800 48px "Microsoft YaHei", system-ui, sans-serif',s.fillText(n.treasuredItem?n.treasuredItem.name.slice(0,18):"\u671F\u5F85\u4F60\u7684\u7B2C\u4E00\u4EF6\u73CD\u85CF",128,d+136),s.fillStyle="rgba(240, 238, 255, 0.78)",s.font='500 26px "Microsoft YaHei", system-ui, sans-serif',s.fillText(n.treasuredItem?`\u5B58\u653E\u4E8E\u300C${n.treasuredItem.loc}\u300D \xB7 \u6210\u5C31\u89E3\u9501 ${n.achievements.unlockedCount}/${n.achievements.totalCount}`:`\u5DF2\u89C4\u5212 ${n.spaceCount} \u4E2A\u6536\u7EB3\u7A7A\u95F4`,128,d+190),s.fillStyle="rgba(220, 215, 255, 0.56)",s.font='500 26px system-ui, "Microsoft YaHei", sans-serif',s.textAlign="center",s.fillText("mythings v4.2 \xB7 \u672C\u5730\u4F18\u5148\u7684 3D \u5B9E\u4F53\u7269\u54C1\u6536\u85CF\u518C",1080/2,1824),new Promise((h,f)=>{i.toBlob(p=>p?h(p):f(Error("\u5E74\u5EA6\u6D77\u62A5\u5BFC\u51FA\u5931\u8D25")),"image/png")})}async function Og(n){let{modal:e,getState:t,openModal:i,toast:s}=n,r=new Date().getFullYear(),o=await $a().catch(()=>({meshCount:0})),a=new Set([r,r-1]),l=u=>{/^\d{4}-\d{2}-\d{2}/.test(u)&&a.add(Number(u.slice(0,4)))};for(let u of t().items){l(kg(u)),l(u.buy);for(let d of u.statusHistory||[])l(d?.date)}let c=u=>{let d=WS(t(),u,o);i("\u{1F4CA} \u6536\u85CF\u5E74\u5EA6\u62A5\u544A",`<div class="reportModal">
        <div class="row between wrapRow" style="margin-top:0">
          <select id="reportYearSel" style="width:auto;padding:7px 12px;font-size:13px">
            ${[...a].sort((h,f)=>f-h).map(h=>`<option value="${h}" ${u===h?"selected":""}>${h} \u5E74\u5EA6</option>`).join("")}
            <option value="all" ${u==="all"?"selected":""}>\u5168\u90E8\u65F6\u95F4\u603B\u89C8</option>
          </select>
          <button type="button" class="primary slim" id="exportReportPoster">\u{1F5BC}\uFE0F \u5BFC\u51FA\u5E74\u5EA6\u5206\u4EAB\u6D77\u62A5</button>
        </div>

        <div class="reportHero">
          <div class="reportTag">\u2726 mythings</div>
          <h3>\u6211\u7684 ${B(d.year)} \u6536\u85CF\u62A5\u544A</h3>
          <div class="reportKpis">
            <div><b>${d.totalItems}</b><span>\u65B0\u589E\u6536\u85CF\u5361</span></div>
            <div><b>\xA5${d.purchaseValue}</b><span>\u8D2D\u4E70\u91D1\u989D\u4F30\u7B97\uFF08${d.purchaseCount} \u5F20\uFF09</span></div>
            <div><b>${d.usedCount}</b><span>\u6807\u8BB0\u7528\u5B8C</span></div>
            <div><b>${d.handledExpiryCount}</b><span>\u7528\u5B8C\u6216\u5F52\u6863\u7684\u6548\u671F\u7269\u54C1</span></div>
          </div>
        </div>
        <p class="scanHelp">\u65B0\u589E\u6309\u5EFA\u5361\u65E5\u671F\u7EDF\u8BA1\uFF0C\u65E7\u5361\u7F3A\u5C11\u5EFA\u5361\u65E5\u671F\u65F6\u6309\u8D2D\u4E70\u65E5\u671F\u7EDF\u8BA1\u3002\u91D1\u989D\u6309\u8D2D\u4E70\u65E5\u671F\u3001\u5DF2\u586B\u5355\u4EF7\u548C\u9996\u6B21\u8BB0\u5F55\u6570\u91CF\u4F30\u7B97\u3002\u7528\u5B8C\u4E0E\u5F52\u6863\u4ECE v4.1 \u5F00\u59CB\u8BB0\u5F55\uFF0C\u6BCF\u5F20\u5361\u5728\u6240\u9009\u65F6\u6BB5\u53EA\u8BA1\u4E00\u6B21\u3002</p>
        <div class="settingGroup">
          <h3>\u5F53\u524D\u6301\u6709 \xB7 \u5168\u90E8\u5E74\u4EFD</h3>
          <p>${d.totalQty} \u4EF6 \xB7 \u4F30\u503C \xA5${d.totalValue} \xB7 \u966A\u4F34\u8D85\u4E00\u5E74 ${d.companionOverYear} \u5F20</p>
          ${d.longestCompanion?`<p>\u966A\u4F34\u6700\u4E45\uFF1A${B(d.longestCompanion.name)}\uFF08${B(d.longestCompanion.buy)} \u8D2D\u5165\uFF09</p>`:""}
        </div>

        <div class="settingGroup">
          <h3>\u65B0\u589E\u6536\u85CF\u5206\u7C7B\u5360\u6BD4</h3>
          ${d.topCategories.length?d.topCategories.map(h=>`<div class="reportBarRow">
                      <span>${B(h.cat)}</span>
                      <div class="reportBarTrack"><div class="reportBarFill" style="width:${Math.max(6,h.pct)}%"></div></div>
                      <small>${h.count} (${h.pct}%)</small>
                    </div>`).join(""):'<p class="hint">\u6682\u65E0\u5206\u7C7B\u6570\u636E</p>'}
        </div>

        <div class="settingGroup">
          <h3>\u{1F31F} \u6700\u73CD\u8D35\u7684\u6536\u85CF</h3>
          <p class="scanHelp" style="margin:0">${d.treasuredItem?`<b>${B(d.treasuredItem.name)}</b> \xB7 \u5B58\u653E\u4E8E\u300C${B(d.treasuredItem.loc)}\u300D${d.treasuredItem.price?` \xB7 \u4F30\u503C \xA5${B(d.treasuredItem.price)}`:""}`:"\u6682\u65E0\u8BB0\u5F55"}</p>
          <p class="scanHelp" style="margin:6px 0 0">\u7A7A\u95F4\u5206\u5E03 Top\uFF1A${B(d.topSpaces.map(h=>`${h.loc}(${h.count})`).join(" \xB7 ")||"\u6682\u65E0")} \xB7 \u5DF2\u89E3\u9501\u6210\u5C31 ${d.achievements.unlockedCount}/${d.achievements.totalCount}</p>
        </div>
      </div>`),e.querySelector("#reportYearSel").onchange=h=>{let f=h.target.value;c(f==="all"?"all":Number(f))},e.querySelector("#exportReportPoster").onclick=async()=>{let h=e.querySelector("#exportReportPoster");h.disabled=!0,h.textContent="\u751F\u6210\u6D77\u62A5\u4E2D\u2026";try{let f=await qS(d),p=document.createElement("a");p.href=URL.createObjectURL(f),p.download=`mythings-report-${u}.png`,p.click(),setTimeout(()=>URL.revokeObjectURL(p.href),3e4),s("\u9AD8\u6E05\u5E74\u5EA6\u6536\u85CF\u62A5\u544A\u6D77\u62A5\u5DF2\u4E0B\u8F7D")}catch(f){s("\u5BFC\u51FA\u5931\u8D25\uFF1A"+f.message)}finally{h.disabled=!1,h.textContent="\u{1F5BC}\uFE0F \u5BFC\u51FA\u5E74\u5EA6\u5206\u4EAB\u6D77\u62A5"}}};c(r)}function XS(n){let{modal:e,getState:t,openModal:i,toast:s}=n,r=t(),o=r.family?.members||["\u6211","\u5BB6\u4EBA"],a=l=>{let c=Wl(r,{targetMember:l});i("\u786E\u8BA4\u5BFC\u51FA\u5BB6\u5EAD\u5171\u4EAB\u5305",`<div class="settings">
        <section class="settingGroup">
          <h3>\u9690\u79C1\u4FDD\u62A4\u6838\u5BF9</h3>
          <label>\u63A5\u6536\u6210\u5458\uFF08\u5168\u5BB6\u5305\u4E0D\u542B\u6307\u5B9A\u6210\u5458\u5907\u5FD8\uFF09
            <select id="shareTargetMember">
              <option value="">\u5168\u90E8\u5BB6\u5EAD\u6210\u5458</option>
              ${o.map(u=>`<option value="${B(u)}" ${l===u?"selected":""}>\u53D1\u9001\u7ED9\uFF1A${B(u)}</option>`).join("")}
            </select>
          </label>
          <p class="scanHelp">\u6587\u4EF6\u5305\u542B\u5171\u4EAB\u7269\u54C1\u53CA\u7A7A\u95F4\u540D\u79F0\u3002\u6210\u5458\u7B5B\u9009\u53EA\u63A7\u5236\u5BFC\u51FA\u5185\u5BB9\uFF0C\u8BF7\u4EC5\u53D1\u9001\u7ED9\u6240\u9009\u6210\u5458\u3002</p>
          <div class="field"><span>\u5C06\u5171\u4EAB\u7684\u7269\u54C1</span><b>${c.sharedItems.length} \u4EF6\uFF08\u5DF2\u81EA\u52A8\u6392\u9664 ${c.excludedPrivateItems} \u4EF6\u79C1\u5BC6\u7269\u54C1\uFF09</b></div>
          <div class="field"><span>\u5C06\u5171\u4EAB\u7684\u5907\u5FD8</span><b>${c.sharedNotes.length} \u6761\uFF08\u5DF2\u81EA\u52A8\u6392\u9664 ${c.excludedPrivateNotes} \u6761\u79C1\u4EBA\u5907\u5FD8\uFF09</b></div>
          ${c.sharedItems.length?`<p class="scanHelp" style="margin-top:8px">\u5171\u4EAB\u7269\u54C1\u9884\u89C8\uFF1A${B(c.sharedItems.slice(0,6).map(u=>u.name).join("\u3001"))}${c.sharedItems.length>6?" \u7B49":""}</p>`:""}
          ${c.sharedNotes.length?`<p class="scanHelp">\u5171\u4EAB\u5907\u5FD8\u9884\u89C8\uFF1A${B(c.sharedNotes.slice(0,5).map(u=>u.text).join("\u3001"))}${c.sharedNotes.length>5?" \u7B49":""}</p>`:'<p class="scanHelp">\u672C\u6B21\u4E0D\u5305\u542B\u4EFB\u4F55\u79C1\u4EBA\u5907\u5FD8\uFF08\u4EC5\u6807\u6CE8\u4E3A\u300C\u5BB6\u5EAD\u5171\u4EAB\u300D\u6216\u300C\u6307\u5B9A\u6210\u5458\u53EF\u89C1\u300D\u7684\u5907\u5FD8\u624D\u4F1A\u88AB\u5BFC\u51FA\uFF09\u3002</p>'}
        </section>
        <div class="row wrapRow">
          <button type="button" class="soft" id="backToSettings">\u8FD4\u56DE</button>
          <button type="button" class="primary" id="confirmFamilyExport">\u786E\u8BA4\u5BFC\u51FA\u5BB6\u5EAD\u5171\u4EAB\u5305</button>
        </div>
      </div>`),e.querySelector("#shareTargetMember").onchange=u=>a(u.target.value),e.querySelector("#backToSettings").onclick=()=>Aa(n),e.querySelector("#confirmFamilyExport").onclick=async()=>{let u=e.querySelector("#confirmFamilyExport");u.disabled=!0,u.textContent="\u6253\u5305\u4E2D\u2026";try{if(r.rev!==t().rev)throw Error("\u5185\u5BB9\u5DF2\u53D8\u66F4\uFF0C\u8BF7\u91CD\u65B0\u9884\u89C8\u518D\u5BFC\u51FA");let d=await Cg(r,{targetMember:l});if(r.rev!==t().rev)throw Error("\u6253\u5305\u671F\u95F4\u5185\u5BB9\u5DF2\u53D8\u66F4\uFF0C\u8BF7\u91CD\u65B0\u9884\u89C8\u518D\u5BFC\u51FA");Gi(new Blob([JSON.stringify(d)],{type:"application/json"}),Pg()),s(`\u5DF2\u5BFC\u51FA\u5BB6\u5EAD\u5171\u4EAB\u5305\uFF08${d.items.length} \u4EF6\u7269\u54C1\u3001${d.notes.length} \u6761\u5171\u4EAB\u5907\u5FD8\uFF09`),Aa(n)}catch(d){s("\u5BFC\u51FA\u5931\u8D25\uFF1A"+d.message),u.disabled=!1,u.textContent="\u786E\u8BA4\u5BFC\u51FA\u5BB6\u5EAD\u5171\u4EAB\u5305"}}};a("")}function YS(n,e,t){let{modal:i,getState:s,openModal:r,toast:o,onStateReplaced:a}=t,l=n.summary,c=n.exportedAt?new Date(n.exportedAt).toLocaleString("zh-CN"):"\u672A\u77E5\u65F6\u95F4";r(e==="replace"?"\u786E\u8BA4\u8986\u76D6\u6062\u590D":"\u786E\u8BA4\u5408\u5E76\u5BFC\u5165",`<div class="settings">
      <div class="settingGroup">
        <h3>\u5907\u4EFD\u6587\u4EF6\u6821\u9A8C\u901A\u8FC7 \u2713</h3>
        <div class="field"><span>\u5907\u4EFD\u7248\u672C</span><b>v${n.version}</b></div>
        <div class="field"><span>\u5BFC\u51FA\u65F6\u95F4</span><b>${B(c)}</b></div>
        <div class="field"><span>\u7269\u54C1 / \u5907\u5FD8 / \u7A7A\u95F4</span><b>${l.itemCount} \u4EF6 \xB7 ${l.noteCount} \u6761 \xB7 ${l.spaceCount} \u4E2A</b></div>
        <div class="field"><span>\u56FE\u7247 / 3D \u6A21\u578B</span><b>${l.imageCount} \u4EFD \xB7 ${l.meshCount} \u4E2A</b></div>
        ${l.sampleNames.length?`<p class="scanHelp" style="margin-top:10px">\u793A\u4F8B\u7269\u54C1\uFF1A${B(l.sampleNames.join("\u3001"))}${l.itemCount>5?" \u7B49":""}</p>`:""}
      </div>
      <p class="scanHelp">${e==="replace"?"\u26A0\uFE0F \u8986\u76D6\u6062\u590D\u5C06\u66FF\u6362\u5F53\u524D\u6570\u636E\u3002\u7CFB\u7EDF\u4F1A\u5148\u81EA\u52A8\u4FDD\u5B58\u4E00\u4EFD\u56DE\u6EDA\u5FEB\u7167\uFF0C\u5982\u53D1\u73B0\u8BEF\u64CD\u4F5C\u53EF\u5728\u300C\u6570\u636E\u4E0E\u8BBE\u7F6E\u300D\u4E2D\u4E00\u952E\u56DE\u6EDA\u3002":"\u5408\u5E76\u5BFC\u5165\u4F1A\u628A\u5907\u4EFD\u4E2D\u7684\u7269\u54C1\u3001\u7A7A\u95F4\u4E0E\u5907\u5FD8\u8FFD\u52A0\u5230\u5F53\u524D\u6536\u85CF\u4E2D\uFF0C\u4E0D\u4F1A\u5220\u9664\u73B0\u6709\u5185\u5BB9\u3002"}</p>
      <div class="row wrapRow">
        <button type="button" class="soft" id="cancelImport">\u53D6\u6D88</button>
        <button type="button" class="${e==="replace"?"primary dangerBg":"primary"}" id="confirmImport">${e==="replace"?"\u786E\u8BA4\u8986\u76D6\u6062\u590D":"\u786E\u8BA4\u5408\u5E76\u5BFC\u5165"}</button>
      </div>
    </div>`),i.querySelector("#cancelImport").onclick=()=>Aa(t),i.querySelector("#confirmImport").onclick=async()=>{let u=i.querySelector("#confirmImport");u.disabled=!0,u.textContent="\u5BFC\u5165\u4E2D\u2026";try{let d=await Tf(s(),n,e);a(d.state,`\u5DF2${e==="replace"?"\u6062\u590D":"\u5BFC\u5165"} ${d.importedItems} \u4EF6\u7269\u54C1\u548C ${d.importedNotes} \u6761\u5907\u5FD8`)}catch(d){o("\u5BFC\u5165\u5931\u8D25\uFF1A"+d.message),u.disabled=!1,u.textContent=e==="replace"?"\u786E\u8BA4\u8986\u76D6\u6062\u590D":"\u786E\u8BA4\u5408\u5E76\u5BFC\u5165"}}}function Aa(n){let{modal:e,getState:t,openModal:i,toast:s,onStateReplaced:r,onMutate:o}=n,a=t(),l=location.protocol==="file:",c=a.album||{title:"\u6211\u7684\u6536\u85CF",subtitle:"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361",cover:"aurora"},u={...$i,...a.aiConfig||{}},d={...Wa,...a.syncConfig||{}},h=a.family||{name:"\u6211\u7684\u5BB6",activeMember:"\u6211",members:["\u6211","\u5BB6\u4EBA"]},f=a.items.filter(D=>D.shared!==!1).length,p=a.items.length-f,y=a.privacyMode==="cloud"?"cloud":"local";i("\u6570\u636E\u4E0E\u8BBE\u7F6E",`<div class="settings">
      <section class="settingGroup">
        <h3>\u{1F512} \u4F7F\u7528\u4E0E\u9690\u79C1\u6A21\u5F0F</h3>
        <p class="scanHelp">\u9ED8\u8BA4\u542F\u7528\u300C\u7EAF\u672C\u5730\u9690\u79C1\u6A21\u5F0F\u300D\uFF1A\u62CD\u7167\u5236\u5361\uFF082.5D \u60AC\u6D6E\u62A0\u56FE / \u539F\u56FE\u76F4\u51FA\uFF09\u3001OCR\u3001\u7A7A\u95F4\u4E0E\u987A\u5B50\u7EC4\u5408\u5168\u90E8\u5728\u672C\u673A\u79BB\u7EBF\u5B8C\u6210\uFF0C\u7167\u7247\u7EDD\u4E0D\u4E0A\u4F20\u4E91\u7AEF\u3002</p>
        <div class="privacyModeGrid" role="group" aria-label="\u9009\u62E9\u672C\u5730\u6216\u4E91\u7AEF\u6A21\u5F0F">
          <button type="button" class="privacyOption ${y==="local"?"on":""}" data-privacy-mode="local">
            <b>\u{1F512} \u7EAF\u672C\u5730\u9690\u79C1\uFF08\u63A8\u8350\uFF09</b>
            <small>\u96F6\u8054\u7F51\u4E0A\u4F20 \xB7 \u672C\u673A 2.5D \u5236\u5361\u6216\u539F\u56FE\u76F4\u51FA \xB7 \u9690\u79C1\u5B8C\u5168\u81EA\u4E3B</small>
          </button>
          <button type="button" class="privacyOption ${y==="cloud"?"on":""}" data-privacy-mode="cloud">
            <b>\u2601\uFE0F \u5F00\u542F\u4E91\u7AEF\u6269\u5C55</b>
            <small>\u5141\u8BB8\u6309\u9700\u542F\u7528\u4E0B\u65B9\u4E91\u7AEF AI \u589E\u5F3A\u8BC6\u522B\u4E0E\u81EA\u5B9A\u4E49\u540C\u6B65</small>
          </button>
        </div>
      </section>

      <section class="settingGroup">
        <h3>\u5916\u89C2\u4E3B\u9898\u4E0E\u6536\u85CF\u518C\u5C01\u9762</h3>
        <div class="row wrapRow">
          <label>\u754C\u9762\u4E3B\u9898
            <select id="themeSelect">
              <option value="auto" ${a.theme==="auto"?"selected":""}>\u8DDF\u968F\u7CFB\u7EDF</option>
              <option value="light" ${a.theme==="light"?"selected":""}>\u6D45\u8272\u6A21\u5F0F</option>
              <option value="dark" ${a.theme==="dark"?"selected":""}>\u6DF1\u8272\u6A21\u5F0F</option>
            </select>
          </label>
          <label>\u6536\u85CF\u518C\u5C01\u9762\u98CE\u683C
            <select id="albumCoverSelect">
              ${Fa.map(D=>`<option value="${D.key}" ${c.cover===D.key?"selected":""}>${D.label}</option>`).join("")}
            </select>
          </label>
        </div>
        <div class="row wrapRow">
          <label>\u6536\u85CF\u518C\u6807\u9898<input id="albumTitleInput" maxlength="24" value="${B(c.title)}"></label>
          <label>\u526F\u6807\u9898<input id="albumSubInput" maxlength="50" value="${B(c.subtitle)}"></label>
        </div>
        <button type="button" class="soft slim" id="saveAppearance">\u4FDD\u5B58\u5916\u89C2\u4E0E\u5C01\u9762</button>
      </section>

      <section class="settingGroup">
        <div class="row between">
          <h3>\u{1F3C6} \u6536\u85CF\u6210\u5C31\u4E0E\u7EAA\u5FF5\u5FBD\u7AE0</h3>
          <small id="achieveSummary" class="scanHelp" style="margin:0"></small>
        </div>
        <div id="achieveGrid" class="achieveGrid"></div>
      </section>

      <section class="settingGroup">
        <h3>\u542F\u52A8\u6765\u6E90\u4E0E\u8DE8\u5165\u53E3\u8FC1\u79FB</h3>
        <p class="scanHelp">${l?"\u5F53\u524D\u901A\u8FC7\u672C\u5730\u6587\u4EF6 (file://) \u6253\u5F00\u3002\u82E5\u540E\u7EED\u6539\u7528\u300C\u542F\u52A8mythings.cmd\u300D(http://127.0.0.1:47831)\uFF0C\u6D4F\u89C8\u5668\u4F1A\u9694\u79BB\u4E24\u8005\u7684\u672C\u5730\u6570\u636E\uFF0C\u8BF7\u5148\u5728\u6B64\u5BFC\u51FA\u5907\u4EFD\u5305\uFF0C\u518D\u4E8E 127.0.0.1 \u9875\u9762\u5BFC\u5165\u3002":"\u5F53\u524D\u8FD0\u884C\u5728\u672C\u5730\u670D\u52A1 (http://127.0.0.1:47831)\uFF0C\u8FD9\u662F\u63A8\u8350\u4E3B\u5165\u53E3\u3002\u5982\u679C\u4F60\u66FE\u5728\u65E7\u7248\u76F4\u63A5\u6253\u5F00 index.html \u5F55\u5165\u8FC7\u7269\u54C1\uFF0C\u53EF\u4ECE\u65E7\u9875\u9762\u5BFC\u51FA\u5907\u4EFD\u540E\u5728\u6B64\u5408\u5E76\u5BFC\u5165\u3002"}</p>
      </section>

      <section class="settingGroup">
        <h3>\u6570\u636E\u5907\u4EFD\u4E0E\u5B89\u5168\u6062\u590D</h3>
        <p class="scanHelp">\u5BFC\u5165\u524D\u4F1A\u4E25\u683C\u6821\u9A8C\u7248\u672C\u4E0E\u5B8C\u6574\u6027\u5E76\u5C55\u793A\u9884\u89C8\uFF1B\u8986\u76D6\u6062\u590D\u524D\u4F1A\u81EA\u52A8\u4FDD\u5B58\u56DE\u6EDA\u5FEB\u7167\u3002</p>
        <label class="inlineCheck"><input type="checkbox" id="includeMeshes"> \u5BFC\u51FA\u5907\u4EFD\u65F6\u5305\u542B 3D \u6A21\u578B\uFF08\u6587\u4EF6\u8F83\u5927\uFF09</label>
        <div class="row wrapRow">
          <button type="button" class="primary" id="exportBackup">\u5BFC\u51FA\u5907\u4EFD (.json)</button>
          <button type="button" class="soft" id="importMerge">\u5408\u5E76\u5BFC\u5165</button>
          <button type="button" class="soft danger" id="importReplace">\u8986\u76D6\u6062\u590D</button>
        </div>
        <div id="rollbackRow" class="row wrapRow" hidden>
          <button type="button" class="soft" id="rollbackBtn"></button>
        </div>
        <div class="row wrapRow">
          <button type="button" class="soft" id="exportIcs">\u5BFC\u51FA\u63D0\u9192\u4E0E\u5907\u5FD8\u65E5\u5386 (.ics)</button>
        </div>
      </section>

      <section class="settingGroup">
        <h3>\u5230\u671F\u4E0E\u5F52\u8FD8\u63D0\u9192</h3>
        <div class="row wrapRow">
          <label>\u5230\u671F\u63D0\u524D\u5929\u6570\uFF08\u5355\u54C1\u53EF\u5355\u72EC\u8BBE\u7F6E\uFF09
            <input type="number" id="dueDays" min="1" max="365" value="${a.dueThreshold||30}">
          </label>
          <label>\u63D0\u9192\u65F6\u95F4<input type="time" id="reminderTime" value="${a.reminderTime||"09:00"}"></label>
          <button type="button" class="soft" id="saveDueDays" style="align-self:flex-end;height:42px">\u4FDD\u5B58</button>
        </div>
        <p class="scanHelp">\u5F52\u8FD8\u63D0\u524D 3 \u5929\u63D0\u9192\u3002\u5907\u5FD8\u6CBF\u7528\u5404\u81EA\u7684\u63D0\u9192\u65F6\u95F4\u3002</p>
        <label class="inlineCheck">
          <input type="checkbox" id="toggleNotify" ${a.notificationsEnabled?"checked":""} ${Ls()?"":"disabled"}>
          \u5F00\u542F\u7CFB\u7EDF\u63D0\u9192\uFF08\u6D4F\u89C8\u5668\u7248\u9700\u8981\u4FDD\u6301\u9875\u9762\u8FD0\u884C\uFF09
        </label>
        <p class="scanHelp" id="notifyStatus"></p>
        ${Ls()?'<div class="row wrapRow"><button type="button" class="soft slim" id="testNotify">\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5</button></div>':""}
        <details id="schedulePreview" style="margin-top:8px">
          <summary style="cursor:pointer;font-size:13px;color:var(--muted)">\u67E5\u770B\u5373\u5C06\u89E6\u53D1\u7684\u63D0\u9192\u8BA1\u5212\u961F\u5217</summary>
          <div id="scheduleList" class="scanHelp" style="margin-top:6px"></div>
        </details>
      </section>

      <section class="settingGroup">
        <h3>\u{1F4F1} \u79FB\u52A8\u7AEF\u5B89\u88C5\u4E0E\u72EC\u7ACB App\uFF08PWA / Capacitor\uFF09</h3>
        <p class="scanHelp">\u5F53\u524D\u8FD0\u884C\u73AF\u5883\uFF1A<b>${B(Ao().toUpperCase())}</b>\u3002\u5728\u624B\u673A\u6D4F\u89C8\u5668\u4E2D\u53EF\u5C06 mythings \u5B89\u88C5\u5230\u4E3B\u5C4F\u5E55\u79BB\u7EBF\u4F7F\u7528\uFF1B\u539F\u751F Android/iOS \u5B89\u88C5\u5305\u652F\u6301\u79BB\u7EBF\u7CFB\u7EDF\u7EA7\u672C\u5730\u901A\u77E5\uFF08\u8BE6\u89C1 MOBILE.md\uFF09\u3002</p>
        <div class="row wrapRow">
          <button type="button" class="primary slim" id="installPwaBtn" ${Df()?"":"hidden"}>\u{1F4F2} \u5B89\u88C5\u5230\u4E3B\u5C4F\u5E55 / \u684C\u9762</button>
        </div>
      </section>

      <section class="settingGroup">
        <h3>\u81EA\u5B9A\u4E49\u5206\u7C7B</h3>
        <div class="tagList" id="catList"></div>
        <div class="row">
          <input id="newCatInput" maxlength="20" placeholder="\u8F93\u5165\u65B0\u5206\u7C7B\u540D\u79F0\uFF0C\u4F8B\u5982 \u4E66\u7C4D\u3001\u670D\u9970">
          <button type="button" class="soft" id="addCatBtn" style="flex-shrink:0">\u6DFB\u52A0</button>
        </div>
      </section>

      <section class="settingGroup">
        <h3>\u2601\uFE0F \u4E91\u7AEF\u5907\u4EFD\u4E0E\u591A\u8BBE\u5907\u53CC\u5411\u540C\u6B65</h3>
        <p class="scanHelp">\u540C\u6B65\u4F1A\u4F20\u8F93\u5168\u90E8\u7269\u54C1\u4E0E\u5907\u5FD8\uFF0C\u5305\u62EC\u79C1\u5BC6\u5185\u5BB9\u3002\u4E0E\u5BB6\u4EBA\u5206\u4EAB\u90E8\u5206\u5185\u5BB9\u8BF7\u4F7F\u7528\u5BB6\u5EAD\u5171\u4EAB\u5305\u3002</p>
        <p class="scanHelp">\u652F\u6301 WebDAV\uFF08\u575A\u679C\u4E91 / Nextcloud / \u7FA4\u6656 NAS\uFF09\u3001\u672C\u673A\u5C40\u57DF\u7F51\u4E2D\u67A2\u6216\u81EA\u5B9A\u4E49 HTTP \u7AEF\u70B9\u3002\u540C\u4E00\u5F20\u5361\u4EE5\u8F83\u65B0\u7684\u4FEE\u6539\u4E3A\u51C6\u3002\u5E76\u53D1\u4E0A\u4F20\u4FDD\u62A4\u9700\u8981\u670D\u52A1\u5668\u652F\u6301\u7248\u672C\u68C0\u67E5\u3002${d.lastSyncAt?`\u4E0A\u6B21\u540C\u6B65\uFF1A${new Date(d.lastSyncAt).toLocaleString("zh-CN")}`:""}</p>
        <label>\u540C\u6B65\u65B9\u5F0F
          <select id="syncModeSelect">
            <option value="lan" ${d.mode==="lan"?"selected":""}>\u672C\u673A / \u5C40\u57DF\u7F51\u79C1\u6709\u4E2D\u67A2 (/sync/snapshot)</option>
            <option value="webdav" ${d.mode==="webdav"?"selected":""}>WebDAV \u4E91\u76D8\uFF08\u575A\u679C\u4E91 / Nextcloud / NAS\uFF09</option>
            <option value="custom" ${d.mode==="custom"?"selected":""}>\u81EA\u5B9A\u4E49 HTTP JSON \u63A5\u53E3</option>
          </select>
        </label>
        <label>\u540C\u6B65\u5730\u5740 URL
          <input id="syncUrl" type="url" placeholder="http://127.0.0.1:47831/sync/snapshot" value="${B(d.url)}">
        </label>
        <div id="webdavFields" class="row wrapRow" ${d.mode==="webdav"?"":"hidden"}>
          <label>\u8D26\u53F7<input id="syncUser" value="${B(d.username)}"></label>
          <label>\u5E94\u7528\u5BC6\u7801<input id="syncPass" type="password" value="${B(d.password)}"></label>
        </div>
        <div id="tokenField" ${d.mode==="webdav"?"hidden":""}>
          <label>\u8BBF\u95EE\u4EE4\u724C Token\uFF08\u5C40\u57DF\u7F51\u7559\u7A7A\u81EA\u52A8\u8BFB\u53D6\u672C\u673A\u5BC6\u94A5\uFF09
            <input id="syncToken" type="password" placeholder="\u9009\u586B Bearer Token" value="${B(d.token)}">
          </label>
        </div>
        <label class="inlineCheck">
          <input type="checkbox" id="syncIncludeMeshes" ${d.includeMeshes?"checked":""}>
          \u540C\u6B65\u65F6\u5305\u542B 3D \u6A21\u578B GLB\uFF08\u4F53\u79EF\u8F83\u5927\uFF0C\u5EFA\u8BAE\u5C40\u57DF\u7F51/\u9AD8\u901F\u4E91\u76D8\u5F00\u542F\uFF09
        </label>
        <div class="row wrapRow">
          <button type="button" class="soft slim" id="saveSyncConfig">\u4FDD\u5B58\u540C\u6B65\u914D\u7F6E</button>
          <button type="button" class="primary slim" id="runSyncNow">\u{1F504} \u7ACB\u5373\u53CC\u5411\u540C\u6B65</button>
        </div>
      </section>

      <section class="settingGroup">
        <h3>\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5BB6\u5EAD\u5171\u4EAB\u4E0E\u6210\u5458\u7BA1\u7406</h3>
        <p class="scanHelp">\u5F53\u524D\u5171 ${f} \u4EF6\u5BB6\u5EAD\u5171\u4EAB\u7269\u54C1\u3001${p} \u4EF6\u4E2A\u4EBA\u79C1\u5BC6\u7269\u54C1\u3002\u5BFC\u51FA\u5171\u4EAB\u5305\u4F1A\u81EA\u52A8\u5254\u9664\u6240\u6709\u79C1\u5BC6\u7269\u54C1\uFF0C\u5BB6\u4EBA\u5BFC\u5165\u65F6\u6309\u5168\u5C40 ID \u5E42\u7B49\u5408\u5E76\u3001\u7EDD\u4E0D\u91CD\u590D\u3002</p>
        <label class="inlineCheck"><input type="checkbox" id="defaultShared" ${a.defaultShared?"checked":""}>\u65B0\u5EFA\u7269\u54C1\u9ED8\u8BA4\u52A0\u5165\u5BB6\u5EAD\u5171\u4EAB</label>
        <p class="scanHelp">\u9002\u7528\u4E8E\u5FEB\u901F\u8BB0\u5F55\u3001\u6279\u91CF\u62CD\u7167\u548C\u5B8C\u6574\u8868\u5355\u3002\u5DF2\u6709\u7269\u54C1\u7684\u8BBE\u7F6E\u4FDD\u6301\u4E0D\u53D8\u3002</p>
        <div class="row wrapRow">
          <label>\u5BB6\u5EAD\u540D\u79F0<input id="familyNameInput" maxlength="24" value="${B(h.name)}"></label>
          <label>\u5F53\u524D\u9ED8\u8BA4\u5F52\u5C5E\u6210\u5458
            <select id="activeMemberSelect">
              ${h.members.map(D=>`<option value="${B(D)}" ${h.activeMember===D?"selected":""}>${B(D)}</option>`).join("")}
            </select>
          </label>
        </div>
        <div class="tagList" id="memberList"></div>
        <div class="row">
          <input id="newMemberInput" maxlength="16" placeholder="\u8F93\u5165\u6210\u5458\u540D\uFF0C\u4F8B\u5982 \u5988\u5988">
          <button type="button" class="soft" id="addMemberBtn" style="flex-shrink:0">\u6DFB\u52A0</button>
        </div>
        <div class="row wrapRow">
          <button type="button" class="primary slim" id="exportFamilyShare">\u5BFC\u51FA\u5BB6\u5EAD\u5171\u4EAB\u5305 (.json)</button>
          <button type="button" class="soft slim" id="importFamilyShare">\u5BFC\u5165\u5BB6\u4EBA\u5171\u4EAB\u5305</button>
        </div>
      </section>

      <section class="settingGroup">
        <h3>\u{1F916} \u667A\u80FD\u8BC6\u522B\u6A21\u5F0F\uFF08\u672C\u5730 / \u4E91\u7AEF\uFF09</h3>
        <label>\u8BC6\u522B\u5F15\u64CE
          <select id="aiModeSelect">
            <option value="local" ${u.mode==="local"?"selected":""}>\u672C\u5730\u79BB\u7EBF\u8BC6\u522B\uFF08\u9ED8\u8BA4 \xB7 \u96F6\u8D39\u7528\u3001\u7167\u7247\u4E0D\u51FA\u672C\u673A\uFF09</option>
            <option value="cloud" ${u.mode==="cloud"?"selected":""}>\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\uFF08\u652F\u6301\u54C1\u724C\u578B\u53F7\u4E0E\u590D\u6742\u5305\u88C5\uFF0C\u5931\u8D25\u81EA\u52A8\u56DE\u9000\u672C\u5730\uFF09</option>
          </select>
        </label>
        <div id="cloudAiFields" ${u.mode==="cloud"?"":"hidden"}>
          <label>OpenAI \u517C\u5BB9\u63A5\u53E3\u5730\u5740
            <input id="aiEndpoint" type="url" placeholder="https://api.openai.com/v1/chat/completions" value="${B(u.endpoint)}">
          </label>
          <div class="row wrapRow">
            <label>\u89C6\u89C9\u6A21\u578B\u540D
              <input id="aiModel" placeholder="gpt-4o-mini" value="${B(u.model)}">
            </label>
            <label>API Key\uFF08\u4EC5\u5B58\u672C\u673A\u6D4F\u89C8\u5668\uFF0C\u4E0D\u968F\u5907\u4EFD\u5BFC\u51FA\uFF09
              <input id="aiKey" type="password" placeholder="sk-..." value="${B(u.apiKey)}">
            </label>
          </div>
          <p class="scanHelp">\u5F00\u542F\u4E91\u7AEF\u6A21\u5F0F\u540E\uFF0C\u62CD\u7167\u8BC6\u522B\u65F6\u4F1A\u5C06\u538B\u7F29\u526F\u672C\u53D1\u9001\u81F3\u4E0A\u8FF0\u63A5\u53E3\u4EE5\u8BC6\u522B\u54C1\u724C\u578B\u53F7\u548C\u5F00\u5C01\u5468\u671F\uFF1B\u672C\u5730\u62A0\u56FE\u4ECD\u5728\u672C\u673A\u5B8C\u6210\u3002</p>
        </div>
        <button type="button" class="soft slim" id="saveAiConfig">\u4FDD\u5B58\u8BC6\u522B\u8BBE\u7F6E</button>
      </section>

      <section class="settingGroup">
        <h3>\u672C\u5730\u5B58\u50A8\u4E0E 3D \u670D\u52A1</h3>
        <div id="storageInfo" class="scanHelp">\u6B63\u5728\u7EDF\u8BA1\u672C\u5730\u5B58\u50A8\u5360\u7528\u2026</div>
        <div id="serviceInfo" class="scanHelp">\u6B63\u5728\u68C0\u6D4B\u672C\u5730 3D \u670D\u52A1\u2026</div>
        <div class="row wrapRow">
          <button type="button" class="soft" id="clearMeshes">\u6E05\u7406\u5168\u90E8 3D \u7F13\u5B58</button>
          <button type="button" class="soft danger" id="stopLocal3d" hidden>\u5173\u95ED\u672C\u5730 3D \u670D\u52A1</button>
        </div>
      </section>
    </div>`);let g=()=>{let D=t(),N=e.querySelector("#catList");N&&(N.innerHTML=D.categories.map(k=>`<span class="tag">${B(k)}${k!=="\u5176\u4ED6"?`<button type="button" class="tagDel" data-del-cat="${B(k)}" aria-label="\u5220\u9664\u5206\u7C7B ${B(k)}">\xD7</button>`:""}</span>`).join(""),N.querySelectorAll("[data-del-cat]").forEach(k=>{k.onclick=async()=>{let H=k.dataset.delCat;await o(q=>{let W=q.categories.filter(le=>le!==H);return W.length||W.push(...Yt),{...q,categories:W,items:q.items.map(le=>le.cat===H?{...le,cat:"\u5176\u4ED6"}:le)}},`\u5DF2\u5220\u9664\u5206\u7C7B\u300C${H}\u300D`,{keepModal:!0}),g()}}))};g(),e.querySelector("#addCatBtn").onclick=async()=>{let D=e.querySelector("#newCatInput"),N=D.value.trim();if(N){if(t().categories.includes(N)){s("\u8BE5\u5206\u7C7B\u5DF2\u5B58\u5728");return}await o(k=>({...k,categories:[...new Set([...k.categories,N])]}),`\u5DF2\u6DFB\u52A0\u5206\u7C7B\u300C${N}\u300D`,{keepModal:!0}),D.value="",g()}},e.querySelector("#saveDueDays").onclick=async()=>{let D=Math.min(365,Math.max(1,Math.round(Number(e.querySelector("#dueDays").value)||30))),N=e.querySelector("#reminderTime").value||"09:00";await o(k=>({...k,dueThreshold:D,reminderTime:N}),`\u5230\u671F\u63D0\u524D ${D} \u5929\uFF0C${N} \u63D0\u9192`,{keepModal:!0}),w()};let m=e.querySelector("#toggleNotify");m&&(m.onchange=async()=>{let D=m.checked;if(D&&await _h()!=="granted"){m.checked=!1,s("\u672A\u83B7\u5F97\u901A\u77E5\u6743\u9650");return}await o(N=>({...N,notificationsEnabled:D}),D?"\u5DF2\u5F00\u542F\u63D0\u9192\u901A\u77E5":"\u5DF2\u5173\u95ED\u63D0\u9192\u901A\u77E5",{keepModal:!0}),w()});let x=e.querySelector("#scheduleList");function w(){if(!x)return;let D=t(),N=bh();e.querySelector("#notifyStatus").textContent=Ls()?N==="denied"?"\u901A\u77E5\u6743\u9650\u5DF2\u5173\u95ED\uFF0C\u8BF7\u5728\u7CFB\u7EDF\u6216\u7AD9\u70B9\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u901A\u77E5\u3002":D.notificationsEnabled?N==="native"?"\u5DF2\u5F00\u542F\u672C\u5730\u901A\u77E5\uFF0C\u8BF7\u5728\u63D0\u9192\u7BA1\u7406\u4E2D\u5FC3\u6838\u5BF9\u63D0\u4EA4\u7ED3\u679C\u3002":N==="granted"?"\u684C\u9762\u63D0\u9192\u5DF2\u5F00\u542F\uFF0C\u8BF7\u4FDD\u6301\u9875\u9762\u8FD0\u884C\u3002":"\u5C1A\u672A\u83B7\u5F97\u6D4F\u89C8\u5668\u901A\u77E5\u6743\u9650\u3002":"\u901A\u77E5\u672A\u5F00\u542F\uFF0C\u4ECD\u53EF\u67E5\u770B\u63D0\u9192\u8BA1\u5212\u3002":l?"\u76F4\u63A5\u6253\u5F00\u6587\u4EF6\u65E0\u6CD5\u53D1\u9001\u901A\u77E5\uFF0C\u8BF7\u901A\u8FC7\u300C\u542F\u52A8mythings.cmd\u300D\u8FD0\u884C\u3002":"\u5F53\u524D\u8BBE\u5907\u6216\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u7CFB\u7EDF\u901A\u77E5\u3002";let k=Ja(D),H=k.filter(le=>le.scheduleState==="scheduled"),q=k.filter(le=>le.scheduleState==="deferred"),W=`<p style="margin-bottom:6px">\u5171 ${k.length} \u6761\u63D0\u9192 \xB7 \u8BA1\u5212\u63D0\u9192 <b>${H.length}</b> \u6761${q.length?` \xB7 \u8D85\u7CFB\u7EDF 60 \u6761\u4E0A\u9650\u987A\u5EF6 <b>${q.length}</b> \u6761`:""}</p>`;x.innerHTML=k.length?W+k.slice(0,10).map(le=>{let we=le.scheduleState==="scheduled"?"\u8BA1\u5212\u63D0\u9192":le.scheduleState==="deferred"?"\u23F3 \u987A\u5EF6":"\u5DF2\u8FC7\u70B9";return`<div class="field" style="padding:6px 0"><span>${B(le.title)} <small>[${we}]</small></span><b>${B(le.at.replace("T"," "))}</b></div>`}).join(""):"\u6682\u65E0\u5F85\u89E6\u53D1\u7684\u63D0\u9192\u8BA1\u5212\u3002"}w();let T=e.querySelector("#installPwaBtn");T&&(T.onclick=async()=>{await Nf()==="accepted"&&(T.hidden=!0,s("\u5DF2\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55"))});let A=e.querySelector("#testNotify");A&&(A.onclick=async()=>{if(await _h()!=="granted"){s("\u8BF7\u5148\u5141\u8BB8\u901A\u77E5\u6743\u9650");return}s(await Gl()?"\u5DF2\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5":"\u6D4B\u8BD5\u901A\u77E5\u53D1\u9001\u5931\u8D25")}),e.querySelector("#exportBackup").onclick=async()=>{let D=e.querySelector("#exportBackup");D.disabled=!0,D.textContent="\u6253\u5305\u4E2D\u2026";try{let N=e.querySelector("#includeMeshes").checked,k=await $s(t(),{includeMeshes:N}),H=new Blob([JSON.stringify(k)],{type:"application/json"});Gi(H,Xa()),s("\u5907\u4EFD\u6587\u4EF6\u5DF2\u5BFC\u51FA")}catch(N){s("\u5BFC\u51FA\u5931\u8D25\uFF1A"+N.message)}finally{D.disabled=!1,D.textContent="\u5BFC\u51FA\u5907\u4EFD (.json)"}};let _=D=>{let N=document.createElement("input");N.type="file",N.accept=".json,application/json",N.onchange=async()=>{if(N.files?.length)try{let k=await N.files[0].text(),H=wf(k);YS(H,D,n)}catch(k){s("\u5907\u4EFD\u6821\u9A8C\u5931\u8D25\uFF1A"+k.message)}},N.click()};e.querySelector("#importMerge").onclick=()=>_("merge"),e.querySelector("#importReplace").onclick=()=>_("replace"),mf().then(D=>{let N=e.querySelector("#rollbackRow"),k=e.querySelector("#rollbackBtn");if(!D||!N||!k)return;let H=new Date(D.savedAt).toLocaleString("zh-CN");k.textContent=`\u21A9 \u56DE\u6EDA\u81F3\u8986\u76D6\u524D\u81EA\u52A8\u5907\u4EFD\uFF08${H} \xB7 ${D.itemCount} \u4EF6\u7269\u54C1\uFF09`,N.hidden=!1,k.onclick=async()=>{k.disabled=!0;try{let q=await gf();r(q,"\u5DF2\u56DE\u6EDA\u81F3\u8986\u76D6\u524D\u7684\u81EA\u52A8\u5907\u4EFD")}catch(q){s("\u56DE\u6EDA\u5931\u8D25\uFF1A"+q.message),k.disabled=!1}}}).catch(()=>{}),e.querySelector("#exportIcs").onclick=()=>{let D=qa(t());Gi(new Blob([D],{type:"text/calendar;charset=utf-8"}),`mythings-reminders-${nt()}.ics`),s("\u65E5\u5386\u6587\u4EF6\u5DF2\u5BFC\u51FA")},e.querySelector("#saveAppearance").onclick=async()=>{let D=e.querySelector("#themeSelect").value,N=e.querySelector("#albumCoverSelect").value,k=e.querySelector("#albumTitleInput").value.trim()||"\u6211\u7684\u6536\u85CF",H=e.querySelector("#albumSubInput").value.trim()||"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361";await o(q=>({...q,theme:D,album:{title:k,subtitle:H,cover:N}}),"\u5916\u89C2\u4E0E\u6536\u85CF\u518C\u5C01\u9762\u5DF2\u66F4\u65B0",{keepModal:!0})};let S=e.querySelector("#syncModeSelect"),M=e.querySelector("#webdavFields"),v=e.querySelector("#tokenField");S.onchange=()=>{M.hidden=S.value!=="webdav",v.hidden=S.value==="webdav"};let b=()=>({mode:S.value,url:e.querySelector("#syncUrl").value.trim(),username:e.querySelector("#syncUser").value.trim(),password:e.querySelector("#syncPass").value,token:e.querySelector("#syncToken").value.trim(),includeMeshes:e.querySelector("#syncIncludeMeshes").checked,lastSyncAt:t().syncConfig?.lastSyncAt||""});e.querySelector("#saveSyncConfig").onclick=async()=>{let D=b();await o(N=>({...N,syncConfig:D}),"\u540C\u6B65\u914D\u7F6E\u5DF2\u4FDD\u5B58",{keepModal:!0})},e.querySelector("#runSyncNow").onclick=async()=>{let D=e.querySelector("#runSyncNow"),N=b();D.disabled=!0,D.textContent="\u540C\u6B65\u4E2D\u2026";try{let k=await Sf(t(),N,{includeMeshes:N.includeMeshes}),H=k.stats,q=H.conflicts?`\uFF08\u68C0\u6D4B\u5230 ${H.conflicts} \u5904\u5E76\u53D1\u7F16\u8F91\u5DF2\u6309\u6700\u65B0\u65F6\u95F4\u81EA\u52A8\u5408\u5E76\uFF09`:"";r(k.state,k.createdRemote?"\u9996\u6B21\u540C\u6B65\u5B8C\u6210\uFF0C\u5DF2\u4E0A\u4F20\u672C\u673A\u5FEB\u7167":`\u540C\u6B65\u5B8C\u6210\uFF1A\u7269\u54C1 +${H.addedItems}/\u66F4\u65B0${H.updatedItems}/\u5220${H.deletedItems} \xB7 \u7A7A\u95F4\u66F4\u65B0${H.updatedSpaces}${q}`)}catch(k){s("\u540C\u6B65\u5931\u8D25\uFF1A"+k.message),D.disabled=!1,D.textContent="\u{1F504} \u7ACB\u5373\u53CC\u5411\u540C\u6B65"}};let E=()=>{let D=t().family||{name:"\u6211\u7684\u5BB6",activeMember:"\u6211",members:["\u6211","\u5BB6\u4EBA"]},N=e.querySelector("#memberList"),k=e.querySelector("#activeMemberSelect");N&&(N.innerHTML=D.members.map(H=>`<span class="tag">${B(H)}${D.members.length>1?`<button type="button" class="tagDel" data-del-member="${B(H)}" aria-label="\u79FB\u9664\u6210\u5458 ${B(H)}">\xD7</button>`:""}</span>`).join(""),N.querySelectorAll("[data-del-member]").forEach(H=>{H.onclick=async()=>{let q=H.dataset.delMember;await o(W=>{let le=W.family.members.filter(we=>we!==q);return{...W,family:{...W.family,members:le.length?le:["\u6211"],activeMember:W.family.activeMember===q?le[0]||"\u6211":W.family.activeMember}}},`\u5DF2\u79FB\u9664\u6210\u5458\u300C${q}\u300D`,{keepModal:!0}),E()}})),k&&(k.innerHTML=D.members.map(H=>`<option value="${B(H)}" ${D.activeMember===H?"selected":""}>${B(H)}</option>`).join(""))};E(),e.querySelector("#defaultShared").onchange=D=>{let N=D.target.checked;o(k=>({...k,defaultShared:N}),"\u5DF2\u66F4\u65B0\u65B0\u7269\u54C1\u5171\u4EAB\u8303\u56F4",{keepModal:!0})},e.querySelector("#familyNameInput").onchange=async D=>{let N=D.target.value.trim()||"\u6211\u7684\u5BB6";await o(k=>({...k,family:{...k.family,name:N}}),"\u5BB6\u5EAD\u540D\u79F0\u5DF2\u66F4\u65B0",{keepModal:!0})},e.querySelector("#activeMemberSelect").onchange=async D=>{let N=D.target.value;await o(k=>({...k,family:{...k.family,activeMember:N}}),"",{keepModal:!0})},e.querySelector("#addMemberBtn").onclick=async()=>{let D=e.querySelector("#newMemberInput"),N=D.value.trim();N&&(await o(k=>({...k,family:{...k.family,members:[...new Set([...k.family.members,N])]}}),`\u5DF2\u6DFB\u52A0\u6210\u5458\u300C${N}\u300D`,{keepModal:!0}),D.value="",E())},e.querySelector("#exportFamilyShare").onclick=()=>{XS(n)},e.querySelector("#importFamilyShare").onclick=()=>{let D=document.createElement("input");D.type="file",D.accept=".json,application/json",D.onchange=async()=>{if(D.files?.length)try{let N=await D.files[0].text(),k=await Ig(t(),N);r(k.state,`\u5DF2\u5408\u5E76\u6765\u81EA\u300C${k.stats.sharedBy}\u300D\u7684\u5171\u4EAB\uFF1A\u65B0\u589E ${k.stats.added} \u4EF6\u3001\u66F4\u65B0 ${k.stats.updated} \u4EF6`)}catch(N){s("\u5BB6\u5EAD\u5171\u4EAB\u5305\u5BFC\u5165\u5931\u8D25\uFF1A"+N.message)}},D.click()},e.querySelectorAll("[data-privacy-mode]").forEach(D=>{D.onclick=async()=>{let N=D.dataset.privacyMode==="cloud"?"cloud":"local";if(e.querySelectorAll("[data-privacy-mode]").forEach(k=>k.classList.toggle("on",k.dataset.privacyMode===N)),await o(k=>({...k,privacyMode:N,aiConfig:N==="local"?{...k.aiConfig||$i,mode:"local"}:k.aiConfig}),N==="local"?"\u5DF2\u5F00\u542F\u7EAF\u672C\u5730\u9690\u79C1\u6A21\u5F0F\uFF08\u7167\u7247\u7EDD\u4E0D\u4E0A\u4F20\u4E91\u7AEF\uFF09":"\u5DF2\u542F\u7528\u8FDB\u9636\u4E91\u7AEF\u6269\u5C55\uFF08\u53EF\u5728\u4E0B\u65B9\u6309\u9700\u914D\u7F6E\uFF09",{keepModal:!0}),N==="local"){let k=e.querySelector("#aiModeSelect"),H=e.querySelector("#cloudAiFields");k&&(k.value="local"),H&&(H.hidden=!0)}}});let R=e.querySelector("#aiModeSelect"),L=e.querySelector("#cloudAiFields");R.onchange=()=>{L.hidden=R.value!=="cloud"},e.querySelector("#saveAiConfig").onclick=async()=>{let D=R.value==="cloud"?"cloud":"local",N=e.querySelector("#aiEndpoint").value.trim()||$i.endpoint,k=e.querySelector("#aiModel").value.trim()||$i.model,H=e.querySelector("#aiKey").value.trim();if(D==="cloud"&&!H){s("\u4E91\u7AEF\u6A21\u5F0F\u9700\u8981\u586B\u5199 API Key");return}await o(q=>({...q,privacyMode:D==="cloud"?"cloud":q.privacyMode,aiConfig:{mode:D,endpoint:N,model:k,apiKey:H}}),D==="cloud"?"\u5DF2\u5207\u6362\u81F3\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\u6A21\u5F0F":"\u5DF2\u5207\u6362\u81F3\u672C\u5730\u79BB\u7EBF\u8BC6\u522B\u6A21\u5F0F",{keepModal:!0})};let z=()=>{$a().then(D=>{let N=e.querySelector("#storageInfo");N&&(N.textContent=`\u5171 ${t().items.length} \u4EF6\u7269\u54C1 \xB7 \u56FE\u7247\u7F13\u5B58 ${D.photoCount} \u4EFD (${su(D.photoBytes)}) \xB7 3D \u6A21\u578B ${D.meshCount} \u4E2A (${su(D.meshBytes)})`);let k=xr(t(),D),H=e.querySelector("#achieveSummary"),q=e.querySelector("#achieveGrid");H&&(H.textContent=`\u5DF2\u89E3\u9501 ${k.unlockedCount} / ${k.totalCount}`),q&&(q.innerHTML=k.list.map(W=>`<div class="achieveCard ${W.unlocked?"unlocked":"locked"}">
                <span class="achieveIcon">${W.icon}</span>
                <div><b>${B(W.title)}</b><small>${B(W.desc)} \xB7 ${B(W.progress)}</small></div>
              </div>`).join(""))}).catch(()=>{})};z(),e.querySelector("#clearMeshes").onclick=async()=>{let D=await ff();s(D?`\u5DF2\u6E05\u7406 ${D} \u4E2A 3D \u6A21\u578B\u7F13\u5B58`:"\u5F53\u524D\u6CA1\u6709 3D \u6A21\u578B\u7F13\u5B58"),z()},au().then(D=>{let N=e.querySelector("#serviceInfo"),k=e.querySelector("#stopLocal3d");N&&(D.ok?(N.textContent=`\u672C\u5730 3D \u670D\u52A1\u8FD0\u884C\u4E2D\uFF08PID ${D.pid}\uFF0C\u72B6\u6001\uFF1A${D.busy?"\u5EFA\u6A21\u4E2D":"\u7A7A\u95F2"}\uFF09`,k.hidden=!1,k.onclick=async()=>{try{await xf(),N.textContent="\u672C\u5730 3D \u670D\u52A1\u5DF2\u5B89\u5168\u5173\u95ED",k.hidden=!0,s("\u672C\u5730 3D \u670D\u52A1\u5DF2\u5173\u95ED")}catch{s("\u5173\u95ED\u670D\u52A1\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6743\u9650\u6216\u4F7F\u7528\u505C\u6B62\u811A\u672C")}}):N.textContent="\u672C\u5730 3D \u670D\u52A1\u672A\u542F\u52A8\uFF08\u53CC\u51FB\u300C\u542F\u52A8mythings.cmd\u300D\u5373\u53EF\u542F\u7528\uFF09")})}var Ea=new Uint8Array(512),Th=new Uint8Array(256);{let n=1;for(let e=0;e<255;e++)Ea[e]=n,Th[n]=e,n<<=1,n&256&&(n^=285);for(let e=255;e<512;e++)Ea[e]=Ea[e-255]}function zg(n,e){return n===0||e===0?0:Ea[Th[n]+Th[e]]}function jS(n){let e=[1];for(let t=0;t<n;t++){let i=new Array(e.length+1).fill(0),s=Ea[t];for(let r=0;r<e.length;r++)i[r]^=e[r],i[r+1]^=zg(e[r],s);e=i}return e}function ZS(n,e){let t=jS(e),i=new Uint8Array(n.length+e);i.set(n,0);for(let s=0;s<n.length;s++){let r=i[s];if(r!==0)for(let o=1;o<t.length;o++)i[s+o]^=zg(t[o],r)}return i.slice(n.length)}var wh=[null,{size:21,totalData:16,blocks:1,ecPerBlock:10,align:[]},{size:25,totalData:28,blocks:1,ecPerBlock:16,align:[6,18]},{size:29,totalData:44,blocks:1,ecPerBlock:26,align:[6,22]},{size:33,totalData:64,blocks:2,ecPerBlock:18,align:[6,26]},{size:37,totalData:86,blocks:2,ecPerBlock:24,align:[6,30]},{size:41,totalData:108,blocks:4,ecPerBlock:16,align:[6,34]}],KS=[21522,20773,24188,23371,17913,16590,20375,19104];function JS(n){let e=new TextEncoder().encode(String(n)),t=0;for(let S=1;S<wh.length;S++)if(e.length+2<=wh[S].totalData){t=S;break}if(!t)throw Error("\u4E8C\u7EF4\u7801\u5185\u5BB9\u8FC7\u957F\uFF08\u4E0A\u9650 106 \u5B57\u8282\uFF09");let i=wh[t],s=[],r=(S,M)=>{for(let v=M-1;v>=0;v--)s.push(S>>>v&1)};r(4,4),r(e.length,8);for(let S of e)r(S,8);let o=i.totalData*8;for(r(0,Math.min(4,o-s.length));s.length%8!==0;)s.push(0);let a=[236,17],l=0;for(;s.length<o;)r(a[l++%2],8);let c=new Uint8Array(i.totalData);for(let S=0;S<i.totalData;S++){let M=0;for(let v=0;v<8;v++)M=M<<1|s[S*8+v];c[S]=M}let u=i.totalData/i.blocks,d=[],h=[];for(let S=0;S<i.blocks;S++){let M=c.slice(S*u,(S+1)*u);d.push(M),h.push(ZS(M,i.ecPerBlock))}let f=[];for(let S=0;S<u;S++)for(let M=0;M<i.blocks;M++)f.push(d[M][S]);for(let S=0;S<i.ecPerBlock;S++)for(let M=0;M<i.blocks;M++)f.push(h[M][S]);let p=i.size,y=Array.from({length:p},()=>new Uint8Array(p)),g=Array.from({length:p},()=>new Uint8Array(p)),m=(S,M,v)=>{S<0||M<0||S>=p||M>=p||(y[S][M]=v?1:0,g[S][M]=1)},x=(S,M)=>{for(let v=-1;v<=7;v++)for(let b=-1;b<=7;b++){let E=S+v,R=M+b;if(E<0||R<0||E>=p||R>=p)continue;let z=v>=0&&v<=6&&b>=0&&b<=6&&(v===0||v===6||b===0||b===6||v>=2&&v<=4&&b>=2&&b<=4);m(E,R,z)}};x(0,0),x(0,p-7),x(p-7,0);for(let S=8;S<p-8;S++)m(6,S,S%2===0),m(S,6,S%2===0);for(let S of i.align)for(let M of i.align)if(!g[S][M])for(let v=-2;v<=2;v++)for(let b=-2;b<=2;b++){let E=Math.max(Math.abs(v),Math.abs(b))!==1;m(S+v,M+b,E)}for(let S=0;S<=8;S++)S!==6&&(m(8,S,!1),m(S,8,!1));for(let S=0;S<8;S++)m(8,p-1-S,!1),m(p-1-S,8,!1);m(p-8,8,!0);let w=0,T=f.length*8;for(let S=p-1;S>=1;S-=2){S===6&&(S=5);let M=(p-1-S&2)===0;for(let v=0;v<p;v++){let b=M?p-1-v:v;for(let E=0;E<2;E++){let R=S-E;if(g[b][R])continue;let L=!1;w<T&&(L=(f[w>>>3]>>>7-(w&7)&1)===1,w++),y[b][R]=L?1:0}}}let A=0;for(let S=0;S<p;S++)for(let M=0;M<p;M++)!g[S][M]&&(S+M)%2===0&&(y[S][M]^=1);let _=KS[A];for(let S=0;S<=5;S++)m(8,S,(_>>>14-S&1)===1);m(8,7,(_>>>8&1)===1),m(8,8,(_>>>7&1)===1),m(7,8,(_>>>6&1)===1);for(let S=9;S<15;S++)m(14-S,8,(_>>>14-S&1)===1);for(let S=0;S<8;S++)m(8,p-1-S,(_>>>S&1)===1);for(let S=0;S<7;S++)m(p-1-S,8,(_>>>14-S&1)===1);return{size:p,version:t,matrix:y}}function Hg(n){return`mythings:space:${n}`}function QS(n){let e=String(n||"").trim();if(!e)return"";let t=e.match(/^mythings:space:([A-Za-z0-9_-]+)$/i);if(t)return t[1];try{let s=new URL(e).searchParams.get("space");if(s)return s}catch{}return e}function $g(n,e,{cellSize:t=10,quiet:i=4,fg:s="#1e1c33",bg:r="#ffffff"}={}){let{size:o,matrix:a}=JS(e),l=(o+i*2)*t;n.width=l,n.height=l;let c=n.getContext("2d");c.fillStyle=r,c.fillRect(0,0,l,l),c.fillStyle=s;for(let u=0;u<o;u++)for(let d=0;d<o;d++)a[u][d]&&c.fillRect((d+i)*t,(u+i)*t,t,t);return n}async function eM(n,{pathLabel:e,itemCount:t,boxNumber:i}){let o=document.createElement("canvas");o.width=640,o.height=860;let a=o.getContext("2d");a.fillStyle="#ffffff",a.fillRect(0,0,640,860),a.strokeStyle="#d3d5e5",a.lineWidth=4,a.beginPath(),a.roundRect(24,24,592,812,34),a.stroke(),a.fillStyle="#7052ea",a.beginPath(),a.roundRect(48,48,544,86,20),a.fill(),a.fillStyle="#ffffff",a.font="700 34px Arial, sans-serif",a.textAlign="center",a.fillText("\u2726  MYTHINGS  \u2726",640/2,103);let l=document.createElement("canvas");$g(l,Hg(n.id),{cellSize:11,quiet:4});let c=390;return a.drawImage(l,(640-c)/2,168,c,c),a.fillStyle="#1f1e33",a.font='700 38px "Microsoft YaHei", system-ui, sans-serif',a.fillText(`${n.icon||"\u{1F4E6}"} ${n.name}`.slice(0,16),640/2,624),a.fillStyle="#62647c",a.font='500 24px "Microsoft YaHei", system-ui, sans-serif',a.fillText(String(e||n.name).slice(0,26),640/2,672),a.fillStyle="#7052ea",a.font="700 28px monospace",a.fillText(`BOX #${String(i).padStart(4,"0")}`,640/2,728),a.fillStyle="#7a7c94",a.font='500 22px "Microsoft YaHei", system-ui, sans-serif',a.fillText(`\u5171 ${t} \u4EF6\u7269\u54C1 \xB7 \u626B\u7801\u5728 mythings \u5E94\u7528\u5185\u67E5\u770B\u660E\u7EC6`,640/2,778),new Promise((u,d)=>{o.toBlob(h=>h?u(h):d(Error("\u8D34\u7EB8\u751F\u6210\u5931\u8D25")),"image/png")})}function Vg(n,{pathLabel:e,itemCount:t,boxNumber:i,modal:s,openModal:r,toast:o}){let a=Hg(n.id);r("\u{1F3F7}\uFE0F \u6536\u7EB3\u7BB1\u4E8C\u7EF4\u7801\u8D34\u7EB8",`<div class="qrStickerModal">
      <div class="qrStickerCard">
        <div class="qrHeader">\u2726 MYTHINGS \u2726</div>
        <canvas id="spaceQrCanvas" class="qrCanvas"></canvas>
        <h3>${B(n.icon||"\u{1F4E6}")} ${B(n.name)}</h3>
        <div class="qrPath">${B(e)}</div>
        <div class="qrCodeNum">BOX #${String(i).padStart(4,"0")} \xB7 \u5171 ${t} \u4EF6\u7269\u54C1</div>
        <p class="scanHelp" style="margin:6px 0 0">\u4E8C\u7EF4\u7801\u4EC5\u5305\u542B\u7A7A\u95F4\u6807\u8BC6\uFF08<code>${B(a)}</code>\uFF09\uFF0C\u4E0D\u5305\u542B\u4EFB\u4F55\u7269\u54C1\u9690\u79C1\u660E\u7EC6\u3002</p>
      </div>
      <div class="row wrapRow" style="margin-top:14px">
        <button type="button" class="primary" id="downloadSticker" style="flex:1">\u4E0B\u8F7D\u53EF\u6253\u5370\u8D34\u7EB8 PNG</button>
        <button type="button" class="soft" id="printSticker">\u6253\u5370\u6807\u7B7E</button>
      </div>
    </div>`),$g(s.querySelector("#spaceQrCanvas"),a,{cellSize:7,quiet:4}),s.querySelector("#downloadSticker").onclick=async()=>{try{let l=await eM(n,{pathLabel:e,itemCount:t,boxNumber:i}),c=document.createElement("a");c.href=URL.createObjectURL(l),c.download=`${vr(n.name,"box")}-qr-sticker.png`,c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),3e4),o("\u6536\u7EB3\u7BB1\u4E8C\u7EF4\u7801\u8D34\u7EB8\u5DF2\u4E0B\u8F7D")}catch(l){o("\u8D34\u7EB8\u5BFC\u51FA\u5931\u8D25\uFF1A"+l.message)}},s.querySelector("#printSticker").onclick=()=>window.print()}function Gg({modal:n,openModal:e,spaces:t,onFoundSpace:i,toast:s}){let r=typeof window<"u"&&"BarcodeDetector"in window;e("\u{1F4F7} \u626B\u7801\u627E\u7BB1",`<div class="settings">
      <p class="scanHelp">\u4E0A\u4F20\u6216\u62CD\u6444\u6536\u7EB3\u7BB1\u4E0A\u7684 mythings \u4E8C\u7EF4\u7801\u8D34\u7EB8\uFF0C\u6216\u76F4\u63A5\u8F93\u5165\u7A7A\u95F4\u7F16\u53F7/\u540D\u79F0\u5FEB\u901F\u6253\u5F00\u8BE5\u6536\u7EB3\u7BB1\u5185\u7684\u5168\u90E8\u7269\u54C1\u3002</p>
      <div class="row wrapRow">
        <button type="button" class="primary" id="scanQrImageBtn" style="flex:1">\u{1F4F7} \u62CD\u7167 / \u4E0A\u4F20\u4E8C\u7EF4\u7801\u8BC6\u522B</button>
      </div>
      <form id="manualBoxForm">
        <label>\u6216\u624B\u52A8\u8F93\u5165\u4E8C\u7EF4\u7801\u5185\u5BB9 / \u7A7A\u95F4\u540D\u79F0
          <input name="code" placeholder="\u4F8B\u5982 mythings:space:sp-medbox \u6216 \u836F\u7BB1">
        </label>
        <button type="submit" class="soft wide">\u6253\u5F00\u5BF9\u5E94\u6536\u7EB3\u7BB1</button>
      </form>
      <p class="scanHelp">${r?"\u5F53\u524D\u6D4F\u89C8\u5668\u652F\u6301\u539F\u751F BarcodeDetector \u79BB\u7EBF\u626B\u7801\u3002":"\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u539F\u751F BarcodeDetector\uFF0C\u53EF\u76F4\u63A5\u5728\u4E0A\u65B9\u8F93\u5165\u7A7A\u95F4\u7F16\u53F7\u6216\u540D\u79F0\u67E5\u627E\u3002"}</p>
    </div>`);let o=a=>{let l=QS(a),c=t.find(u=>u.id===l)||t.find(u=>u.name===l||u.name.includes(l));if(!c){s(`\u672A\u627E\u5230\u5339\u914D\u7684\u7A7A\u95F4\uFF1A${l}`);return}n.close(),i(c.id),s(`\u5DF2\u6253\u5F00\u6536\u7EB3\u7A7A\u95F4\u300C${c.name}\u300D`)};n.querySelector("#manualBoxForm").onsubmit=a=>{a.preventDefault();let l=a.target.code.value.trim();l&&o(l)},n.querySelector("#scanQrImageBtn").onclick=()=>{let a=document.createElement("input");a.type="file",a.accept="image/*",a.onchange=async()=>{if(a.files?.length){if(!r){s("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u56FE\u7247\u4E8C\u7EF4\u7801\u89E3\u7801\uFF0C\u8BF7\u624B\u52A8\u8F93\u5165\u7A7A\u95F4\u540D\u79F0\u6216\u7F16\u53F7");return}try{let l=new window.BarcodeDetector({formats:["qr_code"]}),c=await createImageBitmap(a.files[0]),u=await l.detect(c);if(c.close(),!u.length){s("\u672A\u5728\u56FE\u7247\u4E2D\u8BC6\u522B\u5230\u4E8C\u7EF4\u7801\uFF0C\u8BF7\u62CD\u6E05\u540E\u91CD\u8BD5");return}o(u[0].rawValue)}catch{s("\u4E8C\u7EF4\u7801\u8BC6\u522B\u5931\u8D25\uFF0C\u8BF7\u5C1D\u8BD5\u624B\u52A8\u8F93\u5165")}}},a.click()}}var ql={warm:{label:"\u6696\u6728\u65E5\u5149",bg:15920614,floor:14468260,wall:16249836,rug:15327992,shelf:16775923,shelfTrim:12754548,ambient:16774891,keyLight:16773855},cyber:{label:"\u8D5B\u535A\u6697\u591C",bg:987163,floor:1711150,wall:1382184,rug:2498887,shelf:2303292,shelfTrim:8085247,ambient:10063103,keyLight:13624575},minimal:{label:"\u6781\u7B80\u753B\u5ECA",bg:15988218,floor:15132912,wall:16777215,rug:15659256,shelf:16777215,shelfTrim:12107220,ambient:16777215,keyLight:16317439}},Wg=[14411509,15067632,13624051,14673902,14214383,15265267];function tM(n){let e=n.spaces||[],t=n.items||[],i=e.filter(h=>!h.parentId),s=[],r=new Set;for(let h of i){let f=t.filter(p=>r.has(p.id)?!1:_i(p,e,h.id));f.forEach(p=>r.add(p.id)),s.push({id:h.id,name:h.name,icon:h.icon||"\u{1F3E0}",items:f})}let o=t.filter(h=>!r.has(h.id));(o.length||!s.length)&&s.push({id:"",name:"\u5176\u4ED6\u6536\u85CF",icon:"\u2726",items:o});let a=Math.min(3,Math.max(1,Math.ceil(Math.sqrt(s.length)))),l=Math.ceil(s.length/a),c=4.6,u=4.2;return{zones:s.map((h,f)=>{let p=f%a,y=Math.floor(f/a),g=(p-(a-1)/2)*c,m=(y-(l-1)/2)*u,x=h.items.slice(0,8).map((w,T)=>{let A=T<4?0:1,_=T%4,S=Math.min(4,A===0?h.items.length:h.items.length-4),M=(_-(S-1)/2)*.78;return{item:w,localX:M,localY:A===0?1.02:2.02,localZ:.08}});return{...h,x:g,z:m,colorIndex:f%Wg.length,itemSlots:x}}),floorWidth:Math.max(11,a*c+4.5),floorDepth:Math.max(9.5,l*u+4.5)}}function nM(n,e,t){let i=document.createElement("canvas");i.width=512,i.height=128;let s=i.getContext("2d");s.fillStyle=t?"rgba(26, 27, 46, 0.92)":"rgba(255, 255, 255, 0.94)",s.beginPath(),s.roundRect(12,12,488,104,28),s.fill(),s.strokeStyle=t?"rgba(138, 114, 255, 0.7)":"rgba(112, 82, 234, 0.35)",s.lineWidth=4,s.stroke(),s.fillStyle=t?"#f1f0ff":"#23233a",s.font='700 38px "Microsoft YaHei", system-ui, sans-serif',s.textAlign="center",s.fillText(n.slice(0,14),256,62),s.fillStyle=t?"#b5b2d9":"#6c6e85",s.font='500 24px "Microsoft YaHei", system-ui, sans-serif',s.fillText(e,256,98);let r=new Jo(i);return r.colorSpace=It,r}function iM(n,e,t,i,s){let r=new Ot,[o]=(zi[n.k]||zi[0]).split(" "),a=n.finish==="gold"?2502205:n.finish==="ice"?9813477:n.finish==="rose"?12897755:parseInt(o,16),l=new et(new Cn(.56,.06,.24,3,.02),new Dt({color:3157574,roughness:.4,metalness:.3}));l.position.y=.03,r.add(l);let c=new et(new Cn(.52,.68,.05,3,.02),new Dt({color:a,roughness:.25,metalness:.45}));c.position.y=.39,r.add(c);let u=(h,f=!1)=>{if(!h||s())return;let p=new nr().load(h,g=>{s()&&g.dispose()});p.colorSpace=It,t.push(p);let y=new et(new es(.44,.56),new rn({map:p,transparent:!0}));y.position.set(0,.39,.028),y.castShadow=!0,y.userData={hitType:"item",item:n,zone:e},r.add(y),f&&i.push(y)},d=(n.useCut&&n.hasCut?ei("cut",n.id):"")||ei("thumb",n.id)||ei("photo",n.id);return d?u(d):n.hasPhoto&&(async()=>(n.useCut&&n.hasCut?await Sn("cut",n.id):"")||await Sn("thumb",n.id)||await Sn("photo",n.id))().then(f=>u(f,!0)).catch(()=>{}),r}function sM(n){let t={expired:16726876,expiring:16752430,lent:16765255,lost:16736929}[n];return t?new et(new na(.055,12,12),new rn({color:t})):null}function rM(n,e){n.traverse(t=>{t.geometry?.dispose(),Array.isArray(t.material)?t.material.forEach(i=>{i?.map?.dispose(),i?.dispose()}):t.material&&(t.material.map?.dispose(),t.material.dispose())}),e.forEach(t=>t?.dispose())}function qg(n,e,t={}){let{styleKey:i="warm",onSelectItem:s,onSelectSpace:r,onHoverText:o}=t,a=ql[i]||ql.warm,l=i==="cyber",c=tM(e),u;try{u=new uo({antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(K){throw Error("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 WebGL 3D \u623F\u95F4\u9884\u89C8\uFF1A"+(K?.message||""))}u.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let d=n.getBoundingClientRect(),h=Math.max(300,Math.round(d.width||640)),f=Math.max(360,Math.round(d.height||460));u.setSize(h,f,!1),u.shadowMap.enabled=!0,u.shadowMap.type=Vc,u.domElement.className="roomCanvas",u.domElement.tabIndex=0,u.domElement.setAttribute("aria-label","3D \u865A\u62DF\u6536\u85CF\u623F\u95F4\uFF0C\u53EF\u62D6\u62FD\u65CB\u8F6C\u3001\u6EDA\u8F6E\u7F29\u653E\u3001\u70B9\u51FB\u5C55\u54C1\u6253\u5F00\u95EA\u5361"),n.replaceChildren(u.domElement);let p=new Qi;p.background=new ze(a.bg),p.fog=new Wo(a.bg,18,42);let y=new Is(u),g=new po,m=y.fromScene(g).texture;p.environment=m,p.environmentIntensity=l?.55:.72,y.dispose(),g.dispose();let x=new kt(42,h/f,.1,80),w=new aa(a.ambient,a.floor,l?.8:1.05);p.add(w);let T=new rs(a.keyLight,l?1.25:1.45);T.position.set(7,13,8),T.castShadow=!0,T.shadow.mapSize.set(1024,1024),T.shadow.camera.near=2,T.shadow.camera.far=36;let A=Math.max(c.floorWidth,c.floorDepth)*.7;T.shadow.camera.left=-A,T.shadow.camera.right=A,T.shadow.camera.top=A,T.shadow.camera.bottom=-A,p.add(T);let _=[m],S=[],M=[],v=!1,b=new et(new Cn(c.floorWidth,.28,c.floorDepth,3,.08),new Dt({color:a.floor,roughness:.78,metalness:.04}));b.position.y=-.14,b.receiveShadow=!0,p.add(b);let E=new Dt({color:a.wall,roughness:.9,metalness:.02}),R=new et(new Cn(c.floorWidth,4.4,.2,2,.04),E);R.position.set(0,2.06,-c.floorDepth/2-.05),R.receiveShadow=!0,p.add(R);let L=new et(new Cn(.2,4.4,c.floorDepth,2,.04),E);L.position.set(-c.floorWidth/2-.05,2.06,0),L.receiveShadow=!0,p.add(L);let z=new et(new es(3.2,1.9),new rn({color:l?2897515:16775662}));z.position.set(0,2.55,-c.floorDepth/2+.08),p.add(z);for(let K of c.zones){let pe=new Ot;pe.position.set(K.x,0,K.z);let Fe=l?a.rug:Wg[K.colorIndex],Ze=new et(new Cn(3.75,.04,2.25,3,.015),new Dt({color:Fe,roughness:.92,metalness:.02}));Ze.position.y=.02,Ze.receiveShadow=!0,Ze.userData={hitType:"space",zone:K},pe.add(Ze),S.push(Ze);let P=new Dt({color:a.shelf,roughness:.45,metalness:.08}),C=new Dt({color:a.shelfTrim,roughness:.35,metalness:.25}),Y=new et(new Cn(3.35,.92,1.05,4,.08),P);Y.position.y=.48,Y.castShadow=!0,Y.receiveShadow=!0,Y.userData={hitType:"space",zone:K},pe.add(Y),S.push(Y);for(let me of[-1.58,1.58]){let ae=new et(new Cn(.14,1.15,.92,3,.03),C);ae.position.set(me,1.48,0),ae.castShadow=!0,pe.add(ae)}let te=new et(new Cn(3.32,.1,.96,3,.03),C);te.position.y=1.98,te.castShadow=!0,te.receiveShadow=!0,pe.add(te);let $=nM(`${K.icon} ${K.name}`,`${K.items.length} \u4EF6\u7269\u54C1`,l);_.push($);let O=new et(new es(2.1,.52),new rn({map:$,transparent:!0}));O.position.set(0,2.75,.2),O.userData={hitType:"space",zone:K},pe.add(O),S.push(O);for(let me of K.itemSlots){let ae=me.item,ve;if(ae.hasPhoto)ve=iM(ae,K,_,S,()=>v);else{let be=cg(ae.k??0);be.scale.multiplyScalar(.185),be.position.y=.34,ve=new Ot,ve.add(be)}ve.position.set(me.localX,me.localY,me.localZ),ve.traverse(be=>{be.isMesh&&(be.castShadow=!0,be.userData={hitType:"item",item:ae,zone:K},S.push(be))});let Ce=bi(ae,e.dueThreshold||30),ue=sM(Ce.key);ue&&(ue.position.set(.24,.62,.14),ve.add(ue)),pe.add(ve),M.push({obj:ve,baseY:me.localY,phase:(ae.id||1)*.9})}p.add(pe)}let D=new V(0,1.1,0),N=new V(0,1.1,0),k=.56,H=.52,q=Math.max(10.5,Math.max(c.floorWidth,c.floorDepth)*.95),W=q,le=()=>{D.lerp(N,.12),q+=(W-q)*.14;let K=Math.cos(H);x.position.set(D.x+q*K*Math.sin(k),D.y+q*Math.sin(H),D.z+q*K*Math.cos(k)),x.lookAt(D)},we=new ha,ke=new Qe,J=new Map,ie=null,F=0,j=!1,re=(K,pe)=>{let Fe=u.domElement.getBoundingClientRect();ke.x=(K-Fe.left)/Fe.width*2-1,ke.y=-((pe-Fe.top)/Fe.height)*2+1,we.setFromCamera(ke,x);let Ze=we.intersectObjects(S,!1);return Ze.length?Ze[0].object.userData:null},xe=u.domElement;xe.onpointerdown=K=>{if(xe.setPointerCapture(K.pointerId),J.set(K.pointerId,{x:K.clientX,y:K.clientY}),J.size===1)j=!1,ie={x:K.clientX,y:K.clientY,startX:K.clientX,startY:K.clientY};else if(J.size===2){j=!0;let[pe,Fe]=[...J.values()];F=Math.hypot(Fe.x-pe.x,Fe.y-pe.y)}},xe.onpointermove=K=>{if(J.has(K.pointerId)){if(J.set(K.pointerId,{x:K.clientX,y:K.clientY}),J.size===2){let[Fe,Ze]=[...J.values()],P=Math.hypot(Ze.x-Fe.x,Ze.y-Fe.y);F>0&&P>0&&(W=Math.max(4.5,Math.min(26,W*(F/P)))),F=P;return}ie&&(Math.hypot(K.clientX-ie.startX,K.clientY-ie.startY)>5&&(j=!0),j&&(k-=(K.clientX-ie.x)*.0085,H=Math.max(.18,Math.min(1.28,H+(K.clientY-ie.y)*.0075)),ie.x=K.clientX,ie.y=K.clientY));return}let pe=re(K.clientX,K.clientY);xe.style.cursor=pe?"pointer":"grab",o&&(pe?.hitType==="item"?o(`\u2726 ${pe.item.name} \xB7 ${pe.item.loc}\uFF08\u70B9\u51FB\u6253\u5F00 3D \u95EA\u5361\uFF09`):pe?.hitType==="space"?o(`${pe.zone.icon} ${pe.zone.name} \xB7 ${pe.zone.items.length} \u4EF6\u7269\u54C1\uFF08\u70B9\u51FB\u805A\u7126\u5C55\u67DC\uFF09`):o(""))};let ye=K=>{let pe=!j&&J.size===1;if(J.delete(K.pointerId),J.size<2&&(F=0),J.size===0&&(ie=null),pe){let Fe=re(K.clientX,K.clientY);Fe?.hitType==="item"?s?.(Fe.item):Fe?.hitType==="space"&&(N.set(Fe.zone.x,1.35,Fe.zone.z),W=6.2,r?.(Fe.zone))}};xe.onpointerup=ye,xe.onpointercancel=ye,xe.onwheel=K=>{K.preventDefault(),W=Math.max(4.5,Math.min(26,W*(K.deltaY>0?1.1:.91)))},xe.onkeydown=K=>{K.key==="ArrowLeft"||K.key==="a"||K.key==="A"?(K.preventDefault(),k-=.14):K.key==="ArrowRight"||K.key==="d"||K.key==="D"?(K.preventDefault(),k+=.14):K.key==="ArrowUp"||K.key==="w"||K.key==="W"?(K.preventDefault(),W=Math.max(4.5,W-.6)):K.key==="ArrowDown"||K.key==="s"||K.key==="S"?(K.preventDefault(),W=Math.min(26,W+.6)):K.key==="0"&&(K.preventDefault(),oe())};let oe=()=>{N.set(0,1.1,0),k=.56,H=.52,W=Math.max(10.5,Math.max(c.floorWidth,c.floorDepth)*.95)},Re=K=>{W=Math.max(4.5,Math.min(26,W/K))},U=K=>{let pe=c.zones.find(Fe=>Fe.id===K);pe&&(N.set(pe.x,1.35,pe.z),W=6.2,r?.(pe))},qe=typeof ResizeObserver<"u"?new ResizeObserver(()=>{let K=n.getBoundingClientRect();!K.width||!K.height||(x.aspect=K.width/K.height,x.updateProjectionMatrix(),u.setSize(Math.round(K.width),Math.round(K.height),!1))}):null;qe?.observe(n);let Ne=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,ne=0,fe=new da,He=()=>{if(v)return;let K=fe.getElapsedTime();if(!Ne)for(let pe of M)pe.obj.position.y=pe.baseY+Math.sin(K*1.4+pe.phase)*.028;le(),u.render(p,x),ne=requestAnimationFrame(He)};return He(),{resetView:oe,zoom:Re,focusZone:U,zones:c.zones,destroy(){v=!0,cancelAnimationFrame(ne),qe?.disconnect(),rM(p,_),u.dispose(),xe.remove()}}}var Rn="",kn=!1,hs="tree",Ca="auto",fs=null;function Ah(n){hs=n==="room3d"?"room3d":"tree"}function Eh(){fs&&(fs.destroy(),fs=null)}function Ch(n){Rn=n||"",kn=!1}function Xg(n,e,t=null,i=0){let s=n.filter(o=>(o.parentId||null)===t),r="";for(let o of s){let a=e.filter(c=>_i(c,n,o.id)).length,l=Rn===o.id;r+=`<button type="button" class="spaceNode ${l?"on":""}" data-space="${B(o.id)}" style="--depth:${i}">
      <span class="spaceIcon">${B(o.icon||"\u{1F4E6}")}</span>
      <span class="spaceName">${B(o.name)}</span>
      ${o.hasPhoto?'<span class="spaceTag" title="\u6709\u5B9E\u666F\u56FE">\u{1F4F7}</span>':""}
      <small class="spaceCount">${a}</small>
    </button>`,r+=Xg(n,e,o.id,i+1)}return r}function xo(n,{editSpace:e=null,defaultParentId:t=null}={}){let{modal:i,getState:s,openModal:r,onMutate:o}=n,l=s().spaces||[],c=e?Ua(l,e.id):new Set,u=l.filter(f=>!c.has(f.id)),d=e?e.parentId||"":t||"",h=e?.icon||(d?"\u{1F5C4}\uFE0F":"\u{1F6CF}\uFE0F");r(e?"\u7F16\u8F91\u7A7A\u95F4":"\u65B0\u5EFA\u7A7A\u95F4",`<form id="spaceForm">
      <label>\u7A7A\u95F4\u540D\u79F0<input name="name" required maxlength="30" placeholder="\u4F8B\u5982 \u5367\u5BA4\u3001\u5E8A\u5934\u67DC\u3001\u7B2C\u4E00\u5C42\u62BD\u5C49" value="${B(e?.name||"")}"></label>
      <label>\u4E0A\u7EA7\u7A7A\u95F4
        <select name="parentId">
          <option value="">\u{1F3E0} \u6211\u7684\u5BB6\uFF08\u9876\u5C42\u623F\u95F4\uFF09</option>
          ${u.map(f=>`<option value="${B(f.id)}" ${f.id===d?"selected":""}>${B(wt(l,f.id))}</option>`).join("")}
        </select>
      </label>
      <fieldset>
        <legend>\u7A7A\u95F4\u56FE\u6807</legend>
        <div class="iconPicker">
          ${jh.map(f=>`<label><input type="radio" name="icon" value="${f}" ${h===f?"checked":""}><span>${f}</span></label>`).join("")}
        </div>
      </fieldset>
      <button class="primary wide" type="submit">${e?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u7A7A\u95F4"}</button>
    </form>`),i.querySelector("#spaceForm").onsubmit=async f=>{f.preventDefault();let p=new FormData(f.target),y=String(p.get("name")||"").trim(),g=String(p.get("parentId")||"")||null,m=String(p.get("icon")||"\u{1F4E6}");if(!y)return;let x=new Date().toISOString();if(e)await o(w=>({...w,spaces:w.spaces.map(T=>T.id===e.id?{...T,name:y,parentId:g,icon:m,updatedAt:x}:T)}),"\u7A7A\u95F4\u5DF2\u66F4\u65B0");else{let w=`sp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`;Rn=w,await o(T=>({...T,spaces:[...T.spaces,{id:w,name:y,icon:m,parentId:g,hasPhoto:!1,updatedAt:x,pins:[]}]}),`\u5DF2\u521B\u5EFA\u7A7A\u95F4\u300C${y}\u300D`)}}}function oM(n,e,t,i){let{modal:s,getState:r,openModal:o,onMutate:a}=i,l=r(),c=l.spaces.filter(h=>h.parentId===n.id),u=l.items.filter(h=>_i(h,l.spaces,n.id));o("\u5728\u5B9E\u666F\u56FE\u4E0A\u6DFB\u52A0\u4F4D\u7F6E\u6807\u6CE8",`<form id="pinForm">
      <label>\u6807\u6CE8\u540D\u79F0<input name="label" required maxlength="30" placeholder="\u4F8B\u5982 \u7B2C\u4E00\u5C42\u62BD\u5C49 / \u76F8\u673A"></label>
      <label>\u70B9\u51FB\u540E\u8DF3\u8F6C\u5230\u5B50\u7A7A\u95F4\uFF08\u53EF\u9009\uFF09
        <select name="childSpaceId">
          <option value="">\u4E0D\u5173\u8054\u5B50\u7A7A\u95F4</option>
          ${c.map(h=>`<option value="${B(h.id)}">${B(h.icon)} ${B(h.name)}</option>`).join("")}
        </select>
      </label>
      <label>\u6216\u76F4\u63A5\u6253\u5F00\u7269\u54C1\u95EA\u5361\uFF08\u53EF\u9009\uFF09
        <select name="itemId">
          <option value="0">\u4E0D\u5173\u8054\u5177\u4F53\u7269\u54C1</option>
          ${u.map(h=>`<option value="${h.id}">${B(h.name)} \xB7 ${B(h.loc)}</option>`).join("")}
        </select>
      </label>
      <button class="primary wide" type="submit">\u4FDD\u5B58\u6807\u6CE8\u70B9</button>
    </form>`);let d=s.querySelector("#pinForm");d.childSpaceId.onchange=()=>{if(d.childSpaceId.value&&!d.label.value.trim()){let h=c.find(f=>f.id===d.childSpaceId.value);h&&(d.label.value=h.name)}},d.itemId.onchange=()=>{if(Number(d.itemId.value)&&!d.label.value.trim()){let h=u.find(f=>f.id===Number(d.itemId.value));h&&(d.label.value=h.name)}},d.onsubmit=async h=>{h.preventDefault();let f=d.label.value.trim();if(!f)return;let p=d.childSpaceId.value||"",y=Number(d.itemId.value)||0,g={id:`pin-${Date.now().toString(36)}`,x:Number(e.toFixed(4)),y:Number(t.toFixed(4)),label:f,childSpaceId:p,itemUid:u.find(x=>x.id===y)?.uid||"",itemId:y},m=new Date().toISOString();await a(x=>({...x,spaces:x.spaces.map(w=>w.id===n.id?{...w,updatedAt:m,pins:[...w.pins||[],g]}:w)}),"\u5DF2\u6DFB\u52A0\u5B9E\u666F\u6807\u6CE8\u70B9")}}function Bi(n,e){Eh();let{getState:t,cardHtml:i,bindAllCards:s,onAddItemInSpace:r,onOpenItem:o,onMutate:a,toast:l}=e,c=t(),u=c.spaces||[],d=`
    <div class="spaceModeBar">
      <div class="viewSwitch" role="group" aria-label="\u7A7A\u95F4\u89C6\u56FE\u6A21\u5F0F">
        <button type="button" class="${hs==="tree"?"on":""}" data-space-mode="tree">\u{1F4CB} \u7A7A\u95F4\u6811\u4E0E\u5B9E\u666F</button>
        <button type="button" class="${hs==="room3d"?"on":""}" data-space-mode="room3d">\u{1F9CA} 3D \u865A\u62DF\u623F\u95F4</button>
      </div>
      <button type="button" class="soft slim" id="scanBoxQrBtn">\u{1F4F7} \u626B\u7801\u627E\u7BB1</button>
      ${hs==="room3d"?`<div class="row wrapRow" style="margin:0">
              <select id="roomStyleSelect" aria-label="\u623F\u95F4\u5149\u7167\u98CE\u683C" style="width:auto;padding:7px 10px;font-size:13px">
                <option value="auto" ${Ca==="auto"?"selected":""}>\u81EA\u52A8\u98CE\u683C</option>
                ${Object.entries(ql).map(([A,_])=>`<option value="${A}" ${Ca===A?"selected":""}>${_.label}</option>`).join("")}
              </select>
              <button type="button" class="soft slim" id="roomZoomOut">\uFF0D</button>
              <button type="button" class="soft slim" id="roomZoomIn">\uFF0B</button>
              <button type="button" class="soft slim" id="roomReset">\u91CD\u7F6E\u4FEF\u77B0</button>
            </div>`:""}
    </div>`,h=()=>{let A=n.querySelector("#scanBoxQrBtn");A&&(A.onclick=()=>Gg({modal:e.modal,openModal:e.openModal,spaces:u,toast:l,onFoundSpace:_=>{Rn=_,hs="tree",Bi(n,e)}}))};if(hs==="room3d"){let A=Ca==="auto"?document.documentElement.dataset.theme==="dark"?"cyber":"warm":Ca;n.innerHTML=`
      ${d}
      <div class="roomShell">
        <div id="roomCanvasHost" class="roomCanvasHost"></div>
        <div id="roomHud" class="roomHud">\u62D6\u52A8\u65CB\u8F6C 3D \u623F\u95F4 \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u51FB\u5C55\u54C1\u6253\u5F00 3D \u95EA\u5361 \xB7 \u70B9\u51FB\u5C55\u67DC\u805A\u7126\u7A7A\u95F4</div>
        <div id="roomFocusBar" class="roomFocusBar" hidden></div>
      </div>
      <div class="subSpaceChips" id="roomJumpBar" style="margin-top:12px"></div>`,n.querySelectorAll("[data-space-mode]").forEach(b=>{b.onclick=()=>{hs=b.dataset.spaceMode,Bi(n,e)}}),n.querySelector("#roomStyleSelect").onchange=b=>{Ca=b.target.value,Bi(n,e)},h();let _=n.querySelector("#roomCanvasHost"),S=n.querySelector("#roomHud"),M=n.querySelector("#roomFocusBar"),v=n.querySelector("#roomJumpBar");try{fs=qg(_,c,{styleKey:A,onHoverText:b=>{S.textContent=b||"\u62D6\u52A8\u65CB\u8F6C 3D \u623F\u95F4 \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u51FB\u5C55\u54C1\u6253\u5F00 3D \u95EA\u5361 \xB7 \u70B9\u51FB\u5C55\u67DC\u805A\u7126\u7A7A\u95F4"},onSelectItem:b=>o(b.id),onSelectSpace:b=>{M.hidden=!1,M.innerHTML=`
            <span><b>${B(b.icon)} ${B(b.name)}</b> \xB7 ${b.items.length} \u4EF6\u7269\u54C1</span>
            <div class="row" style="margin:0">
              ${b.id?`<button type="button" class="soft slim" id="focusEnter2d">\u8FDB\u5165\u5E73\u9762\u7BA1\u7406</button>
                     <button type="button" class="primary slim" id="focusAddItem">+ \u5728\u6B64\u6DFB\u52A0</button>`:""}
            </div>`;let E=M.querySelector("#focusEnter2d");E&&(E.onclick=()=>{Rn=b.id,hs="tree",Bi(n,e)});let R=M.querySelector("#focusAddItem");R&&(R.onclick=()=>r(b.id,wt(u,b.id)))}}),n.querySelector("#roomZoomIn").onclick=()=>fs?.zoom(1.18),n.querySelector("#roomZoomOut").onclick=()=>fs?.zoom(.84),n.querySelector("#roomReset").onclick=()=>{M.hidden=!0,fs?.resetView()},v.innerHTML=fs.zones.map(b=>`<button type="button" class="spaceChip" data-focus-zone="${B(b.id)}"><span>${B(b.icon)}</span><b>${B(b.name)}</b><small>${b.items.length} \u4EF6</small></button>`).join(""),v.querySelectorAll("[data-focus-zone]").forEach(b=>{b.onclick=()=>fs?.focusZone(b.dataset.focusZone)})}catch(b){_.innerHTML=`<p class="hint" style="padding:48px 16px">${B(b?.message||"\u5F53\u524D\u8BBE\u5907\u65E0\u6CD5\u6E32\u67D3 3D \u623F\u95F4\uFF0C\u8BF7\u5207\u6362\u81F3\u300C\u7A7A\u95F4\u6811\u4E0E\u5B9E\u666F\u300D\u89C6\u56FE\u3002")}</p>`}return}Rn&&!u.some(A=>A.id===Rn)&&(Rn="");let f=Rn?u.find(A=>A.id===Rn):null,p=u.filter(A=>(A.parentId||null)===(f?f.id:null)),y=f?c.items.filter(A=>_i(A,u,f.id)):c.items,g=f?`<div class="spaceCrumb">
        <button type="button" data-space="">\u{1F3E0} \u6211\u7684\u5BB6</button>
        ${(()=>{let A=[],_=f,S=new Map(u.map(v=>[v.id,v])),M=new Set;for(;_&&!M.has(_.id);)M.add(_.id),A.unshift(_),_=_.parentId?S.get(_.parentId):null;return A.map((v,b)=>`<span>\u203A</span><button type="button" class="${b===A.length-1?"current":""}" data-space="${B(v.id)}">${B(v.icon)} ${B(v.name)}</button>`).join("")})()}
      </div>`:'<div class="spaceCrumb"><span class="current">\u{1F3E0} \u6211\u7684\u5BB6 \xB7 \u5168\u90E8\u7A7A\u95F4</span></div>',m=f?.hasPhoto?ei("space-photo",f.id):"",x=f?`<div class="spacePhotoCard">
        <div class="row between wrapRow">
          <h3>\u5B9E\u666F\u7167\u7247\u4E0E\u4F4D\u7F6E\u6807\u6CE8</h3>
          <div class="row wrapRow" style="margin:0">
            <button type="button" class="soft slim" id="uploadSpacePhoto">${f.hasPhoto?"\u66F4\u6362\u5B9E\u666F\u56FE":"\u4E0A\u4F20\u5B9E\u666F\u56FE"}</button>
            ${f.hasPhoto?`<button type="button" class="soft slim ${kn?"on":""}" id="togglePinMode">${kn?"\u9000\u51FA\u6807\u6CE8\u6A21\u5F0F":"\u70B9\u51FB\u56FE\u7247\u6807\u6CE8"}</button>
                  <button type="button" class="soft slim danger" id="removeSpacePhoto">\u79FB\u9664\u7167\u7247</button>`:""}
          </div>
        </div>
        ${f.hasPhoto?`<p class="scanHelp">${kn?"\u{1F4CD} \u6807\u6CE8\u6A21\u5F0F\u5DF2\u5F00\u542F\uFF1A\u76F4\u63A5\u70B9\u51FB\u7167\u7247\u4E0A\u7684\u62BD\u5C49\u3001\u9694\u5C42\u6216\u7269\u54C1\u533A\u57DF\u5373\u53EF\u6DFB\u52A0\u6807\u6CE8\u70B9\u3002":"\u70B9\u51FB\u7167\u7247\u4E0A\u7684\u6807\u6CE8\u70B9\u53EF\u76F4\u63A5\u8FDB\u5165\u5B50\u7A7A\u95F4\u6216\u6253\u5F00\u5BF9\u5E94\u7269\u54C1\u95EA\u5361\u3002"}</p>
              <div class="spaceStage ${kn?"pinning":""}" id="spaceStage">
                <img id="spacePhotoImg" src="${m}" alt="${B(f.name)} \u5B9E\u666F\u7167\u7247">
                ${(f.pins||[]).map(A=>`<div class="pinMarker" style="left:${A.x*100}%;top:${A.y*100}%">
                      <button type="button" class="pinDot" data-pin-id="${B(A.id)}" data-pin-space="${B(A.childSpaceId||"")}" data-pin-item="${A.itemId||0}">
                        <span class="pinPulse"></span>
                        <span class="pinLabel">${B(A.label)}</span>
                      </button>
                      ${kn?`<button type="button" class="pinDel" data-del-pin="${B(A.id)}" aria-label="\u5220\u9664\u6807\u6CE8">\xD7</button>`:""}
                    </div>`).join("")}
              </div>`:'<p class="scanHelp">\u4E3A\u623F\u95F4\u3001\u8863\u67DC\u6216\u62BD\u5C49\u62CD\u4E00\u5F20\u5B9E\u666F\u7167\u7247\uFF0C\u5373\u53EF\u5728\u7167\u7247\u4E0A\u76F4\u63A5\u6253\u70B9\u6807\u6CE8\u6BCF\u4E2A\u62BD\u5C49\u548C\u7269\u54C1\u7684\u4F4D\u7F6E\u3002</p>'}
      </div>`:"";n.innerHTML=`
    ${d}
    <div class="spacesLayout">
      <aside class="spaceTreePanel">
        <div class="row between">
          <h3>\u{1F3E0} \u7A7A\u95F4\u7ED3\u6784</h3>
          <button type="button" class="soft slim" id="addRootSpace">+ \u623F\u95F4</button>
        </div>
        <div class="spaceTree">
          <button type="button" class="spaceNode ${Rn?"":"on"}" data-space="" style="--depth:0">
            <span class="spaceIcon">\u{1F3E0}</span>
            <span class="spaceName">\u5168\u90E8\u7A7A\u95F4</span>
            <small class="spaceCount">${c.items.length}</small>
          </button>
          ${Xg(u,c.items)}
        </div>
      </aside>
      <div class="spaceDetailPanel">
        <div class="spaceHeader">
          ${g}
          <div class="row wrapRow" style="margin:0">
            ${f?`<button type="button" class="soft slim" id="genSpaceQr">\u{1F3F7}\uFE0F \u7BB1\u8D34\u4E8C\u7EF4\u7801</button>
                   <button type="button" class="soft slim" id="addChildSpace">+ \u5B50\u7A7A\u95F4</button>
                   <button type="button" class="soft slim" id="editSpaceBtn">\u7F16\u8F91</button>
                   <button type="button" class="soft slim danger" id="delSpaceBtn">\u5220\u9664</button>
                   <button type="button" class="primary slim" id="addItemHere">${vt(3)}\u5728\u6B64\u6DFB\u52A0\u7269\u54C1</button>`:`<button type="button" class="primary slim" id="addTopSpace">${vt(3)}\u65B0\u5EFA\u623F\u95F4</button>`}
          </div>
        </div>

        ${x}

        ${p.length?`<div class="subSpaces">
                <h4>${f?"\u4E0B\u7EA7\u533A\u57DF":"\u623F\u95F4\u5217\u8868"}\uFF08${p.length}\uFF09</h4>
                <div class="subSpaceChips">
                  ${p.map(A=>{let _=c.items.filter(S=>_i(S,u,A.id)).length;return`<button type="button" class="spaceChip" data-space="${B(A.id)}">
                        <span>${B(A.icon)}</span>
                        <b>${B(A.name)}</b>
                        <small>${_} \u4EF6</small>
                      </button>`}).join("")}
                </div>
              </div>`:""}

        <div class="spaceItemsBlock">
          <h4>${f?`\u300C${B(f.name)}\u300D\u5185\u7684\u7269\u54C1`:"\u5168\u90E8\u7269\u54C1"}\uFF08${y.length}\uFF09</h4>
          ${y.length?`<div class="grid">${y.map(i).join("")}</div>`:'<p class="hint">\u8FD9\u4E2A\u7A7A\u95F4\u8FD8\u6CA1\u6709\u6536\u5F55\u7269\u54C1\uFF0C\u70B9\u4E0A\u65B9\u300C\u5728\u6B64\u6DFB\u52A0\u7269\u54C1\u300D\u5373\u53EF\u5FEB\u901F\u5F55\u5165\u3002</p>'}
        </div>
      </div>
    </div>`,s(),f?.hasPhoto&&!m&&Sn("space-photo",f.id).then(A=>{let _=n.querySelector("#spacePhotoImg");_&&A&&(_.src=A)}),n.querySelectorAll("[data-space-mode]").forEach(A=>{A.onclick=()=>{hs=A.dataset.spaceMode,Bi(n,e)}}),h(),n.querySelectorAll("[data-space]").forEach(A=>{A.onclick=()=>{Rn=A.dataset.space||"",kn=!1,Bi(n,e)}});let w=n.querySelector("#addRootSpace");w&&(w.onclick=()=>xo(e,{defaultParentId:null}));let T=n.querySelector("#addTopSpace");if(T&&(T.onclick=()=>xo(e,{defaultParentId:null})),f){let A=n.querySelector("#genSpaceQr");A&&(A.onclick=()=>{let v=u.findIndex(b=>b.id===f.id)+1;Vg(f,{pathLabel:wt(u,f.id),itemCount:y.length,boxNumber:v,modal:e.modal,openModal:e.openModal,toast:l})}),n.querySelector("#addChildSpace").onclick=()=>xo(e,{defaultParentId:f.id}),n.querySelector("#editSpaceBtn").onclick=()=>xo(e,{editSpace:f}),n.querySelector("#delSpaceBtn").onclick=async()=>{let v=Ua(u,f.id);if(!confirm(`\u786E\u8BA4\u5220\u9664\u7A7A\u95F4\u300C${f.name}\u300D${v.size>1?`\u53CA\u5176 ${v.size-1} \u4E2A\u5B50\u7A7A\u95F4`:""}\uFF1F\u5176\u4E2D\u7684\u7269\u54C1\u4E0D\u4F1A\u88AB\u5220\u9664\u3002`))return;Rn=f.parentId||"",kn=!1;let b=new Date().toISOString();await a(E=>({...E,spaces:E.spaces.filter(R=>!v.has(R.id)).map(R=>{let L=R.pins||[],z=L.map(N=>N.childSpaceId&&v.has(N.childSpaceId)?{...N,childSpaceId:""}:N);return z.some((N,k)=>N!==L[k])?{...R,pins:z,updatedAt:b}:R}),items:E.items.map(R=>v.has(R.spaceId)?{...R,spaceId:"",updatedAt:b}:R)}),`\u5DF2\u5220\u9664\u7A7A\u95F4\u300C${f.name}\u300D`)},n.querySelector("#addItemHere").onclick=()=>r(f.id,wt(u,f.id)),n.querySelector("#uploadSpacePhoto").onclick=()=>{let v=document.createElement("input");v.type="file",v.accept="image/*",v.onchange=async()=>{if(v.files?.length)try{let b=await createImageBitmap(v.files[0]),E=document.createElement("canvas"),R=Math.min(1,1600/Math.max(b.width,b.height));E.width=Math.max(1,Math.round(b.width*R)),E.height=Math.max(1,Math.round(b.height*R)),E.getContext("2d").drawImage(b,0,0,E.width,E.height),b.close();let L=await vi(E,"image/webp",.88),z=new Date().toISOString();await a(D=>({...D,spaces:D.spaces.map(N=>N.id===f.id?{...N,hasPhoto:!0,updatedAt:z}:N)}),"\u5DF2\u4E0A\u4F20\u7A7A\u95F4\u5B9E\u666F\u7167\u7247",{spaceMediaChange:{spaceId:f.id,photo:L}})}catch{l("\u65E0\u6CD5\u8BFB\u53D6\u56FE\u7247\uFF0C\u8BF7\u6362\u7528 JPG \u6216 PNG")}},v.click()};let _=n.querySelector("#togglePinMode");_&&(_.onclick=()=>{kn=!kn,Bi(n,e)});let S=n.querySelector("#removeSpacePhoto");S&&(S.onclick=async()=>{kn=!1;let v=new Date().toISOString();await a(b=>({...b,spaces:b.spaces.map(E=>E.id===f.id?{...E,hasPhoto:!1,updatedAt:v,pins:[]}:E)}),"\u5DF2\u79FB\u9664\u7A7A\u95F4\u7167\u7247",{spaceMediaChange:{spaceId:f.id,photo:null}})});let M=n.querySelector("#spaceStage");M&&(M.onclick=v=>{if(!kn||v.target.closest(".pinMarker"))return;let E=M.querySelector("#spacePhotoImg").getBoundingClientRect();if(!E.width||!E.height)return;let R=Math.max(.03,Math.min(.97,(v.clientX-E.left)/E.width)),L=Math.max(.03,Math.min(.97,(v.clientY-E.top)/E.height));oM(f,R,L,e)},M.querySelectorAll(".pinDot").forEach(v=>{v.onclick=b=>{if(b.stopPropagation(),kn)return;let E=v.dataset.pinSpace,R=Number(v.dataset.pinItem);E?(Rn=E,Bi(n,e)):R?o(R):l(`\u4F4D\u7F6E\u6807\u6CE8\uFF1A${v.querySelector(".pinLabel")?.textContent||""}`)}}),M.querySelectorAll("[data-del-pin]").forEach(v=>{v.onclick=async b=>{b.stopPropagation();let E=v.dataset.delPin,R=new Date().toISOString();await a(L=>({...L,spaces:L.spaces.map(z=>z.id===f.id?{...z,updatedAt:R,pins:(z.pins||[]).filter(D=>D.id!==E)}:z)}),"\u5DF2\u5220\u9664\u6807\u6CE8\u70B9")}}))}}function Yg(){return typeof window<"u"&&!!(window.SpeechRecognition||window.webkitSpeechRecognition)}function jg({onInterim:n,onResult:e,onError:t,onEnd:i}={}){let s=window.SpeechRecognition||window.webkitSpeechRecognition;if(!s)return t?.("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u8BED\u97F3\u8F93\u5165"),null;let r=new s;r.lang="zh-CN",r.interimResults=!0,r.maxAlternatives=1;let o="";r.onresult=a=>{let l="";for(let u=a.resultIndex;u<a.results.length;u++){let d=a.results[u][0]?.transcript||"";a.results[u].isFinal?o+=d:l+=d}let c=(o+l).trim();c&&n?.(c),o.trim()&&e?.(o.trim())},r.onerror=a=>{let l=a?.error||"unknown",c={"not-allowed":"\u672A\u83B7\u5F97\u9EA6\u514B\u98CE\u6743\u9650","no-speech":"\u6CA1\u6709\u68C0\u6D4B\u5230\u8BED\u97F3\u8F93\u5165",network:"\u8BED\u97F3\u8BC6\u522B\u9700\u8981\u7F51\u7EDC\u8FDE\u63A5",aborted:""},u=l in c?c[l]:`\u8BED\u97F3\u8BC6\u522B\u5931\u8D25 (${l})`;u&&t?.(u)},r.onend=()=>{i?.(o.trim())};try{r.start()}catch(a){return t?.(a?.message||"\u65E0\u6CD5\u542F\u52A8\u8BED\u97F3\u8BC6\u522B"),null}return()=>{try{r.stop()}catch{}}}var Ie=n=>document.querySelector(n),je=Ie("dialog"),Zl=Ie("main"),Jn=Ie("#toast"),Bh=matchMedia("(prefers-reduced-motion: reduce)"),aM=matchMedia("(pointer: coarse)"),e0=matchMedia("(prefers-color-scheme: dark)"),cM=[{id:"home",label:"\u9996\u9875",iconIndex:9},{id:"0",label:"\u6536\u85CF\u518C",iconIndex:0},{id:"spaces",label:"\u7A7A\u95F4",iconIndex:10},{id:"1",label:"\u5230\u671F\u63D0\u9192",iconIndex:1},{id:"2",label:"\u5907\u5FD8\u5F55",iconIndex:2}],gi=60,Ee=null,Qn=gh(null),Ye="home",yn="\u5168\u90E8",ln="\u5168\u90E8\u72B6\u6001",vn="\u5168\u90E8\u8303\u56F4",cn="\u5168\u90E8\u4F4D\u7F6E",Ds=!1,ki="recent",Fi="grid",Gt="mixed",mi=0,gn=gi,On=new Map,Xt="",Lh=!1,Xl=2,Yl="",Rh=!1,en=!1,t0=!1,gt=new Set,Ih=null,Dh=null,Ra=null;function mr(n){Ee=n,Qn=gh(n)}function Ph(){Dh=null,Jn.replaceChildren(),Jn.parentNode!==document.body&&document.body.append(Jn)}function Nt(n,e=null){if(clearTimeout(Ih),Dh=e,Jn.replaceChildren(),!n){Ph();return}let t=je.open?je:document.body;Jn.parentNode!==t&&t.append(Jn);let i=document.createElement("span");if(i.textContent=n,Jn.append(i),e){let s=document.createElement("button");s.type="button",s.className="undoBtn",s.textContent="\u64A4\u9500",s.onclick=async r=>{r.stopPropagation();let o=Dh;clearTimeout(Ih),Ph(),o&&await o()},Jn.append(s)}Ih=setTimeout(Ph,e?6500:2800)}function In(n){return Qn.itemsById.get(Number(n))}function Fh(){let n=Ee.items.map(t=>t.loc.trim()).filter(Boolean),e=(Ee.spaces||[]).map(t=>wt(Ee.spaces,t.id)).filter(Boolean);return[...new Set([...n,...e])].sort((t,i)=>t.localeCompare(i,"zh-CN"))}function xn(n,e){Jn.parentNode===je&&document.body.append(Jn),je.open&&(je.classList.contains("viewer")||je.classList.contains("comboViewer"))&&je.onclose?.(),je.onclose=null,je.classList.remove("viewer","comboViewer"),je.innerHTML=`<div class="row between"><h2>${B(n)}</h2><button aria-label="\u5173\u95ED" id="close">${vt(7)}</button></div>${e}`,Ie("#close").onclick=()=>je.close(),je.open||je.showModal(),je.scrollTop=0}je.addEventListener("close",()=>{Jn.parentNode===je&&document.body.append(Jn)});je.addEventListener("click",n=>{n.target===je&&je.close()});async function ut(n,e="",t={}){let{added:i=!1,mediaChanges:s=null,spaceMediaChange:r=null,allowStatusHistoryOverride:o=!1,keepModal:a=!1,undoAction:l=null}=t;try{return mr(await cf(n,{mediaChanges:s,spaceMediaChange:r,allowStatusHistoryOverride:o})),!a&&je.open&&je.close(),zn(),i&&lM(),e&&Nt(e,l),Ui(Ee),Ee}catch(c){return Nt("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u7A7A\u95F4\uFF1A"+(c?.message||"")),null}}function lM(){let n=Ie(".card");n&&(n.getBoundingClientRect().top<0&&window.scrollTo(0,0),!Bh.matches&&(n.classList.add("arrive"),n.addEventListener("animationend",e=>{e.animationName==="arrive"&&n.classList.remove("arrive")})))}function Kl(n,e){if(!e)return!0;let t=Qn.notesByItemId.get(n.id),i=t?t.map(s=>s.text).join(" "):"";return[n.name,n.loc,n.cat,n.memo||"",n.lentTo||"",i].join(" ").toLowerCase().includes(e)}function n0(n){let e=yn==="\u5168\u90E8"||n.cat===yn||yn==="\u7279\u522B\u6536\u85CF"&&n.fav,t=cn==="\u5168\u90E8\u4F4D\u7F6E"||n.loc===cn;if(!e||!t)return!1;if(ln!=="\u5168\u90E8\u72B6\u6001"){let i=bi(n,Ee.dueThreshold||30);if(ln==="expiring"||ln==="expired"){if(i.key!==ln)return!1}else if((n.status||"normal")!==ln)return!1}return vn==="shared"&&n.shared===!1||vn==="private"&&n.shared!==!1||vn.startsWith("owner:")&&(n.owner||"\u6211")!==vn.slice(6)?!1:Kl(n,Xt.trim().toLowerCase())}function uM(n){let e=[...n];return ki==="due"?e.sort((t,i)=>Ct(_t(t,Ee.dueThreshold).date)-Ct(_t(i,Ee.dueThreshold).date)):ki==="name"?e.sort((t,i)=>t.name.localeCompare(i.name,"zh-CN")):ki==="loc"?e.sort((t,i)=>t.loc.localeCompare(i.loc,"zh-CN")||t.name.localeCompare(i.name,"zh-CN")):ki==="cat"&&e.sort((t,i)=>t.cat.localeCompare(i.cat,"zh-CN")||t.name.localeCompare(i.name,"zh-CN")),e}function i0(){let n=Ee?.theme||"auto",e=n==="auto"?e0.matches?"dark":"light":n;document.documentElement.dataset.theme=e;let t=Ie("#themeBtn");t&&(t.innerHTML=at(e==="dark"?"sun":"moon"),t.title=e==="dark"?"\u5207\u6362\u6D45\u8272\u6A21\u5F0F":"\u5207\u6362\u6DF1\u8272\u6A21\u5F0F",t.setAttribute("aria-label",t.title))}e0.addEventListener("change",()=>i0());function Ns(n,e=0){let t=gt.has(n.id),i=en&&Ye===0,s=Ye===0&&!i&&Gt==="single"?Qn.groupByItemUid.get(n.uid):null;return`<article class="card ${n.finish||"prism"} ${i&&t?"picked":""}" style="${vo(n)}">
    <div class="face">
      <button class="open" data-show="${n.id}">
        <div class="serial">${at("sparkle")} #${String(n.id).padStart(4,"0")}</div>
        ${pr(n,{eager:e<4,dueThreshold:Ee.dueThreshold})}
        <div class="cardLabel">
          <div class="name" title="${B(n.name)}">${B(n.name)}</div>
          <span class="loc" title="${B(n.loc)}">${vt(6)}${B(n.loc)}</span>
          ${s?`<span class="cardGroupTag">\u987A\u5B50 \xB7 ${B(s.name)}</span>`:""}
        </div>
      </button>
      ${i?`<button class="pickBox ${t?"checked":""}" aria-label="\u9009\u62E9\u7269\u54C1" aria-pressed="${t}" data-pick="${n.id}">${t?"\u2713":""}</button>`:`<button class="fav ${n.fav?"liked":""}" aria-label="\u7279\u522B\u6536\u85CF" aria-pressed="${!!n.fav}" data-fav="${n.id}">${vt(5)}</button>`}
    </div>
  </article>`}function kh(){document.querySelectorAll(".card").forEach(n=>ph(n,Bh))}function s0(n,e){n&&(n.onclick=()=>{if(Ra){Ra(),Ra=null,n.classList.remove("listening");return}if(!Yg()){Nt("\u5F53\u524D\u6D4F\u89C8\u5668\u6682\u4E0D\u652F\u6301\u8BED\u97F3\u641C\u7D22\uFF0C\u5EFA\u8BAE\u4F7F\u7528 Edge / Chrome");return}n.classList.add("listening"),Nt("\u6B63\u5728\u8046\u542C\uFF0C\u8BF7\u8BF4\u51FA\u4F60\u60F3\u627E\u7684\u7269\u54C1\u6216\u95EE\u9898\u2026"),Ra=jg({onInterim:t=>e(t,!1),onResult:t=>e(t,!0),onError:t=>Nt(t),onEnd:()=>{Ra=null,n.classList.remove("listening")}})})}function Zg(){if(t0)return"";let n=location.protocol==="file:",e=Ee.items.some(t=>!t.demo);return n&&e?`<div class="migrationBanner">
      <span>\u5F53\u524D\u4EE5\u672C\u5730\u6587\u4EF6 (file://) \u6253\u5F00\u3002\u82E5\u6539\u7528\u300C\u542F\u52A8mythings.cmd\u300D(127.0.0.1)\uFF0C\u9700\u5148\u5BFC\u51FA\u8FC1\u79FB\u5305\u518D\u5BFC\u5165\u3002</span>
      <div class="row" style="margin:0">
        <button type="button" class="soft slim" id="quickExportMigrate">\u4E00\u952E\u5BFC\u51FA\u8FC1\u79FB\u5305</button>
        <button type="button" class="soft slim" id="dismissBanner">\u77E5\u9053\u4E86</button>
      </div>
    </div>`:!n&&!e&&Ee.notes.length===0?`<div class="migrationBanner">
      <span>\u6B22\u8FCE\u4F7F\u7528\u672C\u5730\u670D\u52A1\u5165\u53E3\uFF01\u5982\u679C\u4F60\u4E4B\u524D\u76F4\u63A5\u6253\u5F00\u8FC7 index.html \u5E76\u5F55\u5165\u8FC7\u7269\u54C1\uFF0C\u53EF\u4ECE\u65E7\u9875\u9762\u5BFC\u51FA\u540E\u5728\u6B64\u5BFC\u5165\u3002</span>
      <div class="row" style="margin:0">
        <button type="button" class="soft slim" id="openSettingsFromBanner">\u524D\u5F80\u5BFC\u5165\u8FC1\u79FB\u5305</button>
        <button type="button" class="soft slim" id="dismissBanner">\u77E5\u9053\u4E86</button>
      </div>
    </div>`:""}function dM(n){Ie("main > section").innerHTML=Ug(Xt,Xl);let e=Ie("#homeSearchInput"),t=()=>{Xt=e.value,Ie("#resetSearch").hidden=!Xt,Nh(n)};e.oninput=i=>{i.isComposing||t()},e.oncompositionend=t,e.onkeydown=i=>{i.isComposing||i.key==="Enter"&&Xt.trim()&&(i.preventDefault(),Ie("#nlFindFirst")?.click())},Ie("#resetSearch").onclick=()=>{e.value="",t(),e.focus()},s0(Ie("#homeVoiceBtn"),i=>{e.isConnected&&(e.value=i,t())}),Ie(".nlPrompts").onclick=i=>{let s=i.target.closest("button");s&&(s.id==="nextPrompt"?(Xl=(Xl+2)%Ta.length,Ie(".nlPrompts").innerHTML=Mh(Xl),Ie("#nextPrompt").focus({preventScroll:!0})):s.dataset.nlPrompt&&(e.value=s.dataset.nlPrompt,t()))},Nh(n)}function Nh(n){let e=Xt.trim(),t=e.toLowerCase(),i=e?(()=>{let h=vh(e)?xh(e,Ee):null,f=h?h.items:Ee.items.filter(y=>Kl(y,t)),p=h?h.notes:[];return`<div class="homeBlock">
          ${h?`<div class="nlAnswerCard">
                  <div class="nlHead">
                    <span>${at("sparkle")} \u667A\u80FD\u67E5\u7269\u56DE\u7B54</span>
                    <div class="row" style="margin:0">
                      ${f[0]?'<button type="button" class="primary slim" id="nlFindFirst">\u7ACB\u5373\u5BFB\u627E</button>':""}
                      <button type="button" class="soft slim" id="clearHomeQuery">\u6E05\u9664</button>
                    </div>
                  </div>
                  <p class="nlText">${B(h.answer)}</p>
                </div>`:`<div class="row between">
                  <h3>\u641C\u7D22\u7ED3\u679C\uFF08${f.length}\uFF09</h3>
                  <div class="row" style="margin:0">
                    ${f[0]?'<button type="button" class="primary slim" id="nlFindFirst">\u5BFB\u627E\u9996\u4EF6</button>':""}
                    <button type="button" class="soft slim" id="goGallerySearch">\u7B5B\u9009\u7ED3\u679C</button>
                  </div>
                </div>`}
          ${f.length?`<div class="grid">${f.slice(0,gi).map(Ns).join("")}</div>`:p.length||h?"":'<p class="hint">\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u7269\u54C1\uFF0C\u8BD5\u8BD5\u6362\u4E2A\u5173\u952E\u8BCD\u3002</p>'}
          ${p.length?`<div style="margin-top:12px">${p.map(y=>`<div class="entry compact">
                      <button data-note="${y.id}">
                        <span class="${y.done?"done":""}">\u25CB ${B(y.text)}<small>${y.when?B(y.when.replace("T"," ")):"\u65E0\u8BA1\u5212\u65F6\u95F4"}</small></span>
                      </button>
                      <button class="soft slim" data-toggle="${y.id}">${y.done?"\u64A4\u9500":"\u5B8C\u6210"}</button>
                    </div>`).join("")}</div>`:""}
        </div>`})():"";Ie("#homeContent").innerHTML=e?i:Bg(Ee,n,Lh,Ns),kh(),document.querySelectorAll("[data-shelf]").forEach(d=>{d.onclick=()=>{Lh=d.dataset.shelf==="favorites",Nh(n),Ie("[data-shelf][aria-pressed=true]").focus({preventScroll:!0})}}),Ie("#firstQuickAdd")&&(Ie("#firstQuickAdd").onclick=Kg),Ie("#homeNewNote")&&(Ie("#homeNewNote").onclick=()=>Jl({},!0)),Ie("#clearHomeQuery")&&(Ie("#clearHomeQuery").onclick=()=>Ie("#resetSearch").click());let s=Ie("#nlFindFirst");s&&(s.onclick=()=>{let d=vh(e)?xh(e,Ee):null,h=d?d.items[0]:Ee.items.find(f=>Kl(f,t));h&&zh(h)});let r=Ie("#homeQuickAdd");r&&(r.onclick=()=>Kg());let o=Ie("#homeBatchCapture");o&&(o.onclick=()=>pM());let a=Ie("#homeRestockBtn");a&&(a.onclick=()=>a0());let l=Ie("#homeReportBtn");l&&(l.onclick=()=>Og({modal:je,getState:()=>Ee,openModal:xn,toast:Nt}));let c=Ie("#goGallerySearch");c&&(c.onclick=()=>{r0(),Ye=0,zn()}),document.querySelectorAll("[data-jump-space]").forEach(d=>{d.onclick=()=>{Ah("tree"),Ch(d.dataset.jumpSpace),Ye="spaces",zn()}});let u=Ie("#enterRoom3dHome");u&&(u.onclick=()=>{Ah("room3d"),Ye="spaces",zn()})}function r0(){yn="\u5168\u90E8",ln="\u5168\u90E8\u72B6\u6001",vn="\u5168\u90E8\u8303\u56F4",cn="\u5168\u90E8\u4F4D\u7F6E",gn=gi,mi=0}function Tt(){let n=Ee.categories||Yt;yn!=="\u5168\u90E8"&&yn!=="\u7279\u522B\u6536\u85CF"&&!n.includes(yn)&&(yn="\u5168\u90E8");let e=Fh();cn!=="\u5168\u90E8\u4F4D\u7F6E"&&!e.includes(cn)&&(cn="\u5168\u90E8\u4F4D\u7F6E");let t=uM(Ee.items.filter(n0)),i=Ds?`<div class="locMenu" role="menu">
        <button type="button" class="${cn==="\u5168\u90E8\u4F4D\u7F6E"?"on":""}" data-loc="\u5168\u90E8\u4F4D\u7F6E">\u5168\u90E8\u4F4D\u7F6E</button>
        ${e.map(p=>`<button type="button" class="${cn===p?"on":""}" data-loc="${B(p)}">${B(p)}</button>`).join("")}
      </div>`:"",s=`
    <div class="filters">
      ${["\u5168\u90E8",...n,"\u7279\u522B\u6536\u85CF"].map(p=>`<button class="${yn===p?"on":""}" data-filter="${B(p)}">${p==="\u7279\u522B\u6536\u85CF"?vt(5):""}${B(p)}</button>`).join("")}
    </div>
    <div class="subbar">
      <div class="locWrap">
        <button type="button" class="soft slim ${cn!=="\u5168\u90E8\u4F4D\u7F6E"?"on":""}" id="locFilterBtn" aria-expanded="${Ds}">${vt(6)}<span>${B(cn)}</span></button>
        ${i}
      </div>
      <select id="statusSelect" aria-label="\u6309\u72B6\u6001\u7B5B\u9009">
        <option value="\u5168\u90E8\u72B6\u6001" ${ln==="\u5168\u90E8\u72B6\u6001"?"selected":""}>\u5168\u90E8\u72B6\u6001</option>
        ${ps.map(p=>`<option value="${p.key}" ${ln===p.key?"selected":""}>${p.badge} ${p.label}</option>`).join("")}
        <option value="expiring" ${ln==="expiring"?"selected":""}>\u{1F7E0} \u5373\u5C06\u8FC7\u671F</option>
        <option value="expired" ${ln==="expired"?"selected":""}>\u{1F534} \u5DF2\u8FC7\u671F</option>
      </select>
      <select id="scopeSelect" aria-label="\u6309\u6210\u5458\u6216\u5171\u4EAB\u8303\u56F4\u7B5B\u9009">
        <option value="\u5168\u90E8\u8303\u56F4" ${vn==="\u5168\u90E8\u8303\u56F4"?"selected":""}>\u5168\u90E8\u6210\u5458</option>
        <option value="shared" ${vn==="shared"?"selected":""}>\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u4EC5\u5BB6\u5EAD\u5171\u4EAB</option>
        <option value="private" ${vn==="private"?"selected":""}>\u{1F512} \u4EC5\u4E2A\u4EBA\u79C1\u5BC6</option>
        ${(Ee.family?.members||["\u6211","\u5BB6\u4EBA"]).map(p=>`<option value="owner:${B(p)}" ${vn===`owner:${p}`?"selected":""}>\u6210\u5458\uFF1A${B(p)}</option>`).join("")}
      </select>
      <select id="sortSelect" aria-label="\u6392\u5E8F\u65B9\u5F0F">
        <option value="recent" ${ki==="recent"?"selected":""}>\u9ED8\u8BA4\u6392\u5E8F</option>
        <option value="due" ${ki==="due"?"selected":""}>\u5230\u671F\u65F6\u95F4\u4F18\u5148</option>
        <option value="name" ${ki==="name"?"selected":""}>\u6309\u540D\u79F0\u6392\u5E8F</option>
        <option value="loc" ${ki==="loc"?"selected":""}>\u6309\u4F4D\u7F6E\u5206\u7EC4</option>
        <option value="cat" ${ki==="cat"?"selected":""}>\u6309\u5206\u7C7B\u6392\u5E8F</option>
      </select>
      <div class="viewSwitch" role="group" aria-label="\u5207\u6362\u6D4F\u89C8\u6A21\u5F0F">
        <button type="button" class="${Fi==="grid"?"on":""}" data-view="grid">\u7F51\u683C</button>
        <button type="button" class="${Fi==="deck"?"on":""}" data-view="deck">\u5361\u5806</button>
        <button type="button" class="${Fi==="timeline"?"on":""}" data-view="timeline">\u65F6\u95F4\u8F74</button>
      </div>
      ${Fi==="grid"?`<div class="viewSwitch groupModeSwitch" role="group" aria-label="\u5355\u5361\u4E0E\u7EC4\u5408\u663E\u793A\u6A21\u5F0F">
              <button type="button" class="${Gt==="single"?"on":""}" data-group-mode="single">\u5355\u5361</button>
              <button type="button" class="${Gt==="mixed"?"on":""}" data-group-mode="mixed">\u6DF7\u5408</button>
              <button type="button" class="${Gt==="groups"?"on":""}" data-group-mode="groups">\u7EC4\u5408</button>
            </div>
            <button type="button" class="soft slim" id="newComboBtn">\uFF0B \u65B0\u5EFA\u7EC4\u5408</button>`:""}
      <button type="button" class="soft slim ${en?"on":""}" id="toggleBatch">${en?"\u5B8C\u6210\u6279\u91CF":"\u6279\u91CF\u7BA1\u7406"}</button>
    </div>
    ${en?`<div class="batchBar">
            <span>\u5DF2\u9009 ${gt.size} \u9879</span>
            <button type="button" class="soft slim" id="batchAll">${gt.size===t.length&&t.length?"\u53D6\u6D88\u5168\u9009":"\u5168\u9009\u5F53\u524D"}</button>
            <button type="button" class="primary slim" id="batchCombo" ${gt.size>=2?"":"disabled"}>\u7EC4\u5408\u4E3A\u987A\u5B50</button>
            <button type="button" class="soft slim" id="batchMove" ${gt.size?"":"disabled"}>\u6279\u91CF\u6539\u4F4D\u7F6E</button>
            <button type="button" class="soft slim" id="batchCat" ${gt.size?"":"disabled"}>\u6279\u91CF\u6539\u5206\u7C7B</button>
            <button type="button" class="soft slim danger" id="batchDel" ${gt.size?"":"disabled"}>\u6279\u91CF\u5220\u9664</button>
          </div>`:""}`,r=Ee.album||{title:"\u6211\u7684\u6536\u85CF",subtitle:"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361",cover:"aurora"},o=Qh(r.cover),a=xr(Ee),l=`
    <div class="albumBanner" style="background:${o.grad}">
      <div>
        <div class="albumTitle">${B(r.title)}</div>
        <div class="albumSub">${B(r.subtitle)}</div>
      </div>
      <button type="button" class="albumPill" id="openAlbumSettings">${at("sparkle")} \u6210\u5C31 ${a.unlockedCount}/${a.totalCount} \xB7 \u81EA\u5B9A\u4E49\u5C01\u9762</button>
    </div>`,c="";if(!t.length)c='<p class="hint">\u8FD9\u91CC\u8FD8\u6CA1\u6709\u7269\u54C1\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u5206\u7C7B\u6216\u6DFB\u52A0\u4E00\u4EF6\u3002</p>';else if(Fi==="deck")mi>=t.length&&(mi=0),mi<0&&(mi=t.length-1),c=`
      <div class="deckView">
        <div class="deckStage" id="deckStage">
          ${[0,1,2].map(y=>({item:t[(mi+y)%t.length],offset:y})).filter((y,g,m)=>m.findIndex(x=>x.item.id===y.item.id)===g).reverse().map(({item:y,offset:g})=>`<div class="deckSlot offset-${g}">${Ns(y)}</div>`).join("")}
        </div>
        <div class="deckControls">
          <button type="button" class="soft slim" id="deckPrev">\u2190 \u4E0A\u4E00\u5F20</button>
          <span class="deckCounter">${mi+1} / ${t.length}</span>
          <button type="button" class="soft slim" id="deckNext">\u4E0B\u4E00\u5F20 \u2192</button>
        </div>
      </div>`;else if(Fi==="timeline"){let p=new Map;for(let g of t.slice(0,gn)){let m=g.buy?g.buy.slice(0,7):"\u672A\u6807\u6CE8\u8D2D\u5165\u65E5\u671F";p.has(m)||p.set(m,[]),p.get(m).push(g)}c=`<div class="timelineList">
      ${[...p.keys()].sort((g,m)=>g==="\u672A\u6807\u6CE8\u8D2D\u5165\u65E5\u671F"?1:m==="\u672A\u6807\u6CE8\u8D2D\u5165\u65E5\u671F"?-1:m.localeCompare(g)).map(g=>`<div class="timelineGroup">
            <div class="timelineDate"><span>\u2726</span><b>${B(g)}</b><small>${p.get(g).length} \u4EF6</small></div>
            <div class="grid">${p.get(g).map(Ns).join("")}</div>
          </div>`).join("")}
    </div>`}else if(en||Gt==="single"){let p=t.slice(0,gn);c='<div class="grid">'+p.map((y,g)=>Ns(y,g)).join("")+"</div>"+(t.length>gn?`<div class="loadMoreWrap"><button type="button" class="soft" id="loadMoreCards">\u52A0\u8F7D\u66F4\u591A\uFF08\u5DF2\u663E\u793A ${p.length} / ${t.length} \u4EF6\uFF09</button></div>`:"")}else{let{entries:p,ungroupedItems:y}=gg(t,Ee.groups||[],Gt),g=p.slice(0,gn),m=g.map((A,_)=>A.type==="combo"?yg(A.group,A.items,On.get(A.group.id)||0,{dueThreshold:Ee.dueThreshold}):Ns(A.item,_)).join(""),x=Gt==="groups"&&!p.length?`<div class="comboEmptyBox">
            <p>\u5F53\u524D\u7B5B\u9009\u4E0B\u8FD8\u6CA1\u6709\u95EA\u5361\u7EC4\u5408\u3002\u628A\u76F8\u5173\u7269\u54C1\uFF08\u5982\u76F8\u673A+\u8033\u673A+\u624B\u8868\uFF09\u53E0\u6210\u987A\u5B50\uFF0C\u67E5\u9605\u548C\u643A\u5E26\u90FD\u66F4\u987A\u624B\u3002</p>
            <button type="button" class="primary slim" id="emptyNewCombo">\uFF0B \u521B\u5EFA\u7B2C\u4E00\u4E2A\u987A\u5B50\u7EC4\u5408</button>
          </div>`:"",w=Gt==="groups"&&y.length?`<details class="ungroupedDrawer">
            <summary>\u672A\u7F16\u5165\u7EC4\u5408\u7684\u5355\u5361\uFF08${y.length} \u4EF6\uFF09</summary>
            <div class="grid" style="margin-top:14px">${y.slice(0,gn).map((A,_)=>Ns(A,_)).join("")}</div>
          </details>`:"";c=(t.length>=2&&(Gt==="mixed"||Gt==="groups")?'<p class="gestureTip">\u957F\u6309\u6216\u62D6\u52A8\u5361\u7247\u53E0\u5230\u53E6\u4E00\u5F20\u4E0A\u53EF\u76F4\u63A5\u5408\u6210\u987A\u5B50 \xB7 \u5DE6\u53F3\u6ED1\u52A8\u987A\u5B50\u539F\u5730\u6311\u5361</p>':"")+x+(m?`<div class="grid ${Gt==="groups"?"comboGrid":""}">${m}</div>`:"")+(p.length>gn?`<div class="loadMoreWrap"><button type="button" class="soft" id="loadMoreCards">\u52A0\u8F7D\u66F4\u591A\uFF08\u5DF2\u663E\u793A ${g.length} / ${p.length} \u9879\uFF09</button></div>`:"")+w}Ie("section").innerHTML=l+s+c;let u=Ie("#openAlbumSettings");u&&(u.onclick=()=>Ql());let d=Ie("#loadMoreCards");if(d&&(d.onclick=()=>{gn+=gi,Tt()}),Fi==="deck"&&t.length){let p=()=>{mi=(mi+1)%t.length,Tt()},y=()=>{mi=(mi-1+t.length)%t.length,Tt()};Ie("#deckNext").onclick=p,Ie("#deckPrev").onclick=y,Gf(Ie("#deckStage"),{onPrev:y,onNext:p})}Fi==="grid"&&!en&&(Wf(Ie("section"),{onStep:(p,y)=>{let g=Qn.groupsById.get(p),m=Ma(g,Qn.itemsByUid);if(!m.length)return;let x=On.get(p)||0;On.set(p,((x+y)%m.length+m.length)%m.length),Tt()}}),qf(Ie("section"),{enabled:Gt==="mixed"||Gt==="single",onMergeCards:async(p,y)=>{let g=In(p),m=In(y);if(!g||!m||g.id===m.id)return;let x=g.uid||`item-${g.id}`,w=m.uid||`item-${m.id}`,T=new Set((Ee.groups||[]).map(v=>v.name)),A=Vf(m,g,T),_=`grp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`,S=(Ee.groups||[]).map(v=>({...v,itemUids:[...v.itemUids]})),M=new Date().toISOString();Gt==="single"&&(Gt="mixed"),On.set(_,0),await ut(v=>{let b=(v.groups||[]).map(E=>({...E,itemUids:(E.itemUids||[]).filter(R=>R!==x&&R!==w),updatedAt:M})).filter(E=>E.itemUids.length>0);return{...v,groups:[{id:_,name:A,desc:"",itemUids:[w,x],updatedAt:M},...b]}},`\u2726 \u5DF2\u5408\u6210\u987A\u5B50\u300C${A}\u300D`,{undoAction:()=>ut(v=>({...v,groups:S}),"\u5DF2\u64A4\u9500\u5408\u724C")})},onAddToCombo:async(p,y)=>{let g=In(p),m=Qn.groupsById.get(y);if(!g||!m)return;let x=g.uid||`item-${g.id}`;if((m.itemUids||[]).includes(x))return;let w=(Ee.groups||[]).map(A=>({...A,itemUids:[...A.itemUids]})),T=new Date().toISOString();On.set(y,(m.itemUids||[]).length),await ut(A=>({...A,groups:mh(A.groups||[],x,y,T)}),`\u2726 \u300C${g.name}\u300D\u5DF2\u52A0\u5165\u987A\u5B50\u300C${m.name}\u300D`,{undoAction:()=>ut(A=>({...A,groups:w}),"\u5DF2\u64A4\u9500\u79FB\u5165\u7EC4\u5408")})}})),Ie("#locFilterBtn").onclick=p=>{p.stopPropagation(),Ds=!Ds,Tt()},document.querySelectorAll(".locMenu [data-loc]").forEach(p=>{p.onclick=y=>{y.stopPropagation(),cn=p.dataset.loc,Ds=!1,gn=gi,Tt()}}),Ie("#statusSelect").onchange=p=>{ln=p.target.value,gn=gi,Tt()},Ie("#scopeSelect").onchange=p=>{vn=p.target.value,gn=gi,Tt()},Ie("#sortSelect").onchange=p=>{ki=p.target.value,Tt()},Ie("#toggleBatch").onclick=()=>{en=!en,gt.clear(),Tt()};let h=Ie("#newComboBtn");h&&(h.onclick=()=>jl());let f=Ie("#emptyNewCombo");f&&(f.onclick=()=>jl()),en&&(Ie("#batchAll").onclick=()=>{gt.size===t.length&&t.length?gt.clear():t.forEach(p=>gt.add(p.id)),Tt()},Ie("#batchCombo").onclick=()=>{let p=[...gt].map(y=>In(y)).filter(Boolean).map(y=>y.uid||`item-${y.id}`);en=!1,gt.clear(),jl(p)},Ie("#batchMove").onclick=()=>hM(),Ie("#batchCat").onclick=()=>fM(),Ie("#batchDel").onclick=()=>Oh(p=>gt.has(p.id),{skipConfirm:!1})),kh()}function hM(){let n=Fh(),e=new Set(gt);xn(`\u6279\u91CF\u4FEE\u6539\u4F4D\u7F6E\uFF08${e.size} \u4EF6\uFF09`,`<form id="batchForm">
      <label>\u65B0\u7684\u5B58\u653E\u4F4D\u7F6E
        <input name="loc" list="batchLocList" required maxlength="100" placeholder="\u4F8B\u5982 \u4E66\u623F\u7B2C\u4E8C\u5C42\u62BD\u5C49">
        <datalist id="batchLocList">${n.map(t=>`<option value="${B(t)}">`).join("")}</datalist>
      </label>
      <button class="primary wide" type="submit">\u786E\u8BA4\u4FEE\u6539</button>
    </form>`),Ie("#batchForm").onsubmit=async t=>{t.preventDefault();let i=t.target.loc.value.trim();if(!i)return;let s=new Date().toISOString();en=!1,gt.clear(),await ut(r=>({...r,items:r.items.map(o=>{if(!e.has(o.id))return o;let a=o.loc!==i?[...o.locHistory||[],{from:o.loc,to:i,at:s}].slice(-30):o.locHistory||[];return{...o,loc:i,locHistory:a,updatedAt:s}})}),`\u5DF2\u66F4\u65B0 ${e.size} \u4EF6\u7269\u54C1\u7684\u4F4D\u7F6E`)}}function fM(){let n=new Set(gt);xn(`\u6279\u91CF\u4FEE\u6539\u5206\u7C7B\uFF08${n.size} \u4EF6\uFF09`,`<form id="batchForm">
      <label>\u76EE\u6807\u5206\u7C7B
        <select name="cat">${Ee.categories.map(e=>`<option>${B(e)}</option>`).join("")}</select>
      </label>
      <button class="primary wide" type="submit">\u786E\u8BA4\u4FEE\u6539</button>
    </form>`),Ie("#batchForm").onsubmit=async e=>{e.preventDefault();let t=e.target.cat.value,i=new Date().toISOString();en=!1,gt.clear(),await ut(s=>({...s,items:s.items.map(r=>n.has(r.id)?{...r,cat:t,updatedAt:i}:r)}),`\u5DF2\u5C06 ${n.size} \u4EF6\u7269\u54C1\u79FB\u81F3\u300C${t}\u300D`)}}function Uh(){Lg(Ie("section"),{state:Ee,indexes:Qn,noteQuery:Yl,noteOnlyTodo:Rh,toast:Nt,onChangeQuery:n=>{Yl=n,Uh();let e=Ie("#noteSearch");e&&(e.focus(),e.setSelectionRange(Yl.length,Yl.length))},onToggleTodoOnly:()=>{Rh=!Rh,Uh()}})}function zn(){Ye!=="spaces"&&Eh(),i0();let{items:n,notes:e}=Ee,t=Ee.dueThreshold||30,i=n.map(c=>{let u=c.status||"normal";if(u==="used"||u==="archived")return null;let d=_t(c,t);if(!d.date)return null;let h=Ct(d.date);return h>d.threshold?null:{item:c,exp:d,diff:h}}).filter(Boolean).sort((c,u)=>c.diff-u.diff);Ie("nav").innerHTML=cM.map(c=>{let u=String(Ye)===c.id,d=c.id==="1"&&i.length?`<small>${i.length}</small>`:"";return`<button ${u?'aria-current="page"':""} class="${u?"on":""}" data-page="${c.id}">${vt(c.iconIndex)}<span>${c.label}</span>${d}</button>`}).join("");let s=Ye===2?"\u65B0\u5EFA\u5907\u5FD8":Ye==="spaces"?"\u65B0\u5EFA\u7A7A\u95F4":"\u6DFB\u52A0\u7269\u54C1";Ie("#add").innerHTML=vt(3)+s;let r=Ye==="home"?"":Ye===0?`<h1>\u6536\u85CF\u518C<small>${n.length} \u4EF6\u7269\u54C1</small></h1>`:Ye==="spaces"?`<h1>\u7A7A\u95F4\u7BA1\u7406<small>${(Ee.spaces||[]).length} \u4E2A\u7A7A\u95F4</small></h1>`:Ye===1?`<h1>\u5230\u671F\u63D0\u9192<small>${t} \u5929\u5185\u53CA\u5DF2\u8FC7\u671F</small></h1>`:`<h1>\u5907\u5FD8\u5F55<small>${e.filter(c=>!c.done).length} \u9879\u5F85\u529E</small></h1>`;Zl.dataset.page=String(Ye),Zl.innerHTML=`
    ${Ye==="home"?"":Zg()}
    ${r?`<div class="title">
            ${r}
            ${Ye===0?`<div class="search">${vt(4)}<input type="search" placeholder="\u641C\u7D22\u7269\u54C1\u3001\u4F4D\u7F6E\u3001\u5206\u7C7B\u6216\u5907\u6CE8" value="${B(Xt)}"><button type="button" class="voiceBtn" id="galleryVoiceBtn" aria-label="\u8BED\u97F3\u641C\u7D22" title="\u8BED\u97F3\u641C\u7D22">${at("mic")}</button></div>`:""}
          </div>`:""}
    ${Ye===1||Ye===2?'<p class="pageHint">\u53EF\u5728\u300C\u6570\u636E\u4E0E\u8BBE\u7F6E\u300D\u5F00\u542F\u7CFB\u7EDF\u63D0\u9192\u6216\u5BFC\u51FA\u65E5\u5386</p>':""}
    <section></section>
    ${Ye==="home"?Zg():""}
    <footer>
      <span>${Ee.privacyMode==="cloud"?"\u672C\u5730\u4F18\u5148 \xB7 \u4E91\u7AEF\u6269\u5C55\u5DF2\u542F":"\u{1F512} \u7EAF\u672C\u5730\u9690\u79C1\u5B58\u50A8"}</span>
      <button type="button" id="openSettings">${vt(8)}\u6570\u636E\u4E0E\u8BBE\u7F6E</button>
      ${n.some(c=>c.demo)?'<button type="button" id="clear">\u6E05\u9664\u793A\u4F8B\u7269\u54C1</button>':""}
    </footer>`;let o=Ie("#dismissBanner");o&&(o.onclick=()=>{t0=!0,zn()});let a=Ie("#quickExportMigrate");a&&(a.onclick=async()=>{let c=await $s(Ee,{includeMeshes:!1});Gi(new Blob([JSON.stringify(c)],{type:"application/json"}),Xa()),Nt("\u8FC1\u79FB\u5907\u4EFD\u5305\u5DF2\u5BFC\u51FA\uFF0C\u53EF\u5728 127.0.0.1 \u9875\u9762\u5BFC\u5165")});let l=Ie("#openSettingsFromBanner");l&&(l.onclick=()=>Ql()),Ye==="home"?dM(i):Ye===0?(Ie(".search input").oninput=c=>{Xt=c.target.value,gn=gi,Tt()},s0(Ie("#galleryVoiceBtn"),c=>{Xt=c;let u=Ie(".search input");u&&(u.value=c),Tt()}),Tt()):Ye==="spaces"?Bi(Ie("section"),{modal:je,getState:()=>Ee,openModal:xn,cardHtml:Ns,bindAllCards:kh,toast:Nt,onMutate:ut,onOpenItem:c=>Us(In(c)),onAddItemInSpace:(c,u)=>Ia({spaceId:c,loc:u})}):Ye===1?Fg(Ie("section"),i,{state:Ee,toast:Nt,onOpenSettings:()=>Ql(),onOpenRestock:()=>a0()}):Uh()}async function Oh(n,{skipConfirm:e=!1}={}){let t=Ee.items.filter(n);if(!t.length||!e&&!confirm(`\u786E\u8BA4\u5220\u9664\u8FD9 ${t.length} \u4EF6\u7269\u54C1\uFF1F\u5173\u8054\u5907\u5FD8\u4F1A\u4FDD\u7559\uFF0C\u5220\u9664\u540E\u53EF\u7ACB\u5373\u64A4\u9500\u3002`))return;let i=new Map;for(let c of t)i.set(c.id,await lf(c.id));let s=new Set(t.map(c=>c.id)),r=new Set(t.map(c=>c.uid||`item-${c.id}`)),o=new Map(Ee.spaces.map(c=>[c.id,(c.pins||[]).filter(u=>s.has(u.itemId))])),a=(Ee.groups||[]).filter(c=>(c.itemUids||[]).some(u=>r.has(u))).map(c=>({...c,itemUids:[...c.itemUids||[]]})),l=new Map;for(let c of Ee.notes)s.has(c.link)&&l.set(c.id,c.link);en=!1,gt.clear(),await ut(c=>({...c,items:c.items.filter(u=>!s.has(u.id)),notes:c.notes.map(u=>s.has(u.link)?{...u,link:0,updatedAt:new Date().toISOString()}:u)}),`\u5DF2\u5220\u9664 ${t.length} \u4EF6\u7269\u54C1`,{undoAction:async()=>{mr(await uf(t,l,i,o,a)),Ui(Ee),zn(),Nt("\u5DF2\u6062\u590D\u5220\u9664\u7684\u7269\u54C1")}})}function Kg(){Rf({modal:je,getState:()=>Ee,openModal:xn,toast:Nt,onCommitMutate:async(n,e,t)=>(Ye=0,yn="\u5168\u90E8",ln="\u5168\u90E8\u72B6\u6001",vn="\u5168\u90E8\u8303\u56F4",cn="\u5168\u90E8\u4F4D\u7F6E",Xt="",ut(n,e,t)),onSwitchFullEdit:n=>Ia(n)})}function pM(){If({modal:je,getState:()=>Ee,openModal:xn,toast:Nt,onStateUpdated:(n,e)=>{mr(n),Ui(Ee),Ye=0,yn="\u5168\u90E8",ln="\u5168\u90E8\u72B6\u6001",vn="\u5168\u90E8\u8303\u56F4",cn="\u5168\u90E8\u4F4D\u7F6E",Xt="",zn(),Nt(e)}})}function zh(n){n&&bg(n,{modal:je,getState:()=>Ee,openModal:xn,toast:Nt,onCommitMutate:ut,onOpenDetail:e=>Us(In(e.id)||e)})}async function o0(n,e,t=!1){let i=new Date().toISOString(),s=await ut(r=>({...r,items:r.items.map(o=>{if(o.id!==n)return o;let a=Math.max(0,Math.round(Number(o.qty??1))+e),l=a===0?"used":o.status==="used"&&a>0?"normal":o.status||"normal";return{...o,qty:a,status:l,updatedAt:i}})}),"",{keepModal:!0});if(t&&s){let r=In(n);r&&(Us(r),je.querySelector("#flip")?.click())}}async function mM(n){let e=new Date().toISOString();await ut(t=>({...t,items:t.items.map(i=>{if(i.id!==n)return i;let s=Math.max(Number(i.minQty||1)+1,Number(i.qty||0)+1);return{...i,qty:s,status:i.status==="used"?"normal":i.status||"normal",updatedAt:e}})}),"\u5DF2\u8865\u8DB3\u5E93\u5B58",{keepModal:!0})}function a0(){Sg({modal:je,getState:()=>Ee,openModal:xn,toast:Nt,onAdjustQty:(n,e)=>o0(n,e,!1),onRestockItem:n=>mM(n),onOpenItem:n=>Us(In(n))})}function jl(n=[],e=null){xg({modal:je,getState:()=>Ee,openModal:xn,onCommitMutate:ut,toast:Nt,onAfterSave:t=>{On.set(t,0),Gt==="single"&&(Gt="mixed"),Ye===0&&Tt()}},{editGroup:e,preselectedUids:n})}function Hh(n,e,t){let i=e.length;if(!i)return;let s=(t%i+i)%i;On.set(n,s);let r=In(e[s].id)||e[s];Us(r,i>1?{index:s,total:i,step:o=>Hh(n,e,s+o)}:null)}function Jg(n){vg(n,{modal:je,getState:()=>Ee,openModal:xn,getActiveIdx:e=>On.get(e)||0,setActiveIdx:(e,t)=>On.set(e,t),onOpenItemInCombo:(e,t,i)=>Hh(e,t,i),onFindItem:e=>zh(e),onEditGroup:e=>jl([],e),onCommitMutate:ut,toast:Nt})}function Us(n,e=null){if(!n)return;let t=Array.from(Zl.querySelectorAll(".grid .open[data-show]"),r=>Number(r.dataset.show)),i=t.indexOf(n.id),s=e||(i>=0&&t.length>1?{index:i,total:t.length,step:r=>Us(In(t[(i+r+t.length)%t.length]))}:null);mg(n,{sequence:s,modal:je,state:Ee,motion:Bh,openModal:xn,toast:Nt,onEdit:r=>Ia(r),onFind:r=>zh(r),onAdjustQty:(r,o,a)=>o0(r,o,a),onBind:r=>Jl({link:r.id}),onRemove:r=>Oh(o=>o.id===r.id,{skipConfirm:!0}),onMarkOpened:async r=>{let o=nt(),a=r.paoMonths>0?r.paoMonths:r.cat==="\u7F8E\u5986"?12:6,c=await ut(u=>({...u,items:u.items.map(d=>d.id===r.id?{...d,opened:!0,openedAt:o,paoMonths:a,updatedAt:new Date().toISOString()}:d)}),`\u5DF2\u6807\u8BB0\u4ECA\u65E5\u5F00\u5C01\uFF08\u5F00\u5C01\u671F ${a} \u4E2A\u6708\uFF09`)?In(r.id):null;c&&Us(c)}})}function Ia(n={}){return _g(n,{modal:je,getState:()=>Ee,setState:e=>mr(e),getAllLocations:Fh,coarsePointer:aM,openModal:xn,onSavedItem:async({isEdit:e,item:t,mediaChanges:i,wasRecognizing:s,groupId:r})=>{e?(Ye===0&&!n0(t)||Ye==="home"&&Xt.trim()&&!Kl(t,Xt.trim().toLowerCase()))&&(yn="\u5168\u90E8",ln="\u5168\u90E8\u72B6\u6001",vn="\u5168\u90E8\u8303\u56F4",cn="\u5168\u90E8\u4F4D\u7F6E",Xt=""):(Ye!=="spaces"&&(Ye=0),yn="\u5168\u90E8",ln="\u5168\u90E8\u72B6\u6001",vn="\u5168\u90E8\u8303\u56F4",cn="\u5168\u90E8\u4F4D\u7F6E",Xt=""),await ut(o=>{let a=r!==void 0?mh(o.groups||[],t.uid,r,t.updatedAt):o.groups||[];return e?{...o,groups:a,items:o.items.map(l=>l.id===t.id?t:l)}:(t.id=i.id=o.next,{...o,next:o.next+1,groups:a,items:[t,...o.items]})},e?s?"\u5361\u7247\u5DF2\u4FDD\u5B58\uFF08\u8BC6\u522B\u672A\u5B8C\u6210\uFF0C\u53EF\u7A0D\u540E\u91CD\u65B0\u8BC6\u522B\uFF09":"\u5361\u7247\u5DF2\u4FDD\u5B58":"\u2726  \u65B0\u5361\u5DF2\u5165\u518C",{added:!e,mediaChanges:i})}})}function Jl(n={},e=!1){Dg(n,{modal:je,state:Ee,openModal:xn,onDeleteNote:t=>{let i={...t};ut(s=>({...s,notes:s.notes.filter(r=>r.id!==t.id)}),"\u5DF2\u5220\u9664\u5907\u5FD8",{undoAction:()=>ut(s=>({...s,notes:s.notes.some(r=>r.id===i.id)?s.notes:[i,...s.notes]}),"\u5DF2\u6062\u590D\u5907\u5FD8")})},onSaveNote:t=>{e||(Ye=2),ut(i=>({...i,notes:[t,...i.notes.filter(s=>s.id!==t.id)]}),"\u5907\u5FD8\u5DF2\u4FDD\u5B58")}})}function Ql(){Aa({modal:je,getState:()=>Ee,openModal:xn,toast:Nt,onStateReplaced:(n,e)=>{mr(n),Ui(Ee),Ye="home",yn="\u5168\u90E8",ln="\u5168\u90E8\u72B6\u6001",vn="\u5168\u90E8\u8303\u56F4",cn="\u5168\u90E8\u4F4D\u7F6E",Xt="",je.open&&je.close(),zn(),Nt(e)},onMutate:ut})}async function $h(){if(Ee)try{let n=await Ha(Ee.rev);if(!n)return;mr(n),(!je.open||je.classList.contains("viewer"))&&zn()}catch{}}rf(()=>$h());window.addEventListener("focus",()=>$h());document.addEventListener("visibilitychange",()=>{document.hidden||$h()});document.addEventListener("keydown",n=>{if(n.key!=="/"||n.ctrlKey||n.metaKey||n.altKey||n.isComposing||je.open||n.target.closest("input,select,textarea,[contenteditable]"))return;let e=Ie("main input[type=search]");e&&(n.preventDefault(),e.focus(),e.select())});document.addEventListener("click",n=>{Ds&&!n.target.closest(".locWrap")&&(Ds=!1,Ye===0&&Ee&&Tt());let e=n.target.closest("button");if(!e||!Ee)return;let t=e.dataset;if(e.id==="add")Ye===2?Jl():Ye==="spaces"?xo({modal:je,getState:()=>Ee,openModal:xn,onMutate:ut}):Ia();else if(e.id==="clear")Oh(i=>i.demo,{skipConfirm:!1});else if(e.id==="openSettings"||e.id==="settingsBtn")Ql();else if(e.id==="themeBtn"){let s=(document.documentElement.dataset.theme==="dark"?"dark":"light")==="dark"?"light":"dark";document.documentElement.dataset.theme=s,ut(r=>({...r,theme:s}),s==="dark"?"\u5DF2\u5207\u6362\u6DF1\u8272\u6A21\u5F0F":"\u5DF2\u5207\u6362\u6D45\u8272\u6A21\u5F0F",{keepModal:!0})}else if(t.page!==void 0)Ye==="home"&&t.page==="0"?(Xt="",r0()):t.page==="home"&&(Xt="",Lh=!1),Ye=t.page==="home"||t.page==="spaces"?t.page:Number(t.page),en=!1,Ds=!1,gn=gi,gt.clear(),zn(),window.scrollTo(0,0);else if(t.view!==void 0)Fi=t.view,Fi!=="grid"&&(en=!1,gt.clear()),Tt();else if(t.groupMode!==void 0)Gt=t.groupMode,Gt!=="single"&&(en=!1,gt.clear()),gn=gi,Tt();else if(t.comboStep!==void 0){let i=t.comboStep,s=Number(t.delta||1),r=Qn.groupsById.get(i),o=Ma(r,Qn.itemsByUid);if(o.length){let a=On.get(i)||0;On.set(i,((a+s)%o.length+o.length)%o.length),Tt()}}else if(t.comboPick!==void 0)On.set(t.comboPick,Number(t.comboIndex||0)),Tt();else if(t.comboLayer!==void 0){let i=t.comboId,s=Number(t.comboLayer);e.classList.contains("isFront")?Jg(i):(On.set(i,s),Tt())}else if(t.openCombo!==void 0)Jg(t.openCombo);else if(t.combo3d!==void 0){let i=t.combo3d,s=Number(t.itemId),r=Qn.groupsById.get(i),o=Ma(r,Qn.itemsByUid),a=Math.max(0,o.findIndex(l=>l.id===s));Hh(i,o,a)}else if(t.filter!==void 0)yn=t.filter,gn=gi,Tt();else if(t.pick!==void 0){let i=Number(t.pick);gt.has(i)?gt.delete(i):gt.add(i),Tt()}else if(t.show!==void 0)if(en&&Ye===0&&!je.open){let i=Number(t.show);gt.has(i)?gt.delete(i):gt.add(i),Tt()}else Us(In(t.show));else if(t.fav!==void 0){Dn("light");let i=Number(t.fav);ut(s=>({...s,items:s.items.map(r=>r.id===i?{...r,fav:!r.fav,updatedAt:new Date().toISOString()}:r)}),"",{keepModal:!0})}else if(t.markUsed!==void 0){let i=Number(t.markUsed),s=In(i),r=s?.status||"normal",o=Array.isArray(s?.statusHistory)?s.statusHistory.length:0;ut(a=>({...a,items:a.items.map(l=>l.id===i?{...l,status:"used",updatedAt:new Date().toISOString()}:l)}),"\u5DF2\u6807\u8BB0\u4E3A\u300C\u5DF2\u7528\u5B8C\u300D",{keepModal:!0,undoAction:()=>ut(a=>({...a,items:a.items.map(l=>l.id===i?{...l,status:r,statusHistory:Array.isArray(l.statusHistory)?l.statusHistory.slice(0,o):[],updatedAt:new Date().toISOString()}:l)}),"\u5DF2\u64A4\u9500\u72B6\u6001\u4FEE\u6539",{allowStatusHistoryOverride:!0})})}else if(t.markReturned!==void 0){let i=Number(t.markReturned),s=In(i);ut(r=>({...r,items:r.items.map(o=>o.id===i?{...o,status:"normal",lentTo:"",returnBy:"",updatedAt:new Date().toISOString()}:o)}),"\u5DF2\u6807\u8BB0\u4E3A\u5F52\u8FD8",{keepModal:!0,undoAction:()=>s?ut(r=>({...r,items:r.items.map(o=>o.id===i?{...o,status:"lent",lentTo:s.lentTo,returnBy:s.returnBy,updatedAt:new Date().toISOString()}:o)}),"\u5DF2\u6062\u590D\u501F\u51FA\u72B6\u6001"):null})}else if(t.note!==void 0)Jl(Ee.notes.find(i=>i.id===Number(t.note)),!!e.closest(".homeRail"));else if(t.toggle!==void 0){let i=Number(t.toggle),s=Ee.notes.find(r=>r.id===i);if(s&&!s.done&&s.repeat&&s.repeat!=="none"){let r=Zh(s.when,s.repeat),o=Date.now()+Math.floor(Math.random()*1e3)+1,a=`note-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`,l=new Date().toISOString(),c={...s,id:o,uid:a,spawnedNoteUid:"",updatedAt:l,done:!1,when:r};ut(u=>({...u,notes:[c,...u.notes.map(d=>d.id===i?{...d,done:!0,spawnedNoteUid:a,updatedAt:l}:d)]}),`\u5DF2\u5B8C\u6210\uFF0C\u5DF2\u751F\u6210\u4E0B\u6B21\u91CD\u590D\u5907\u5FD8\uFF08${r.replace("T"," ")}\uFF09`,{keepModal:!0,undoAction:()=>ut(u=>({...u,notes:u.notes.filter(d=>d.id!==o&&d.uid!==a).map(d=>d.id===i?{...d,done:!1,spawnedNoteUid:"",updatedAt:new Date().toISOString()}:d)}),"\u5DF2\u64A4\u9500\u672C\u6B21\u5B8C\u6210")})}else if(s&&s.done&&s.spawnedNoteUid){let r=s.spawnedNoteUid;ut(o=>({...o,notes:o.notes.filter(a=>!(a.uid===r&&!a.done)).map(a=>a.id===i?{...a,done:!1,spawnedNoteUid:"",updatedAt:new Date().toISOString()}:a)}),"\u5DF2\u64A4\u9500\u672C\u6B21\u5B8C\u6210\u5E76\u79FB\u9664\u81EA\u52A8\u751F\u6210\u7684\u4E0B\u6B21\u5907\u5FD8",{keepModal:!0})}else ut(r=>({...r,notes:r.notes.map(o=>o.id===i?{...o,done:!o.done,updatedAt:new Date().toISOString()}:o)}),"",{keepModal:!0})}});Mg({onEmergencyBackup:async()=>{if(!Ee)return;let n=await $s(Ee,{includeMeshes:!1});Gi(new Blob([JSON.stringify(n)],{type:"application/json"}),`mythings-emergency-${nt()}.json`)}});var Qg=nt();setInterval(()=>{Ee&&(nt()!==Qg?(Qg=nt(),zn(),Ui(Ee)):Ee.notificationsEnabled&&!ti()&&Ui(Ee))},3e4);af().then(n=>{mr(n);let e=new URLSearchParams(location.search),t=e.get("page"),i=e.get("space");i?(Ch(i),Ye="spaces"):t==="spaces"||t==="home"?Ye=t:(t==="0"||t==="1"||t==="2")&&(Ye=Number(t)),zn(),e.get("action")==="add"&&Ia(),Bf(),Uf(()=>{je.open?je.close():Ye!=="home"&&(Ye="home",zn())}),Ui(Ee)}).catch(()=>{Zl.textContent="\u8BF7\u5141\u8BB8\u6D4F\u89C8\u5668\u4F7F\u7528\u672C\u5730\u5B58\u50A8\u540E\u91CD\u8BD5"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

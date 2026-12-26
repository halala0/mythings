(()=>{var ya=null,oi=null,rg=0;function og(){return ya||(ya=new Promise((i,e)=>{if(window.textWorker){i(window.textWorker);return}let t=document.createElement("script");t.src="ai/text.js",t.onload=()=>i(window.textWorker),t.onerror=()=>{ya=null,e(Error("OCR unavailable"))},document.head.append(t)})),ya}function ag(i,e){return new Date(Date.UTC(i,e,0)).getUTCDate()}function so(i,{allowYearMonth:e=!1}={}){let t=String(i??"").trim(),n=t.match(/(?:^|[^\d])(20\d{2})[-/.年](\d{1,2})[-/.月](\d{1,2})日?(?!\d)|(?:^|[^\d])(20\d{2})(\d{2})(\d{2})(?!\d)/);if(n){let[s,r,o]=n[1]?n.slice(1,4):n.slice(4,7),a=`${s}-${r.padStart(2,"0")}-${o.padStart(2,"0")}`,l=new Date(a);return Number.isFinite(+l)&&l.toISOString().startsWith(a)?a:""}if(e){let s=t.match(/(?:^|[^\d])(20\d{2})[-/.年](\d{1,2})月?(?!\d)/);if(s){let r=Number(s[1]),o=Number(s[2]);if(o>=1&&o<=12){let a=ag(r,o);return`${r}-${String(o).padStart(2,"0")}-${String(a).padStart(2,"0")}`}}}return""}var cg=[["\u6570\u7801",/耳机|音箱|相机|电脑|手机|平板|键盘|鼠标|充电|硬盘|路由器|手柄|手表|显示|镜头|麦克风/],["\u7F8E\u5986",/乳液|精华|口红|防晒|面霜|香水|洁面|粉饼|眼霜|面膜|护手霜|化妆/],["\u836F\u54C1",/胶囊|药片|药膏|颗粒剂?|维生素|创可贴|滴眼液|口服液|退烧|感冒/],["\u65E5\u7528",/毛巾|水杯|钥匙|背包|雨伞|收纳|牙刷|洗发|沐浴|纸巾|保温杯|水壶/]];function lg(i){let e={},t=String(i??"").normalize("NFKC").split(/\r?\n/);for(let n of t){let s=n.trim();if(!s)continue;let r=s.replace(/\s+/g,""),o=r.match(/^(?:物品名称|产品名称|商品名称|品名|物品名|ITEM|PRODUCTNAME)[:：]?([\u4e00-\u9fffA-Za-z0-9·()\-]{2,40})$/i),a=r.match(/^(?:存放位置|收纳位置|存放地点|位置|LOCATION)[:：]?([\u4e00-\u9fffA-Za-z0-9·层号()\-]{2,50})$/i),l=r.match(/^(?:分类|类别)[:：]?(数码|美妆|日用|药品|其他)$/);if(o&&(e.item=o[1]),a&&(e.loc=a[1].replace(/抽居/g,"\u62BD\u5C49")),l&&(e.cat=l[1]),/^(?:生产日期|制造日期|出厂日期|MFG|MFD|PRO|PRODUCTIONDATE)/i.test(r))continue;let c=r.match(/(?:购买日期|购买时间|购入日期|购入时间|PURCHASEDATE|DATEOFPURCHASE)[:：.]?(.+)$/i);if(c&&!e.buy){let h=so(c[1],{allowYearMonth:!1});h&&(e.buy=h)}let u=r.match(/(?:到期日期|到期时间|到期日|有效期至|有效期限至|限用日期|保质期至|失效日期|EXPIRYDATE|EXPIRATIONDATE|EXPIRY|EXP|USEBY|BESTBEFORE)[:：.]?(.+)$/i);if(u&&!e.end){let h=so(u[1],{allowYearMonth:!0});h&&(e.end=h)}}if(e.buy&&e.end&&e.buy>e.end&&(delete e.buy,delete e.end),!e.cat&&e.item){for(let[n,s]of cg)if(s.test(e.item)){e.cat=n;break}}return e}async function ug(i){let t=i.naturalWidth||i.width,n=i.naturalHeight||i.height,s=Math.min(1,1200/Math.max(t,n,1)),r=document.createElement("canvas");r.width=Math.max(1,Math.round(t*s)),r.height=Math.max(1,Math.round(n*s));let o=r.getContext("2d");return o.fillStyle="white",o.fillRect(0,0,r.width,r.height),o.drawImage(i,0,0,r.width,r.height),(await new Promise(l=>r.toBlob(l,"image/png"))).arrayBuffer()}function yd(i,e,t,n){if(!oi){let r=URL.createObjectURL(i);oi=new Worker(r),URL.revokeObjectURL(r)}let s=++rg;return new Promise((r,o)=>{let a=()=>{oi?.terminate(),oi=null},l=()=>u({}),c=setTimeout(()=>{a(),u(null,Error("OCR timeout"))},25e3);function u(d,f){clearTimeout(c),n?.removeEventListener("abort",l),oi&&(oi.onmessage=null,oi.onerror=null),f?o(f):r(d)}if(n?.aborted){u({});return}n?.addEventListener("abort",l,{once:!0}),oi.onmessage=({data:d})=>{d.id&&d.id!==s||(d.error?(a(),u(null,Error(d.error))):u(lg(d.text)))},oi.onerror=d=>{a(),u(null,Error(d.message||"OCR worker error"))};let h=e.slice(0);oi.postMessage({id:s,buffer:h,psm:t},[h])})}async function Js(i,e){let[t,n]=await Promise.all([og(),ug(i)]);if(e?.aborted)return{};let s=await yd(t,n,"6",e);return e?.aborted||Object.keys(s).length>0?s:yd(t,n,"11",e)}var _d={};for(let[i,e]of Object.entries({\u6570\u7801:"481\u78C1\u5E26 482\u5F55\u97F3\u673A 485\u5149\u76D8\u673A 487\u624B\u673A 508\u952E\u76D8 527\u53F0\u5F0F\u7535\u8111 528\u7535\u8BDD 530\u7535\u5B50\u949F 531\u7535\u5B50\u624B\u8868 590\u638C\u4E0A\u7535\u8111 592\u786C\u76D8 598\u5BB6\u5EAD\u5F71\u9662 605\u97F3\u4E50\u64AD\u653E\u5668 613\u6E38\u620F\u624B\u67C4 620\u7B14\u8BB0\u672C\u7535\u8111 622\u955C\u5934\u76D6 632\u97F3\u7BB1 650\u9EA6\u514B\u98CE 662\u8C03\u5236\u89E3\u8C03\u5668 664\u663E\u793A\u5668 673\u9F20\u6807 681\u7B14\u8BB0\u672C\u7535\u8111 713\u590D\u5370\u673A 732\u76F8\u673A 742\u6253\u5370\u673A 745\u6295\u5F71\u4EEA 754\u6536\u97F3\u673A 759\u76F8\u673A 761\u9065\u63A7\u5668 782\u663E\u793A\u5668 826\u79D2\u8868 848\u5F55\u97F3\u673A 851\u7535\u89C6\u673A 872\u4E09\u811A\u67B6",\u7F8E\u5986:"551\u7C89\u997C 584\u53D1\u5939 585\u53D1\u80F6 589\u5439\u98CE\u673A 629\u53E3\u7EA2 631\u4E73\u6DB2 711\u9999\u6C34 838\u9632\u6652\u971C 903\u5047\u53D1",\u836F\u54C1:"419\u521B\u53EF\u8D34 648\u836F\u7BB1 720\u836F\u74F6",\u65E5\u7528:"398\u7B97\u76D8 401\u624B\u98CE\u7434 402\u5409\u4ED6 409\u65F6\u949F 411\u56F4\u88D9 412\u5783\u573E\u6876 414\u80CC\u5305 417\u6C14\u7403 418\u5706\u73E0\u7B14 422\u6760\u94C3 429\u68D2\u7403 430\u7BEE\u7403 433\u6CF3\u5E3D 434\u6BDB\u5DFE 438\u70E7\u676F 440\u5564\u9152\u74F6 441\u5564\u9152\u676F 443\u56F4\u5634 445\u6CF3\u8863 446\u6587\u4EF6\u5939 447\u671B\u8FDC\u955C 453\u4E66\u67DC 455\u74F6\u76D6 457\u9886\u7ED3 459\u5185\u8863 462\u626B\u5E1A 463\u6C34\u6876 464\u76AE\u5E26\u6263 470\u8721\u70DB 473\u5F00\u7F50\u5668 474\u5F00\u886B 477\u5DE5\u5177\u7BB1 478\u7EB8\u7BB1 486\u5927\u63D0\u7434 488\u94FE\u6761 492\u6536\u7EB3\u7BB1 493\u62BD\u5C49\u67DC 502\u6728\u5C50 503\u6447\u9152\u58F6 504\u9A6C\u514B\u676F 505\u5496\u5561\u673A 507\u5BC6\u7801\u9501 512\u5F00\u74F6\u5668 514\u9774\u5B50 515\u5E3D\u5B50 518\u5934\u76D4 519\u7BB1\u5B50 521\u7096\u9505 526\u4E66\u684C 529\u7EB8\u5C3F\u88E4 533\u62B9\u5E03 534\u6D17\u7897\u673A 539\u5730\u57AB 543\u54D1\u94C3 544\u7096\u9505 545\u7535\u98CE\u6247 546\u7535\u5409\u4ED6 549\u4FE1\u5C01 550\u5496\u5561\u673A 558\u957F\u7B1B 559\u6298\u53E0\u6905 563\u94A2\u7B14 567\u5E73\u5E95\u9505 572\u9AD8\u811A\u676F 574\u9AD8\u5C14\u592B\u7403 579\u94A2\u7434 587\u9524\u5B50 588\u6D17\u8863\u7BEE 591\u624B\u5E15 593\u53E3\u7434 600\u6302\u94A9 604\u6C99\u6F0F 606\u71A8\u6597 608\u725B\u4ED4\u88E4 610T\u6064 611\u62FC\u56FE 615\u62A4\u819D 618\u6C64\u52FA 619\u706F\u7F69 630\u4FBF\u978B 633\u653E\u5927\u955C 635\u6307\u5357\u9488 638\u8FDE\u88E4\u889C 643\u9762\u5177 647\u91CF\u676F 651\u5FAE\u6CE2\u7089 655\u77ED\u88D9 658\u624B\u5957 659\u6405\u62CC\u7897 671\u5C71\u5730\u8F66 672\u5E10\u7BF7 679\u9879\u94FE 695\u6302\u9501 696\u753B\u7B14 697\u7761\u8863 700\u7EB8\u5DFE 709\u7B14\u888B 710\u5377\u7B14\u5200 719\u5B58\u94B1\u7F50 721\u6795\u5934 722\u4E52\u4E53\u7403 725\u6C34\u58F6 728\u5851\u6599\u888B 735\u96E8\u8863 737\u996E\u6599\u74F6 738\u82B1\u76C6 740\u7535\u94BB 748\u624B\u63D0\u5305 750\u88AB\u5B50 752\u7403\u62CD 760\u51B0\u7BB1 767\u6A61\u76AE 768\u6A44\u6984\u7403 769\u5C3A\u5B50 770\u8FD0\u52A8\u978B 771\u4FDD\u9669\u7BB1 772\u522B\u9488 774\u51C9\u978B 778\u79E4 783\u87BA\u4E1D 784\u87BA\u4E1D\u5200 786\u7F1D\u7EAB\u673A 790\u8D2D\u7269\u7BEE 793\u6D74\u5E3D 797\u7761\u888B 804\u6D17\u624B\u6DB2\u74F6 805\u8DB3\u7403 806\u889C\u5B50 809\u6C64\u7897 811\u53D6\u6696\u5668 813\u9505\u94F2 824\u56F4\u5DFE 828\u6EE4\u7F51 831\u6C99\u53D1 834\u897F\u88C5 836\u592A\u9633\u955C 837\u592A\u9633\u955C 840\u62D6\u628A 841\u536B\u8863 842\u6CF3\u8863 846\u53F0\u706F 849\u8336\u58F6 850\u6BDB\u7ED2\u718A 852\u7F51\u7403 859\u70E4\u9762\u5305\u673A 868\u6258\u76D8 869\u98CE\u8863 879\u96E8\u4F1E 882\u5438\u5C18\u5668 883\u82B1\u74F6 889\u5C0F\u63D0\u7434 890\u6392\u7403 892\u6302\u949F 893\u94B1\u5305 897\u6D17\u8863\u673A 898\u6C34\u74F6 899\u6C34\u58F6 902\u54E8\u5B50 906\u9886\u5E26 907\u9152\u74F6 909\u7092\u9505 910\u6728\u52FA 917\u6F2B\u753B\u4E66 921\u4E66\u7C4D 923\u76D8\u5B50 968\u676F\u5B50 999\u536B\u751F\u7EB8",\u5176\u4ED6:"928\u51B0\u6DC7\u6DCB 930\u9762\u5305 937\u897F\u5170\u82B1 938\u83DC\u82B1 943\u9EC4\u74DC 945\u751C\u6912 947\u8611\u83C7 948\u82F9\u679C 949\u8349\u8393 950\u6A59\u5B50 951\u67E0\u6AAC 953\u83E0\u841D 954\u9999\u8549 957\u77F3\u69B4 963\u62AB\u8428 966\u7EA2\u9152 967\u5496\u5561 987\u7389\u7C73"}))for(let t of e.split(" "))_d[parseInt(t,10)]={category:i,name:t.replace(/^\d+/,"")};var xd={453:"\u4E66\u67DC",492:"\u6536\u7EB3\u7BB1",493:"\u62BD\u5C49\u67DC",495:"\u9910\u5177\u67DC",526:"\u4E66\u684C",532:"\u9910\u684C",553:"\u6587\u4EF6\u67DC",564:"\u5367\u5BA4",648:"\u836F\u7BB1",760:"\u51B0\u7BB1",831:"\u5BA2\u5385\u6C99\u53D1",885:"\u8863\u5E3D\u95F4",894:"\u8863\u67DC"},xa=null,fn=null,hg=0;function dg(){return xa||(xa=new Promise((i,e)=>{if(window.mythingsWorker){i(window.mythingsWorker);return}let t=document.createElement("script");t.src="ai/offline.js",t.onload=()=>i(window.mythingsWorker),t.onerror=()=>{xa=null,e(Error("\u6A21\u578B\u6587\u4EF6\u4E0D\u53EF\u7528"))},document.head.append(t)})),xa}function ro(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d",{willReadFrequently:!0})}function va(i,e,t){let n=ro(e),s=i.naturalWidth||i.width,r=i.naturalHeight||i.height,o=e/Math.max(s,r)*(t?1.12:1),a=t?s*o:e,l=t?r*o:e;n.fillStyle="white",n.fillRect(0,0,e,e),n.drawImage(i,(e-a)/2,(e-l)/2,a,l);let c=n.getImageData(0,0,e,e).data,u=e*e,h=new Float32Array(u*3);for(let d=0;d<3;d++){let f=[.485,.456,.406][d],g=[.229,.224,.225][d];for(let y=0;y<u;y++)h[y+d*u]=(c[y*4+d]/255-f)/g}return h}function vd(i,e){let t=i.naturalWidth||i.width,n=i.naturalHeight||i.height,s=ro(t,n);if(s.drawImage(i,0,0),e){let d=ro(320),f=d.createImageData(320,320);for(let g=0;g<e.length;g++)f.data[g*4+3]=255*((e[g]-.08)/.84);d.putImageData(f,0,0),s.globalCompositeOperation="destination-in",s.drawImage(d.canvas,0,0,t,n)}let r=s.getImageData(0,0,t,n).data,o=t,a=n,l=0,c=0,u=0;for(let d=0;d<n;d++)for(let f=0;f<t;f++)r[(d*t+f)*4+3]>100&&(o=Math.min(o,f),a=Math.min(a,d),l=Math.max(l,f),c=Math.max(c,d),u++);if(u<t*n*.012||u>t*n*.98)return"";let h=ro(l-o+1,c-a+1);return h.drawImage(s.canvas,-o,-a),h.canvas}async function Qs(i,e,t){let n=++hg,s=ro(32);s.drawImage(i,0,0,32,32);let r=s.getImageData(0,0,32,32).data,o=0;for(let h=3;h<r.length;h+=4)r[h]<32&&o++;let a=o>80,c=a?(()=>{let h=vd(i);return h&&e(h.toDataURL("image/webp",.94)),h||i})():i,u=await dg();if(!t?.aborted){if(!fn){let h=URL.createObjectURL(u);fn=new Worker(h),URL.revokeObjectURL(h)}return new Promise((h,d)=>{let f=()=>{fn?.terminate(),fn=null},g=()=>p(),y=setTimeout(()=>{f(),p(null,Error("\u5904\u7406\u8D85\u65F6"))},45e3);function p(b,w){clearTimeout(y),t?.removeEventListener("abort",g),fn&&fn._activeId===n&&(fn.onmessage=null,fn.onerror=null),w?d(w):h(b)}if(t?.aborted){p();return}t?.addEventListener("abort",g,{once:!0}),fn._activeId=n,fn.onerror=b=>{f(),p(null,Error(b.message||"Worker error"))};let m=[];fn.onmessage=({data:b})=>{if(b.id===n){if(b.error){f(),p(null,Error(b.error));return}if(b.mask){let w=vd(i,b.mask);e(w?w.toDataURL("image/webp",.94):""),fn.postMessage({id:n,cls:va(w||i,224,!0)});return}if(b.scene){let[w,x]=b.ranked[0],v=x>=.55&&xd[w]!==m[0]?.name?xd[w]:"";p({items:m,location:v});return}for(let[w,x]of b.ranked){let v=_d[w];v&&x>=.38&&x>=b.ranked[0][1]*.6&&!m.some(S=>S.name===v.name)&&m.push({...v,score:x})}a?p({items:m}):fn.postMessage({id:n,scene:!0,cls:va(i,224,!1)})}},fn.postMessage(a?{id:n,cls:va(c,224,!0)}:{id:n,seg:va(i,320,!1)})})}}var Kt=["\u6570\u7801","\u7F8E\u5986","\u65E5\u7528","\u836F\u54C1","\u5176\u4ED6"],Nl=["\u5934\u6234\u5F0F\u8033\u673A","\u73AB\u7470\u9999\u6C34","\u590D\u53E4\u76F8\u673A","\u6E38\u620F\u624B\u67C4","\u8FD0\u52A8\u624B\u8868","\u5907\u7528\u94A5\u5319","\u65C5\u884C\u80CC\u5305","\u7EF4\u751F\u7D20 C"],Ul=[0,1,0,0,0,2,2,3],Ti=["cabffc b7d8ff","ffc7dc ffdbc4","afd7ff 9ce7e6","d1c2fc f3ccf2","ffd395 ffcbad","fae5ac f9d9d3","aae2d3 bce9bc","bdcafb ddd4ff"],tr=["prism","ice","rose","gold"],nr=["\u8679\u5F69","\u51B0\u6676","\u73AB\u7470","\u9ED1\u91D1"],Ms=[{key:"normal",label:"\u6B63\u5E38",badge:"\u{1F7E2}",desc:"\u6B63\u5728\u4F7F\u7528\u6216\u5B58\u653E"},{key:"lent",label:"\u501F\u51FA",badge:"\u{1F7E1}",desc:"\u8BB0\u5F55\u501F\u7ED9\u8C01\u4E0E\u5F52\u8FD8\u65E5\u671F"},{key:"idle",label:"\u95F2\u7F6E",badge:"\u{1F535}",desc:"\u6682\u65F6\u4E0D\u7528"},{key:"used",label:"\u5DF2\u7528\u5B8C",badge:"\u26AA",desc:"\u4FDD\u7559\u5386\u53F2\u8BB0\u5F55"},{key:"archived",label:"\u5DF2\u5F52\u6863",badge:"\u{1F4E6}",desc:"\u6536\u5165\u5386\u53F2\u6536\u85CF\u518C"},{key:"lost",label:"\u627E\u4E0D\u5230",badge:"\u2753",desc:"\u6807\u8BB0\u9057\u5931\u7269\u54C1"}],bd=["\u{1F3E0}","\u{1F6CF}\uFE0F","\u{1F6CB}\uFE0F","\u{1F4DA}","\u{1F373}","\u{1F6AA}","\u{1F457}","\u{1F6C1}","\u{1F4E6}","\u{1F5C4}\uFE0F","\u{1F9F0}","\u{1F48A}"],Sd=[{value:0,label:"\u672A\u8BBE\u7F6E"},{value:3,label:"3 \u4E2A\u6708 (3M)"},{value:6,label:"6 \u4E2A\u6708 (6M)"},{value:9,label:"9 \u4E2A\u6708 (9M)"},{value:12,label:"12 \u4E2A\u6708 (12M)"},{value:18,label:"18 \u4E2A\u6708 (18M)"},{value:24,label:"24 \u4E2A\u6708 (24M)"}],er=[{key:"none",label:"\u4E0D\u91CD\u590D",rrule:""},{key:"daily",label:"\u6BCF\u5929",rrule:"FREQ=DAILY"},{key:"weekly",label:"\u6BCF\u5468",rrule:"FREQ=WEEKLY"},{key:"monthly",label:"\u6BCF\u6708",rrule:"FREQ=MONTHLY"},{key:"yearly",label:"\u6BCF\u5E74",rrule:"FREQ=YEARLY"}];function ao(i){return er.find(e=>e.key===i)||er[0]}function Dl(i,e){if(!i||!e||e<=0)return"";let t=String(i).match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!t)return"";let n=Number(t[1]),s=Number(t[2])-1,r=Number(t[3]),o=n*12+s+Math.round(Number(e)),a=Math.floor(o/12),l=o%12,c=new Date(Date.UTC(a,l+1,0)).getUTCDate(),u=Math.min(r,c);return`${a}-${String(l+1).padStart(2,"0")}-${String(u).padStart(2,"0")}`}function oo(i,e){if(!i)return"";let t=Date.parse(i);return Number.isFinite(t)?new Date(t+e*864e5).toISOString().slice(0,10):""}function Md(i,e,t=ht()){if(!e||e==="none")return"";let n=typeof i=="string"&&i.includes("T"),s=typeof i=="string"&&/^\d{4}-\d{2}-\d{2}/.test(i)?i.slice(0,10):t,r=n?i.slice(10):"T09:00",o=s;return e==="daily"?o=oo(s,1):e==="weekly"?o=oo(s,7):e==="monthly"?o=Dl(s,1):e==="yearly"&&(o=Dl(s,12)),o?o+r:""}function fg(i,e=30){let t=Number(i?.remindDays);return Number.isFinite(t)&&t>0?Math.min(365,Math.round(t)):Math.max(1,Number(e)||30)}function St(i,e=30){let t=i?.end||"",n=Number(i?.paoMonths)||0,s=i?.opened&&i?.openedAt&&n>0?Dl(i.openedAt,n):"",r="",o="";t&&s?s<=t?(r=s,o="pao"):(r=t,o="package"):s?(r=s,o="pao"):t&&(r=t,o="package");let a=fg(i,e),l=r?oo(r,-a):"";return{date:r,source:o,packageEnd:t,paoEnd:s,threshold:a,remindDate:l}}function ai(i){return Ms.find(e=>e.key===i)||Ms[0]}function Ji(i,e=30,t=ht()){let n=i.status||"normal",s=St(i,e);if(n!=="used"&&n!=="archived"&&s.date){let o=Vt(s.date,t);if(o<0)return{key:"expired",label:s.source==="pao"?"\u5F00\u5C01\u5DF2\u8FC7\u671F":"\u5DF2\u8FC7\u671F",badge:"\u{1F534}",raw:n,exp:s};if(o<=s.threshold)return{key:"expiring",label:s.source==="pao"?"\u5F00\u5C01\u4E34\u671F":"\u5373\u5C06\u8FC7\u671F",badge:"\u{1F7E0}",raw:n,exp:s}}return{...ai(n),raw:n,exp:s}}function Ei(){return[{id:"sp-bedroom",name:"\u5367\u5BA4",icon:"\u{1F6CF}\uFE0F",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-nightstand",name:"\u5E8A\u5934\u67DC",icon:"\u{1F5C4}\uFE0F",parentId:"sp-bedroom",hasPhoto:!1,pins:[]},{id:"sp-vanity",name:"\u68B3\u5986\u53F0",icon:"\u{1F5C4}\uFE0F",parentId:"sp-bedroom",hasPhoto:!1,pins:[]},{id:"sp-living",name:"\u5BA2\u5385",icon:"\u{1F6CB}\uFE0F",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-tvstand",name:"\u7535\u89C6\u67DC",icon:"\u{1F5C4}\uFE0F",parentId:"sp-living",hasPhoto:!1,pins:[]},{id:"sp-medbox",name:"\u836F\u7BB1",icon:"\u{1F48A}",parentId:"sp-living",hasPhoto:!1,pins:[]},{id:"sp-study",name:"\u4E66\u623F",icon:"\u{1F4DA}",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-showcase",name:"\u5C55\u793A\u67DC",icon:"\u{1F5C4}\uFE0F",parentId:"sp-study",hasPhoto:!1,pins:[]},{id:"sp-entry",name:"\u7384\u5173",icon:"\u{1F6AA}",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-entry-d1",name:"\u7B2C\u4E00\u5C42\u62BD\u5C49",icon:"\u{1F4E6}",parentId:"sp-entry",hasPhoto:!1,pins:[]},{id:"sp-closet",name:"\u8863\u5E3D\u95F4",icon:"\u{1F457}",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-closet-top",name:"\u9876\u5C42",icon:"\u{1F4E6}",parentId:"sp-closet",hasPhoto:!1,pins:[]}]}function Mt(i,e){if(!e||!Array.isArray(i))return"";let t=new Map(i.map(o=>[o.id,o])),n=[],s=t.get(e),r=new Set;for(;s&&!r.has(s.id);)r.add(s.id),n.unshift(s.name),s=s.parentId?t.get(s.parentId):null;return n.join(" \xB7 ")}function _a(i,e){let t=new Set([e]),n=!0;for(;n;){n=!1;for(let s of i||[])s.parentId&&t.has(s.parentId)&&!t.has(s.id)&&(t.add(s.id),n=!0)}return t}function ci(i,e,t){if(!t)return!0;let n=_a(e,t);if(i.spaceId&&n.has(i.spaceId))return!0;let s=Mt(e,t);if(!s)return!1;let r=String(i.loc||"").replace(/\s*·\s*/g," \xB7 ").trim();return r===s||r.startsWith(s+" \xB7 ")}var pg=["M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z","M5 10a7 7 0 0 1 14 0q0 6 2 7H3q2-1 2-7M10 21h4","M9 5H5v16h14V5h-4M9 3h6v4H9zM8 13l3 3 5-5","M12 4v16M4 12h16","M18 18l4 4M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0","M12 21S2 15 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8q0 6-10 13Z","M20 10q0 5-8 12Q4 15 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0","M5 5l14 14M19 5 5 19","M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7.4-2.1a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V19a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H5a2 2 0 1 1 0-4h.2a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h.1a1.7 1.7 0 0 0 1-1.5V5a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.1a1.7 1.7 0 0 0 1.5 1H19a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.5 1Z","M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z","M3 7.5 12 3l9 4.5-9 4.5-9-4.5Zm0 4.5 9 4.5 9-4.5M3 16.5 12 21l9-4.5"];function $t(i){return`<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${pg[i]}"/></svg>`}function W(i){return String(i??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function ht(i=0){let e=new Date;return e.setDate(e.getDate()+i),new Date(+e-e.getTimezoneOffset()*6e4).toISOString().slice(0,10)}function Vt(i,e=ht()){return i?Math.round((Date.parse(i)-Date.parse(e))/864e5):1/0}function Zt(i,e=ht()){let t=Vt(i,e);return Number.isFinite(t)?t<0?`\u5DF2\u8FC7\u671F ${Math.abs(t)} \u5929`:t===0?"\u4ECA\u5929\u5230\u671F":`${t} \u5929\u540E\u5230\u671F`:""}function wd(i=new Date().getHours()){return i<6?"\u591C\u6DF1\u4E86":i<11?"\u65E9\u4E0A\u597D":i<14?"\u4E2D\u5348\u597D":i<18?"\u4E0B\u5348\u597D":"\u665A\u4E0A\u597D"}function ba(i,e="model"){return String(i??"").replace(/[<>:"/\\|?*\x00-\x1f]/g,"_").replace(/\s+/g," ").trim().replace(/\.+$/,"").slice(0,80)||e}function Bl(i){return!i||i<1024?`${i||0} B`:i<1024*1024?`${(i/1024).toFixed(1)} KB`:`${(i/(1024*1024)).toFixed(2)} MB`}function Sa(){let i=[["\u5367\u5BA4 \xB7 \u5E8A\u5934\u67DC","sp-nightstand"],["\u5367\u5BA4 \xB7 \u68B3\u5986\u53F0","sp-vanity"],["\u4E66\u623F \xB7 \u5C55\u793A\u67DC","sp-showcase"],["\u5BA2\u5385 \xB7 \u7535\u89C6\u67DC","sp-tvstand"],["\u5367\u5BA4 \xB7 \u5E8A\u5934\u67DC","sp-nightstand"],["\u7384\u5173 \xB7 \u7B2C\u4E00\u5C42\u62BD\u5C49","sp-entry-d1"],["\u8863\u5E3D\u95F4 \xB7 \u9876\u5C42","sp-closet-top"],["\u5BA2\u5385 \xB7 \u836F\u7BB1","sp-medbox"]];return{version:3,rev:1,next:9,categories:[...Kt],dueThreshold:30,spaces:Ei(),notes:[],items:Nl.map((e,t)=>({id:t+1,k:t,name:e,cat:Kt[Ul[t]],loc:i[t][0],spaceId:i[t][1],status:"normal",lentTo:"",returnBy:"",locHistory:[],fav:t===0||t===2,end:t===1?ht(12):t===7?ht(5):"",buy:"",opened:!1,openedAt:"",paoMonths:t===1?12:0,remindDays:0,qty:1,price:"",memo:"",finish:"prism",hasPhoto:!1,hasCut:!1,hasExtra:!1,useCut:!1,photoRev:0,demo:!0}))}}function Ut(i){if(!i||typeof i!="string")return null;let e=i.match(/^data:([^;]+);base64,(.+)$/);if(!e)return null;let t=atob(e[2]),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return new Blob([n],{type:e[1]})}function Qi(i){return new Promise((e,t)=>{let n=new FileReader;n.onload=()=>e(String(n.result)),n.onerror=()=>t(n.error),n.readAsDataURL(i)})}async function Vn(i,e="image/webp",t=.9){return new Promise((n,s)=>{i.toBlob(r=>{r?n(r):s(Error("Canvas export failed"))},e,t)})}async function pn(i,e=420,t=.85){let n;try{if(i instanceof Blob)n=await createImageBitmap(i);else if(i instanceof HTMLCanvasElement||i instanceof HTMLImageElement){let o=i.naturalWidth||i.width,a=i.naturalHeight||i.height,l=Math.min(1,e/Math.max(o,a,1)),c=document.createElement("canvas");return c.width=Math.max(1,Math.round(o*l)),c.height=Math.max(1,Math.round(a*l)),c.getContext("2d").drawImage(i,0,0,c.width,c.height),await Vn(c,"image/webp",t)}else return null;let s=Math.min(1,e/Math.max(n.width,n.height,1)),r=document.createElement("canvas");return r.width=Math.max(1,Math.round(n.width*s)),r.height=Math.max(1,Math.round(n.height*s)),r.getContext("2d").drawImage(n,0,0,r.width,r.height),await Vn(r,"image/webp",t)}finally{n?.close()}}var Ma=[{key:"aurora",label:"\u6781\u5149\u7D2B",grad:"linear-gradient(135deg, #6849da 0%, #8f7bff 50%, #64c2ff 100%)"},{key:"sunset",label:"\u6696\u65E5\u73AB\u7470",grad:"linear-gradient(135deg, #e86f8c 0%, #f59f7f 55%, #ffd39b 100%)"},{key:"glacier",label:"\u6DF1\u6D77\u51B0\u6676",grad:"linear-gradient(135deg, #275d8c 0%, #4d9cd6 55%, #8ce2ec 100%)"},{key:"obsidian",label:"\u9ED1\u91D1\u5178\u85CF",grad:"linear-gradient(135deg, #161621 0%, #2f2a36 55%, #8c6628 100%)"}];function Td(i){return Ma.find(e=>e.key===i)||Ma[0]}function wa(i,e={}){let t=i.items||[],n=i.spaces||[],s=i.notes||[],r=t.filter(f=>!f.demo),o=t.some(f=>f.hasPhoto),a=n.some(f=>f.hasPhoto&&(f.pins||[]).length>0),l=t.some(f=>f.opened&&f.paoMonths>0),c=t.some(f=>St(f).date)&&s.length>0,u=(e.meshCount||0)>0,h=[{id:"first-card",icon:"\u2726",title:"\u521D\u5165\u85CF\u9986",desc:"\u62E5\u6709\u81F3\u5C11 1 \u4EF6\u6536\u85CF\u7269\u54C1",unlocked:t.length>=1,progress:`${Math.min(t.length,1)}/1`},{id:"collector-10",icon:"\u{1F48E}",title:"\u95EA\u5361\u85CF\u5BB6",desc:"\u6536\u85CF\u7269\u54C1\u8FBE\u5230 10 \u4EF6",unlocked:t.length>=10,progress:`${Math.min(t.length,10)}/10`},{id:"photo-maker",icon:"\u{1F4F8}",title:"\u5B9E\u62CD\u5236\u5361\u5E08",desc:"\u4F7F\u7528\u771F\u5B9E\u7167\u7247\u5236\u4F5C\u6536\u85CF\u5361",unlocked:o,progress:o?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210"},{id:"space-architect",icon:"\u{1F3E0}",title:"\u7A7A\u95F4\u89C4\u5212\u5E08",desc:"\u5EFA\u7ACB 5 \u4E2A\u4EE5\u4E0A\u7A7A\u95F4\u5E76\u4E0A\u4F20\u5B9E\u666F\u6807\u6CE8",unlocked:n.length>=5&&a,progress:a?"\u5DF2\u8FBE\u6210":`${n.length} \u7A7A\u95F4`},{id:"pao-keeper",icon:"\u{1F9F4}",title:"\u5F00\u5C01\u671F\u9650\u7BA1\u5BB6",desc:"\u4E3A\u7269\u54C1\u542F\u7528 PAO \u5F00\u5C01\u671F\u9650\u7BA1\u7406",unlocked:l,progress:l?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210"},{id:"time-master",icon:"\u23F0",title:"\u672A\u96E8\u7EF8\u7F2A",desc:"\u540C\u65F6\u7BA1\u7406\u5230\u671F\u7269\u54C1\u4E0E\u5907\u5FD8\u63D0\u9192",unlocked:c,progress:c?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210"},{id:"mesh-creator",icon:"\u{1F9CA}",title:"3D \u9020\u7269\u5E08",desc:"\u901A\u8FC7\u672C\u673A TripoSR \u751F\u6210 3D \u6A21\u578B",unlocked:u,progress:u?`${e.meshCount} \u4E2A`:"\u672A\u8FBE\u6210"},{id:"real-collection",icon:"\u{1F31F}",title:"\u751F\u6D3B\u56FE\u9274",desc:"\u4EB2\u624B\u5F55\u5165 5 \u4EF6\u81EA\u5DF1\u7684\u771F\u5B9E\u7269\u54C1",unlocked:r.length>=5,progress:`${Math.min(r.length,5)}/5`}],d=h.filter(f=>f.unlocked).length;return{list:h,unlockedCount:d,totalCount:h.length}}var es={mode:"local",endpoint:"https://api.openai.com/v1/chat/completions",model:"gpt-4o-mini",apiKey:""};function Ed(i){return!i||typeof i!="object"?{...es}:{mode:i.mode==="cloud"?"cloud":"local",endpoint:String(i.endpoint||es.endpoint),model:String(i.model||es.model),apiKey:""}}function mg(i){let e=String(i||"").trim(),t=e.match(/```(?:json)?\s*([\s\S]*?)```/i),n=t?t[1].trim():e,s=n.indexOf("{"),r=n.lastIndexOf("}");if(s<0||r<=s)throw Error("\u4E91\u7AEF\u8FD4\u56DE\u672A\u5305\u542B JSON \u5BF9\u8C61");return JSON.parse(n.slice(s,r+1))}function gg(i){let t=i.naturalWidth||i.width||1,n=i.naturalHeight||i.height||1,s=Math.min(1,1024/Math.max(t,n)),r=document.createElement("canvas");return r.width=Math.max(1,Math.round(t*s)),r.height=Math.max(1,Math.round(n*s)),r.getContext("2d").drawImage(i,0,0,r.width,r.height),r.toDataURL("image/jpeg",.85)}function yg(i,e=[]){if(!i||typeof i!="object")return{};let t={};if(typeof i.item=="string"&&i.item.trim()&&(t.item=i.item.trim().slice(0,60)),typeof i.cat=="string"&&e.includes(i.cat.trim())&&(t.cat=i.cat.trim()),typeof i.loc=="string"&&i.loc.trim()&&(t.loc=i.loc.trim().slice(0,100)),typeof i.buy=="string"){let s=so(i.buy,{allowYearMonth:!1});s&&(t.buy=s)}if(typeof i.end=="string"){let s=so(i.end,{allowYearMonth:!0});s&&(t.end=s)}let n=Number(i.paoMonths);return Number.isFinite(n)&&n>0&&n<=60&&(t.paoMonths=Math.round(n)),typeof i.memo=="string"&&i.memo.trim()&&(t.memo=i.memo.trim().slice(0,200)),t}async function Ta(i,e,t,n){if(!e||e.mode!=="cloud"||!e.endpoint||!e.apiKey)throw Error("\u4E91\u7AEF AI \u672A\u914D\u7F6E");let s=gg(i),r=["\u4F60\u662F\u4E2A\u4EBA\u7269\u54C1\u6536\u7EB3\u52A9\u624B\u3002\u8BF7\u8BC6\u522B\u56FE\u7247\u4E2D\u7684\u7269\u54C1\u548C\u5305\u88C5\u4FE1\u606F\uFF0C\u4EC5\u8FD4\u56DE JSON \u5BF9\u8C61\uFF0C\u4E0D\u8981\u5305\u542B\u989D\u5916\u89E3\u91CA\u3002","\u5B57\u6BB5\u8BF4\u660E\uFF1A",'- item: \u7269\u54C1\u540D\u79F0\uFF08\u5C3D\u91CF\u5305\u542B\u54C1\u724C\u548C\u5177\u4F53\u578B\u53F7/\u54C1\u540D\uFF0C\u5982 "Sony WH-1000XM5 \u8033\u673A" \u6216 "\u7406\u80A4\u6CC9 B5 \u4FEE\u62A4\u971C"\uFF09',`- cat: \u5FC5\u987B\u4ECE\u4EE5\u4E0B\u5206\u7C7B\u4E2D\u9009\u4E00\u4E2A\uFF1A${t.join("\u3001")}`,"- loc: \u82E5\u56FE\u4E2D\u53EF\u89C1\u5B58\u653E\u4F4D\u7F6E\u6216\u660E\u663E\u573A\u666F\uFF08\u5982\u4E66\u684C/\u8863\u67DC/\u51B0\u7BB1/\u836F\u7BB1\uFF09\u5219\u586B\u5199\uFF0C\u5426\u5219\u7559\u7A7A\u5B57\u7B26\u4E32","- buy: \u4EC5\u5728\u660E\u786E\u6807\u6709\u8D2D\u4E70\u65E5\u671F\u65F6\u586B\u5199 YYYY-MM-DD\uFF08\u4E0D\u8981\u628A\u751F\u4EA7\u65E5\u671F\u586B\u6210\u8D2D\u4E70\u65E5\u671F\uFF09\uFF0C\u5426\u5219\u7559\u7A7A","- end: \u5305\u88C5\u5230\u671F/\u6709\u6548\u671F\u81F3\uFF08YYYY-MM-DD \u6216 YYYY-MM\uFF09\uFF0C\u672A\u770B\u5230\u7559\u7A7A","- paoMonths: \u82E5\u5305\u88C5\u4E0A\u6709 6M/12M/24M \u5F00\u5C01\u56FE\u6807\u5219\u586B\u6570\u5B57\uFF0C\u5426\u5219 0","- memo: \u7B80\u77ED\u89C4\u683C\u6216\u8865\u5145\u8BF4\u660E\uFF08\u5982\u5BB9\u91CF/\u8272\u53F7\uFF09\uFF0C\u672A\u770B\u5230\u7559\u7A7A"].join(`
`),o=n?AbortSignal.any([n,AbortSignal.timeout(25e3)]):AbortSignal.timeout(25e3),a=await fetch(e.endpoint,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e.apiKey}`},body:JSON.stringify({model:e.model||es.model,temperature:.1,messages:[{role:"user",content:[{type:"text",text:r},{type:"image_url",image_url:{url:s}}]}]}),signal:o});if(!a.ok)throw Error(`\u4E91\u7AEF\u8BC6\u522B\u63A5\u53E3\u8FD4\u56DE HTTP ${a.status}`);let c=(await a.json())?.choices?.[0]?.message?.content||"",u=mg(c);return yg(u,t)}var xg=[["\u7F8E\u5986",/化妆品|护肤品?|彩妆|美妆|面霜|精华|口红|防晒|香水/],["\u836F\u54C1",/药品?|吃药|保健品|维生素|药箱/],["\u6570\u7801",/数码|电子产品?|电器|充电|耳机|相机|手机|电脑/],["\u65E5\u7528",/日用品?|生活用品?|日用|厨具|清洁/]],vg=/我的|家里|屋里|有没有|还有没有|还有|放在哪里|在哪里|在哪儿|在哪|放哪了?|放哪儿了?|在什么地方|什么位置|什么东西|哪些东西|哪些|有没有买|还回来了吗|还了吗|归还了吗|借给朋友的|借给别人的|借出去的?|上次|请问|帮我查一下|帮我找一下|查一下|找一下|看看|一下|一共|总共|多少|多少钱|总价|花了|过期了?|要过期|快过期|即将过期|已过期|下个月|下月|这个月|本月|本周|这周|今天|明天|未完成|待办|备忘|提醒|闲置的?|已用完的?|用完的?|已归档的?|归档的?|找不到的?|丢失的?|遗失的?|里有什么|里面有什么|有什么|的|了|吗|呢|啊|[？?！!，,。.\s]/g,Rd=["\u54EA\u4E9B\u5316\u5986\u54C1\u4E0B\u4E2A\u6708\u8981\u8FC7\u671F\uFF1F","\u501F\u51FA\u53BB\u7684\u4E1C\u897F\u6709\u54EA\u4E9B\uFF1F","\u5367\u5BA4\u91CC\u6709\u4EC0\u4E48\uFF1F","\u5BB6\u91CC\u4E00\u5171\u6709\u591A\u5C11\u4E1C\u897F\uFF1F","\u4ECA\u5929\u6709\u4EC0\u4E48\u5F85\u529E\uFF1F"];function _g(i,e=[]){for(let t of e)if(t&&i.includes(t))return t;for(let[t,n]of xg)if(n.test(i))return t;return""}function Ad(i,e=[],t=""){let n=String(i||"").toLowerCase();for(let s of e)s&&(n=n.replaceAll(s.toLowerCase()," "));return t&&(n=n.replaceAll(t.toLowerCase()," ")),n=n.replace(vg," ").trim(),n.split(/\s+/).map(s=>s.trim()).filter(s=>s.length>=1)}function Cd(i,e=0){let[t,n]=i.split("-").map(Number),s=t*12+(n-1)+e,r=Math.floor(s/12),o=s%12,a=`${r}-${String(o+1).padStart(2,"0")}-01`,l=new Date(Date.UTC(r,o+1,0)).getUTCDate(),c=`${r}-${String(o+1).padStart(2,"0")}-${String(l).padStart(2,"0")}`;return{start:a,end:c,label:`${r}\u5E74${o+1}\u6708`}}function Fl(i,e,t=[]){if(!e.length)return 0;let n=t.filter(o=>o.link===i.id).map(o=>o.text).join(" "),s=[i.name,i.loc,i.cat,i.memo||"",i.lentTo||"",n].join(" ").toLowerCase(),r=0;for(let o of e)if(i.name.toLowerCase().includes(o))r+=4;else if(s.includes(o))r+=2;else{let a=0;for(let l of o)l.trim()&&s.includes(l)&&a++;o.length>=2&&a>=Math.ceil(o.length*.6)&&(r+=1)}return r}function Ol(i){let e=String(i||"").trim();return e?/[？?]|在哪|放哪|有没有|还有|过期|借出|借给|还回来|找不到|闲置|用完|归档|有什么|多少|多少钱|待办|备忘/.test(e):!1}function kl(i,e,t=ht()){let n=String(i||"").trim();if(!n)return null;let s=e.items||[],r=e.notes||[],o=e.spaces||[],a=e.dueThreshold||30;if(/待办|备忘|提醒事项|记得做/.test(n)&&!/过期/.test(n)){let p=!/全部|已完成/.test(n),m=r.filter(w=>p?!w.done:!0);return{intent:"notes",answer:m.length?`\u5171\u6709 ${m.length} \u6761${p?"\u672A\u5B8C\u6210\u5F85\u529E":"\u5907\u5FD8"}\uFF1A${m.slice(0,3).map(w=>`\u300C${w.text}\u300D`).join("\u3001")}${m.length>3?" \u7B49":""}`:"\u76EE\u524D\u6CA1\u6709\u672A\u5B8C\u6210\u7684\u5F85\u529E\u5907\u5FD8\u3002",items:[],notes:m}}if(/(一共|总共).*(多少|几件)|花了多少钱|总价值|总金额/.test(n)){let p=s.reduce((w,x)=>w+(Number(x.qty)||1),0),m=s.reduce((w,x)=>{let v=Number(x.price);return Number.isFinite(v)&&v>0?w+v*(Number(x.qty)||1):w},0);return{intent:"summary",answer:`\u5F53\u524D\u5171\u6536\u5F55 ${s.length} \u79CD\u7269\u54C1\uFF08\u5408\u8BA1 ${p} \u4EF6\uFF09\uFF0C\u5206\u5E03\u4E8E ${o.length} \u4E2A\u7A7A\u95F4${m>0?`\uFF0C\u5DF2\u8BB0\u5F55\u603B\u4F30\u503C \xA5${m.toFixed(2)}`:""}\u3002`,items:s.slice(0,4),notes:[]}}let l=_g(n,e.categories||[]);if(/过期|临期|到期|保质期/.test(n)){let p=`${a} \u5929\u5185\u5373\u5C06\u8FC7\u671F\u6216\u5DF2\u8FC7\u671F`,m=(v,S)=>S<=v.threshold;if(/已过期/.test(n))p="\u5DF2\u8FC7\u671F",m=(v,S)=>S<0;else if(/下个月|下月/.test(n)){let v=Cd(t,1);p=`${v.label}\uFF08\u4E0B\u4E2A\u6708\uFF09\u5230\u671F`,m=S=>S.date>=v.start&&S.date<=v.end}else if(/这个月|本月/.test(n)){let v=Cd(t,0);p=`${v.label}\uFF08\u672C\u6708\uFF09\u5230\u671F`,m=S=>S.date>=v.start&&S.date<=v.end}else/本周|这周|7天|七天/.test(n)&&(p="7 \u5929\u5185\u5230\u671F",m=(v,S)=>S>=0&&S<=7);let b=s.filter(v=>{let S=v.status||"normal";if(S==="used"||S==="archived"||l&&v.cat!==l)return!1;let C=St(v,a);return C.date?m(C,Vt(C.date,t)):!1}).sort((v,S)=>Vt(St(v,a).date,t)-Vt(St(S,a).date,t)),w=l?`\u300C${l}\u300D\u5206\u7C7B\u4E2D`:"";return{intent:"expiry",answer:b.length?`${w}\u5171\u6709 ${b.length} \u4EF6\u7269\u54C1${p}\uFF1A${b.slice(0,4).map(v=>{let S=St(v,a);return`${v.name}\uFF08${S.date}\uFF0C${Zt(S.date,t)}\uFF09`}).join("\uFF1B")}`:`${w}\u6682\u672A\u53D1\u73B0${p}\u7684\u7269\u54C1\u3002`,items:b,notes:[]}}let c=/借出|借给|还回来|归还/.test(n)?"lent":/找不到|丢了|遗失/.test(n)?"lost":/闲置/.test(n)?"idle":/已用完|用完了/.test(n)?"used":/已归档|归档/.test(n)?"archived":"";if(c){let p=Ad(n,[],l),m=s.filter(x=>(x.status||"normal")===c);if(p.length){let x=m.filter(v=>Fl(v,p,r)>0);x.length&&(m=x)}let b=ai(c);if(c==="lent"){if(m.length)return{intent:"status",answer:`\u5F53\u524D\u6709 ${m.length} \u4EF6\u501F\u51FA\u672A\u8FD8\uFF1A${m.slice(0,4).map(S=>`${S.name}\uFF08${S.lentTo?`\u501F\u7ED9 ${S.lentTo}`:"\u5DF2\u501F\u51FA"}${S.returnBy?`\uFF0C\u9884\u8BA1 ${S.returnBy} \u5F52\u8FD8`:""}\uFF09`).join("\uFF1B")}\u3002`,items:m,notes:[]};let x=p.length?s.filter(v=>Fl(v,p,r)>0):[];if(x.length){let v=x[0];return{intent:"status",answer:`\u300C${v.name}\u300D\u76EE\u524D\u72B6\u6001\u4E3A\u300C${ai(v.status||"normal").label}\u300D\uFF0C\u5B58\u653E\u5728\u300C${v.loc}\u300D\uFF08\u672A\u6807\u8BB0\u4E3A\u501F\u51FA\uFF09\u3002`,items:x,notes:[]}}return{intent:"status",answer:"\u76EE\u524D\u6CA1\u6709\u6807\u8BB0\u4E3A\u300C\u501F\u51FA\u300D\u7684\u7269\u54C1\u3002",items:[],notes:[]}}return{intent:"status",answer:m.length?`\u72B6\u6001\u4E3A\u300C${b.badge} ${b.label}\u300D\u7684\u7269\u54C1\u5171 ${m.length} \u4EF6\uFF1A${m.slice(0,4).map(x=>x.name).join("\u3001")}`:`\u76EE\u524D\u6CA1\u6709\u72B6\u6001\u4E3A\u300C${b.label}\u300D\u7684\u7269\u54C1\u3002`,items:m,notes:[]}}let u=o.filter(p=>p.name&&n.includes(p.name));if(u.length&&/有什么|放了什么|里面|物品/.test(n)){u.sort((x,v)=>Mt(o,v.id).length-Mt(o,x.id).length);let p=u[0],m=Mt(o,p.id),b=s.filter(x=>ci(x,o,p.id));return{intent:"space",answer:b.length?`\u300C${m}\u300D\u5171\u6709 ${b.length} \u4EF6\u7269\u54C1\uFF1A${b.slice(0,5).map(x=>x.name).join("\u3001")}${b.length>5?" \u7B49":""}\u3002`:`\u300C${m}\u300D\u76EE\u524D\u8FD8\u6CA1\u6709\u6536\u5F55\u7269\u54C1\u3002`,items:b,notes:[]}}let h=Ad(n,u.map(p=>p.name),l),f=s.map(p=>({item:p,score:Fl(p,h,r)+(l&&p.cat===l?2:0)+(u.some(m=>ci(p,o,m.id))?2:0)})).filter(p=>p.score>0).sort((p,m)=>m.score-p.score).map(p=>p.item);if(!f.length)return{intent:"lookup",answer:`\u5728\u4F60\u7684\u6536\u85CF\u4E2D\u6CA1\u6709\u627E\u5230\u4E0E\u300C${h.join(" ")||n}\u300D\u5339\u914D\u7684\u7269\u54C1\u3002`,items:[],notes:[]};if(/有没有|还有没有|还有/.test(n)){let p=f.filter(b=>b.status!=="used"&&b.status!=="lost");return{intent:"stock",answer:p.length?`\u6709\uFF01\u627E\u5230 ${p.length} \u4EF6\u53EF\u7528\u7269\u54C1\uFF1A${p.slice(0,3).map(b=>`${b.name}\uFF08\u6570\u91CF ${b.qty||1}\uFF0C\u4F4D\u4E8E\u300C${b.loc}\u300D\uFF09`).join("\uFF1B")}\u3002`:`\u627E\u5230 ${f.length} \u6761\u76F8\u5173\u8BB0\u5F55\uFF0C\u4F46\u72B6\u6001\u5747\u4E3A\u300C\u5DF2\u7528\u5B8C\u300D\u6216\u300C\u627E\u4E0D\u5230\u300D\u3002`,items:f,notes:[]}}let g=f[0];return{intent:"lookup",answer:f.length===1?`\u300C${g.name}\u300D\u5B58\u653E\u5728\u300C${g.loc}\u300D\uFF08\u72B6\u6001\uFF1A${ai(g.status||"normal").label}\uFF09\u3002`:`\u627E\u5230 ${f.length} \u4EF6\u76F8\u5173\u7269\u54C1\uFF1A${f.slice(0,3).map(p=>`${p.name} \u2192 ${p.loc}`).join("\uFF1B")}${f.length>3?" \u7B49":""}\u3002`,items:f,notes:[]}}function Id(){return typeof window<"u"&&!!(window.SpeechRecognition||window.webkitSpeechRecognition)}function Pd({onInterim:i,onResult:e,onError:t,onEnd:n}={}){let s=window.SpeechRecognition||window.webkitSpeechRecognition;if(!s)return t?.("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u8BED\u97F3\u8F93\u5165"),null;let r=new s;r.lang="zh-CN",r.interimResults=!0,r.maxAlternatives=1;let o="";r.onresult=a=>{let l="";for(let u=a.resultIndex;u<a.results.length;u++){let h=a.results[u][0]?.transcript||"";a.results[u].isFinal?o+=h:l+=h}let c=(o+l).trim();c&&i?.(c),o.trim()&&e?.(o.trim())},r.onerror=a=>{let l=a?.error||"unknown",c={"not-allowed":"\u672A\u83B7\u5F97\u9EA6\u514B\u98CE\u6743\u9650","no-speech":"\u6CA1\u6709\u68C0\u6D4B\u5230\u8BED\u97F3\u8F93\u5165",network:"\u8BED\u97F3\u8BC6\u522B\u9700\u8981\u7F51\u7EDC\u8FDE\u63A5",aborted:""},u=l in c?c[l]:`\u8BED\u97F3\u8BC6\u522B\u5931\u8D25 (${l})`;u&&t?.(u)},r.onend=()=>{n?.(o.trim())};try{r.start()}catch(a){return t?.(a?.message||"\u65E0\u6CD5\u542F\u52A8\u8BED\u97F3\u8BC6\u522B"),null}return()=>{try{r.stop()}catch{}}}var bg="mythings-v1",mt="data",ws="rollback:last",Sg="mythings-sync-v1",Ea=null,ir=null,Ld=`${Date.now()}-${Math.random().toString(36).slice(2,8)}`,Un=new Map,zl=new Set,Mg=new Set(Ms.map(i=>i.key)),wg=new Set(er.map(i=>i.key));function jt(i){return new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)})}function co(i){return new Promise((e,t)=>{i.oncomplete=()=>e(),i.onabort=()=>t(i.error||Error("Transaction aborted")),i.onerror=()=>t(i.error||Error("Transaction failed"))})}function Dd(){if(ir||typeof BroadcastChannel>"u")return ir;try{ir=new BroadcastChannel(Sg),ir.onmessage=({data:i})=>{if(!(!i||i.sender===Ld))for(let e of zl)e(i)}}catch{ir=null}return ir}function Gn(i){let e=Dd();try{e?.postMessage({sender:Ld,rev:i,at:Date.now()})}catch{}}function Nd(i){return Dd(),zl.add(i),()=>zl.delete(i)}async function It(){if(Ea)return Ea;let i=indexedDB.open(bg,1);return i.onupgradeneeded=()=>{i.result.objectStoreNames.contains(mt)||i.result.createObjectStore(mt)},Ea=await jt(i),Ea}function _e(i,e){return`${i}:${e}`}function $n(i,e){return Un.get(_e(i,e))||""}function wn(i,e,t){let n=_e(i,e),s=Un.get(n);if(s&&URL.revokeObjectURL(s),t instanceof Blob){let r=URL.createObjectURL(t);return Un.set(n,r),r}return Un.delete(n),""}function Tg(i){for(let e of["photo","cut","thumb","extra"]){let t=_e(e,i),n=Un.get(t);n&&(URL.revokeObjectURL(n),Un.delete(t))}}function Eg(i){let e=_e("space-photo",i),t=Un.get(e);t&&(URL.revokeObjectURL(t),Un.delete(e))}function Ag(){for(let i of Un.values())URL.revokeObjectURL(i);Un.clear()}async function Tt(i){let t=(await It()).transaction(mt,"readonly");return jt(t.objectStore(mt).get(i))}async function Ud(i,e){let n=(await It()).transaction(mt,"readwrite");n.objectStore(mt).put(e,i),await co(n)}async function Bn(i,e=[]){let s=(await It()).transaction(mt,"readonly").objectStore(mt),r=[];for(let o of i)if(!(!o.hasPhoto&&!o.hasCut))for(let a of["thumb","cut","photo"]){if(a==="cut"&&!o.hasCut)continue;let l=_e(a,o.id);Un.has(l)||r.push(jt(s.get(l)).then(c=>{c instanceof Blob&&wn(a,o.id,c)}).catch(()=>{}))}for(let o of e){if(!o.hasPhoto)continue;let a=_e("space-photo",o.id);Un.has(a)||r.push(jt(s.get(a)).then(l=>{l instanceof Blob&&wn("space-photo",o.id,l)}).catch(()=>{}))}await Promise.all(r)}async function li(i,e){let t=$n(i,e);if(t)return t;let n=await Tt(_e(i,e));return n instanceof Blob?wn(i,e,n):""}function Bt(i){let e=Array.isArray(i.categories)&&i.categories.length?[...new Set(i.categories.map(g=>String(g).trim()).filter(Boolean))]:[...Kt],t=Number.isFinite(Number(i.dueThreshold))&&Number(i.dueThreshold)>0?Math.min(365,Math.max(1,Math.round(Number(i.dueThreshold)))):30,n=Array.isArray(i.spaces)&&i.spaces.length?i.spaces.map(g=>({id:String(g.id),name:String(g.name||"\u672A\u547D\u540D\u7A7A\u95F4"),icon:String(g.icon||"\u{1F4E6}"),parentId:g.parentId?String(g.parentId):null,hasPhoto:!!g.hasPhoto,updatedAt:String(g.updatedAt||"2026-01-01T00:00:00.000Z"),pins:Array.isArray(g.pins)?g.pins.map(y=>({id:String(y.id),x:Math.max(0,Math.min(1,Number(y.x)||.5)),y:Math.max(0,Math.min(1,Number(y.y)||.5)),label:String(y.label||""),childSpaceId:y.childSpaceId?String(y.childSpaceId):"",itemId:Number(y.itemId)||0})):[]})):Ei(),s=Array.isArray(i.items)?i.items.map(g=>({...g,uid:String(g.uid||`item-${g.id}`),updatedAt:String(g.updatedAt||"2026-01-01T00:00:00.000Z"),owner:String(g.owner||"\u6211"),shared:g.shared!==!1,finish:g.finish||"prism",status:Mg.has(g.status)?g.status:"normal",lentTo:String(g.lentTo||""),returnBy:String(g.returnBy||""),spaceId:g.spaceId?String(g.spaceId):"",locHistory:Array.isArray(g.locHistory)?g.locHistory.slice(-30):[],qty:Number.isFinite(Number(g.qty))&&Number(g.qty)>=0?Number(g.qty):1,unit:String(g.unit||""),minQty:Math.max(0,Math.min(9999,Math.round(Number(g.minQty)||0))),price:g.price??"",memo:g.memo??"",buy:g.buy||"",end:g.end||"",opened:!!g.opened,openedAt:String(g.openedAt||""),paoMonths:Math.max(0,Math.min(120,Math.round(Number(g.paoMonths)||0))),remindDays:Math.max(0,Math.min(365,Math.round(Number(g.remindDays)||0))),hasPhoto:!!(g.hasPhoto||g.photo),hasCut:!!(g.hasCut||g.cut),hasExtra:!!g.hasExtra,useCut:!!(g.useCut&&(g.hasCut||g.cut)),photoRev:Number(g.photoRev)||0})):[],r=Array.isArray(i.notes)?i.notes.map(g=>({...g,uid:String(g.uid||`note-${g.id}`),updatedAt:String(g.updatedAt||"2026-01-01T00:00:00.000Z"),repeat:wg.has(g.repeat)?g.repeat:"none",visibility:["private","family","member"].includes(g.visibility)?g.visibility:"private",visibleTo:String(g.visibleTo||"")})):[],o=i.theme==="dark"||i.theme==="light"?i.theme:"auto",a={title:String(i.album?.title||"\u6211\u7684\u6536\u85CF"),subtitle:String(i.album?.subtitle||"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361"),cover:String(i.album?.cover||"aurora")},l={mode:i.aiConfig?.mode==="cloud"?"cloud":"local",endpoint:String(i.aiConfig?.endpoint||"https://api.openai.com/v1/chat/completions"),model:String(i.aiConfig?.model||"gpt-4o-mini"),apiKey:String(i.aiConfig?.apiKey||"")},c={mode:["lan","webdav","custom"].includes(i.syncConfig?.mode)?i.syncConfig.mode:"lan",url:String(i.syncConfig?.url||"http://127.0.0.1:47831/sync/snapshot"),username:String(i.syncConfig?.username||""),password:String(i.syncConfig?.password||""),token:String(i.syncConfig?.token||""),lastSyncAt:String(i.syncConfig?.lastSyncAt||"")},u=Array.isArray(i.family?.members)&&i.family.members.length?[...new Set(i.family.members.map(g=>String(g).trim()).filter(Boolean))]:["\u6211","\u5BB6\u4EBA"],h={name:String(i.family?.name||"\u6211\u7684\u5BB6"),activeMember:String(i.family?.activeMember||u[0]||"\u6211"),members:u},d={items:i.tombstones?.items&&typeof i.tombstones.items=="object"?{...i.tombstones.items}:{},notes:i.tombstones?.notes&&typeof i.tombstones.notes=="object"?{...i.tombstones.notes}:{},spaces:i.tombstones?.spaces&&typeof i.tombstones.spaces=="object"?{...i.tombstones.spaces}:{}},f=s.reduce((g,y)=>Math.max(g,Number(y.id)||0),0);return{version:3,rev:Math.max(1,Number(i.rev)||1),next:Math.max(Number(i.next)||1,f+1),categories:e,dueThreshold:t,notificationsEnabled:!!i.notificationsEnabled,theme:o,album:a,aiConfig:l,syncConfig:c,family:h,tombstones:d,spaces:n,items:s,notes:r}}async function Bd(){let i=await It(),e=await Tt(1);if(!e){let o=Sa();return await Ud(1,o),o}let t=e.version!==3,n=[],s=[];for(let o of e.items||[]){let a={...o};if(typeof a.photo=="string"&&a.photo.startsWith("data:")){t=!0;let l=Ut(a.photo);if(l){n.push([_e("photo",a.id),l]);let c=await pn(l).catch(()=>null);c&&n.push([_e("thumb",a.id),c]),a.hasPhoto=!0}delete a.photo}else"photo"in a&&(t=!0,delete a.photo);if(typeof a.cut=="string"&&a.cut.startsWith("data:")){t=!0;let l=Ut(a.cut);l&&(n.push([_e("cut",a.id),l]),a.hasCut=!0),delete a.cut}else"cut"in a&&(t=!0,delete a.cut);s.push(a)}let r=Bt({...e,items:s});if(t){let o=i.transaction(mt,"readwrite"),a=o.objectStore(mt);for(let[l,c]of n)a.put(c,l);a.put(r,1),await co(o);for(let[l,c]of n){let[u,h]=l.split(":");wn(u,Number(h),c)}}return await Bn(r.items,r.spaces),r}async function lo(i){let e=await Tt(1);if(!e)return null;let t=Bt(e);return t.rev<=i?null:(await Bn(t.items,t.spaces),t)}async function Fd(i,e={}){let{mediaChanges:t=null,spaceMediaChange:n=null}=e,s=await It(),r=await new Promise((o,a)=>{let l=s.transaction(mt,"readwrite"),c=l.objectStore(mt),u=null,h=[],d=[];l.oncomplete=()=>o({state:u,removedItemIds:h,removedSpaceIds:d}),l.onabort=()=>a(l.error||Error("Transaction aborted")),l.onerror=()=>a(l.error||Error("Transaction failed"));let f=c.get(1);f.onsuccess=()=>{try{let g=f.result?Bt(f.result):Sa(),y=i(g),p=Bt({...y,rev:(g.rev||0)+1}),m=new Date().toISOString(),b=new Map(p.items.map(v=>[v.id,v])),w=new Set(p.notes.map(v=>v.id)),x=new Set(p.spaces.map(v=>v.id));for(let v of g.items){let S=b.get(v.id);S?(v.photoRev!==S.photoRev||v.hasPhoto!==S.hasPhoto||v.hasCut!==S.hasCut)&&c.delete(_e("mesh",v.id)):(h.push(v.id),v.uid&&(p.tombstones.items[v.uid]=m),c.delete(_e("photo",v.id)),c.delete(_e("cut",v.id)),c.delete(_e("thumb",v.id)),c.delete(_e("extra",v.id)),c.delete(_e("mesh",v.id)))}for(let v of g.notes)!w.has(v.id)&&v.uid&&(p.tombstones.notes[v.uid]=m);for(let v of g.spaces)x.has(v.id)||(d.push(v.id),p.tombstones.spaces[v.id]=m,c.delete(_e("space-photo",v.id)));if(t&&t.id!=null){let{id:v,photo:S,cut:C,thumb:L,extra:_}=t;S===null?c.delete(_e("photo",v)):S instanceof Blob&&c.put(S,_e("photo",v)),C===null?c.delete(_e("cut",v)):C instanceof Blob&&c.put(C,_e("cut",v)),L===null?c.delete(_e("thumb",v)):L instanceof Blob&&c.put(L,_e("thumb",v)),_===null?c.delete(_e("extra",v)):_ instanceof Blob&&c.put(_,_e("extra",v))}if(n&&n.spaceId){let{spaceId:v,photo:S}=n;S===null?c.delete(_e("space-photo",v)):S instanceof Blob&&c.put(S,_e("space-photo",v))}c.put(p,1),u=p}catch(g){l.abort(),a(g)}}});for(let o of r.removedItemIds)Tg(o);for(let o of r.removedSpaceIds)Eg(o);if(t&&t.id!=null){let{id:o,photo:a,cut:l,thumb:c,extra:u}=t;a!==void 0&&wn("photo",o,a),l!==void 0&&wn("cut",o,l),c!==void 0&&wn("thumb",o,c),u!==void 0&&wn("extra",o,u)}if(n&&n.spaceId){let{spaceId:o,photo:a}=n;a!==void 0&&wn("space-photo",o,a)}return await Bn(r.state.items,r.state.spaces),Gn(r.state.rev),r.state}async function Od(i){let n=(await It()).transaction(mt,"readonly").objectStore(mt),[s,r,o,a,l]=await Promise.all([jt(n.get(_e("photo",i))),jt(n.get(_e("cut",i))),jt(n.get(_e("thumb",i))),jt(n.get(_e("extra",i))),jt(n.get(_e("mesh",i)))]);return{photo:s,cut:r,thumb:o,extra:a,mesh:l}}async function kd(i,e,t){let n=await It(),s=await new Promise((r,o)=>{let a=n.transaction(mt,"readwrite"),l=a.objectStore(mt),c=null;a.oncomplete=()=>r(c),a.onabort=()=>o(a.error||Error("Restore aborted")),a.onerror=()=>o(a.error||Error("Restore failed"));let u=l.get(1);u.onsuccess=()=>{let h=u.result?Bt(u.result):Sa(),d=new Set(h.items.map(y=>y.id)),f=i.filter(y=>!d.has(y.id)),g=h.notes.map(y=>e.has(y.id)&&y.link===0?{...y,link:e.get(y.id)}:y);c=Bt({...h,rev:(h.rev||0)+1,items:[...f,...h.items],notes:g});for(let[y,p]of t)p.photo instanceof Blob&&l.put(p.photo,_e("photo",y)),p.cut instanceof Blob&&l.put(p.cut,_e("cut",y)),p.thumb instanceof Blob&&l.put(p.thumb,_e("thumb",y)),p.extra instanceof Blob&&l.put(p.extra,_e("extra",y)),p.mesh instanceof ArrayBuffer&&l.put(p.mesh,_e("mesh",y));l.put(c,1)}});for(let[r,o]of t)o.photo instanceof Blob&&wn("photo",r,o.photo),o.cut instanceof Blob&&wn("cut",r,o.cut),o.thumb instanceof Blob&&wn("thumb",r,o.thumb),o.extra instanceof Blob&&wn("extra",r,o.extra);return Gn(s.rev),s}async function zd(i){return Tt(_e("mesh",i))}async function Hd(i,e){let n=(await It()).transaction(mt,"readwrite"),s=n.objectStore(mt),o=(await jt(s.get(1)))?.items?.find(a=>a.id===i.id);if(!o||o.photoRev!==i.photoRev||!o.hasPhoto)throw n.abort(),Error("\u7167\u7247\u5DF2\u66F4\u6362\u6216\u7269\u54C1\u5DF2\u5220\u9664");s.put(e,_e("mesh",i.id)),await co(n)}async function Vd(){let t=(await It()).transaction(mt,"readonly").objectStore(mt),n=await jt(t.getAllKeys()),s=0,r=0,o=0,a=0;for(let l of n){if(typeof l!="string"||l===ws)continue;let c=await jt(t.get(l));l.startsWith("mesh:")&&c instanceof ArrayBuffer?(a++,o+=c.byteLength):c instanceof Blob&&(r++,s+=c.size)}return{photoCount:r,photoBytes:s,meshCount:a,meshBytes:o}}async function Gd(){let e=(await It()).transaction(mt,"readwrite"),t=e.objectStore(mt),n=await jt(t.getAllKeys()),s=0;for(let r of n)typeof r=="string"&&r.startsWith("mesh:")&&(t.delete(r),s++);return await co(e),s}async function $d(){let t=(await It()).transaction(mt,"readonly").objectStore(mt),n=await jt(t.getAllKeys()),s=[],r=null;for(let o of n){if(o===ws)continue;let a=await jt(t.get(o));o===1?r=a:typeof o=="string"&&s.push([o,a])}return{savedAt:new Date().toISOString(),state:r,media:s}}async function Wd(){let i=await $d();return i&&i.state&&await Ud(ws,i),i}async function qd(){let i=await Tt(ws);return!i||!i.state?null:{savedAt:i.savedAt,itemCount:i.state.items?.length||0,noteCount:i.state.notes?.length||0}}async function Hl(i,e,{saveRollback:t=!0}={}){let n=t?await $d():null,s=await It(),r=await Tt(1),o=Math.max(Number(r?.rev)||1,Number(i.rev)||1)+1,a=Bt({...i,rev:o}),l=s.transaction(mt,"readwrite"),c=l.objectStore(mt),u=await jt(c.getAllKeys());for(let h of u)h!==ws&&c.delete(h);n&&n.state&&c.put(n,ws);for(let[h,d]of e)c.put(d,h);return c.put(a,1),await co(l),Ag(),await Bn(a.items,a.spaces),Gn(a.rev),a}async function Xd(){let i=await Tt(ws);if(!i||!i.state)throw Error("\u6CA1\u6709\u53EF\u56DE\u6EDA\u7684\u81EA\u52A8\u5907\u4EFD");return Hl(i.state,i.media||[],{saveRollback:!1})}var Aa="http://127.0.0.1:47831",Cg={idle:"\u5C31\u7EEA",starting:"\u6B63\u5728\u542F\u52A8\u5EFA\u6A21\u8FDB\u7A0B\u2026",loading_model:"\u6B63\u5728\u52A0\u8F7D TripoSR \u6743\u91CD\u2026",reconstructing:"\u6B63\u5728\u8FDB\u884C\u5355\u56FE 3D \u91CD\u5EFA\u2026",extracting_mesh:"\u6B63\u5728\u63D0\u53D6\u4E09\u7EF4\u7F51\u683C\u4E0E\u5E73\u6ED1\u2026",exporting:"\u6B63\u5728\u5BFC\u51FA GLB \u6A21\u578B\u2026",cancelling:"\u6B63\u5728\u53D6\u6D88\u2026"};function Yd(i,e){let t=Cg[i]||"\u6B63\u5728\u672C\u673A\u5EFA\u6A21\u2026";return e>0?`${t} (${Math.round(e)}s)`:t}function uo(){return new Promise((i,e)=>{let t=document.createElement("script");t.onload=()=>{t.remove(),window.localModelKey?i(window.localModelKey):e(Error("\u542F\u52A8\u670D\u52A1"))},t.onerror=()=>{t.remove(),e(Error("\u542F\u52A8\u670D\u52A1"))},t.src="local3d/session.js?v="+Date.now(),document.head.append(t)})}async function Vl(){try{let i=await fetch(`${Aa}/health`,{signal:AbortSignal.timeout(1500)});return i.ok?await i.json():{ok:!1}}catch{return{ok:!1}}}async function Kd(){let i=await uo();return(await fetch(`${Aa}/cancel`,{method:"POST",headers:{"X-Mythings":i},signal:AbortSignal.timeout(5e3)})).ok}async function Zd(){let i=await uo();return(await fetch(`${Aa}/shutdown`,{method:"POST",headers:{"X-Mythings":i},signal:AbortSignal.timeout(5e3)})).ok}async function jd(i,{onProgress:e,signal:t}={}){let n=await uo(),s=(i.hasCut?await Tt(_e("cut",i.id)):null)||await Tt(_e("photo",i.id));if(!(s instanceof Blob))throw Error("\u627E\u4E0D\u5230\u7269\u54C1\u7167\u7247\u6570\u636E");let r=null;typeof e=="function"&&(r=setInterval(async()=>{let l=await Vl();l.ok&&l.busy&&e(l.stage,l.elapsed)},1200));let o=t?AbortSignal.any([t,AbortSignal.timeout(25e4)]):AbortSignal.timeout(25e4);try{let a=await fetch(`${Aa}/generate`,{method:"POST",headers:{"X-Mythings":n},body:s,signal:o});if(!a.ok)throw a.status===499?Error("\u5DF2\u53D6\u6D88\u5EFA\u6A21"):a.status===409?Error("\u6B63\u5728\u751F\u6210\u5176\u4ED6\u6A21\u578B\uFF0C\u8BF7\u7A0D\u5019"):a.status===403?Error("\u542F\u52A8\u670D\u52A1"):a.status===504?Error("\u5EFA\u6A21\u8D85\u65F6\uFF0C\u8BF7\u68C0\u67E5\u663E\u5B58\u6216\u91CD\u8BD5"):Error("\u5EFA\u6A21\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7167\u7247\u548C\u663E\u5B58\u540E\u91CD\u8BD5");let l=await a.arrayBuffer();if(l.byteLength<12||new DataView(l).getUint32(0)!==1735152710)throw Error("\u6A21\u578B\u6570\u636E\u5F02\u5E38");return await Hd(i,l),l}finally{r&&clearInterval(r)}}var Ra={mode:"lan",url:"http://127.0.0.1:47831/sync/snapshot",username:"",password:"",token:"",includeMeshes:!1,lastSyncAt:""};function Qd(i){return!i||typeof i!="object"?{...Ra}:{mode:["lan","webdav","custom"].includes(i.mode)?i.mode:"lan",url:String(i.url||Ra.url),username:String(i.username||""),password:"",token:"",includeMeshes:!!i.includeMeshes,lastSyncAt:String(i.lastSyncAt||"")}}function mn(i){let e=Date.parse(i||"");return Number.isFinite(e)?e:0}function Ca(i,e){return mn(i)>=mn(e)?i:e}function Ai(i,e,t){let n=i?.[e];return n?mn(n)>=mn(t):!1}function Gl(i,e,t=90){let n=Date.now()-t*864e5,s={},r=new Set([...Object.keys(i||{}),...Object.keys(e||{})]);for(let o of r){let a=i?.[o],l=e?.[o],c=a&&l?Ca(a,l):a||l;c&&mn(c)>=n&&(s[o]=c)}return s}function Rg(i){if(typeof i!="string"||!i.length)return null;let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.byteLength<12||new DataView(t.buffer).getUint32(0)!==1735152710?null:t.buffer}function Jd(i,e){let t=Gl(i.tombstones?.items,e.tombstones?.items),n=Gl(i.tombstones?.notes,e.tombstones?.notes),s=Gl(i.tombstones?.spaces,e.tombstones?.spaces),r=mn(i.syncConfig?.lastSyncAt),o=Math.max(Number(i.next)||1,...(i.items||[]).map(E=>Number(E.id)||0),0)+1,a=new Map((i.items||[]).map(E=>[E.uid||`legacy-${E.id}`,E])),l=new Map((e.items||[]).map(E=>[E.uid||`legacy-${E.id}`,E])),c=new Set([...a.keys(),...l.keys()]),u=[],h=new Map,d=[],f=[],g={addedItems:0,updatedItems:0,deletedItems:0,addedNotes:0,updatedNotes:0,updatedSpaces:0,deletedSpaces:0,conflicts:0};for(let E of c){let P=a.get(E),N=l.get(E);if(P&&N){let U=Ca(P.updatedAt,N.updatedAt);if(Ai(t,E,U)){g.deletedItems++;continue}let $=mn(P.updatedAt),z=mn(N.updatedAt);r>0&&$>r&&z>r&&(P.name!==N.name||P.loc!==N.loc||P.status!==N.status)&&f.push({uid:E,localName:P.name,remoteName:N.name,winner:z>$?"remote":"local"}),z>$||z===$&&`${N.name}|${N.loc}`>`${P.name}|${P.loc}`?(u.push({...N,id:P.id,uid:E}),h.set(N.id,P.id),d.push({remoteId:N.id,targetId:P.id}),g.updatedItems++):(u.push({...P,uid:E}),h.set(N.id,P.id))}else if(P){if(Ai(t,E,P.updatedAt)){g.deletedItems++;continue}u.push({...P,uid:E})}else if(N){if(Ai(t,E,N.updatedAt))continue;let U=o++;u.push({...N,id:U,uid:E,demo:!1}),h.set(N.id,U),d.push({remoteId:N.id,targetId:U}),g.addedItems++}}u.sort((E,P)=>mn(P.updatedAt)-mn(E.updatedAt)||P.id-E.id);let y=new Map((i.notes||[]).map(E=>[E.uid||`note-${E.id}`,E])),p=new Map((e.notes||[]).map(E=>[E.uid||`note-${E.id}`,E])),m=new Set([...y.keys(),...p.keys()]),b=[],w=Date.now(),x=new Set;for(let E of m){let P=y.get(E),N=p.get(E),U=null;if(P&&N){let $=Ca(P.updatedAt,N.updatedAt);if(Ai(n,E,$))continue;mn(N.updatedAt)>mn(P.updatedAt)?(U={...N,id:P.id,uid:E,link:h.get(N.link)||P.link||0},g.updatedNotes++):U={...P,uid:E}}else if(P){if(Ai(n,E,P.updatedAt))continue;U={...P,uid:E}}else if(N){if(Ai(n,E,N.updatedAt))continue;let $=N.id;(!$||x.has($))&&($=w++),U={...N,id:$,uid:E,link:h.get(N.link)||0},g.addedNotes++}U&&(x.has(U.id)&&(U.id=w++),x.add(U.id),b.push(U))}let v=new Map((i.spaces||Ei()).map(E=>[E.id,E])),S=new Map((e.spaces||[]).map(E=>[E.id,E])),C=new Set([...v.keys(),...S.keys()]),L=[],_=[];for(let E of C){let P=v.get(E),N=S.get(E);if(P&&N){let U=Ca(P.updatedAt,N.updatedAt);if(Ai(s,E,U)){g.deletedSpaces++;continue}let $=mn(P.updatedAt),z=mn(N.updatedAt);z>$||z===$&&N.name>P.name?(L.push({...N}),N.hasPhoto&&_.push(E),g.updatedSpaces++):L.push({...P})}else if(P){if(Ai(s,E,P.updatedAt)){g.deletedSpaces++;continue}L.push({...P})}else if(N){if(Ai(s,E,N.updatedAt))continue;L.push({...N}),N.hasPhoto&&_.push(E),g.updatedSpaces++}}g.conflicts=f.length;let T=[...new Set([...i.categories||[],...e.categories||[]])],D=[...new Set([...i.family?.members||["\u6211","\u5BB6\u4EBA"],...e.family?.members||[]])];return{state:{...i,version:3,next:o,categories:T,spaces:L.length?L:Ei(),family:{...i.family||{name:"\u6211\u7684\u5BB6",activeMember:"\u6211"},members:D},tombstones:{items:t,notes:n,spaces:s},items:u,notes:b},remoteMediaToCopy:d,remoteSpacePhotosToCopy:_,conflicts:f,stats:g}}async function Ig(i){let e={"Content-Type":"application/json"};if(i.mode==="lan")if(i.token)e.Authorization=`Bearer ${i.token}`;else{let t=await uo().catch(()=>"");t&&(e["X-Mythings"]=t)}else i.mode==="webdav"?(i.username||i.password)&&(e.Authorization="Basic "+btoa(unescape(encodeURIComponent(`${i.username}:${i.password}`)))):i.mode==="custom"&&i.token&&(e.Authorization=`Bearer ${i.token}`);return e}async function ef(i,e,{includeMeshes:t}={}){let n=String(e?.url||"").trim();if(!n)throw Error("\u8BF7\u5148\u914D\u7F6E\u540C\u6B65\u5730\u5740");let s=t!==void 0?!!t:!!e.includeMeshes,r=await Ig(e),o=null,a=await fetch(n,{method:"GET",headers:r,signal:AbortSignal.timeout(25e3)});if(a.status===200){let x=await a.text();if(x.trim()){let v=JSON.parse(x);o=$l(v)}}else if(a.status!==404)throw Error(`\u62C9\u53D6\u8FDC\u7AEF\u540C\u6B65\u6570\u636E\u5931\u8D25\uFF08HTTP ${a.status}\uFF09`);let l=await Tt(1),c=l?Bt(l):i;o&&await Wd();let u=c,h={addedItems:0,updatedItems:0,deletedItems:0,addedNotes:0,updatedNotes:0,updatedSpaces:0,deletedSpaces:0,conflicts:0},d=[];if(o){let x=Jd(c,{...o,items:o.items,notes:o.notes,spaces:o.spaces||[],tombstones:o.tombstones||{items:{},notes:{},spaces:{}}});u=x.state,h=x.stats;for(let{remoteId:v,targetId:S}of x.remoteMediaToCopy){let C=o.media?.[String(v)];if(C){if(C.photo){let L=Ut(C.photo);if(L){d.push([_e("photo",S),L]);let _=await pn(L).catch(()=>null);_&&d.push([_e("thumb",S),_])}}if(C.cut){let L=Ut(C.cut);L&&d.push([_e("cut",S),L])}if(C.extra){let L=Ut(C.extra);L&&d.push([_e("extra",S),L])}if(s&&C.mesh){let L=Rg(C.mesh);L&&d.push([_e("mesh",S),L])}}}for(let v of x.remoteSpacePhotosToCopy){let S=o.spaceMedia?.[v];if(S){let C=Ut(S);C&&d.push([_e("space-photo",v),C])}}}let f=Bt({...u,rev:(c.rev||1)+1,syncConfig:{...e,includeMeshes:s}}),g=await sr(f,{includeMeshes:s});if(o)for(let{remoteId:x,targetId:v}of Jd(c,{...o,items:o.items,notes:o.notes,spaces:o.spaces||[],tombstones:o.tombstones||{items:{},notes:{},spaces:{}}}).remoteMediaToCopy){let S=o.media?.[String(x)];S&&!g.media[String(v)]&&(g.media[String(v)]=s?S:{photo:S.photo,cut:S.cut,extra:S.extra})}let y=await fetch(n,{method:"PUT",headers:r,body:JSON.stringify(g),signal:AbortSignal.timeout(45e3)});if(!y.ok)throw Error(`\u4E0A\u4F20\u540C\u6B65\u5FEB\u7167\u5931\u8D25\uFF08HTTP ${y.status}\uFF09\uFF0C\u672C\u5730\u540C\u6B65\u65F6\u95F4\u672A\u66F4\u65B0`);let p=Bt({...f,syncConfig:{...e,includeMeshes:s,lastSyncAt:new Date().toISOString()}}),b=(await It()).transaction("data","readwrite"),w=b.objectStore("data");for(let[x,v]of d)w.put(v,x);return w.put(p,1),await new Promise((x,v)=>{b.oncomplete=x,b.onabort=()=>v(b.error||Error("\u540C\u6B65\u5199\u5165\u672C\u5730\u5931\u8D25")),b.onerror=()=>v(b.error||Error("\u540C\u6B65\u5199\u5165\u672C\u5730\u5931\u8D25"))}),await Bn(p.items,p.spaces),Gn(p.rev),{state:p,stats:h,createdRemote:!o}}var Pg=new Set([1,2,3]);function Lg(i){let e=new Uint8Array(i),t=[],n=32768;for(let s=0;s<e.length;s+=n)t.push(String.fromCharCode(...e.subarray(s,s+n)));return btoa(t.join(""))}function tf(i){if(typeof i!="string"||!i.length)throw Error("3D \u6A21\u578B\u7F16\u7801\u6570\u636E\u4E3A\u7A7A");let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);if(t.byteLength<12||new DataView(t.buffer).getUint32(0)!==1735152710)throw Error("3D \u6A21\u578B\u4E8C\u8FDB\u5236\u5934\u6821\u9A8C\u5931\u8D25");return t.buffer}function Ci(i,e){if(typeof i!="string"||!/^data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+$/.test(i))throw Error(`\u5907\u4EFD\u5A92\u4F53\u6587\u4EF6\u635F\u574F\uFF08${e}\uFF09`);let t=Ut(i);if(!t||t.size===0)throw Error(`\u65E0\u6CD5\u89E3\u7801\u5907\u4EFD\u56FE\u7247\uFF08${e}\uFF09`);return t}async function sr(i,{includeMeshes:e=!1}={}){let t={},n={},s=0,r=0;for(let a of i.items){let l={};if(a.hasPhoto){let c=await Tt(_e("photo",a.id));c instanceof Blob&&(l.photo=await Qi(c),s++)}if(a.hasCut){let c=await Tt(_e("cut",a.id));c instanceof Blob&&(l.cut=await Qi(c),s++)}if(a.hasExtra){let c=await Tt(_e("extra",a.id));c instanceof Blob&&(l.extra=await Qi(c),s++)}if(e){let c=await Tt(_e("mesh",a.id));c instanceof ArrayBuffer&&(l.mesh=Lg(c),r++)}Object.keys(l).length&&(t[String(a.id)]=l)}for(let a of i.spaces||[]){if(!a.hasPhoto)continue;let l=await Tt(_e("space-photo",a.id));l instanceof Blob&&(n[String(a.id)]=await Qi(l),s++)}let o={...i,aiConfig:Ed(i.aiConfig),syncConfig:Qd(i.syncConfig)};return{format:"mythings-backup",version:3,exportedAt:new Date().toISOString(),meta:{itemCount:i.items.length,noteCount:i.notes.length,spaceCount:(i.spaces||[]).length,mediaCount:s,meshCount:r},state:o,media:t,spaceMedia:n}}function $l(i){if(!i||typeof i!="object"||Array.isArray(i))throw Error("\u5907\u4EFD\u6587\u4EF6\u683C\u5F0F\u65E0\u6548\uFF08\u975E JSON \u5BF9\u8C61\uFF09");if(i.format!=="mythings-backup")throw Error("\u4E0D\u662F\u6709\u6548\u7684 mythings \u5907\u4EFD\u6587\u4EF6\uFF08format \u4E0D\u5339\u914D\uFF09");if(typeof i.version!="number"||!Pg.has(i.version))throw Error(`\u4E0D\u652F\u6301\u7684\u5907\u4EFD\u7248\u672C\uFF1A${String(i.version??"\u7F3A\u5931")}\uFF08\u4EC5\u652F\u6301 v1\uFF5Ev3\uFF09`);if(!i.state||typeof i.state!="object"||Array.isArray(i.state))throw Error("\u5907\u4EFD\u4E2D\u7F3A\u5C11 state \u6570\u636E");if(!Array.isArray(i.state.items))throw Error("\u5907\u4EFD\u4E2D\u7F3A\u5C11\u7269\u54C1\u5217\u8868 items");let e=i.state.items.map((c,u)=>{if(!c||typeof c!="object"||Array.isArray(c))throw Error(`\u5907\u4EFD\u6570\u636E\u635F\u574F\uFF1A\u7B2C ${u+1} \u6761\u7269\u54C1\u4E0D\u662F\u6709\u6548\u5BF9\u8C61`);let h=Number(c.id);if(!Number.isInteger(h)||h<=0)throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u6761\u7269\u54C1\u7F3A\u5C11\u6709\u6548 id`);if(typeof c.name!="string"||!c.name.trim())throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u6761\u7269\u54C1\u7F3A\u5C11\u540D\u79F0`);if(typeof c.loc!="string")throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u6761\u7269\u54C1\u7F3A\u5C11\u4F4D\u7F6E\u5B57\u6BB5`);return{...c,id:h}});if(i.state.notes!==void 0&&!Array.isArray(i.state.notes))throw Error("\u5907\u4EFD\u4E2D notes \u5B57\u6BB5\u683C\u5F0F\u65E0\u6548");let t=(i.state.notes||[]).map((c,u)=>{if(!c||typeof c!="object"||typeof c.text!="string")throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u6761\u5907\u5FD8\u683C\u5F0F\u9519\u8BEF`);return{...c}});if(i.state.spaces!==void 0&&!Array.isArray(i.state.spaces))throw Error("\u5907\u4EFD\u4E2D spaces \u5B57\u6BB5\u683C\u5F0F\u65E0\u6548");let n=Array.isArray(i.state.spaces)?i.state.spaces.map((c,u)=>{if(!c||typeof c!="object"||!c.id||typeof c.name!="string")throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u4E2A\u7A7A\u95F4\u683C\u5F0F\u9519\u8BEF`);return{...c}}):null;if(i.meta&&typeof i.meta=="object"){if(typeof i.meta.itemCount=="number"&&i.meta.itemCount!==e.length)throw Error(`\u5907\u4EFD\u5B8C\u6574\u6027\u6821\u9A8C\u5931\u8D25\uFF1A\u58F0\u660E ${i.meta.itemCount} \u4EF6\u7269\u54C1\uFF0C\u5B9E\u9645\u4E3A ${e.length} \u4EF6`);if(typeof i.meta.noteCount=="number"&&i.meta.noteCount!==t.length)throw Error(`\u5907\u4EFD\u5B8C\u6574\u6027\u6821\u9A8C\u5931\u8D25\uFF1A\u58F0\u660E ${i.meta.noteCount} \u6761\u5907\u5FD8\uFF0C\u5B9E\u9645\u4E3A ${t.length} \u6761`)}if(i.media!==void 0&&(typeof i.media!="object"||Array.isArray(i.media)))throw Error("\u5907\u4EFD\u4E2D media \u5B57\u6BB5\u683C\u5F0F\u65E0\u6548");let s=i.media||{},r=0,o=0;for(let[c,u]of Object.entries(s)){if(!u||typeof u!="object")throw Error(`\u5907\u4EFD\u5A92\u4F53\u7D22\u5F15 #${c} \u635F\u574F`);u.photo!==void 0&&(Ci(u.photo,`\u7269\u54C1#${c}\u539F\u56FE`),r++),u.cut!==void 0&&(Ci(u.cut,`\u7269\u54C1#${c}\u62A0\u56FE`),r++),u.extra!==void 0&&(Ci(u.extra,`\u7269\u54C1#${c}\u9644\u56FE`),r++),u.mesh!==void 0&&(tf(u.mesh),o++)}let a=i.spaceMedia&&typeof i.spaceMedia=="object"?i.spaceMedia:{};for(let[c,u]of Object.entries(a))Ci(u,`\u7A7A\u95F4#${c}\u7167\u7247`),r++;let l=Array.isArray(i.state.categories)&&i.state.categories.length?[...new Set(i.state.categories.map(c=>String(c).trim()).filter(Boolean))]:[...Kt];return{version:i.version,exportedAt:typeof i.exportedAt=="string"?i.exportedAt:"",items:e,notes:t,spaces:n,family:i.state.family||null,tombstones:i.state.tombstones||{items:{},notes:{}},categories:l,dueThreshold:Number(i.state.dueThreshold)||30,media:s,spaceMedia:a,summary:{itemCount:e.length,noteCount:t.length,spaceCount:n?n.length:0,imageCount:r,meshCount:o,sampleNames:e.slice(0,5).map(c=>c.name)}}}function nf(i){let e;try{e=JSON.parse(i)}catch{throw Error("\u5907\u4EFD\u6587\u4EF6\u4E0D\u662F\u5408\u6CD5\u7684 JSON \u6587\u672C")}return $l(e)}function Dg(i,e){let t=Math.max(i.next||1,...i.items.map(f=>Number(f.id)||0),0)+1,n=new Map,s=[];for(let f of e.items){let g=t++;n.set(f.id,g),s.push({...f,id:g,demo:!1})}let r=new Set(i.notes.map(f=>f.id)),o=Date.now(),a=e.notes.map(f=>{let g=f.id;return(!g||r.has(g))&&(g=o++),r.add(g),{...f,id:g,link:f.link&&n.has(f.link)?n.get(f.link):0}}),l=i.spaces||Ei(),c=new Set(l.map(f=>f.id)),u=[...l],h=[];for(let f of e.spaces||[])c.has(f.id)||(u.push({...f}),c.add(f.id),h.push(f.id));let d=[...new Set([...i.categories,...e.categories])];return{state:{...i,version:3,next:t,categories:d,spaces:u,items:[...s,...i.items],notes:[...a,...i.notes]},idMap:n,addedSpaceIds:h}}async function sf(i,e,t="merge"){let n=[],s=async(g,y)=>{let p=e.media[String(g)];if(p){if(p.photo){let m=Ci(p.photo,`\u7269\u54C1#${g}\u539F\u56FE`);n.push([_e("photo",y),m]);let b=await pn(m).catch(()=>null);b&&n.push([_e("thumb",y),b])}p.cut&&n.push([_e("cut",y),Ci(p.cut,`\u7269\u54C1#${g}\u62A0\u56FE`)]),p.extra&&n.push([_e("extra",y),Ci(p.extra,`\u7269\u54C1#${g}\u9644\u56FE`)]),p.mesh&&n.push([_e("mesh",y),tf(p.mesh)])}};if(t==="replace"){if(e.items.length===0&&i.items.length>0)throw Error("\u62D2\u7EDD\u7528\u7A7A\u7269\u54C1\u5907\u4EFD\u8986\u76D6\u73B0\u6709\u6570\u636E\uFF0C\u8BF7\u68C0\u67E5\u5907\u4EFD\u6587\u4EF6");for(let m of e.items)await s(m.id,m.id);for(let[m,b]of Object.entries(e.spaceMedia||{}))n.push([_e("space-photo",m),Ci(b,`\u7A7A\u95F4#${m}`)]);let y={version:3,next:e.items.reduce((m,b)=>Math.max(m,Number(b.id)||0),0)+1,categories:e.categories,dueThreshold:e.dueThreshold,spaces:e.spaces||Ei(),items:e.items,notes:e.notes};return{state:await Hl(y,n,{saveRollback:!0}),importedItems:e.items.length,importedNotes:e.notes.length}}let r=await Tt(1),o=r?Bt(r):i,{state:a,idMap:l,addedSpaceIds:c}=Dg(o,e);for(let[g,y]of l.entries())await s(g,y);for(let g of c){let y=e.spaceMedia?.[g];y&&n.push([_e("space-photo",g),Ci(y,`\u7A7A\u95F4#${g}`)])}let u=Bt({...a,rev:(o.rev||1)+1}),d=(await It()).transaction("data","readwrite"),f=d.objectStore("data");for(let[g,y]of n)f.put(y,g);return f.put(u,1),await new Promise((g,y)=>{d.oncomplete=g,d.onabort=()=>y(d.error||Error("\u5BFC\u5165\u5931\u8D25\uFF0C\u5B58\u50A8\u7A7A\u95F4\u53EF\u80FD\u4E0D\u8DB3")),d.onerror=()=>y(d.error||Error("\u5BFC\u5165\u5931\u8D25"))}),await Bn(u.items,u.spaces),Gn(u.rev),{state:u,importedItems:e.items.length,importedNotes:e.notes.length}}function rr(i){return String(i??"").replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n")}function Ia(i){let e=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//mythings//Local Inventory//ZH","CALSCALE:GREGORIAN"],t=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z");for(let n of i.items){let s=n.status||"normal";if(s==="used"||s==="archived")continue;let r=St(n,i.dueThreshold||30);if(!r.date)continue;let o=r.date.replace(/-/g,""),a=r.source==="pao"?"[\u5F00\u5C01\u5230\u671F]":"[\u5230\u671F]";e.push("BEGIN:VEVENT",`UID:mythings-item-${n.id}@local`,`DTSTAMP:${t}`,`DTSTART;VALUE=DATE:${o}`,`SUMMARY:${rr(`${a} ${n.name}`)}`,`LOCATION:${rr(n.loc)}`,`DESCRIPTION:${rr(`\u5206\u7C7B\uFF1A${n.cat}${r.source==="pao"?`
\u5F00\u5C01\u65E5\u671F\uFF1A${n.openedAt}\uFF08${n.paoMonths}\u4E2A\u6708\uFF09`:""}${n.memo?`
\u5907\u6CE8\uFF1A`+n.memo:""}`)}`,"END:VEVENT")}for(let n of i.notes){if(n.done||!n.when)continue;let s=n.when.replace(/[-:]/g,"")+"00",r=i.items.find(a=>a.id===n.link),o=ao(n.repeat);e.push("BEGIN:VEVENT",`UID:mythings-note-${n.id}@local`,`DTSTAMP:${t}`,`DTSTART:${s}`,...o.rrule?[`RRULE:${o.rrule}`]:[],`SUMMARY:${rr(`[\u5907\u5FD8] ${n.text}`)}`,...r?[`LOCATION:${rr(r.loc)}`]:[],`DESCRIPTION:${rr(r?`\u5173\u8054\u7269\u54C1\uFF1A${r.name}`:"mythings \u5907\u5FD8")}`,"END:VEVENT")}return e.push("END:VCALENDAR"),e.join(`\r
`)+`\r
`}function Ts(i,e){let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}function Pa(){return`mythings-backup-${ht()}.json`}function Wl(i,e=6){let t=new Set,n=[];for(let s of i.items||[]){let r=String(s.loc||"").trim();if(r&&!t.has(r)&&(t.add(r),n.push({loc:r,spaceId:s.spaceId||""}),n.length>=e))break}return n}function rf(i){let{modal:e,getState:t,openModal:n,onCommitMutate:s,onSwitchFullEdit:r,toast:o}=i,a=t(),l=a.categories||Kt,c=Wl(a,6),u=a.spaces||[],h=null,d=null,f=null,g="",y=l[0]||"\u5176\u4ED6",p=c[0]?.spaceId||"",m=null,b=[],w=T=>{let D=URL.createObjectURL(T);return b.push(D),D};n("\u26A1 \u5FEB\u901F\u8BB0\u5F55",`<form id="quickAddForm" class="quickForm">
      <button type="button" class="quickPhotoBox" id="quickPhotoBtn">
        <img id="quickPhotoImg" alt="\u9884\u89C8" hidden>
        <div id="quickPhotoPlaceholder">
          <span class="quickCamIcon">\u{1F4F7}</span>
          <b>\u70B9\u51FB\u62CD\u7167 / \u9009\u62E9\u7167\u7247</b>
          <small>AI \u81EA\u52A8\u8BC6\u522B\u540D\u79F0\u4E0E\u62A0\u56FE\uFF08\u53EF\u8DF3\u8FC7\u76F4\u63A5\u8F93\u5165\uFF09</small>
        </div>
      </button>
      <div id="quickAiHint" class="scanHelp" style="text-align:center;margin:6px 0"></div>

      <label>\u7269\u54C1\u540D\u79F0
        <input name="item" id="quickItemName" required maxlength="60" placeholder="\u4F8B\u5982 \u84DD\u7259\u8033\u673A\u3001\u62A4\u624B\u971C">
      </label>

      <label>\u5B58\u653E\u4F4D\u7F6E
        <input name="loc" id="quickItemLoc" required maxlength="100" placeholder="\u4F8B\u5982 \u5367\u5BA4 \xB7 \u5E8A\u5934\u67DC" value="${W(c[0]?.loc||"")}">
      </label>

      ${c.length?`<div class="quickRecent">
              <small>\u6700\u8FD1\u4F7F\u7528\uFF1A</small>
              <div class="quickChips">
                ${c.map(T=>`<button type="button" class="promptChip" data-quick-loc="${W(T.loc)}" data-quick-space="${W(T.spaceId)}">${W(T.loc)}</button>`).join("")}
              </div>
            </div>`:""}

      <div class="row between" style="margin-top:14px">
        <button type="button" class="soft slim" id="quickMoreBtn">\uFE40 \u66F4\u591A\u4FE1\u606F\uFF08\u5B8C\u6574\u8868\u5355\uFF09</button>
        <button type="submit" class="primary" id="quickSaveBtn" style="flex:1">\u2726 \u6536\u5165\u5361\u518C</button>
      </div>
    </form>`);let x=e.querySelector("#quickAddForm"),v=e.querySelector("#quickItemName"),S=e.querySelector("#quickItemLoc"),C=e.querySelector("#quickAiHint"),L=e.querySelector("#quickPhotoImg"),_=e.querySelector("#quickPhotoPlaceholder");e.onclose=()=>{m?.abort();for(let T of b)URL.revokeObjectURL(T);b.length=0},e.querySelectorAll("[data-quick-loc]").forEach(T=>{T.onclick=()=>{S.value=T.dataset.quickLoc,p=T.dataset.quickSpace||""}}),e.querySelector("#quickPhotoBtn").onclick=()=>{let T=document.createElement("input");T.type="file",T.accept="image/*",T.onchange=async()=>{if(!T.files?.length)return;m?.abort(),m=new AbortController;let D=m.signal;C.textContent="\u6B63\u5728\u538B\u7F29\u5E76\u8BC6\u522B\u7269\u54C1\u2026";try{let F=await createImageBitmap(T.files[0]),E=document.createElement("canvas"),P=Math.min(1,1400/Math.max(F.width,F.height));E.width=Math.max(1,Math.round(F.width*P)),E.height=Math.max(1,Math.round(F.height*P)),E.getContext("2d").drawImage(F,0,0,E.width,E.height),F.close(),h=await Vn(E,"image/webp",.9),d=await pn(E,420,.85),f=null,g=w(h),L.src=g,L.hidden=!1,_.hidden=!0;let N=t(),U=N.aiConfig?.mode==="cloud"&&!!N.aiConfig?.apiKey,$=Js(E,D),z=Qs(E,Ee=>{if(D.aborted||!Ee)return;let be=Ut(Ee);be&&(f=be,L.src=w(be))},D),J=U?Ta(E,N.aiConfig,l,D):Promise.resolve(null),[se,ee,he]=await Promise.allSettled([z,$,J]);if(D.aborted)return;let Se=se.status==="fulfilled"?se.value?.items?.[0]:null,De=ee.status==="fulfilled"?ee.value||{}:{},Be=he.status==="fulfilled"&&he.value?he.value:{},Z=Be.item||De.item||Se?.name||"",j=Be.cat||De.cat||Se?.category||"",re=Be.loc||De.loc||(se.status==="fulfilled"?se.value?.location:"");Z&&!v.value.trim()&&(v.value=Z,v.classList.add("autofilled")),j&&l.includes(j)&&(y=j),re&&!S.value.trim()&&(S.value=re,S.classList.add("autofilled")),C.textContent=Z?`AI \u2726 \u5DF2\u8BC6\u522B\uFF1A${Z}\uFF08${y}\uFF09`:"\u7167\u7247\u5DF2\u5C31\u7EEA\uFF0C\u8BF7\u586B\u5199\u540D\u79F0\u4FDD\u5B58"}catch{C.textContent="\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u7167\u7247\uFF0C\u8BF7\u6362\u7528 JPG / PNG"}},T.click()},e.querySelector("#quickMoreBtn").onclick=()=>{let T={name:v.value.trim(),loc:S.value.trim(),cat:y,spaceId:p};m?.abort(),r(T)},x.onsubmit=async T=>{T.preventDefault();let D=v.value.trim(),F=S.value.trim();if(!D||!F){o("\u8BF7\u586B\u5199\u7269\u54C1\u540D\u79F0\u548C\u5B58\u653E\u4F4D\u7F6E");return}m?.abort();let E=t(),P=await lo(E.rev);P&&(E=P);let N=E.next,U=p;if(!U||Mt(u,U)!==F){let ee=u.find(he=>Mt(u,he.id)===F);U=ee?ee.id:""}let $=!!h,z=!!f,J={id:N,uid:`item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,updatedAt:new Date().toISOString(),owner:E.family?.activeMember||"\u6211",shared:!0,k:0,name:D,loc:F,spaceId:U,status:"normal",lentTo:"",returnBy:"",locHistory:[],finish:"prism",cat:y,buy:"",end:"",opened:!1,openedAt:"",paoMonths:0,remindDays:0,qty:1,unit:"",minQty:0,price:"",memo:"",fav:!1,hasPhoto:$,hasCut:z,hasExtra:!1,useCut:z,photoRev:$?1:0,demo:!1},se=$?{id:N,photo:h,thumb:d,cut:f||null}:null;await s(ee=>({...ee,next:Math.max(ee.next,N+1),items:[J,...ee.items]}),`\u2726 \u300C${D}\u300D\u5DF2\u6536\u5165\u5361\u518C`,{added:!0,mediaChanges:se})},setTimeout(()=>v.focus(),50)}function of(i){let{modal:e,getState:t,openModal:n,onStateUpdated:s,toast:r}=i,o=t(),a=o.spaces||[],l=o.categories||Kt,c=Wl(o,5),u=[],h=new AbortController,d=!1,f=!0;n("\u{1F4F7} \u8FDE\u7EED\u62CD\u7167\u6279\u91CF\u5165\u5E93",`<div class="batchCapture">
      <p class="scanHelp">\u6574\u7406\u623F\u95F4\u65F6\uFF0C\u5148\u9009\u5B9A\u4E00\u4E2A\u5B58\u653E\u4F4D\u7F6E\uFF0C\u7136\u540E\u8FDE\u7EED\u62CD\u6444\u6216\u4E00\u6B21\u9009\u4E2D\u591A\u5F20\u7269\u54C1\u7167\u7247\uFF0C\u540E\u53F0\u9010\u5F20\u8BC6\u522B\uFF0C\u6700\u540E\u4E00\u952E\u751F\u6210\u591A\u5F20\u6536\u85CF\u5361\u3002</p>
      <div class="row wrapRow">
        <label>\u5F52\u5C5E\u7A7A\u95F4\uFF08\u9009\u586B\uFF09
          <select id="bcSpace">
            <option value="">\u4E0D\u7ED1\u5B9A\u7A7A\u95F4\u6811</option>
            ${a.map(v=>`<option value="${W(v.id)}">${W(v.icon)} ${W(Mt(a,v.id))}</option>`).join("")}
          </select>
        </label>
        <label>\u7EDF\u4E00\u5B58\u653E\u4F4D\u7F6E
          <input id="bcLoc" required maxlength="100" placeholder="\u4F8B\u5982 \u5367\u5BA4 \xB7 \u5E8A\u5934\u67DC" value="${W(c[0]?.loc||"")}">
        </label>
      </div>
      <div class="row wrapRow" style="align-items:center">
        <button type="button" class="primary slim" id="bcAddPhotos">\u{1F4F7} \u8FDE\u7EED\u6DFB\u52A0/\u62CD\u6444\u7167\u7247</button>
        <label class="inlineCheck" style="margin:0"><input type="checkbox" id="bcAiToggle" checked> \u540E\u53F0 AI \u81EA\u52A8\u8BC6\u522B\u540D\u79F0</label>
      </div>
      <div id="bcList" class="bcList">
        <p class="hint">\u5C1A\u672A\u6DFB\u52A0\u7167\u7247\uFF0C\u70B9\u51FB\u4E0A\u65B9\u6309\u94AE\u53EF\u4E00\u6B21\u591A\u9009\u6216\u8FDE\u7EED\u62CD\u6444\u591A\u4EF6\u7269\u54C1\u3002</p>
      </div>
      <div class="row between" style="margin-top:14px">
        <span id="bcCount" class="scanHelp" style="margin:0">\u5F85\u5165\u5E93 0 \u4EF6</span>
        <button type="button" class="primary" id="bcCommit" disabled>\u2726 \u6279\u91CF\u751F\u6210\u6536\u85CF\u5361</button>
      </div>
    </div>`);let g=e.querySelector("#bcSpace"),y=e.querySelector("#bcLoc"),p=e.querySelector("#bcList"),m=e.querySelector("#bcCount"),b=e.querySelector("#bcCommit");g.onchange=()=>{if(g.value){let v=Mt(a,g.value);v&&(y.value=v)}},e.querySelector("#bcAiToggle").onchange=v=>{f=v.target.checked},e.onclose=()=>{h.abort();for(let v of u)URL.revokeObjectURL(v.previewUrl);u.length=0};function w(){if(m.textContent=`\u5F85\u5165\u5E93 ${u.length} \u4EF6`,b.disabled=u.length===0,b.textContent=u.length?`\u2726 \u6279\u91CF\u751F\u6210 ${u.length} \u5F20\u6536\u85CF\u5361`:"\u2726 \u6279\u91CF\u751F\u6210\u6536\u85CF\u5361",!u.length){p.innerHTML='<p class="hint">\u5C1A\u672A\u6DFB\u52A0\u7167\u7247\uFF0C\u70B9\u51FB\u4E0A\u65B9\u6309\u94AE\u53EF\u4E00\u6B21\u591A\u9009\u6216\u8FDE\u7EED\u62CD\u6444\u591A\u4EF6\u7269\u54C1\u3002</p>';return}p.innerHTML=u.map((v,S)=>`<div class="bcRow" data-bc-idx="${S}">
          <img src="${v.previewUrl}" alt="">
          <div class="bcFields">
            <input class="bcName" value="${W(v.name)}" maxlength="60" placeholder="\u7269\u54C1\u540D\u79F0">
            <div class="row" style="margin:4px 0 0">
              <select class="bcCat">
                ${l.map(C=>`<option ${v.cat===C?"selected":""}>${W(C)}</option>`).join("")}
              </select>
              <small class="bcStatus">${W(v.aiStatus)}</small>
            </div>
          </div>
          <button type="button" class="tagDel bcRemove" aria-label="\u79FB\u9664">\xD7</button>
        </div>`).join(""),p.querySelectorAll(".bcRow").forEach(v=>{let S=Number(v.dataset.bcIdx);v.querySelector(".bcName").oninput=C=>{u[S].name=C.target.value,u[S].manualName=!0},v.querySelector(".bcCat").onchange=C=>{u[S].cat=C.target.value,u[S].manualCat=!0},v.querySelector(".bcRemove").onclick=()=>{URL.revokeObjectURL(u[S].previewUrl),u.splice(S,1),w()}})}async function x(){if(!(d||!f)){d=!0;try{for(let v of u){if(h.signal.aborted)break;if(v.aiDone||!v.canvas)continue;v.aiStatus="\u8BC6\u522B\u4E2D\u2026",w();let[S,C]=await Promise.allSettled([Qs(v.canvas,F=>{if(!F)return;let E=Ut(F);E&&(v.cutBlob=E,URL.revokeObjectURL(v.previewUrl),v.previewUrl=URL.createObjectURL(E))},h.signal),Js(v.canvas,h.signal)]);if(h.signal.aborted)break;let L=S.status==="fulfilled"?S.value?.items?.[0]:null,_=C.status==="fulfilled"?C.value||{}:{},T=_.item||L?.name||"",D=_.cat||L?.category||"";T&&!v.manualName&&(v.name=T),D&&l.includes(D)&&!v.manualCat&&(v.cat=D),v.aiDone=!0,v.aiStatus=T?"AI \u2713":"\u5F85\u6838\u5BF9",w()}}finally{d=!1}}}e.querySelector("#bcAddPhotos").onclick=()=>{let v=document.createElement("input");v.type="file",v.accept="image/*",v.multiple=!0,v.onchange=async()=>{if(v.files?.length){for(let S of v.files)try{let C=await createImageBitmap(S),L=document.createElement("canvas"),_=Math.min(1,1400/Math.max(C.width,C.height));L.width=Math.max(1,Math.round(C.width*_)),L.height=Math.max(1,Math.round(C.height*_)),L.getContext("2d").drawImage(C,0,0,L.width,L.height),C.close();let T=await Vn(L,"image/webp",.88),D=await pn(L,420,.84),F=S.name.replace(/\.[^.]+$/,"").slice(0,30)||`\u7269\u54C1 ${u.length+1}`;u.push({key:`${Date.now()}-${Math.random()}`,photoBlob:T,thumbBlob:D,cutBlob:null,canvas:L,previewUrl:URL.createObjectURL(D||T),name:F,cat:l[0]||"\u5176\u4ED6",aiStatus:f?"\u6392\u961F\u8BC6\u522B":"\u5DF2\u5C31\u7EEA",aiDone:!f})}catch{r(`\u8DF3\u8FC7\u65E0\u6CD5\u8BFB\u53D6\u7684\u56FE\u7247\uFF1A${S.name}`)}w(),x()}},v.click()},b.onclick=async()=>{let v=y.value.trim();if(!v){r("\u8BF7\u5148\u586B\u5199\u7EDF\u4E00\u5B58\u653E\u4F4D\u7F6E"),y.focus();return}if(u.length){h.abort(),b.disabled=!0,b.textContent="\u6B63\u5728\u6279\u91CF\u5199\u5165\u2026";try{let S=await It(),C=new Date().toISOString(),L=g.value||"",_=await new Promise((D,F)=>{let E=S.transaction("data","readwrite"),P=E.objectStore("data"),N=null;E.oncomplete=()=>D(N),E.onabort=()=>F(E.error||Error("\u6279\u91CF\u5199\u5165\u5931\u8D25")),E.onerror=()=>F(E.error||Error("\u6279\u91CF\u5199\u5165\u5931\u8D25"));let U=P.get(1);U.onsuccess=()=>{let $=Bt(U.result||t()),z=$.next,J=[];for(let se of u){let ee=z++,he=!!se.cutBlob;J.push({id:ee,uid:`item-${Date.now().toString(36)}-${ee}-${Math.random().toString(36).slice(2,5)}`,updatedAt:C,owner:$.family?.activeMember||"\u6211",shared:!0,k:0,name:se.name.trim()||`\u672A\u547D\u540D\u7269\u54C1 #${ee}`,loc:v,spaceId:L,status:"normal",lentTo:"",returnBy:"",locHistory:[],finish:"prism",cat:se.cat||"\u5176\u4ED6",buy:"",end:"",opened:!1,openedAt:"",paoMonths:0,remindDays:0,qty:1,unit:"",minQty:0,price:"",memo:"",fav:!1,hasPhoto:!0,hasCut:he,hasExtra:!1,useCut:he,photoRev:1,demo:!1}),P.put(se.photoBlob,_e("photo",ee)),se.thumbBlob&&P.put(se.thumbBlob,_e("thumb",ee)),se.cutBlob&&P.put(se.cutBlob,_e("cut",ee))}N=Bt({...$,rev:($.rev||1)+1,next:z,items:[...J.reverse(),...$.items]}),P.put(N,1)}});await Bn(_.items,_.spaces),Gn(_.rev);let T=u.length;e.close(),s(_,`\u2726 \u5DF2\u6279\u91CF\u5165\u5E93 ${T} \u5F20\u6536\u85CF\u5361`)}catch(S){r("\u6279\u91CF\u5165\u5E93\u5931\u8D25\uFF1A"+S.message),b.disabled=!1,b.textContent=`\u2726 \u6279\u91CF\u751F\u6210 ${u.length} \u5F20\u6536\u85CF\u5361`}}}}var Ng=60,Es=null,Xl=new Set;typeof window<"u"&&(window.addEventListener("beforeinstallprompt",i=>{i.preventDefault(),Es=i;for(let e of Xl)e(!0)}),window.addEventListener("appinstalled",()=>{Es=null;for(let i of Xl)i(!1)}));function or(){if(typeof window>"u")return"node";let i=window.Capacitor;if(i&&typeof i.getPlatform=="function"){let e=i.getPlatform();if(e==="android"||e==="ios")return e}return typeof matchMedia=="function"&&(matchMedia("(display-mode: standalone)").matches||window.navigator?.standalone)?"pwa":location.protocol==="file:"?"file":"web"}function ar(){let i=or();return i==="android"||i==="ios"}function af(){return!!Es}async function cf(){if(!Es)return"unavailable";Es.prompt();let i=await Es.userChoice;Es=null;for(let e of Xl)e(!1);return i?.outcome||"dismissed"}function cr(i="light"){try{let e=window.Capacitor?.Plugins?.Haptics;if(e?.impact){e.impact({style:i==="medium"?"MEDIUM":"LIGHT"});return}typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(i==="medium"?18:10)}catch{}}function lf(i){try{let e=window.Capacitor?.Plugins?.App;if(e?.addListener)return e.addListener("backButton",i)}catch{}return null}async function uf(){if(typeof navigator>"u"||!("serviceWorker"in navigator)||location.protocol!=="http:"&&location.protocol!=="https:"||ar())return null;try{return await navigator.serviceWorker.register("./sw.js",{scope:"./"})}catch{return null}}function ql(i,e){let t=2166136261,n=String(i);for(let r=0;r<n.length;r++)t^=n.charCodeAt(r),t=Math.imul(t,16777619);let s=(t>>>0)%2147483e3+1;for(;e.has(s);)s=s>=2147483e3?1:s+1;return e.add(s),s}function ho(i,e=ht(),t=Date.parse(`${e}T09:00:00`)){let n=[],s=new Set,r=new Map((i.items||[]).map(a=>[a.id,a]));for(let a of i.items||[]){let l=a.status||"normal";if(l==="used"||l==="archived")continue;let c=a.uid||`item-${a.id}`,u=St(a,i.dueThreshold||30);if(u.date){let h=Vt(u.date,e),d=a.cat==="\u836F\u54C1"?"\u{1F48A}":a.cat==="\u7F8E\u5986"?"\u{1F9F4}":"\u23F3",f=u.source==="pao"?"\u5F00\u5C01\u4F7F\u7528\u671F":"\u6709\u6548\u671F",y=`${h<=u.threshold?e:u.remindDate||u.date}T09:00`,p=h<0;n.push({id:ql(`expiry:${c}:${u.date}`,s),key:`expiry:${c}:${u.date}`,kind:"expiry",at:y,title:p?`${d} \u7269\u54C1\u5DF2\u8FC7\u671F`:`${d} \u7269\u54C1\u5373\u5C06\u8FC7\u671F`,body:`${a.name}\uFF08${f}\uFF09${Zt(u.date,e)}
\u5B58\u653E\u4F4D\u7F6E\uFF1A${a.loc}`,itemId:a.id,urgent:h<=7,isPast:p})}if(l==="lent"&&a.returnBy){let h=Vt(a.returnBy,e),d=oo(a.returnBy,-3),f=h>3&&d>=e?d:a.returnBy>=e?a.returnBy:e;n.push({id:ql(`lent:${c}:${a.returnBy}`,s),key:`lent:${c}:${a.returnBy}`,kind:"lent",at:`${f}T10:00`,title:"\u{1F7E1} \u501F\u51FA\u5F52\u8FD8\u63D0\u9192",body:`${a.name}\uFF08\u501F\u7ED9 ${a.lentTo||"\u670B\u53CB"}\uFF09\u9884\u8BA1 ${a.returnBy} \u5F52\u8FD8`,itemId:a.id,urgent:h<=3,isPast:h<0})}}for(let a of i.notes||[]){if(a.done||!a.when)continue;let l=Date.parse(a.when);if(!Number.isFinite(l))continue;let c=a.uid||`note-${a.id}`,u=a.link?r.get(a.link):null,h=l<t&&(!a.repeat||a.repeat==="none");n.push({id:ql(`note:${c}:${a.when}`,s),key:`note:${c}:${a.when}`,kind:"note",at:a.when,repeat:a.repeat||"none",title:"\u{1F4DD} mythings \u5907\u5FD8\u63D0\u9192",body:u?`${a.text}
\u5173\u8054\u7269\u54C1\uFF1A${u.name}\uFF08${u.loc}\uFF09`:a.text,noteId:a.id,urgent:l<=t+864e5,isPast:h})}n.sort((a,l)=>Number(a.isPast)-Number(l.isPast)||a.at.localeCompare(l.at));let o=0;for(let a of n)a.isPast?a.scheduleState="past":o<Ng?(a.scheduleState="scheduled",o++):a.scheduleState="deferred";return n}async function hf(i){let e=window.Capacitor?.Plugins?.LocalNotifications,t=ho(i,ht(),Date.now()),n=t.filter(r=>r.scheduleState==="scheduled"),s=t.filter(r=>r.scheduleState==="deferred").length;if(!e)return{mode:or(),scheduled:n.length,deferred:s,total:t.length};try{let r=await e.getPending();if(r?.notifications?.length&&await e.cancel({notifications:r.notifications.map(c=>({id:c.id}))}),!i.notificationsEnabled)return{mode:"native",scheduled:0,deferred:0,total:t.length};if((await e.requestPermissions())?.display!=="granted")return{mode:"native",scheduled:0,deferred:s,total:t.length,denied:!0};let a=Date.now(),l=n.map(c=>{let u=new Date(c.at);if(!Number.isFinite(u.getTime())||u.getTime()<=a&&(!c.repeat||c.repeat==="none"))return null;let h=u.getTime()<=a?new Date(a+6e4):u,d=c.repeat==="daily"?{every:"day"}:c.repeat==="weekly"?{every:"week"}:c.repeat==="monthly"?{every:"month"}:c.repeat==="yearly"?{every:"year"}:{};return{id:c.id,title:c.title,body:c.body,schedule:{at:h,allowWhileIdle:!0,...d}}}).filter(Boolean);return l.length&&await e.schedule({notifications:l}),{mode:"native",scheduled:l.length,deferred:s,total:t.length}}catch{return{mode:"native",scheduled:0,deferred:s,total:t.length,error:!0}}}var Zf=0,Du=1,jf=2;var Nu=1,Sc=2,vi=3,jn=0,Xt=1,vn=2,Wi=0,Ls=1,Uu=2,Bu=3,Fu=4,Jf=5,cs=100,Qf=101,ep=102,tp=103,np=104,ip=200,sp=201,rp=202,op=203,ic=204,sc=205,ap=206,cp=207,lp=208,up=209,hp=210,dp=211,fp=212,pp=213,mp=214,Mc=0,wc=1,Tc=2,Ds=3,Ec=4,Ac=5,Cc=6,Rc=7,Ic=0,gp=1,yp=2,qi=0,xp=1,vp=2,_p=3,bp=4,Sp=5,Mp=6,wp=7,bu="attached",Tp="detached",Ou=300,Vs=301,Gs=302,Pc=303,Lc=304,Jo=306,ls=1e3,hi=1001,wr=1002,Wt=1003,Dc=1004;var $s=1005;var an=1006,Or=1007;var Qn=1008;var ei=1009,ku=1010,zu=1011,kr=1012,Nc=1013,ds=1014,kn=1015,zr=1016,Uc=1017,Bc=1018,Hr=1020,Hu=35902,Vu=35899,Gu=1021,$u=1022,An=1023,Tr=1026,Vr=1027,Fc=1028,Oc=1029,Wu=1030,kc=1031;var zc=1033,Qo=33776,ea=33777,ta=33778,na=33779,Hc=35840,Vc=35841,Gc=35842,$c=35843,Wc=36196,qc=37492,Xc=37496,Yc=37808,Kc=37809,Zc=37810,jc=37811,Jc=37812,Qc=37813,el=37814,tl=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,cl=36492,ll=36494,ul=36495,hl=36283,dl=36284,fl=36285,pl=36286;var Ns=2300,Us=2301,nc=2302,Su=2400,Mu=2401,wu=2402,Ep=2500;var qu=0,ia=1,Gr=2,Ap=3200,Cp=3201;var ml=0,Rp=1,Xi="",Et="srgb",qt="srgb-linear",Mo="linear",lt="srgb";var Ps=7680;var Tu=519,Ip=512,Pp=513,Lp=514,Xu=515,Dp=516,Np=517,Up=518,Bp=519,rc=35044;var Yu="300 es",Kn=2e3,wo=2001;var Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],df=1234567,bo=Math.PI/180,Bs=180/Math.PI;function Zn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Ku(i,e){return(i%e+e)%e}function Ug(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Bg(i,e,t){return i!==e?(t-i)/(e-i):0}function So(i,e,t){return(1-t)*i+t*e}function Fg(i,e,t,n){return So(i,e,1-Math.exp(-t*n))}function Og(i,e=1){return e-Math.abs(Ku(i,e*2)-e)}function kg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Hg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vg(i,e){return i+Math.random()*(e-i)}function Gg(i){return i*(.5-Math.random())}function $g(i){i!==void 0&&(df=i);let e=df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wg(i){return i*bo}function qg(i){return i*Bs}function Xg(i){return(i&i-1)===0&&i!==0}function Yg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Zu={DEG2RAD:bo,RAD2DEG:Bs,generateUUID:Zn,clamp:Qe,euclideanModulo:Ku,mapLinear:Ug,inverseLerp:Bg,lerp:So,damp:Fg,pingpong:Og,smoothstep:kg,smootherstep:zg,randInt:Hg,randFloat:Vg,randFloatSpread:Gg,seededRandom:$g,degToRad:Wg,radToDeg:qg,isPowerOfTwo:Xg,ceilPowerOfTwo:Yg,floorPowerOfTwo:Kg,setQuaternionFromProperEuler:Zg,normalize:ct,denormalize:Yn},Ke=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(h!==y||l!==d||c!==f||u!==g){let p=1-a,m=l*d+c*f+u*g+h*y,b=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let v=Math.sqrt(w),S=Math.atan2(v,m*b);p=Math.sin(p*S)/v,a=Math.sin(a*S)/v}let x=a*b;if(l=l*p+d*x,c=c*p+f*x,u=u*p+g*x,h=h*p+y*x,p===1-a){let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ff.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yl.copy(this).projectOnVector(e),this.sub(Yl)}reflect(e){return this.sub(Yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yl=new B,ff=new cn,Xe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],y=s[0],p=s[3],m=s[6],b=s[1],w=s[4],x=s[7],v=s[2],S=s[5],C=s[8];return r[0]=o*y+a*b+l*v,r[3]=o*p+a*w+l*S,r[6]=o*m+a*x+l*C,r[1]=c*y+u*b+h*v,r[4]=c*p+u*w+h*S,r[7]=c*m+u*x+h*C,r[2]=d*y+f*b+g*v,r[5]=d*p+f*w+g*S,r[8]=d*m+f*x+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(s*c-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=d*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Kl.makeScale(e,t)),this}rotate(e){return this.premultiply(Kl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kl=new Xe;function ju(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fp(){let i=Er("canvas");return i.style.display="block",i}var pf={};function Ar(i){i in pf||(pf[i]=!0,console.warn(i))}function Op(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var mf=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gf=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jg(){let i={enabled:!0,workingColorSpace:qt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===lt&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?Mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qt]:{primaries:e,whitePoint:n,transfer:Mo,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}var it=jg();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,oc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=Er("canvas")),lr.width=e.width,lr.height=e.height;let s=lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jg=0,Cr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zl(s[o].image)):r.push(Zl(s[o]))}else r=Zl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qg=0,jl=new B,Ft=class i extends Bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hi,s=hi,r=an,o=Qn,a=An,l=ei,c=i.DEFAULT_ANISOTROPY,u=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Zn(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jl).x}get height(){return this.source.getSize(jl).y}get depth(){return this.source.getSize(jl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ls:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ls:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=Ou;Ft.DEFAULT_ANISOTROPY=1;var ot=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,x=(f+1)/2,v=(m+1)/2,S=(u+d)/4,C=(h+y)/4,L=(g+p)/4;return w>x&&w>v?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=C/n):x>v?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=L/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=C/r,s=L/r),this.set(n,s,r,t),this}let b=Math.sqrt((p-g)*(p-g)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(h-y)/b,this.z=(d-u)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ac=class extends Bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Ft(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends ac{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},To=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cc=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var en=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fo),Da.subVectors(this.max,fo),ur.subVectors(e.a,fo),hr.subVectors(e.b,fo),dr.subVectors(e.c,fo),ts.subVectors(hr,ur),ns.subVectors(dr,hr),As.subVectors(ur,dr);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-As.z,As.y,ts.z,0,-ts.x,ns.z,0,-ns.x,As.z,0,-As.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-As.y,As.x,0];return!Jl(t,ur,hr,dr,Da)||(t=[1,0,0,0,1,0,0,0,1],!Jl(t,ur,hr,dr,Da))?!1:(Na.crossVectors(ts,ns),t=[Na.x,Na.y,Na.z],Jl(t,ur,hr,dr,Da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new B,new B,new B,new B,new B,new B,new B,new B],Wn=new B,La=new en,ur=new B,hr=new B,dr=new B,ts=new B,ns=new B,As=new B,fo=new B,Da=new B,Na=new B,Cs=new B;function Jl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Cs.fromArray(i,r);let a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=e.dot(Cs),c=t.dot(Cs),u=n.dot(Cs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var e0=new en,po=new B,Ql=new B,gn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):e0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(po,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(Ql)),this.expandByPoint(po.copy(e.center).sub(Ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ii=new B,eu=new B,Ua=new B,is=new B,tu=new B,Ba=new B,nu=new B,us=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){eu.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),is.copy(this.origin).sub(eu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ua),a=is.dot(this.direction),l=-is.dot(Ua),c=is.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let y=1/u;h*=y,d*=y,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(eu).addScaledVector(Ua,d),f}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,s,r){tu.subVectors(t,e),Ba.subVectors(n,e),nu.crossVectors(tu,Ba);let o=this.direction.dot(nu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;is.subVectors(this.origin,e);let l=a*this.direction.dot(Ba.crossVectors(is,Ba));if(l<0)return null;let c=a*this.direction.dot(tu.cross(is));if(c<0||l+c>o)return null;let u=-a*is.dot(nu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,g,y,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,g,y,p)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/fr.setFromMatrixColumn(e,0).length(),r=1/fr.setFromMatrixColumn(e,1).length(),o=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,y=c*h;t[0]=d+y*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,y=c*h;t[0]=d-y*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+y,t[1]=l*h,t[5]=y*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-y*h}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+y,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t0,e,n0)}lookAt(e,t,n){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),ss.crossVectors(n,Tn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),ss.crossVectors(n,Tn)),ss.normalize(),Fa.crossVectors(Tn,ss),s[0]=ss.x,s[4]=Fa.x,s[8]=Tn.x,s[1]=ss.y,s[5]=Fa.y,s[9]=Tn.y,s[2]=ss.z,s[6]=Fa.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],y=n[6],p=n[10],m=n[14],b=n[3],w=n[7],x=n[11],v=n[15],S=s[0],C=s[4],L=s[8],_=s[12],T=s[1],D=s[5],F=s[9],E=s[13],P=s[2],N=s[6],U=s[10],$=s[14],z=s[3],J=s[7],se=s[11],ee=s[15];return r[0]=o*S+a*T+l*P+c*z,r[4]=o*C+a*D+l*N+c*J,r[8]=o*L+a*F+l*U+c*se,r[12]=o*_+a*E+l*$+c*ee,r[1]=u*S+h*T+d*P+f*z,r[5]=u*C+h*D+d*N+f*J,r[9]=u*L+h*F+d*U+f*se,r[13]=u*_+h*E+d*$+f*ee,r[2]=g*S+y*T+p*P+m*z,r[6]=g*C+y*D+p*N+m*J,r[10]=g*L+y*F+p*U+m*se,r[14]=g*_+y*E+p*$+m*ee,r[3]=b*S+w*T+x*P+v*z,r[7]=b*C+w*D+x*N+v*J,r[11]=b*L+w*F+x*U+v*se,r[15]=b*_+w*E+x*$+v*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],y=e[7],p=e[11],m=e[15];return g*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+y*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+p*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+m*(-s*a*u-t*l*h+t*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],y=e[13],p=e[14],m=e[15],b=h*p*c-y*d*c+y*l*f-a*p*f-h*l*m+a*d*m,w=g*d*c-u*p*c-g*l*f+o*p*f+u*l*m-o*d*m,x=u*y*c-g*h*c+g*a*f-o*y*f-u*a*m+o*h*m,v=g*h*l-u*y*l-g*a*d+o*y*d+u*a*p-o*h*p,S=t*b+n*w+s*x+r*v;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/S;return e[0]=b*C,e[1]=(y*d*r-h*p*r-y*s*f+n*p*f+h*s*m-n*d*m)*C,e[2]=(a*p*r-y*l*r+y*s*c-n*p*c-a*s*m+n*l*m)*C,e[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*C,e[4]=w*C,e[5]=(u*p*r-g*d*r+g*s*f-t*p*f-u*s*m+t*d*m)*C,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*m-t*l*m)*C,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*C,e[8]=x*C,e[9]=(g*h*r-u*y*r-g*n*f+t*y*f+u*n*m-t*h*m)*C,e[10]=(o*y*r-g*a*r+g*n*c-t*y*c-o*n*m+t*a*m)*C,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*C,e[12]=v*C,e[13]=(u*y*s-g*h*s+g*n*d-t*y*d-u*n*p+t*h*p)*C,e[14]=(g*a*s-o*y*s-g*n*l+t*y*l+o*n*p-t*a*p)*C,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*d+t*a*d)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,y=o*u,p=o*h,m=a*h,b=l*c,w=l*u,x=l*h,v=n.x,S=n.y,C=n.z;return s[0]=(1-(y+m))*v,s[1]=(f+x)*v,s[2]=(g-w)*v,s[3]=0,s[4]=(f-x)*S,s[5]=(1-(d+m))*S,s[6]=(p+b)*S,s[7]=0,s[8]=(g+w)*C,s[9]=(p-b)*C,s[10]=(1-(d+y))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=fr.set(s[0],s[1],s[2]).length(),o=fr.set(s[4],s[5],s[6]).length(),a=fr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qn.copy(this);let c=1/r,u=1/o,h=1/a;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=h,qn.elements[9]*=h,qn.elements[10]*=h,t.setFromRotationMatrix(qn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Kn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===Kn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===wo)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Kn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===Kn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===wo)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new B,qn=new qe,t0=new B(0,0,0),n0=new B(1,1,1),ss=new B,Fa=new B,Tn=new B,yf=new qe,xf=new cn,On=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xf.setFromEuler(this),this.setFromQuaternion(xf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},i0=0,vf=new B,pr=new cn,Pi=new qe,Oa=new B,mo=new B,s0=new B,r0=new cn,_f=new B(1,0,0),bf=new B(0,1,0),Sf=new B(0,0,1),Mf={type:"added"},o0={type:"removed"},mr={type:"childadded",child:null},iu={type:"childremoved",child:null},gt=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new On,n=new cn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Xe}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(_f,e)}rotateY(e){return this.rotateOnAxis(bf,e)}rotateZ(e){return this.rotateOnAxis(Sf,e)}translateOnAxis(e,t){return vf.copy(e).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_f,e)}translateY(e){return this.translateOnAxis(bf,e)}translateZ(e){return this.translateOnAxis(Sf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oa.copy(e):Oa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(mo,Oa,this.up):Pi.lookAt(Oa,mo,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Pi),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mf),mr.child=e,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(o0),iu.child=e,this.dispatchEvent(iu),iu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mf),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,e,s0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,r0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};gt.DEFAULT_UP=new B(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new B,Li=new B,su=new B,Di=new B,gr=new B,yr=new B,wf=new B,ru=new B,ou=new B,au=new B,cu=new ot,lu=new ot,uu=new ot,as=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),Li.subVectors(n,t),su.subVectors(e,t);let o=Xn.dot(Xn),a=Xn.dot(Li),l=Xn.dot(su),c=Li.dot(Li),u=Li.dot(su),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return cu.setScalar(0),lu.setScalar(0),uu.setScalar(0),cu.fromBufferAttribute(e,t),lu.fromBufferAttribute(e,n),uu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(cu,r.x),o.addScaledVector(lu,r.y),o.addScaledVector(uu,r.z),o}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),Li.subVectors(e,t),Xn.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),Xn.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;gr.subVectors(s,n),yr.subVectors(r,n),ru.subVectors(e,n);let l=gr.dot(ru),c=yr.dot(ru);if(l<=0&&c<=0)return t.copy(n);ou.subVectors(e,s);let u=gr.dot(ou),h=yr.dot(ou);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(gr,o);au.subVectors(e,r);let f=gr.dot(au),g=yr.dot(au);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(yr,a);let p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return wf.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(wf,a);let m=1/(p+y+d);return o=y*m,a=d*m,t.copy(n).addScaledVector(gr,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},ka={h:0,s:0,l:0};function hu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Ku(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=hu(o,r,e+1/3),this.g=hu(o,r,e),this.b=hu(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=kp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return it.workingToColorSpace(Qt.copy(this),e),Math.round(Qe(Qt.r*255,0,255))*65536+Math.round(Qe(Qt.g*255,0,255))*256+Math.round(Qe(Qt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,s=Qt.g,r=Qt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Et){it.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,s=Qt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(ka);let n=So(rs.h,ka.h,t),s=So(rs.s,ka.s,t),r=So(rs.l,ka.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Oe;Oe.NAMES=kp;var a0=0,ln=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=Ls,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ic&&(n.blendSrc=this.blendSrc),this.blendDst!==sc&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tn=class extends ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Pt=new B,za=new Ke,c0=0,Nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rc&&(e.usage=this.usage),e}};var Eo=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ao=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},l0=0,Fn=new qe,du=new gt,xr=new B,En=new en,go=new en,Gt=new B,nn=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ju(e)?Ao:Eo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return du.lookAt(e),du.updateMatrix(),this.applyMatrix4(du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];go.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(En.min,go.min),En.expandByPoint(Gt),Gt.addVectors(En.max,go.max),En.expandByPoint(Gt)):(En.expandByPoint(go.min),En.expandByPoint(go.max))}En.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Gt.fromBufferAttribute(a,c),l&&(xr.fromBufferAttribute(e,c),Gt.add(xr)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new B,l[L]=new B;let c=new B,u=new B,h=new B,d=new Ke,f=new Ke,g=new Ke,y=new B,p=new B;function m(L,_,T){c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,T),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,_),g.fromBufferAttribute(r,T),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(D),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(D),a[L].add(y),a[_].add(y),a[T].add(y),l[L].add(p),l[_].add(p),l[T].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let L=0,_=b.length;L<_;++L){let T=b[L],D=T.start,F=T.count;for(let E=D,P=D+F;E<P;E+=3)m(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let w=new B,x=new B,v=new B,S=new B;function C(L){v.fromBufferAttribute(s,L),S.copy(v);let _=a[L];w.copy(_),w.sub(v.multiplyScalar(v.dot(_))).normalize(),x.crossVectors(S,_);let D=x.dot(l[L])<0?-1:1;o.setXYZW(L,w.x,w.y,w.z,D)}for(let L=0,_=b.length;L<_;++L){let T=b[L],D=T.start,F=T.count;for(let E=D,P=D+F;E<P;E+=3)C(e.getX(E+0)),C(e.getX(E+1)),C(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,u=new B,h=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new Nt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tf=new qe,Rs=new us,Ha=new gn,Ef=new B,Va=new B,Ga=new B,$a=new B,fu=new B,Wa=new B,Af=new B,qa=new B,Ze=class extends gt{constructor(e=new nn,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(fu.fromBufferAttribute(h,e),o?Wa.addScaledVector(fu,u):Wa.addScaledVector(fu.sub(t),u))}t.add(Wa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),Rs.copy(e.ray).recast(e.near),!(Ha.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Ha,Ef)===null||Rs.origin.distanceToSquared(Ef)>(e.far-e.near)**2))&&(Tf.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(Tf),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=o[p.materialIndex],b=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=b,v=w;x<v;x+=3){let S=a.getX(x),C=a.getX(x+1),L=a.getX(x+2);s=Xa(this,m,e,n,c,u,h,S,C,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let b=a.getX(p),w=a.getX(p+1),x=a.getX(p+2);s=Xa(this,o,e,n,c,u,h,b,w,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=o[p.materialIndex],b=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=b,v=w;x<v;x+=3){let S=x,C=x+1,L=x+2;s=Xa(this,m,e,n,c,u,h,S,C,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let b=p,w=p+1,x=p+2;s=Xa(this,o,e,n,c,u,h,b,w,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function u0(i,e,t,n,s,r,o,a){let l;if(e.side===Xt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===jn,a),l===null)return null;qa.copy(a),qa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(qa);return c<t.near||c>t.far?null:{distance:c,point:qa.clone(),object:i}}function Xa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Va),i.getVertexPosition(l,Ga),i.getVertexPosition(c,$a);let u=u0(i,e,t,n,Va,Ga,$a,Af);if(u){let h=new B;as.getBarycoord(Af,Va,Ga,$a,h),s&&(u.uv=as.getInterpolatedAttribute(s,a,l,c,h,new Ke)),r&&(u.uv1=as.getInterpolatedAttribute(r,a,l,c,h,new Ke)),o&&(u.normal=as.getInterpolatedAttribute(o,a,l,c,h,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new B,materialIndex:0};as.getNormal(Va,Ga,$a,d.normal),u.face=d,u.barycoord=h}return u}var pi=class i extends nn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(h,2));function g(y,p,m,b,w,x,v,S,C,L,_){let T=x/C,D=v/L,F=x/2,E=v/2,P=S/2,N=C+1,U=L+1,$=0,z=0,J=new B;for(let se=0;se<U;se++){let ee=se*D-E;for(let he=0;he<N;he++){let Se=he*T-F;J[y]=Se*b,J[p]=ee*w,J[m]=P,c.push(J.x,J.y,J.z),J[y]=0,J[p]=0,J[m]=S>0?1:-1,u.push(J.x,J.y,J.z),h.push(he/C),h.push(1-se/L),$+=1}}for(let se=0;se<L;se++)for(let ee=0;ee<C;ee++){let he=d+ee+N*se,Se=d+ee+N*(se+1),De=d+(ee+1)+N*(se+1),Be=d+(ee+1)+N*se;l.push(he,Se,Be),l.push(Se,De,Be),z+=6}a.addGroup(f,z,_),f+=z,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ws(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=Ws(i[t]);for(let s in n)e[s]=n[s]}return e}function h0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ju(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var zp={clone:Ws,merge:sn},d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=h0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Co=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},os=new B,Cf=new Ke,Rf=new Ke,Lt=class extends Co{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,Cf,Rf),t.subVectors(Rf,Cf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vr=-90,_r=1,lc=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Lt(vr,_r,e,t);s.layers=this.layers,this.add(s);let r=new Lt(vr,_r,e,t);r.layers=this.layers,this.add(r);let o=new Lt(vr,_r,e,t);o.layers=this.layers,this.add(o);let a=new Lt(vr,_r,e,t);a.layers=this.layers,this.add(a);let l=new Lt(vr,_r,e,t);l.layers=this.layers,this.add(l);let c=new Lt(vr,_r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ro=class extends Ft{constructor(e=[],t=Vs,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uc=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ro(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pi(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:Wi});r.uniforms.tEquirect.value=t;let o=new Ze(s,r),a=t.minFilter;return t.minFilter===Qn&&(t.minFilter=an),new lc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Dt=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},p0={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(p0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Io=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fi=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rc,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new B,Lr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var If=new B,Pf=new ot,Lf=new ot,m0=new B,Df=new qe,Ya=new B,pu=new gn,Nf=new qe,mu=new us,Po=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bu,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new en),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ya),this.boundingBox.expandByPoint(Ya)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ya),this.boundingSphere.expandByPoint(Ya)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pu.copy(this.boundingSphere),pu.applyMatrix4(s),e.ray.intersectsSphere(pu)!==!1&&(Nf.copy(s).invert(),mu.copy(e.ray).applyMatrix4(Nf),!(this.boundingBox!==null&&mu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,mu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Tp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Pf.fromBufferAttribute(s.attributes.skinIndex,e),Lf.fromBufferAttribute(s.attributes.skinWeight,e),If.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Lf.getComponent(r);if(o!==0){let a=Pf.getComponent(r);Df.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(m0.copy(If).applyMatrix4(Df),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Dr=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Lo=class extends Ft{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Wt,u=Wt,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Uf=new qe,g0=new qe,Do=class i{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:g0;Uf.multiplyMatrices(a,t[r]),Uf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Lo(t,e,e,An,kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Dr),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},hs=class extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},br=new qe,Bf=new qe,Ka=[],Ff=new en,y0=new qe,yo=new Ze,xo=new gn,Fs=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,y0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new en),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),Ff.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(Ff)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),xo.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(n),e.ray.intersectsSphere(xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),Bf.multiplyMatrices(n,br),yo.matrixWorld=Bf,yo.raycast(e,Ka);for(let o=0,a=Ka.length;o<a;o++){let l=Ka[o];l.instanceId=r,l.object=this,t.push(l)}Ka.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lo(new Float32Array(s*this.count),s,this.count,Fc,kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gu=new B,x0=new B,v0=new Xe,ui=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gu.subVectors(n,t).cross(x0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(gu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||v0.getNormalMatrix(e),s=this.coplanarPoint(gu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Is=new gn,_0=new Ke(.5,.5),Za=new B,Nr=class{constructor(e=new ui,t=new ui,n=new ui,s=new ui,r=new ui,o=new ui){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],y=r[9],p=r[10],m=r[11],b=r[12],w=r[13],x=r[14],v=r[15];if(s[0].setComponents(c-o,f-u,m-g,v-b).normalize(),s[1].setComponents(c+o,f+u,m+g,v+b).normalize(),s[2].setComponents(c+a,f+h,m+y,v+w).normalize(),s[3].setComponents(c-a,f-h,m-y,v-w).normalize(),n)s[4].setComponents(l,d,p,x).normalize(),s[5].setComponents(c-l,f-d,m-p,v-x).normalize();else if(s[4].setComponents(c-l,f-d,m-p,v-x).normalize(),t===Kn)s[5].setComponents(c+l,f+d,m+p,v+x).normalize();else if(t===wo)s[5].setComponents(l,d,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(e){Is.center.set(0,0,0);let t=_0.distanceTo(e.center);return Is.radius=.7071067811865476+t,Is.applyMatrix4(e.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Za.x=s.normal.x>0?e.max.x:e.min.x,Za.y=s.normal.y>0?e.max.y:e.min.y,Za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ur=class extends ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hc=new B,dc=new B,Of=new qe,vo=new us,ja=new gn,yu=new B,kf=new B,Os=class extends gt{constructor(e=new nn,t=new Ur){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)hc.fromBufferAttribute(t,s-1),dc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=hc.distanceTo(dc);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(s),ja.radius+=r,e.ray.intersectsSphere(ja)===!1)return;Of.copy(s).invert(),vo.copy(e.ray).applyMatrix4(Of);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=f,p=g-1;y<p;y+=c){let m=u.getX(y),b=u.getX(y+1),w=Ja(this,e,vo,l,m,b,y);w&&t.push(w)}if(this.isLineLoop){let y=u.getX(g-1),p=u.getX(f),m=Ja(this,e,vo,l,y,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=f,p=g-1;y<p;y+=c){let m=Ja(this,e,vo,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=Ja(this,e,vo,l,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ja(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(hc.fromBufferAttribute(a,s),dc.fromBufferAttribute(a,r),t.distanceSqToSegment(hc,dc,yu,kf)>n)return;yu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yu);if(!(c<e.near||c>e.far))return{distance:c,point:kf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var zf=new B,Hf=new B,No=class extends Os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)zf.fromBufferAttribute(t,s),Hf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zf.distanceTo(Hf);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Uo=class extends Os{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Br=class extends ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vf=new qe,Eu=new us,Qa=new gn,ec=new B,Bo=class extends gt{constructor(e=new nn,t=new Br){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,e.ray.intersectsSphere(Qa)===!1)return;Vf.copy(s).invert(),Eu.copy(e.ray).applyMatrix4(Vf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,y=f;g<y;g++){let p=c.getX(g);ec.fromBufferAttribute(h,p),Gf(ec,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,y=f;g<y;g++)ec.fromBufferAttribute(h,g),Gf(ec,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gf(i,e,t,n,s,r,o){let a=Eu.distanceSqToPoint(i);if(a<t){let l=new B;Eu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Fo=class extends Ft{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Oo=class extends Ft{constructor(e,t,n=ds,s,r,o,a=Wt,l=Wt,c,u=Tr,h=1){if(u!==Tr&&u!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ko=class extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var zo=class i extends nn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,y=[],p=n/2,m=0;b(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new At(h,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(f,2));function b(){let x=new B,v=new B,S=0,C=(t-e)/n;for(let L=0;L<=r;L++){let _=[],T=L/r,D=T*(t-e)+e;for(let F=0;F<=s;F++){let E=F/s,P=E*l+a,N=Math.sin(P),U=Math.cos(P);v.x=D*N,v.y=-T*n+p,v.z=D*U,h.push(v.x,v.y,v.z),x.set(N,C,U).normalize(),d.push(x.x,x.y,x.z),f.push(E,1-T),_.push(g++)}y.push(_)}for(let L=0;L<s;L++)for(let _=0;_<r;_++){let T=y[_][L],D=y[_+1][L],F=y[_+1][L+1],E=y[_][L+1];(e>0||_!==0)&&(u.push(T,D,E),S+=3),(t>0||_!==r-1)&&(u.push(D,F,E),S+=3)}c.addGroup(m,S,0),m+=S}function w(x){let v=g,S=new Ke,C=new B,L=0,_=x===!0?e:t,T=x===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,p*T,0),d.push(0,T,0),f.push(.5,.5),g++;let D=g;for(let F=0;F<=s;F++){let P=F/s*l+a,N=Math.cos(P),U=Math.sin(P);C.x=_*U,C.y=p*T,C.z=_*N,h.push(C.x,C.y,C.z),d.push(0,T,0),S.x=N*.5+.5,S.y=U*.5*T+.5,f.push(S.x,S.y),g++}for(let F=0;F<s;F++){let E=v+F,P=D+F;x===!0?u.push(P,P+1,E):u.push(P+1,P,E),L+=3}c.addGroup(m,L,x===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Oi=class i extends nn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],y=[],p=[];for(let m=0;m<u;m++){let b=m*d-o;for(let w=0;w<c;w++){let x=w*h-r;g.push(x,-b,0),y.push(0,0,1),p.push(w/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let w=b+c*m,x=b+c*(m+1),v=b+1+c*(m+1),S=b+1+c*m;f.push(w,x,S),f.push(x,v,S)}this.setIndex(f),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(y,3)),this.setAttribute("uv",new At(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ho=class i extends nn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new B,d=new B,f=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let b=[],w=m/n,x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let v=0;v<=t;v++){let S=v/t;h.x=-e*Math.cos(s+S*r)*Math.sin(o+w*a),h.y=e*Math.cos(o+w*a),h.z=e*Math.sin(s+S*r)*Math.sin(o+w*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),p.push(S+x,1-w),b.push(c++)}u.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let w=u[m][b+1],x=u[m][b],v=u[m+1][b],S=u[m+1][b+1];(m!==0||o>0)&&f.push(w,x,S),(m!==n-1||l<Math.PI)&&f.push(x,v,S)}this.setIndex(f),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(y,3)),this.setAttribute("uv",new At(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vo=class i extends nn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new B,h=new B,d=new B;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let y=g/s*r,p=f/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(y),h.y=(e+t*Math.cos(p))*Math.sin(y),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let y=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,b=(s+1)*f+g;o.push(y,p,b),o.push(p,m,b)}this.setIndex(o),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Rt=class extends ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yn=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Go=class extends ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fc=class extends ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pc=class extends ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function b0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function S0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function $f(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Hp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mc=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Su,endingEnd:Su}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mu:r=e,a=2*t-n;break;case wu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mu:o=e,l=2*n-t;break;case wu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,p=y*g,m=-d*p+2*d*y-d*g,b=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*g+1,w=(-1-f)*p+(1.5+f)*y+.5*g,x=f*p-f*y;for(let v=0;v!==a;++v)r[v]=m*o[u+v]+b*o[c+v]+w*o[l+v]+x*o[h+v];return r}},gc=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},yc=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tc(t,this.TimeBufferType),this.values=tc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tc(e.times,Array),values:tc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case Us:t=this.InterpolantFactoryMethodLinear;break;case nc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return Us;case this.InterpolantFactoryMethodSmooth:return nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&b0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let y=t[h+g];if(y!==t[d+g]||y!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Us;var zi=class extends xn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ns;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};$o.prototype.ValueTypeName="color";var mi=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};mi.prototype.ValueTypeName="number";var xc=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},gi=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}};gi.prototype.ValueTypeName="quaternion";gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends xn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Ns;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};yi.prototype.ValueTypeName="vector";var Wo=class{constructor(e="",t=-1,n=[],s=Ep){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(w0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(xn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=S0(l);l=$f(l,1,u),c=$f(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new mi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,y){if(f.length!==0){let p=[],m=[];Hp(f,p,m,g),p.length!==0&&y.push(new h(d,p,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let y=0;y<d[g].morphTargets.length;y++)f[d[g].morphTargets[y]]=-1;for(let y in f){let p=[],m=[];for(let b=0;b!==d[g].morphTargets.length;++b){let w=d[g];p.push(w.time),m.push(w.morphTarget===y?1:0)}s.push(new mi(".morphTargetInfluence["+y+"]",p,m))}l=f.length*o}else{let f=".bones["+t[h].name+"]";n(yi,f+".position",d,"pos",s),n(gi,f+".quaternion",d,"rot",s),n(yi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function M0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return yi;case"color":return $o;case"quaternion":return gi;case"bool":case"boolean":return zi;case"string":return Hi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function w0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=M0(i.type);if(i.times===void 0){let t=[],n=[];Hp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var di={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},vc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Vp=new vc,xi=class{constructor(e){this.manager=e!==void 0?e:Vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ni={},Au=class extends Error{constructor(e,t){super(e),this.response=t}},Fr=class extends xi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=di.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ni[e]!==void 0){Ni[e].push({onLoad:t,onProgress:n,onError:s});return}Ni[e]=[],Ni[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ni[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,y=0,p=new ReadableStream({start(m){b();function b(){h.read().then(({done:w,value:x})=>{if(w)m.close();else{y+=x.byteLength;let v=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let S=0,C=u.length;S<C;S++){let L=u[S];L.onProgress&&L.onProgress(v)}m.enqueue(x),b()}},w=>{m.error(w)})}}});return new Response(p)}else throw new Au(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{di.add(`file:${e}`,c);let u=Ni[e];delete Ni[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Ni[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ni[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Sr=new WeakMap,_c=class extends xi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=di.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Sr.get(o);h===void 0&&(h=[],Sr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Er("img");function l(){u(),t&&t(this);let h=Sr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Sr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),di.remove(`image:${e}`);let d=Sr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}Sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),di.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ks=class extends xi{constructor(e){super(e)}load(e,t,n,s){let r=new Ft,o=new _c(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},zs=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},qo=class extends zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},xu=new qe,Wf=new B,qf=new B,Xo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Wf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wf),qf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qf),t.updateMatrixWorld(),xu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cu=class extends Xo{constructor(){super(new Lt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Bs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Yo=class extends zs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Cu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Xf=new qe,_o=new B,vu=new B,Ru=class extends Xo{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ke(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_o.setFromMatrixPosition(e.matrixWorld),n.position.copy(_o),vu.copy(n.position),vu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(vu),n.updateMatrixWorld(),s.makeTranslation(-_o.x,-_o.y,-_o.z),Xf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xf,n.coordinateSystem,n.reversedDepth)}},Hs=class extends zs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ru}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Vi=class extends Co{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Iu=class extends Xo{constructor(){super(new Vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new Iu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var $i=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var _u=new WeakMap,Ko=class extends xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=di.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(_u.has(o)===!0)s&&s(_u.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return di.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),_u.set(l,c),di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});di.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var bc=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Zo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Qu="\\[\\]\\.:\\/",T0=new RegExp("["+Qu+"]","g"),eh="[^"+Qu+"]",E0="[^"+Qu.replace("\\.","")+"]",A0=/((?:WC+[\/:])*)/.source.replace("WC",eh),C0=/(WCOD+)?/.source.replace("WCOD",E0),R0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),I0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),P0=new RegExp("^"+A0+C0+R0+I0+"$"),L0=["material","materials","bones","map"],Pu=class{constructor(e,t,n){let s=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T0,"")}static parseTrackName(e){let t=P0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);L0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=Pu;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IS=new Float32Array(1);var Yf=new qe,jo=class{constructor(e,t,n=0,s=1/0){this.ray=new us(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yf),this}intersectObject(e,t=!0,n=[]){return Lu(e,this,n,t),n.sort(Kf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Lu(e[s],this,n,t);return n.sort(Kf),n}};function Kf(i,e){return i.distance-e.distance}function Lu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Lu(r[o],e,t,!0)}}function th(i,e,t,n){let s=D0(n);switch(t){case Gu:return i*e;case Fc:return i*e/s.components*s.byteLength;case Oc:return i*e/s.components*s.byteLength;case Wu:return i*e*2/s.components*s.byteLength;case kc:return i*e*2/s.components*s.byteLength;case $u:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case zc:return i*e*4/s.components*s.byteLength;case Qo:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vc:case $c:return Math.max(i,16)*Math.max(e,8)/4;case Hc:case Gc:return Math.max(i,8)*Math.max(e,8)/2;case Wc:case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case cl:case ll:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hl:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D0(i){switch(i){case ei:case ku:return{byteLength:1,components:1};case kr:case zu:case zr:return{byteLength:2,components:1};case Uc:case Bc:return{byteLength:2,components:4};case ds:case Nc:case kn:return{byteLength:4,components:1};case Hu:case Vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function dm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function U0(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],y=h[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,h[d]=y)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let y=h[f];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var B0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F0=`#ifdef USE_ALPHAHASH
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
#endif`,O0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V0=`#ifdef USE_AOMAP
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
#endif`,G0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$0=`#ifdef USE_BATCHING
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
#endif`,W0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K0=`#ifdef USE_IRIDESCENCE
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
#endif`,Z0=`#ifdef USE_BUMPMAP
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ty=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ny=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,iy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ry=`#define PI 3.141592653589793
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
} // validated`,oy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ay=`vec3 transformedNormal = objectNormal;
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
#endif`,cy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ly=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dy="gl_FragColor = linearToOutputTexel( gl_FragColor );",fy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,py=`#ifdef USE_ENVMAP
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
#endif`,my=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gy=`#ifdef USE_ENVMAP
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
#endif`,yy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xy=`#ifdef USE_ENVMAP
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
#endif`,vy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_y=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,by=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,My=`#ifdef USE_GRADIENTMAP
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
}`,wy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ty=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ay=`uniform bool receiveShadow;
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
#endif`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Ry=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Py=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dy=`PhysicalMaterial material;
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
#endif`,Ny=`struct PhysicalMaterial {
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
}`,Uy=`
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
#endif`,By=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$y=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wy=`#if defined( USE_POINTS_UV )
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
#endif`,qy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ky=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jy=`#ifdef USE_MORPHTARGETS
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
#endif`,Jy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ix=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sx=`#ifdef USE_NORMALMAP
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
#endif`,rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,px=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_x=`float getShadowMask() {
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
}`,bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,Mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Tx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bx=`uniform sampler2D t2D;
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`#include <common>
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
}`,Vx=`#if DEPTH_PACKING == 3200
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
}`,Gx=`#define DISTANCE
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
}`,$x=`#define DISTANCE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`uniform float scale;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,Zx=`uniform vec3 diffuse;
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
}`,jx=`#define LAMBERT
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
}`,Jx=`#define LAMBERT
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
}`,Qx=`#define MATCAP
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
}`,ev=`#define MATCAP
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
}`,tv=`#define NORMAL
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
}`,nv=`#define NORMAL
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
}`,iv=`#define PHONG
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
}`,sv=`#define PHONG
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
}`,rv=`#define STANDARD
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
}`,ov=`#define STANDARD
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
}`,av=`#define TOON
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
}`,cv=`#define TOON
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
}`,lv=`uniform float size;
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
}`,uv=`uniform vec3 diffuse;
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
}`,hv=`#include <common>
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
}`,dv=`uniform vec3 color;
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
}`,fv=`uniform float rotation;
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
}`,pv=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:B0,alphahash_pars_fragment:F0,alphamap_fragment:O0,alphamap_pars_fragment:k0,alphatest_fragment:z0,alphatest_pars_fragment:H0,aomap_fragment:V0,aomap_pars_fragment:G0,batching_pars_vertex:$0,batching_vertex:W0,begin_vertex:q0,beginnormal_vertex:X0,bsdfs:Y0,iridescence_fragment:K0,bumpmap_pars_fragment:Z0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:Q0,clipping_planes_vertex:ey,color_fragment:ty,color_pars_fragment:ny,color_pars_vertex:iy,color_vertex:sy,common:ry,cube_uv_reflection_fragment:oy,defaultnormal_vertex:ay,displacementmap_pars_vertex:cy,displacementmap_vertex:ly,emissivemap_fragment:uy,emissivemap_pars_fragment:hy,colorspace_fragment:dy,colorspace_pars_fragment:fy,envmap_fragment:py,envmap_common_pars_fragment:my,envmap_pars_fragment:gy,envmap_pars_vertex:yy,envmap_physical_pars_fragment:Cy,envmap_vertex:xy,fog_vertex:vy,fog_pars_vertex:_y,fog_fragment:by,fog_pars_fragment:Sy,gradientmap_pars_fragment:My,lightmap_pars_fragment:wy,lights_lambert_fragment:Ty,lights_lambert_pars_fragment:Ey,lights_pars_begin:Ay,lights_toon_fragment:Ry,lights_toon_pars_fragment:Iy,lights_phong_fragment:Py,lights_phong_pars_fragment:Ly,lights_physical_fragment:Dy,lights_physical_pars_fragment:Ny,lights_fragment_begin:Uy,lights_fragment_maps:By,lights_fragment_end:Fy,logdepthbuf_fragment:Oy,logdepthbuf_pars_fragment:ky,logdepthbuf_pars_vertex:zy,logdepthbuf_vertex:Hy,map_fragment:Vy,map_pars_fragment:Gy,map_particle_fragment:$y,map_particle_pars_fragment:Wy,metalnessmap_fragment:qy,metalnessmap_pars_fragment:Xy,morphinstance_vertex:Yy,morphcolor_vertex:Ky,morphnormal_vertex:Zy,morphtarget_pars_vertex:jy,morphtarget_vertex:Jy,normal_fragment_begin:Qy,normal_fragment_maps:ex,normal_pars_fragment:tx,normal_pars_vertex:nx,normal_vertex:ix,normalmap_pars_fragment:sx,clearcoat_normal_fragment_begin:rx,clearcoat_normal_fragment_maps:ox,clearcoat_pars_fragment:ax,iridescence_pars_fragment:cx,opaque_fragment:lx,packing:ux,premultiplied_alpha_fragment:hx,project_vertex:dx,dithering_fragment:fx,dithering_pars_fragment:px,roughnessmap_fragment:mx,roughnessmap_pars_fragment:gx,shadowmap_pars_fragment:yx,shadowmap_pars_vertex:xx,shadowmap_vertex:vx,shadowmask_pars_fragment:_x,skinbase_vertex:bx,skinning_pars_vertex:Sx,skinning_vertex:Mx,skinnormal_vertex:wx,specularmap_fragment:Tx,specularmap_pars_fragment:Ex,tonemapping_fragment:Ax,tonemapping_pars_fragment:Cx,transmission_fragment:Rx,transmission_pars_fragment:Ix,uv_pars_fragment:Px,uv_pars_vertex:Lx,uv_vertex:Dx,worldpos_vertex:Nx,background_vert:Ux,background_frag:Bx,backgroundCube_vert:Fx,backgroundCube_frag:Ox,cube_vert:kx,cube_frag:zx,depth_vert:Hx,depth_frag:Vx,distanceRGBA_vert:Gx,distanceRGBA_frag:$x,equirect_vert:Wx,equirect_frag:qx,linedashed_vert:Xx,linedashed_frag:Yx,meshbasic_vert:Kx,meshbasic_frag:Zx,meshlambert_vert:jx,meshlambert_frag:Jx,meshmatcap_vert:Qx,meshmatcap_frag:ev,meshnormal_vert:tv,meshnormal_frag:nv,meshphong_vert:iv,meshphong_frag:sv,meshphysical_vert:rv,meshphysical_frag:ov,meshtoon_vert:av,meshtoon_frag:cv,points_vert:lv,points_frag:uv,shadow_vert:hv,shadow_frag:dv,sprite_vert:fv,sprite_frag:pv},ye={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},_i={basic:{uniforms:sn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:sn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Oe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:sn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:sn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:sn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Oe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:sn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:sn([ye.points,ye.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:sn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:sn([ye.common,ye.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:sn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:sn([ye.sprite,ye.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:sn([ye.common,ye.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:sn([ye.lights,ye.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};_i.physical={uniforms:sn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var gl={r:0,b:0,g:0},qs=new On,mv=new qe;function gv(i,e,t,n,s,r,o){let a=new Oe(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?t:e).get(x)),x}function y(w){let x=!1,v=g(w);v===null?m(a,l):v&&v.isColor&&(m(v,1),x=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(w,x){let v=g(x);v&&(v.isCubeTexture||v.mapping===Jo)?(u===void 0&&(u=new Ze(new pi(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Ws(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),qs.copy(x.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(mv.makeRotationFromEuler(qs)),u.material.toneMapped=it.getTransfer(v.colorSpace)!==lt,(h!==v||d!==v.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ze(new Oi(2,2),new Jn({name:"BackgroundMaterial",uniforms:Ws(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=it.getTransfer(v.colorSpace)!==lt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,x){w.getRGB(gl,Ju(i)),n.buffers.color.setClear(gl.r,gl.g,gl.b,x,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(a,l)},render:y,addToRenderList:p,dispose:b}}function yv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(T,D,F,E,P){let N=!1,U=h(E,F,D);r!==U&&(r=U,c(r.object)),N=f(T,E,F,P),N&&g(T,E,F,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,x(T,D,F,E),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function h(T,D,F){let E=F.wireframe===!0,P=n[T.id];P===void 0&&(P={},n[T.id]=P);let N=P[D.id];N===void 0&&(N={},P[D.id]=N);let U=N[E];return U===void 0&&(U=d(l()),N[E]=U),U}function d(T){let D=[],F=[],E=[];for(let P=0;P<t;P++)D[P]=0,F[P]=0,E[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:E,object:T,attributes:{},index:null}}function f(T,D,F,E){let P=r.attributes,N=D.attributes,U=0,$=F.getAttributes();for(let z in $)if($[z].location>=0){let se=P[z],ee=N[z];if(ee===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(ee=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(ee=T.instanceColor)),se===void 0||se.attribute!==ee||ee&&se.data!==ee.data)return!0;U++}return r.attributesNum!==U||r.index!==E}function g(T,D,F,E){let P={},N=D.attributes,U=0,$=F.getAttributes();for(let z in $)if($[z].location>=0){let se=N[z];se===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(se=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(se=T.instanceColor));let ee={};ee.attribute=se,se&&se.data&&(ee.data=se.data),P[z]=ee,U++}r.attributes=P,r.attributesNum=U,r.index=E}function y(){let T=r.newAttributes;for(let D=0,F=T.length;D<F;D++)T[D]=0}function p(T){m(T,0)}function m(T,D){let F=r.newAttributes,E=r.enabledAttributes,P=r.attributeDivisors;F[T]=1,E[T]===0&&(i.enableVertexAttribArray(T),E[T]=1),P[T]!==D&&(i.vertexAttribDivisor(T,D),P[T]=D)}function b(){let T=r.newAttributes,D=r.enabledAttributes;for(let F=0,E=D.length;F<E;F++)D[F]!==T[F]&&(i.disableVertexAttribArray(F),D[F]=0)}function w(T,D,F,E,P,N,U){U===!0?i.vertexAttribIPointer(T,D,F,P,N):i.vertexAttribPointer(T,D,F,E,P,N)}function x(T,D,F,E){y();let P=E.attributes,N=F.getAttributes(),U=D.defaultAttributeValues;for(let $ in N){let z=N[$];if(z.location>=0){let J=P[$];if(J===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(J=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(J=T.instanceColor)),J!==void 0){let se=J.normalized,ee=J.itemSize,he=e.get(J);if(he===void 0)continue;let Se=he.buffer,De=he.type,Be=he.bytesPerElement,Z=De===i.INT||De===i.UNSIGNED_INT||J.gpuType===Nc;if(J.isInterleavedBufferAttribute){let j=J.data,re=j.stride,Ee=J.offset;if(j.isInstancedInterleavedBuffer){for(let be=0;be<z.locationSize;be++)m(z.location+be,j.meshPerAttribute);T.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let be=0;be<z.locationSize;be++)p(z.location+be);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let be=0;be<z.locationSize;be++)w(z.location+be,ee/z.locationSize,De,se,re*Be,(Ee+ee/z.locationSize*be)*Be,Z)}else{if(J.isInstancedBufferAttribute){for(let j=0;j<z.locationSize;j++)m(z.location+j,J.meshPerAttribute);T.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let j=0;j<z.locationSize;j++)p(z.location+j);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let j=0;j<z.locationSize;j++)w(z.location+j,ee/z.locationSize,De,se,ee*Be,ee/z.locationSize*j*Be,Z)}}else if(U!==void 0){let se=U[$];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(z.location,se);break;case 3:i.vertexAttrib3fv(z.location,se);break;case 4:i.vertexAttrib4fv(z.location,se);break;default:i.vertexAttrib1fv(z.location,se)}}}}b()}function v(){L();for(let T in n){let D=n[T];for(let F in D){let E=D[F];for(let P in E)u(E[P].object),delete E[P];delete D[F]}delete n[T]}}function S(T){if(n[T.id]===void 0)return;let D=n[T.id];for(let F in D){let E=D[F];for(let P in E)u(E[P].object),delete E[P];delete D[F]}delete n[T.id]}function C(T){for(let D in n){let F=n[D];if(F[T.id]===void 0)continue;let E=F[T.id];for(let P in E)u(E[P].object),delete E[P];delete F[T.id]}}function L(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:_,dispose:v,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:p,disableUnusedAttributes:b}}function xv(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y]*d[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function vv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==An&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let L=C===zr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ei&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==kn&&!L)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:v,maxSamples:S}}function _v(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ui,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let b=r?0:n,w=b*4,x=m.clippingState||null;l.value=x,x=u(g,d,w,f);for(let v=0;v!==w;++v)x[v]=t[v];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let y=h!==null?h.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=f+y*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,x=f;w!==y;++w,x+=4)o.copy(h[w]).applyMatrix4(b,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function bv(i){let e=new WeakMap;function t(o,a){return a===Pc?o.mapping=Vs:a===Lc&&(o.mapping=Gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pc||a===Lc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new uc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Wr=4,Gp=[.125,.215,.35,.446,.526,.582],Ks=20,nh=new Vi,$p=new Oe,ih=null,sh=0,rh=0,oh=!1,Ys=(1+Math.sqrt(5))/2,$r=1/Ys,Wp=[new B(-Ys,$r,0),new B(Ys,$r,0),new B(-$r,0,Ys),new B($r,0,Ys),new B(0,Ys,-$r),new B(0,Ys,$r),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Sv=new B,fs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Sv}=r;ih=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ih,sh,rh),this._renderer.xr.enabled=oh,e.scissorTest=!1,yl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===Gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ih=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:zr,format:An,colorSpace:qt,depthBuffer:!1},s=qp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mv(r)),this._blurMaterial=wv(r,e,t)}return s}_compileMaterial(e){let t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,nh)}_sceneToCubeUV(e,t,n,s,r){let l=new Lt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor($p),h.toneMapping=qi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let y=new tn({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),p=new Ze(new pi,y),m=!1,b=e.background;b?b.isColor&&(y.color.copy(b),e.background=null,m=!0):(y.color.copy($p),m=!0);for(let w=0;w<6;w++){let x=w%3;x===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[w],r.y,r.z)):x===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[w]));let v=this._cubeSize;yl(s,x*v,w>2?v:0,v,v),h.setRenderTarget(s),m&&h.render(p,l),h.render(e,l)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Vs||e.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;yl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,nh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wp[(s-r-1)%Wp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ze(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ks-1),y=r/g,p=isFinite(r)?1+Math.floor(u*y):Ks;p>Ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ks}`);let m=[],b=0;for(let C=0;C<Ks;++C){let L=C/y,_=Math.exp(-L*L/2);m.push(_),C===0?b+=_:C<p&&(b+=2*_)}for(let C=0;C<m.length;C++)m[C]=m[C]/b;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let x=this._sizeLods[s],v=3*x*(s>w-Wr?s-w+Wr:0),S=4*(this._cubeSize-x);yl(t,v,S,3*x,2*x),l.setRenderTarget(t),l.render(h,nh)}};function Mv(i){let e=[],t=[],n=[],s=i,r=i-Wr+1+Gp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Wr?l=Gp[o-i+Wr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,y=3,p=2,m=1,b=new Float32Array(y*g*f),w=new Float32Array(p*g*f),x=new Float32Array(m*g*f);for(let S=0;S<f;S++){let C=S%3*2/3-1,L=S>2?0:-1,_=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];b.set(_,y*g*S),w.set(d,p*g*S);let T=[S,S,S,S,S,S];x.set(T,m*g*S)}let v=new nn;v.setAttribute("position",new Nt(b,y)),v.setAttribute("uv",new Nt(w,p)),v.setAttribute("faceIndex",new Nt(x,m)),e.push(v),s>Wr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function qp(i,e,t){let n=new fi(i,e,t);return n.texture.mapping=Jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function wv(i,e,t){let n=new Float32Array(Ks),s=new B(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gh(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Xp(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gh(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Yp(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function gh(){return`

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
	`}function Tv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Pc||l===Lc,u=l===Vs||l===Gs;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new fs(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new fs(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ev(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Av(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,g=h.attributes.position,y=0;if(f!==null){let b=f.array;y=f.version;for(let w=0,x=b.length;w<x;w+=3){let v=b[w+0],S=b[w+1],C=b[w+2];d.push(v,S,S,C,C,v)}}else if(g!==void 0){let b=g.array;y=g.version;for(let w=0,x=b.length/3-1;w<x;w+=3){let v=w+0,S=w+1,C=w+2;d.push(v,S,S,C,C,v)}}else return;let p=new(ju(d)?Ao:Eo)(d,1);p.version=y;let m=r.get(h);m&&e.remove(m),r.set(h,p)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Cv(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function h(d,f,g,y){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],y[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,g);let m=0;for(let b=0;b<g;b++)m+=f[b]*y[b];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Rv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Iv(i,e,t){let n=new WeakMap,s=new ot;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let _=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let x=a.attributes.position.count*w,v=1;x>e.maxTextureSize&&(v=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*v*4*h),C=new To(S,x,v,h);C.type=kn,C.needsUpdate=!0;let L=w*4;for(let T=0;T<h;T++){let D=p[T],F=m[T],E=b[T],P=x*v*4*T;for(let N=0;N<D.count;N++){let U=N*L;f===!0&&(s.fromBufferAttribute(D,N),S[P+U+0]=s.x,S[P+U+1]=s.y,S[P+U+2]=s.z,S[P+U+3]=0),g===!0&&(s.fromBufferAttribute(F,N),S[P+U+4]=s.x,S[P+U+5]=s.y,S[P+U+6]=s.z,S[P+U+7]=0),y===!0&&(s.fromBufferAttribute(E,N),S[P+U+8]=s.x,S[P+U+9]=s.y,S[P+U+10]=s.z,S[P+U+11]=E.itemSize===4?s.w:1)}}d={count:h,texture:C,size:new Ke(x,v)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Pv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var fm=new Ft,Kp=new Oo(1,1),pm=new To,mm=new cc,gm=new Ro,Zp=[],jp=[],Jp=new Float32Array(16),Qp=new Float32Array(9),em=new Float32Array(4);function Yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Zp[s];if(r===void 0&&(r=new Float32Array(s),Zp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vl(i,e){let t=jp[e];t===void 0&&(t=new Int32Array(e),jp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function Bv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;em.set(n),i.uniformMatrix2fv(this.addr,!1,em),kt(t,n)}}function Fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;Qp.set(n),i.uniformMatrix3fv(this.addr,!1,Qp),kt(t,n)}}function Ov(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;Jp.set(n),i.uniformMatrix4fv(this.addr,!1,Jp),kt(t,n)}}function kv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function Gv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function Xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Kp.compareFunction=Xu,r=Kp):r=fm,t.setTexture2D(e||r,s)}function Yv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mm,s)}function Kv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||gm,s)}function Zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pm,s)}function jv(i){switch(i){case 5126:return Lv;case 35664:return Dv;case 35665:return Nv;case 35666:return Uv;case 35674:return Bv;case 35675:return Fv;case 35676:return Ov;case 5124:case 35670:return kv;case 35667:case 35671:return zv;case 35668:case 35672:return Hv;case 35669:case 35673:return Vv;case 5125:return Gv;case 36294:return $v;case 36295:return Wv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return Zv}}function Jv(i,e){i.uniform1fv(this.addr,e)}function Qv(i,e){let t=Yr(e,this.size,2);i.uniform2fv(this.addr,t)}function e_(i,e){let t=Yr(e,this.size,3);i.uniform3fv(this.addr,t)}function t_(i,e){let t=Yr(e,this.size,4);i.uniform4fv(this.addr,t)}function n_(i,e){let t=Yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function i_(i,e){let t=Yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function s_(i,e){let t=Yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function r_(i,e){i.uniform1iv(this.addr,e)}function o_(i,e){i.uniform2iv(this.addr,e)}function a_(i,e){i.uniform3iv(this.addr,e)}function c_(i,e){i.uniform4iv(this.addr,e)}function l_(i,e){i.uniform1uiv(this.addr,e)}function u_(i,e){i.uniform2uiv(this.addr,e)}function h_(i,e){i.uniform3uiv(this.addr,e)}function d_(i,e){i.uniform4uiv(this.addr,e)}function f_(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||fm,r[o])}function p_(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||mm,r[o])}function m_(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||gm,r[o])}function g_(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||pm,r[o])}function y_(i){switch(i){case 5126:return Jv;case 35664:return Qv;case 35665:return e_;case 35666:return t_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return o_;case 35668:case 35672:return a_;case 35669:case 35673:return c_;case 5125:return l_;case 36294:return u_;case 36295:return h_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}var ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jv(t.type)}},lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y_(t.type)}},uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ah=/(\w+)(\])?(\[|\.)?/g;function tm(i,e){i.seq.push(e),i.map[e.id]=e}function x_(i,e,t){let n=i.name,s=n.length;for(ah.lastIndex=0;;){let r=ah.exec(n),o=ah.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){tm(t,c===void 0?new ch(a,i,e):new lh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new uh(a),tm(t,h)),t=h}}}var qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);x_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function nm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var v_=37297,__=0;function b_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var im=new Xe;function S_(i){it._getMatrix(im,it.workingColorSpace,i);let e=`mat3( ${im.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Mo:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+b_(i.getShaderSource(e),a)}else return r}function M_(i,e){let t=S_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function w_(i,e){let t;switch(e){case xp:t="Linear";break;case vp:t="Reinhard";break;case _p:t="Cineon";break;case bp:t="ACESFilmic";break;case Mp:t="AgX";break;case wp:t="Neutral";break;case Sp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xl=new B;function T_(){it.getLuminanceCoefficients(xl);let i=xl.x.toFixed(4),e=xl.y.toFixed(4),t=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function A_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function C_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function sa(i){return i!==""}function rm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function om(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var R_=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(i){return i.replace(R_,P_)}var I_=new Map;function P_(i,e){let t=je[e];if(t===void 0){let n=I_.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return hh(t)}var L_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function am(i){return i.replace(L_,D_)}function D_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function N_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Nu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function U_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vs:case Gs:e="ENVMAP_TYPE_CUBE";break;case Jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function B_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Gs:e="ENVMAP_MODE_REFRACTION";break}return e}function F_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ic:e="ENVMAP_BLENDING_MULTIPLY";break;case gp:e="ENVMAP_BLENDING_MIX";break;case yp:e="ENVMAP_BLENDING_ADD";break}return e}function O_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function k_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=N_(t),c=U_(t),u=B_(t),h=F_(t),d=O_(t),f=E_(t),g=A_(r),y=s.createProgram(),p,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sa).join(`
`),m.length>0&&(m+=`
`)):(p=[cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),m=[cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?je.tonemapping_pars_fragment:"",t.toneMapping!==qi?w_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,M_("linearToOutputTexel",t.outputColorSpace),T_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),o=hh(o),o=rm(o,t),o=om(o,t),a=hh(a),a=rm(a,t),a=om(a,t),o=am(o),a=am(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=b+p+o,x=b+m+a,v=nm(s,s.VERTEX_SHADER,w),S=nm(s,s.FRAGMENT_SHADER,x);s.attachShader(y,v),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(D){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(y)||"",E=s.getShaderInfoLog(v)||"",P=s.getShaderInfoLog(S)||"",N=F.trim(),U=E.trim(),$=P.trim(),z=!0,J=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,v,S);else{let se=sm(s,v,"vertex"),ee=sm(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+N+`
`+se+`
`+ee)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||$==="")&&(J=!1);J&&(D.diagnostics={runnable:z,programLog:N,vertexShader:{log:U,prefix:p},fragmentShader:{log:$,prefix:m}})}s.deleteShader(v),s.deleteShader(S),L=new qr(s,y),_=C_(s,y)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(y,v_)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=__++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=v,this.fragmentShader=S,this}var z_=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fh(e),t.set(e,n)),n}},fh=class{constructor(e){this.id=z_++,this.code=e,this.usedTimes=0}};function H_(i,e,t,n,s,r,o){let a=new Rr,l=new dh,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,T,D,F,E){let P=F.fog,N=E.geometry,U=_.isMeshStandardMaterial?F.environment:null,$=(_.isMeshStandardMaterial?t:e).get(_.envMap||U),z=$&&$.mapping===Jo?$.image.height:null,J=g[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let se=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ee=se!==void 0?se.length:0,he=0;N.morphAttributes.position!==void 0&&(he=1),N.morphAttributes.normal!==void 0&&(he=2),N.morphAttributes.color!==void 0&&(he=3);let Se,De,Be,Z;if(J){let at=_i[J];Se=at.vertexShader,De=at.fragmentShader}else Se=_.vertexShader,De=_.fragmentShader,l.update(_),Be=l.getVertexShaderID(_),Z=l.getFragmentShaderID(_);let j=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),Ee=E.isInstancedMesh===!0,be=E.isBatchedMesh===!0,k=!!_.map,te=!!_.matcap,I=!!$,ze=!!_.aoMap,Re=!!_.lightMap,Ue=!!_.bumpMap,Me=!!_.normalMap,tt=!!_.displacementMap,q=!!_.emissiveMap,de=!!_.metalnessMap,Ge=!!_.roughnessMap,Je=_.anisotropy>0,R=_.clearcoat>0,M=_.dispersion>0,H=_.iridescence>0,Y=_.sheen>0,ne=_.transmission>0,Q=Je&&!!_.anisotropyMap,Ae=R&&!!_.clearcoatMap,oe=R&&!!_.clearcoatNormalMap,we=R&&!!_.clearcoatRoughnessMap,Le=H&&!!_.iridescenceMap,ae=H&&!!_.iridescenceThicknessMap,fe=Y&&!!_.sheenColorMap,Ve=Y&&!!_.sheenRoughnessMap,Ne=!!_.specularMap,xe=!!_.specularColorMap,Ye=!!_.specularIntensityMap,O=ne&&!!_.transmissionMap,ue=ne&&!!_.thicknessMap,pe=!!_.gradientMap,Ce=!!_.alphaMap,ce=_.alphaTest>0,ie=!!_.alphaHash,Pe=!!_.extensions,We=qi;_.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(We=i.toneMapping);let pt={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:Se,fragmentShader:De,defines:_.defines,customVertexShaderID:Be,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:be,batchingColor:be&&E._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&E.instanceColor!==null,instancingMorph:Ee&&E.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:qt,alphaToCoverage:!!_.alphaToCoverage,map:k,matcap:te,envMap:I,envMapMode:I&&$.mapping,envMapCubeUVHeight:z,aoMap:ze,lightMap:Re,bumpMap:Ue,normalMap:Me,displacementMap:d&&tt,emissiveMap:q,normalMapObjectSpace:Me&&_.normalMapType===Rp,normalMapTangentSpace:Me&&_.normalMapType===ml,metalnessMap:de,roughnessMap:Ge,anisotropy:Je,anisotropyMap:Q,clearcoat:R,clearcoatMap:Ae,clearcoatNormalMap:oe,clearcoatRoughnessMap:we,dispersion:M,iridescence:H,iridescenceMap:Le,iridescenceThicknessMap:ae,sheen:Y,sheenColorMap:fe,sheenRoughnessMap:Ve,specularMap:Ne,specularColorMap:xe,specularIntensityMap:Ye,transmission:ne,transmissionMap:O,thicknessMap:ue,gradientMap:pe,opaque:_.transparent===!1&&_.blending===Ls&&_.alphaToCoverage===!1,alphaMap:Ce,alphaTest:ce,alphaHash:ie,combine:_.combine,mapUv:k&&y(_.map.channel),aoMapUv:ze&&y(_.aoMap.channel),lightMapUv:Re&&y(_.lightMap.channel),bumpMapUv:Ue&&y(_.bumpMap.channel),normalMapUv:Me&&y(_.normalMap.channel),displacementMapUv:tt&&y(_.displacementMap.channel),emissiveMapUv:q&&y(_.emissiveMap.channel),metalnessMapUv:de&&y(_.metalnessMap.channel),roughnessMapUv:Ge&&y(_.roughnessMap.channel),anisotropyMapUv:Q&&y(_.anisotropyMap.channel),clearcoatMapUv:Ae&&y(_.clearcoatMap.channel),clearcoatNormalMapUv:oe&&y(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&y(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&y(_.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&y(_.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&y(_.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&y(_.sheenRoughnessMap.channel),specularMapUv:Ne&&y(_.specularMap.channel),specularColorMapUv:xe&&y(_.specularColorMap.channel),specularIntensityMapUv:Ye&&y(_.specularIntensityMap.channel),transmissionMapUv:O&&y(_.transmissionMap.channel),thicknessMapUv:ue&&y(_.thicknessMap.channel),alphaMapUv:Ce&&y(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Me||Je),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!N.attributes.uv&&(k||Ce),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:re,skinning:E.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:he,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:k&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===lt,decodeVideoTextureEmissive:q&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===lt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===vn,flipSided:_.side===Xt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Pe&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&_.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt}function m(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)T.push(D),T.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(b(T,_),w(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function b(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function w(_,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),_.push(a.mask)}function x(_){let T=g[_.type],D;if(T){let F=_i[T];D=zp.clone(F.uniforms)}else D=_.uniforms;return D}function v(_,T){let D;for(let F=0,E=u.length;F<E;F++){let P=u[F];if(P.cacheKey===T){D=P,++D.usedTimes;break}}return D===void 0&&(D=new k_(i,T,_,r),u.push(D)),D}function S(_){if(--_.usedTimes===0){let T=u.indexOf(_);u[T]=u[u.length-1],u.pop(),_.destroy()}}function C(_){l.remove(_)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:v,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:L}}function V_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function G_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function lm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function um(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,g,y,p){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:y,group:p},i[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=y,m.group=p),e++,m}function a(h,d,f,g,y,p){let m=o(h,d,f,g,y,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(h,d,f,g,y,p){let m=o(h,d,f,g,y,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(h,d){t.length>1&&t.sort(h||G_),n.length>1&&n.sort(d||lm),s.length>1&&s.sort(d||lm)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function $_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new um,i.set(n,[o])):s>=r.length?(o=new um,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function W_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Oe};break;case"SpotLight":t={position:new B,direction:new B,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function q_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var X_=0;function Y_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function K_(i){let e=new W_,t=q_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new qe,o=new qe;function a(c){let u=0,h=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,g=0,y=0,p=0,m=0,b=0,w=0,x=0,v=0,S=0,C=0;c.sort(Y_);for(let _=0,T=c.length;_<T;_++){let D=c[_],F=D.color,E=D.intensity,P=D.distance,N=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=F.r*E,h+=F.g*E,d+=F.b*E;else if(D.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(D.sh.coefficients[U],E);C++}else if(D.isDirectionalLight){let U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,z=t.get(D);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=D.shadow.matrix,b++}n.directional[f]=U,f++}else if(D.isSpotLight){let U=e.get(D);U.position.setFromMatrixPosition(D.matrixWorld),U.color.copy(F).multiplyScalar(E),U.distance=P,U.coneCos=Math.cos(D.angle),U.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),U.decay=D.decay,n.spot[y]=U;let $=D.shadow;if(D.map&&(n.spotLightMap[v]=D.map,v++,$.updateMatrices(D),D.castShadow&&S++),n.spotLightMatrix[y]=$.matrix,D.castShadow){let z=t.get(D);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,n.spotShadow[y]=z,n.spotShadowMap[y]=N,x++}y++}else if(D.isRectAreaLight){let U=e.get(D);U.color.copy(F).multiplyScalar(E),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),n.rectArea[p]=U,p++}else if(D.isPointLight){let U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),U.distance=D.distance,U.decay=D.decay,D.castShadow){let $=D.shadow,z=t.get(D);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,z.shadowCameraNear=$.camera.near,z.shadowCameraFar=$.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=D.shadow.matrix,w++}n.point[g]=U,g++}else if(D.isHemisphereLight){let U=e.get(D);U.skyColor.copy(D.color).multiplyScalar(E),U.groundColor.copy(D.groundColor).multiplyScalar(E),n.hemi[m]=U,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==y||L.rectAreaLength!==p||L.hemiLength!==m||L.numDirectionalShadows!==b||L.numPointShadows!==w||L.numSpotShadows!==x||L.numSpotMaps!==v||L.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=x+v-S,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,L.directionalLength=f,L.pointLength=g,L.spotLength=y,L.rectAreaLength=p,L.hemiLength=m,L.numDirectionalShadows=b,L.numPointShadows=w,L.numSpotShadows=x,L.numSpotMaps=v,L.numLightProbes=C,n.version=X_++)}function l(c,u){let h=0,d=0,f=0,g=0,y=0,p=u.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let w=c[m];if(w.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),h++}else if(w.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),f++}else if(w.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(w.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(p),d++}else if(w.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(p),y++}}}return{setup:a,setupView:l,state:n}}function hm(i){let e=new K_(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Z_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new hm(i),e.set(s,[a])):r>=o.length?(a=new hm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var j_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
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
}`;function Q_(i,e,t){let n=new Nr,s=new Ke,r=new Ke,o=new ot,a=new fc({depthPacking:Cp}),l=new pc,c={},u=t.maxTextureSize,h={[jn]:Xt,[Xt]:jn,[vn]:vn},d=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:j_,fragmentShader:J_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ze(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nu;let m=this.type;this.render=function(S,C,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let _=i.getRenderTarget(),T=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Wi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let E=m!==vi&&this.type===vi,P=m===vi&&this.type!==vi;for(let N=0,U=S.length;N<U;N++){let $=S[N],z=$.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let J=z.getFrameExtents();if(s.multiply(J),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,z.mapSize.y=r.y)),z.map===null||E===!0||P===!0){let ee=this.type!==vi?{minFilter:Wt,magFilter:Wt}:{};z.map!==null&&z.map.dispose(),z.map=new fi(s.x,s.y,ee),z.map.texture.name=$.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let se=z.getViewportCount();for(let ee=0;ee<se;ee++){let he=z.getViewport(ee);o.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),F.viewport(o),z.updateMatrices($,ee),n=z.getFrustum(),x(C,L,z.camera,$,this.type)}z.isPointLightShadow!==!0&&this.type===vi&&b(z,L),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(_,T,D)};function b(S,C){let L=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new fi(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(C,null,L,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(C,null,L,f,y,null)}function w(S,C,L,_){let T=null,D=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)T=D;else if(T=L.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let F=T.uuid,E=C.uuid,P=c[F];P===void 0&&(P={},c[F]=P);let N=P[E];N===void 0&&(N=T.clone(),P[E]=N,C.addEventListener("dispose",v)),T=N}if(T.visible=C.visible,T.wireframe=C.wireframe,_===vi?T.side=C.shadowSide!==null?C.shadowSide:C.side:T.side=C.shadowSide!==null?C.shadowSide:h[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,L.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let F=i.properties.get(T);F.light=L}return T}function x(S,C,L,_,T){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===vi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);let E=e.update(S),P=S.material;if(Array.isArray(P)){let N=E.groups;for(let U=0,$=N.length;U<$;U++){let z=N[U],J=P[z.materialIndex];if(J&&J.visible){let se=w(S,J,_,T);S.onBeforeShadow(i,S,C,L,E,se,z),i.renderBufferDirect(L,null,E,se,S,z),S.onAfterShadow(i,S,C,L,E,se,z)}}}else if(P.visible){let N=w(S,P,_,T);S.onBeforeShadow(i,S,C,L,E,N,null),i.renderBufferDirect(L,null,E,N,S,null),S.onAfterShadow(i,S,C,L,E,N,null)}}let F=S.children;for(let E=0,P=F.length;E<P;E++)x(F[E],C,L,_,T)}function v(S){S.target.removeEventListener("dispose",v);for(let L in c){let _=c[L],T=S.target.uuid;T in _&&(_[T].dispose(),delete _[T])}}}var eb={[Mc]:wc,[Tc]:Cc,[Ec]:Rc,[Ds]:Ac,[wc]:Mc,[Cc]:Tc,[Rc]:Ec,[Ac]:Ds};function tb(i,e){function t(){let O=!1,ue=new ot,pe=null,Ce=new ot(0,0,0,0);return{setMask:function(ce){pe!==ce&&!O&&(i.colorMask(ce,ce,ce,ce),pe=ce)},setLocked:function(ce){O=ce},setClear:function(ce,ie,Pe,We,pt){pt===!0&&(ce*=We,ie*=We,Pe*=We),ue.set(ce,ie,Pe,We),Ce.equals(ue)===!1&&(i.clearColor(ce,ie,Pe,We),Ce.copy(ue))},reset:function(){O=!1,pe=null,Ce.set(-1,0,0,0)}}}function n(){let O=!1,ue=!1,pe=null,Ce=null,ce=null;return{setReversed:function(ie){if(ue!==ie){let Pe=e.get("EXT_clip_control");ie?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),ue=ie;let We=ce;ce=null,this.setClear(We)}},getReversed:function(){return ue},setTest:function(ie){ie?j(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(ie){pe!==ie&&!O&&(i.depthMask(ie),pe=ie)},setFunc:function(ie){if(ue&&(ie=eb[ie]),Ce!==ie){switch(ie){case Mc:i.depthFunc(i.NEVER);break;case wc:i.depthFunc(i.ALWAYS);break;case Tc:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case Ec:i.depthFunc(i.EQUAL);break;case Ac:i.depthFunc(i.GEQUAL);break;case Cc:i.depthFunc(i.GREATER);break;case Rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=ie}},setLocked:function(ie){O=ie},setClear:function(ie){ce!==ie&&(ue&&(ie=1-ie),i.clearDepth(ie),ce=ie)},reset:function(){O=!1,pe=null,Ce=null,ce=null,ue=!1}}}function s(){let O=!1,ue=null,pe=null,Ce=null,ce=null,ie=null,Pe=null,We=null,pt=null;return{setTest:function(at){O||(at?j(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(at){ue!==at&&!O&&(i.stencilMask(at),ue=at)},setFunc:function(at,wi,ri){(pe!==at||Ce!==wi||ce!==ri)&&(i.stencilFunc(at,wi,ri),pe=at,Ce=wi,ce=ri)},setOp:function(at,wi,ri){(ie!==at||Pe!==wi||We!==ri)&&(i.stencilOp(at,wi,ri),ie=at,Pe=wi,We=ri)},setLocked:function(at){O=at},setClear:function(at){pt!==at&&(i.clearStencil(at),pt=at)},reset:function(){O=!1,ue=null,pe=null,Ce=null,ce=null,ie=null,Pe=null,We=null,pt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,y=!1,p=null,m=null,b=null,w=null,x=null,v=null,S=null,C=new Oe(0,0,0),L=0,_=!1,T=null,D=null,F=null,E=null,P=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,$=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=$>=1):z.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=$>=2);let J=null,se={},ee=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),Se=new ot().fromArray(ee),De=new ot().fromArray(he);function Be(O,ue,pe,Ce){let ce=new Uint8Array(4),ie=i.createTexture();i.bindTexture(O,ie),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<pe;Pe++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(ue+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return ie}let Z={};Z[i.TEXTURE_2D]=Be(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=Be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=Be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=Be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(Ds),Ue(!1),Me(Du),j(i.CULL_FACE),ze(Wi);function j(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function re(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Ee(O,ue){return h[O]!==ue?(i.bindFramebuffer(O,ue),h[O]=ue,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ue),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function be(O,ue){let pe=f,Ce=!1;if(O){pe=d.get(ue),pe===void 0&&(pe=[],d.set(ue,pe));let ce=O.textures;if(pe.length!==ce.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,Pe=ce.length;ie<Pe;ie++)pe[ie]=i.COLOR_ATTACHMENT0+ie;pe.length=ce.length,Ce=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(pe)}function k(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let te={[cs]:i.FUNC_ADD,[Qf]:i.FUNC_SUBTRACT,[ep]:i.FUNC_REVERSE_SUBTRACT};te[tp]=i.MIN,te[np]=i.MAX;let I={[ip]:i.ZERO,[sp]:i.ONE,[rp]:i.SRC_COLOR,[ic]:i.SRC_ALPHA,[hp]:i.SRC_ALPHA_SATURATE,[lp]:i.DST_COLOR,[ap]:i.DST_ALPHA,[op]:i.ONE_MINUS_SRC_COLOR,[sc]:i.ONE_MINUS_SRC_ALPHA,[up]:i.ONE_MINUS_DST_COLOR,[cp]:i.ONE_MINUS_DST_ALPHA,[dp]:i.CONSTANT_COLOR,[fp]:i.ONE_MINUS_CONSTANT_COLOR,[pp]:i.CONSTANT_ALPHA,[mp]:i.ONE_MINUS_CONSTANT_ALPHA};function ze(O,ue,pe,Ce,ce,ie,Pe,We,pt,at){if(O===Wi){y===!0&&(re(i.BLEND),y=!1);return}if(y===!1&&(j(i.BLEND),y=!0),O!==Jf){if(O!==p||at!==_){if((m!==cs||x!==cs)&&(i.blendEquation(i.FUNC_ADD),m=cs,x=cs),at)switch(O){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uu:i.blendFunc(i.ONE,i.ONE);break;case Bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,w=null,v=null,S=null,C.set(0,0,0),L=0,p=O,_=at}return}ce=ce||ue,ie=ie||pe,Pe=Pe||Ce,(ue!==m||ce!==x)&&(i.blendEquationSeparate(te[ue],te[ce]),m=ue,x=ce),(pe!==b||Ce!==w||ie!==v||Pe!==S)&&(i.blendFuncSeparate(I[pe],I[Ce],I[ie],I[Pe]),b=pe,w=Ce,v=ie,S=Pe),(We.equals(C)===!1||pt!==L)&&(i.blendColor(We.r,We.g,We.b,pt),C.copy(We),L=pt),p=O,_=!1}function Re(O,ue){O.side===vn?re(i.CULL_FACE):j(i.CULL_FACE);let pe=O.side===Xt;ue&&(pe=!pe),Ue(pe),O.blending===Ls&&O.transparent===!1?ze(Wi):ze(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ce=O.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),q(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(O){T!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),T=O)}function Me(O){O!==Zf?(j(i.CULL_FACE),O!==D&&(O===Du?i.cullFace(i.BACK):O===jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),D=O}function tt(O){O!==F&&(U&&i.lineWidth(O),F=O)}function q(O,ue,pe){O?(j(i.POLYGON_OFFSET_FILL),(E!==ue||P!==pe)&&(i.polygonOffset(ue,pe),E=ue,P=pe)):re(i.POLYGON_OFFSET_FILL)}function de(O){O?j(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function Ge(O){O===void 0&&(O=i.TEXTURE0+N-1),J!==O&&(i.activeTexture(O),J=O)}function Je(O,ue,pe){pe===void 0&&(J===null?pe=i.TEXTURE0+N-1:pe=J);let Ce=se[pe];Ce===void 0&&(Ce={type:void 0,texture:void 0},se[pe]=Ce),(Ce.type!==O||Ce.texture!==ue)&&(J!==pe&&(i.activeTexture(pe),J=pe),i.bindTexture(O,ue||Z[O]),Ce.type=O,Ce.texture=ue)}function R(){let O=se[J];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function we(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function fe(O){Se.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Se.copy(O))}function Ve(O){De.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),De.copy(O))}function Ne(O,ue){let pe=c.get(ue);pe===void 0&&(pe=new WeakMap,c.set(ue,pe));let Ce=pe.get(O);Ce===void 0&&(Ce=i.getUniformBlockIndex(ue,O.name),pe.set(O,Ce))}function xe(O,ue){let Ce=c.get(ue).get(O);l.get(ue)!==Ce&&(i.uniformBlockBinding(ue,Ce,O.__bindingPointIndex),l.set(ue,Ce))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},J=null,se={},h={},d=new WeakMap,f=[],g=null,y=!1,p=null,m=null,b=null,w=null,x=null,v=null,S=null,C=new Oe(0,0,0),L=0,_=!1,T=null,D=null,F=null,E=null,P=null,Se.set(0,0,i.canvas.width,i.canvas.height),De.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:re,bindFramebuffer:Ee,drawBuffers:be,useProgram:k,setBlending:ze,setMaterial:Re,setFlipSided:Ue,setCullFace:Me,setLineWidth:tt,setPolygonOffset:q,setScissorTest:de,activeTexture:Ge,bindTexture:Je,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:H,texImage2D:Le,texImage3D:ae,updateUBOMapping:Ne,uniformBlockBinding:xe,texStorage2D:oe,texStorage3D:we,texSubImage2D:Y,texSubImage3D:ne,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ae,scissor:fe,viewport:Ve,reset:Ye}}function nb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return f?new OffscreenCanvas(R,M):Er("canvas")}function y(R,M,H){let Y=1,ne=Je(R);if((ne.width>H||ne.height>H)&&(Y=H/Math.max(ne.width,ne.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Q=Math.floor(Y*ne.width),Ae=Math.floor(Y*ne.height);h===void 0&&(h=g(Q,Ae));let oe=M?g(Q,Ae):h;return oe.width=Q,oe.height=Ae,oe.getContext("2d").drawImage(R,0,0,Q,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Q+"x"+Ae+")."),oe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function p(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,M,H,Y,ne=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=M;if(M===i.RED&&(H===i.FLOAT&&(Q=i.R32F),H===i.HALF_FLOAT&&(Q=i.R16F),H===i.UNSIGNED_BYTE&&(Q=i.R8)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.R8UI),H===i.UNSIGNED_SHORT&&(Q=i.R16UI),H===i.UNSIGNED_INT&&(Q=i.R32UI),H===i.BYTE&&(Q=i.R8I),H===i.SHORT&&(Q=i.R16I),H===i.INT&&(Q=i.R32I)),M===i.RG&&(H===i.FLOAT&&(Q=i.RG32F),H===i.HALF_FLOAT&&(Q=i.RG16F),H===i.UNSIGNED_BYTE&&(Q=i.RG8)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RG8UI),H===i.UNSIGNED_SHORT&&(Q=i.RG16UI),H===i.UNSIGNED_INT&&(Q=i.RG32UI),H===i.BYTE&&(Q=i.RG8I),H===i.SHORT&&(Q=i.RG16I),H===i.INT&&(Q=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),H===i.UNSIGNED_INT&&(Q=i.RGB32UI),H===i.BYTE&&(Q=i.RGB8I),H===i.SHORT&&(Q=i.RGB16I),H===i.INT&&(Q=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),H===i.UNSIGNED_INT&&(Q=i.RGBA32UI),H===i.BYTE&&(Q=i.RGBA8I),H===i.SHORT&&(Q=i.RGBA16I),H===i.INT&&(Q=i.RGBA32I)),M===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),M===i.RGBA){let Ae=ne?Mo:it.getTransfer(Y);H===i.FLOAT&&(Q=i.RGBA32F),H===i.HALF_FLOAT&&(Q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Q=Ae===lt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(R,M){let H;return R?M===null||M===ds||M===Hr?H=i.DEPTH24_STENCIL8:M===kn?H=i.DEPTH32F_STENCIL8:M===kr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ds||M===Hr?H=i.DEPTH_COMPONENT24:M===kn?H=i.DEPTH_COMPONENT32F:M===kr&&(H=i.DEPTH_COMPONENT16),H}function v(R,M){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==Wt&&R.minFilter!==an?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function S(R){let M=R.target;M.removeEventListener("dispose",S),L(M),M.isVideoTexture&&u.delete(M)}function C(R){let M=R.target;M.removeEventListener("dispose",C),T(M)}function L(R){let M=n.get(R);if(M.__webglInit===void 0)return;let H=R.source,Y=d.get(H);if(Y){let ne=Y[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&_(R),Object.keys(Y).length===0&&d.delete(H)}n.remove(R)}function _(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let H=R.source,Y=d.get(H);delete Y[M.__cacheKey],o.memory.textures--}function T(R){let M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let ne=0;ne<M.__webglFramebuffer[Y].length;ne++)i.deleteFramebuffer(M.__webglFramebuffer[Y][ne]);else i.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)i.deleteFramebuffer(M.__webglFramebuffer[Y]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let H=R.textures;for(let Y=0,ne=H.length;Y<ne;Y++){let Q=n.get(H[Y]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(H[Y])}n.remove(R)}let D=0;function F(){D=0}function E(){let R=D;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function P(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function N(R,M){let H=n.get(R);if(R.isVideoTexture&&de(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let Y=R.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,R,M);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function U(R,M){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Z(H,R,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function $(R,M){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Z(H,R,M);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function z(R,M){let H=n.get(R);if(R.version>0&&H.__version!==R.version){j(H,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}let J={[ls]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[wr]:i.MIRRORED_REPEAT},se={[Wt]:i.NEAREST,[Dc]:i.NEAREST_MIPMAP_NEAREST,[$s]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Or]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},ee={[Ip]:i.NEVER,[Bp]:i.ALWAYS,[Pp]:i.LESS,[Xu]:i.LEQUAL,[Lp]:i.EQUAL,[Up]:i.GEQUAL,[Dp]:i.GREATER,[Np]:i.NOTEQUAL};function he(R,M){if(M.type===kn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===an||M.magFilter===Or||M.magFilter===$s||M.magFilter===Qn||M.minFilter===an||M.minFilter===Or||M.minFilter===$s||M.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,J[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,J[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,J[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,se[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,se[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ee[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Wt||M.minFilter!==$s&&M.minFilter!==Qn||M.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Se(R,M){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",S));let Y=M.source,ne=d.get(Y);ne===void 0&&(ne={},d.set(Y,ne));let Q=P(M);if(Q!==R.__cacheKey){ne[Q]===void 0&&(ne[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ne[Q].usedTimes++;let Ae=ne[R.__cacheKey];Ae!==void 0&&(ne[R.__cacheKey].usedTimes--,Ae.usedTimes===0&&_(M)),R.__cacheKey=Q,R.__webglTexture=ne[Q].texture}return H}function De(R,M,H){return Math.floor(Math.floor(R/H)/M)}function Be(R,M,H,Y){let Q=R.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,H,Y,M.data);else{Q.sort((ae,fe)=>ae.start-fe.start);let Ae=0;for(let ae=1;ae<Q.length;ae++){let fe=Q[Ae],Ve=Q[ae],Ne=fe.start+fe.count,xe=De(Ve.start,M.width,4),Ye=De(fe.start,M.width,4);Ve.start<=Ne+1&&xe===Ye&&De(Ve.start+Ve.count-1,M.width,4)===xe?fe.count=Math.max(fe.count,Ve.start+Ve.count-fe.start):(++Ae,Q[Ae]=Ve)}Q.length=Ae+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),Le=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ae=0,fe=Q.length;ae<fe;ae++){let Ve=Q[ae],Ne=Math.floor(Ve.start/4),xe=Math.ceil(Ve.count/4),Ye=Ne%M.width,O=Math.floor(Ne/M.width),ue=xe,pe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Ye,O,ue,pe,H,Y,M.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function Z(R,M,H){let Y=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=i.TEXTURE_3D);let ne=Se(R,M),Q=M.source;t.bindTexture(Y,R.__webglTexture,i.TEXTURE0+H);let Ae=n.get(Q);if(Q.version!==Ae.__version||ne===!0){t.activeTexture(i.TEXTURE0+H);let oe=it.getPrimaries(it.workingColorSpace),we=M.colorSpace===Xi?null:it.getPrimaries(M.colorSpace),Le=M.colorSpace===Xi||oe===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ae=y(M.image,!1,s.maxTextureSize);ae=Ge(M,ae);let fe=r.convert(M.format,M.colorSpace),Ve=r.convert(M.type),Ne=w(M.internalFormat,fe,Ve,M.colorSpace,M.isVideoTexture);he(Y,M);let xe,Ye=M.mipmaps,O=M.isVideoTexture!==!0,ue=Ae.__version===void 0||ne===!0,pe=Q.dataReady,Ce=v(M,ae);if(M.isDepthTexture)Ne=x(M.format===Vr,M.type),ue&&(O?t.texStorage2D(i.TEXTURE_2D,1,Ne,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Ne,ae.width,ae.height,0,fe,Ve,null));else if(M.isDataTexture)if(Ye.length>0){O&&ue&&t.texStorage2D(i.TEXTURE_2D,Ce,Ne,Ye[0].width,Ye[0].height);for(let ce=0,ie=Ye.length;ce<ie;ce++)xe=Ye[ce],O?pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,xe.width,xe.height,fe,Ve,xe.data):t.texImage2D(i.TEXTURE_2D,ce,Ne,xe.width,xe.height,0,fe,Ve,xe.data);M.generateMipmaps=!1}else O?(ue&&t.texStorage2D(i.TEXTURE_2D,Ce,Ne,ae.width,ae.height),pe&&Be(M,ae,fe,Ve)):t.texImage2D(i.TEXTURE_2D,0,Ne,ae.width,ae.height,0,fe,Ve,ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){O&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Ne,Ye[0].width,Ye[0].height,ae.depth);for(let ce=0,ie=Ye.length;ce<ie;ce++)if(xe=Ye[ce],M.format!==An)if(fe!==null)if(O){if(pe)if(M.layerUpdates.size>0){let Pe=th(xe.width,xe.height,M.format,M.type);for(let We of M.layerUpdates){let pt=xe.data.subarray(We*Pe/xe.data.BYTES_PER_ELEMENT,(We+1)*Pe/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,We,xe.width,xe.height,1,fe,pt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,xe.width,xe.height,ae.depth,fe,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,Ne,xe.width,xe.height,ae.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,xe.width,xe.height,ae.depth,fe,Ve,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,Ne,xe.width,xe.height,ae.depth,0,fe,Ve,xe.data)}else{O&&ue&&t.texStorage2D(i.TEXTURE_2D,Ce,Ne,Ye[0].width,Ye[0].height);for(let ce=0,ie=Ye.length;ce<ie;ce++)xe=Ye[ce],M.format!==An?fe!==null?O?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,xe.width,xe.height,fe,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,Ne,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,xe.width,xe.height,fe,Ve,xe.data):t.texImage2D(i.TEXTURE_2D,ce,Ne,xe.width,xe.height,0,fe,Ve,xe.data)}else if(M.isDataArrayTexture)if(O){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Ne,ae.width,ae.height,ae.depth),pe)if(M.layerUpdates.size>0){let ce=th(ae.width,ae.height,M.format,M.type);for(let ie of M.layerUpdates){let Pe=ae.data.subarray(ie*ce/ae.data.BYTES_PER_ELEMENT,(ie+1)*ce/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,ae.width,ae.height,1,fe,Ve,Pe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,fe,Ve,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,ae.width,ae.height,ae.depth,0,fe,Ve,ae.data);else if(M.isData3DTexture)O?(ue&&t.texStorage3D(i.TEXTURE_3D,Ce,Ne,ae.width,ae.height,ae.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,fe,Ve,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,ae.width,ae.height,ae.depth,0,fe,Ve,ae.data);else if(M.isFramebufferTexture){if(ue)if(O)t.texStorage2D(i.TEXTURE_2D,Ce,Ne,ae.width,ae.height);else{let ce=ae.width,ie=ae.height;for(let Pe=0;Pe<Ce;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Ne,ce,ie,0,fe,Ve,null),ce>>=1,ie>>=1}}else if(Ye.length>0){if(O&&ue){let ce=Je(Ye[0]);t.texStorage2D(i.TEXTURE_2D,Ce,Ne,ce.width,ce.height)}for(let ce=0,ie=Ye.length;ce<ie;ce++)xe=Ye[ce],O?pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,fe,Ve,xe):t.texImage2D(i.TEXTURE_2D,ce,Ne,fe,Ve,xe);M.generateMipmaps=!1}else if(O){if(ue){let ce=Je(ae);t.texStorage2D(i.TEXTURE_2D,Ce,Ne,ce.width,ce.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Ve,ae)}else t.texImage2D(i.TEXTURE_2D,0,Ne,fe,Ve,ae);p(M)&&m(Y),Ae.__version=Q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function j(R,M,H){if(M.image.length!==6)return;let Y=Se(R,M),ne=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);let Q=n.get(ne);if(ne.version!==Q.__version||Y===!0){t.activeTexture(i.TEXTURE0+H);let Ae=it.getPrimaries(it.workingColorSpace),oe=M.colorSpace===Xi?null:it.getPrimaries(M.colorSpace),we=M.colorSpace===Xi||Ae===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Le=M.isCompressedTexture||M.image[0].isCompressedTexture,ae=M.image[0]&&M.image[0].isDataTexture,fe=[];for(let ie=0;ie<6;ie++)!Le&&!ae?fe[ie]=y(M.image[ie],!0,s.maxCubemapSize):fe[ie]=ae?M.image[ie].image:M.image[ie],fe[ie]=Ge(M,fe[ie]);let Ve=fe[0],Ne=r.convert(M.format,M.colorSpace),xe=r.convert(M.type),Ye=w(M.internalFormat,Ne,xe,M.colorSpace),O=M.isVideoTexture!==!0,ue=Q.__version===void 0||Y===!0,pe=ne.dataReady,Ce=v(M,Ve);he(i.TEXTURE_CUBE_MAP,M);let ce;if(Le){O&&ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Ye,Ve.width,Ve.height);for(let ie=0;ie<6;ie++){ce=fe[ie].mipmaps;for(let Pe=0;Pe<ce.length;Pe++){let We=ce[Pe];M.format!==An?Ne!==null?O?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,0,0,We.width,We.height,Ne,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,Ye,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,0,0,We.width,We.height,Ne,xe,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,Ye,We.width,We.height,0,Ne,xe,We.data)}}}else{if(ce=M.mipmaps,O&&ue){ce.length>0&&Ce++;let ie=Je(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Ye,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ae){O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,fe[ie].width,fe[ie].height,Ne,xe,fe[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ye,fe[ie].width,fe[ie].height,0,Ne,xe,fe[ie].data);for(let Pe=0;Pe<ce.length;Pe++){let pt=ce[Pe].image[ie].image;O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,0,0,pt.width,pt.height,Ne,xe,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,Ye,pt.width,pt.height,0,Ne,xe,pt.data)}}else{O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ne,xe,fe[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ye,Ne,xe,fe[ie]);for(let Pe=0;Pe<ce.length;Pe++){let We=ce[Pe];O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,0,0,Ne,xe,We.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,Ye,Ne,xe,We.image[ie])}}}p(M)&&m(i.TEXTURE_CUBE_MAP),Q.__version=ne.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function re(R,M,H,Y,ne,Q){let Ae=r.convert(H.format,H.colorSpace),oe=r.convert(H.type),we=w(H.internalFormat,Ae,oe,H.colorSpace),Le=n.get(M),ae=n.get(H);if(ae.__renderTarget=M,!Le.__hasExternalTextures){let fe=Math.max(1,M.width>>Q),Ve=Math.max(1,M.height>>Q);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,Q,we,fe,Ve,M.depth,0,Ae,oe,null):t.texImage2D(ne,Q,we,fe,Ve,0,Ae,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),q(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ne,ae.__webglTexture,0,tt(M)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ne,ae.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(R,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let Y=M.depthTexture,ne=Y&&Y.isDepthTexture?Y.type:null,Q=x(M.stencilBuffer,ne),Ae=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=tt(M);q(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Q,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,R)}else{let Y=M.textures;for(let ne=0;ne<Y.length;ne++){let Q=Y[ne],Ae=r.convert(Q.format,Q.colorSpace),oe=r.convert(Q.type),we=w(Q.internalFormat,Ae,oe,Q.colorSpace),Le=tt(M);H&&q(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,we,M.width,M.height):q(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le,we,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,we,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),N(M.depthTexture,0);let ne=Y.__webglTexture,Q=tt(M);if(M.depthTexture.format===Tr)q(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(M.depthTexture.format===Vr)q(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function k(R){let M=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let Y=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){let ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",ne)};Y.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=Y}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Y=R.texture.mipmaps;Y&&Y.length>0?be(M.__webglFramebuffer[0],R):be(M.__webglFramebuffer,R)}else if(H){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=i.createRenderbuffer(),Ee(M.__webglDepthbuffer[Y],R,!1);else{let ne=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Q)}}else{let Y=R.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ee(M.__webglDepthbuffer,R,!1);else{let ne=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(R,M,H){let Y=n.get(R);M!==void 0&&re(Y.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&k(R)}function I(R){let M=R.texture,H=n.get(R),Y=n.get(M);R.addEventListener("dispose",C);let ne=R.textures,Q=R.isWebGLCubeRenderTarget===!0,Ae=ne.length>1;if(Ae||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=M.version,o.memory.textures++),Q){H.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[oe]=[];for(let we=0;we<M.mipmaps.length;we++)H.__webglFramebuffer[oe][we]=i.createFramebuffer()}else H.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let oe=0;oe<M.mipmaps.length;oe++)H.__webglFramebuffer[oe]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let oe=0,we=ne.length;oe<we;oe++){let Le=n.get(ne[oe]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&q(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let oe=0;oe<ne.length;oe++){let we=ne[oe];H.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[oe]);let Le=r.convert(we.format,we.colorSpace),ae=r.convert(we.type),fe=w(we.internalFormat,Le,ae,we.colorSpace,R.isXRRenderTarget===!0),Ve=tt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,fe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,H.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),he(i.TEXTURE_CUBE_MAP,M);for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0)for(let we=0;we<M.mipmaps.length;we++)re(H.__webglFramebuffer[oe][we],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we);else re(H.__webglFramebuffer[oe],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);p(M)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let oe=0,we=ne.length;oe<we;oe++){let Le=ne[oe],ae=n.get(Le),fe=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(fe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,ae.__webglTexture),he(fe,Le),re(H.__webglFramebuffer,R,Le,i.COLOR_ATTACHMENT0+oe,fe,0),p(Le)&&m(fe)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,Y.__webglTexture),he(oe,M),M.mipmaps&&M.mipmaps.length>0)for(let we=0;we<M.mipmaps.length;we++)re(H.__webglFramebuffer[we],R,M,i.COLOR_ATTACHMENT0,oe,we);else re(H.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,oe,0);p(M)&&m(oe),t.unbindTexture()}R.depthBuffer&&k(R)}function ze(R){let M=R.textures;for(let H=0,Y=M.length;H<Y;H++){let ne=M[H];if(p(ne)){let Q=b(R),Ae=n.get(ne).__webglTexture;t.bindTexture(Q,Ae),m(Q),t.unbindTexture()}}}let Re=[],Ue=[];function Me(R){if(R.samples>0){if(q(R)===!1){let M=R.textures,H=R.width,Y=R.height,ne=i.COLOR_BUFFER_BIT,Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(R),oe=M.length>1;if(oe)for(let Le=0;Le<M.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let we=R.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Le=0;Le<M.length;Le++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Le]);let ae=n.get(M[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,H,Y,0,0,H,Y,ne,i.NEAREST),l===!0&&(Re.length=0,Ue.length=0,Re.push(i.COLOR_ATTACHMENT0+Le),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Re.push(Q),Ue.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Le=0;Le<M.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Le]);let ae=n.get(M[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function tt(R){return Math.min(s.maxSamples,R.samples)}function q(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function de(R){let M=o.render.frame;u.get(R)!==M&&(u.set(R,M),R.update())}function Ge(R,M){let H=R.colorSpace,Y=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==qt&&H!==Xi&&(it.getTransfer(H)===lt?(Y!==An||ne!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function Je(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=F,this.setTexture2D=N,this.setTexture2DArray=U,this.setTexture3D=$,this.setTextureCube=z,this.rebindTextures=te,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=k,this.setupFrameBufferTexture=re,this.useMultisampledRTT=q}function ib(i,e){function t(n,s=Xi){let r,o=it.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ku)return i.BYTE;if(n===zu)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===Nc)return i.INT;if(n===ds)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===zr)return i.HALF_FLOAT;if(n===Gu)return i.ALPHA;if(n===$u)return i.RGB;if(n===An)return i.RGBA;if(n===Tr)return i.DEPTH_COMPONENT;if(n===Vr)return i.DEPTH_STENCIL;if(n===Fc)return i.RED;if(n===Oc)return i.RED_INTEGER;if(n===Wu)return i.RG;if(n===kc)return i.RG_INTEGER;if(n===zc)return i.RGBA_INTEGER;if(n===Qo||n===ea||n===ta||n===na)if(o===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hc||n===Vc||n===Gc||n===$c)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wc||n===qc||n===Xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wc||n===qc)return o===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yc||n===Kc||n===Zc||n===jc||n===Jc||n===Qc||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cl||n===ll||n===ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===cl)return o===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===dl||n===fl||n===pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rb=`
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

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jn({vertexShader:sb,fragmentShader:rb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends Bi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,y=typeof XRWebGLBinding<"u",p=new ph,m={},b=t.getContextAttributes(),w=null,x=null,v=[],S=[],C=new Ke,L=null,_=new Lt;_.viewport=new ot;let T=new Lt;T.viewport=new ot;let D=[_,T],F=new bc,E=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let j=v[Z];return j===void 0&&(j=new Ir,v[Z]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Z){let j=v[Z];return j===void 0&&(j=new Ir,v[Z]=j),j.getGripSpace()},this.getHand=function(Z){let j=v[Z];return j===void 0&&(j=new Ir,v[Z]=j),j.getHandSpace()};function N(Z){let j=S.indexOf(Z.inputSource);if(j===-1)return;let re=v[j];re!==void 0&&(re.update(Z.inputSource,Z.frame,c||o),re.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<v.length;Z++){let j=S[Z];j!==null&&(S[Z]=null,v[Z].disconnect(j))}E=null,P=null,p.reset();for(let Z in m)delete m[Z];e.setRenderTarget(w),f=null,d=null,h=null,s=null,x=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",U),s.addEventListener("inputsourceschange",$),b.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(C),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,Ee=null,be=null;b.depth&&(be=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=b.stencil?Vr:Tr,Ee=b.stencil?Hr:ds);let k={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(k),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new fi(d.textureWidth,d.textureHeight,{format:An,type:ei,depthTexture:new Oo(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new fi(f.framebufferWidth,f.framebufferHeight,{format:An,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(Z){for(let j=0;j<Z.removed.length;j++){let re=Z.removed[j],Ee=S.indexOf(re);Ee>=0&&(S[Ee]=null,v[Ee].disconnect(re))}for(let j=0;j<Z.added.length;j++){let re=Z.added[j],Ee=S.indexOf(re);if(Ee===-1){for(let k=0;k<v.length;k++)if(k>=S.length){S.push(re),Ee=k;break}else if(S[k]===null){S[k]=re,Ee=k;break}if(Ee===-1)break}let be=v[Ee];be&&be.connect(re)}}let z=new B,J=new B;function se(Z,j,re){z.setFromMatrixPosition(j.matrixWorld),J.setFromMatrixPosition(re.matrixWorld);let Ee=z.distanceTo(J),be=j.projectionMatrix.elements,k=re.projectionMatrix.elements,te=be[14]/(be[10]-1),I=be[14]/(be[10]+1),ze=(be[9]+1)/be[5],Re=(be[9]-1)/be[5],Ue=(be[8]-1)/be[0],Me=(k[8]+1)/k[0],tt=te*Ue,q=te*Me,de=Ee/(-Ue+Me),Ge=de*-Ue;if(j.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ge),Z.translateZ(de),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),be[10]===-1)Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Je=te+de,R=I+de,M=tt-Ge,H=q+(Ee-Ge),Y=ze*I/R*Je,ne=Re*I/R*Je;Z.projectionMatrix.makePerspective(M,H,Y,ne,Je,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ee(Z,j){j===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(j.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let j=Z.near,re=Z.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(re=p.depthFar)),F.near=T.near=_.near=j,F.far=T.far=_.far=re,(E!==F.near||P!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),E=F.near,P=F.far),F.layers.mask=Z.layers.mask|6,_.layers.mask=F.layers.mask&3,T.layers.mask=F.layers.mask&5;let Ee=Z.parent,be=F.cameras;ee(F,Ee);for(let k=0;k<be.length;k++)ee(be[k],Ee);be.length===2?se(F,_,T):F.projectionMatrix.copy(_.projectionMatrix),he(Z,F,Ee)};function he(Z,j,re){re===null?Z.matrix.copy(j.matrixWorld):(Z.matrix.copy(re.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(j.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Bs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(Z){return m[Z]};let Se=null;function De(Z,j){if(u=j.getViewerPose(c||o),g=j,u!==null){let re=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Ee=!1;re.length!==F.cameras.length&&(F.cameras.length=0,Ee=!0);for(let I=0;I<re.length;I++){let ze=re[I],Re=null;if(f!==null)Re=f.getViewport(ze);else{let Me=h.getViewSubImage(d,ze);Re=Me.viewport,I===0&&(e.setRenderTargetTextures(x,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(x))}let Ue=D[I];Ue===void 0&&(Ue=new Lt,Ue.layers.enable(I),Ue.viewport=new ot,D[I]=Ue),Ue.matrix.fromArray(ze.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(ze.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Re.x,Re.y,Re.width,Re.height),I===0&&(F.matrix.copy(Ue.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ee===!0&&F.cameras.push(Ue)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let I=h.getDepthInformation(re[0]);I&&I.isValid&&I.texture&&p.init(I,s.renderState)}if(be&&be.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let I=0;I<re.length;I++){let ze=re[I].camera;if(ze){let Re=m[ze];Re||(Re=new ko,m[ze]=Re);let Ue=h.getCameraImage(ze);Re.sourceTexture=Ue}}}}for(let re=0;re<v.length;re++){let Ee=S[re],be=v[re];Ee!==null&&be!==void 0&&be.update(Ee,j,c||o)}Se&&Se(Z,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let Be=new dm;Be.setAnimationLoop(De),this.setAnimationLoop=function(Z){Se=Z},this.dispose=function(){}}},Xs=new On,ob=new qe;function ab(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ju(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,w,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,b,w):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Xt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Xt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=e.get(m),w=b.envMap,x=b.envMapRotation;w&&(p.envMap.value=w,Xs.copy(x),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),p.envMapRotation.value.setFromMatrix4(ob.makeRotationFromEuler(Xs)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=w*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cb(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){let x=w.program;n.uniformBlockBinding(b,x)}function c(b,w){let x=s[b.id];x===void 0&&(g(b),x=u(b),s[b.id]=x,b.addEventListener("dispose",p));let v=w.program;n.updateUBOMapping(b,v);let S=e.render.frame;r[b.id]!==S&&(d(b),r[b.id]=S)}function u(b){let w=h();b.__bindingPointIndex=w;let x=i.createBuffer(),v=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,v,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,x),x}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let w=s[b.id],x=b.uniforms,v=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,C=x.length;S<C;S++){let L=Array.isArray(x[S])?x[S]:[x[S]];for(let _=0,T=L.length;_<T;_++){let D=L[_];if(f(D,S,_,v)===!0){let F=D.__offset,E=Array.isArray(D.value)?D.value:[D.value],P=0;for(let N=0;N<E.length;N++){let U=E[N],$=y(U);typeof U=="number"||typeof U=="boolean"?(D.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,F+P,D.__data)):U.isMatrix3?(D.__data[0]=U.elements[0],D.__data[1]=U.elements[1],D.__data[2]=U.elements[2],D.__data[3]=0,D.__data[4]=U.elements[3],D.__data[5]=U.elements[4],D.__data[6]=U.elements[5],D.__data[7]=0,D.__data[8]=U.elements[6],D.__data[9]=U.elements[7],D.__data[10]=U.elements[8],D.__data[11]=0):(U.toArray(D.__data,P),P+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,w,x,v){let S=b.value,C=w+"_"+x;if(v[C]===void 0)return typeof S=="number"||typeof S=="boolean"?v[C]=S:v[C]=S.clone(),!0;{let L=v[C];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return v[C]=S,!0}else if(L.equals(S)===!1)return L.copy(S),!0}return!1}function g(b){let w=b.uniforms,x=0,v=16;for(let C=0,L=w.length;C<L;C++){let _=Array.isArray(w[C])?w[C]:[w[C]];for(let T=0,D=_.length;T<D;T++){let F=_[T],E=Array.isArray(F.value)?F.value:[F.value];for(let P=0,N=E.length;P<N;P++){let U=E[P],$=y(U),z=x%v,J=z%$.boundary,se=z+J;x+=J,se!==0&&v-se<$.storage&&(x+=v-se),F.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=$.storage}}}let S=x%v;return S>0&&(x+=v-S),b.__size=x,b.__cache={},this}function y(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function p(b){let w=b.target;w.removeEventListener("dispose",p);let x=o.indexOf(w.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Xr=class{constructor(e={}){let{canvas:t=Fp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),y=new Int32Array(4),p=null,m=null,b=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,v=!1;this._outputColorSpace=Et;let S=0,C=0,L=null,_=-1,T=null,D=new ot,F=new ot,E=null,P=new Oe(0),N=0,U=t.width,$=t.height,z=1,J=null,se=null,ee=new ot(0,0,U,$),he=new ot(0,0,U,$),Se=!1,De=new Nr,Be=!1,Z=!1,j=new qe,re=new B,Ee=new ot,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},k=!1;function te(){return L===null?z:1}let I=n;function ze(A,V){return t.getContext(A,V)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ce,!1),I===null){let V="webgl2";if(I=ze(V,A),I===null)throw ze(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Re,Ue,Me,tt,q,de,Ge,Je,R,M,H,Y,ne,Q,Ae,oe,we,Le,ae,fe,Ve,Ne,xe,Ye;function O(){Re=new Ev(I),Re.init(),Ne=new ib(I,Re),Ue=new vv(I,Re,e,Ne),Me=new tb(I,Re),Ue.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),tt=new Rv(I),q=new V_,de=new nb(I,Re,Me,q,Ue,Ne,tt),Ge=new bv(x),Je=new Tv(x),R=new U0(I),xe=new yv(I,R),M=new Av(I,R,tt,xe),H=new Pv(I,M,R,tt),ae=new Iv(I,Ue,de),oe=new _v(q),Y=new H_(x,Ge,Je,Re,Ue,xe,oe),ne=new ab(x,q),Q=new $_,Ae=new Z_(Re),Le=new gv(x,Ge,Je,Me,H,f,l),we=new Q_(x,H,Ue),Ye=new cb(I,tt,Ue,Me),fe=new xv(I,Re,tt),Ve=new Cv(I,Re,tt),tt.programs=Y.programs,x.capabilities=Ue,x.extensions=Re,x.properties=q,x.renderLists=Q,x.shadowMap=we,x.state=Me,x.info=tt}O();let ue=new mh(x,I);this.xr=ue,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=Re.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Re.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(A){A!==void 0&&(z=A,this.setSize(U,$,!1))},this.getSize=function(A){return A.set(U,$)},this.setSize=function(A,V,X=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=A,$=V,t.width=Math.floor(A*z),t.height=Math.floor(V*z),X===!0&&(t.style.width=A+"px",t.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(U*z,$*z).floor()},this.setDrawingBufferSize=function(A,V,X){U=A,$=V,z=X,t.width=Math.floor(A*X),t.height=Math.floor(V*X),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(ee)},this.setViewport=function(A,V,X,K){A.isVector4?ee.set(A.x,A.y,A.z,A.w):ee.set(A,V,X,K),Me.viewport(D.copy(ee).multiplyScalar(z).round())},this.getScissor=function(A){return A.copy(he)},this.setScissor=function(A,V,X,K){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,V,X,K),Me.scissor(F.copy(he).multiplyScalar(z).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(A){Me.setScissorTest(Se=A)},this.setOpaqueSort=function(A){J=A},this.setTransparentSort=function(A){se=A},this.getClearColor=function(A){return A.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,X=!0){let K=0;if(A){let G=!1;if(L!==null){let le=L.texture.format;G=le===zc||le===kc||le===Oc}if(G){let le=L.texture.type,ve=le===ei||le===ds||le===kr||le===Hr||le===Uc||le===Bc,Ie=Le.getClearColor(),Te=Le.getClearAlpha(),He=Ie.r,$e=Ie.g,Fe=Ie.b;ve?(g[0]=He,g[1]=$e,g[2]=Fe,g[3]=Te,I.clearBufferuiv(I.COLOR,0,g)):(y[0]=He,y[1]=$e,y[2]=Fe,y[3]=Te,I.clearBufferiv(I.COLOR,0,y))}else K|=I.COLOR_BUFFER_BIT}V&&(K|=I.DEPTH_BUFFER_BIT),X&&(K|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Le.dispose(),Q.dispose(),Ae.dispose(),q.dispose(),Ge.dispose(),Je.dispose(),H.dispose(),xe.dispose(),Ye.dispose(),Y.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",ri),ue.removeEventListener("sessionend",hd),bs.stop()};function pe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let A=tt.autoReset,V=we.enabled,X=we.autoUpdate,K=we.needsUpdate,G=we.type;O(),tt.autoReset=A,we.enabled=V,we.autoUpdate=X,we.needsUpdate=K,we.type=G}function ce(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ie(A){let V=A.target;V.removeEventListener("dispose",ie),Pe(V)}function Pe(A){We(A),q.remove(A)}function We(A){let V=q.get(A).programs;V!==void 0&&(V.forEach(function(X){Y.releaseProgram(X)}),A.isShaderMaterial&&Y.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,X,K,G,le){V===null&&(V=be);let ve=G.isMesh&&G.matrixWorld.determinant()<0,Ie=Qm(A,V,X,K,G);Me.setMaterial(K,ve);let Te=X.index,He=1;if(K.wireframe===!0){if(Te=M.getWireframeAttribute(X),Te===void 0)return;He=2}let $e=X.drawRange,Fe=X.attributes.position,nt=$e.start*He,ut=($e.start+$e.count)*He;le!==null&&(nt=Math.max(nt,le.start*He),ut=Math.min(ut,(le.start+le.count)*He)),Te!==null?(nt=Math.max(nt,0),ut=Math.min(ut,Te.count)):Fe!=null&&(nt=Math.max(nt,0),ut=Math.min(ut,Fe.count));let wt=ut-nt;if(wt<0||wt===1/0)return;xe.setup(G,K,Ie,X,Te);let xt,dt=fe;if(Te!==null&&(xt=R.get(Te),dt=Ve,dt.setIndex(xt)),G.isMesh)K.wireframe===!0?(Me.setLineWidth(K.wireframeLinewidth*te()),dt.setMode(I.LINES)):dt.setMode(I.TRIANGLES);else if(G.isLine){let ke=K.linewidth;ke===void 0&&(ke=1),Me.setLineWidth(ke*te()),G.isLineSegments?dt.setMode(I.LINES):G.isLineLoop?dt.setMode(I.LINE_LOOP):dt.setMode(I.LINE_STRIP)}else G.isPoints?dt.setMode(I.POINTS):G.isSprite&&dt.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))dt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ke=G._multiDrawStarts,_t=G._multiDrawCounts,rt=G._multiDrawCount,Sn=Te?R.get(Te).bytesPerElement:1,js=q.get(K).currentProgram.getUniforms();for(let Mn=0;Mn<rt;Mn++)js.setValue(I,"_gl_DrawID",Mn),dt.render(ke[Mn]/Sn,_t[Mn])}else if(G.isInstancedMesh)dt.renderInstances(nt,wt,G.count);else if(X.isInstancedBufferGeometry){let ke=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,_t=Math.min(X.instanceCount,ke);dt.renderInstances(nt,wt,_t)}else dt.render(nt,wt)};function pt(A,V,X){A.transparent===!0&&A.side===vn&&A.forceSinglePass===!1?(A.side=Xt,A.needsUpdate=!0,ga(A,V,X),A.side=jn,A.needsUpdate=!0,ga(A,V,X),A.side=vn):ga(A,V,X)}this.compile=function(A,V,X=null){X===null&&(X=A),m=Ae.get(X),m.init(V),w.push(m),X.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),A!==X&&A.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let K=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let le=G.material;if(le)if(Array.isArray(le))for(let ve=0;ve<le.length;ve++){let Ie=le[ve];pt(Ie,X,G),K.add(Ie)}else pt(le,X,G),K.add(le)}),m=w.pop(),K},this.compileAsync=function(A,V,X=null){let K=this.compile(A,V,X);return new Promise(G=>{function le(){if(K.forEach(function(ve){q.get(ve).currentProgram.isReady()&&K.delete(ve)}),K.size===0){G(A);return}setTimeout(le,10)}Re.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let at=null;function wi(A){at&&at(A)}function ri(){bs.stop()}function hd(){bs.start()}let bs=new dm;bs.setAnimationLoop(wi),typeof self<"u"&&bs.setContext(self),this.setAnimationLoop=function(A){at=A,ue.setAnimationLoop(A),A===null?bs.stop():bs.start()},ue.addEventListener("sessionstart",ri),ue.addEventListener("sessionend",hd),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(V),V=ue.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,V,L),m=Ae.get(A,w.length),m.init(V),w.push(m),j.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),De.setFromProjectionMatrix(j,Kn,V.reversedDepth),Z=this.localClippingEnabled,Be=oe.init(this.clippingPlanes,Z),p=Q.get(A,b.length),p.init(),b.push(p),ue.enabled===!0&&ue.isPresenting===!0){let le=x.xr.getDepthSensingMesh();le!==null&&Pl(le,V,-1/0,x.sortObjects)}Pl(A,V,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(J,se),k=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,k&&Le.addToRenderList(p,A),this.info.render.frame++,Be===!0&&oe.beginShadows();let X=m.state.shadowsArray;we.render(X,A,V),Be===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=p.opaque,G=p.transmissive;if(m.setupLights(),V.isArrayCamera){let le=V.cameras;if(G.length>0)for(let ve=0,Ie=le.length;ve<Ie;ve++){let Te=le[ve];fd(K,G,A,Te)}k&&Le.render(A);for(let ve=0,Ie=le.length;ve<Ie;ve++){let Te=le[ve];dd(p,A,Te,Te.viewport)}}else G.length>0&&fd(K,G,A,V),k&&Le.render(A),dd(p,A,V);L!==null&&C===0&&(de.updateMultisampleRenderTarget(L),de.updateRenderTargetMipmap(L)),A.isScene===!0&&A.onAfterRender(x,A,V),xe.resetDefaultState(),_=-1,T=null,w.pop(),w.length>0?(m=w[w.length-1],Be===!0&&oe.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function Pl(A,V,X,K){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||De.intersectsSprite(A)){K&&Ee.setFromMatrixPosition(A.matrixWorld).applyMatrix4(j);let ve=H.update(A),Ie=A.material;Ie.visible&&p.push(A,ve,Ie,X,Ee.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||De.intersectsObject(A))){let ve=H.update(A),Ie=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ee.copy(A.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ee.copy(ve.boundingSphere.center)),Ee.applyMatrix4(A.matrixWorld).applyMatrix4(j)),Array.isArray(Ie)){let Te=ve.groups;for(let He=0,$e=Te.length;He<$e;He++){let Fe=Te[He],nt=Ie[Fe.materialIndex];nt&&nt.visible&&p.push(A,ve,nt,X,Ee.z,Fe)}}else Ie.visible&&p.push(A,ve,Ie,X,Ee.z,null)}}let le=A.children;for(let ve=0,Ie=le.length;ve<Ie;ve++)Pl(le[ve],V,X,K)}function dd(A,V,X,K){let G=A.opaque,le=A.transmissive,ve=A.transparent;m.setupLightsView(X),Be===!0&&oe.setGlobalState(x.clippingPlanes,X),K&&Me.viewport(D.copy(K)),G.length>0&&ma(G,V,X),le.length>0&&ma(le,V,X),ve.length>0&&ma(ve,V,X),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function fd(A,V,X,K){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[K.id]===void 0&&(m.state.transmissionRenderTarget[K.id]=new fi(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?zr:ei,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let le=m.state.transmissionRenderTarget[K.id],ve=K.viewport||D;le.setSize(ve.z*x.transmissionResolutionScale,ve.w*x.transmissionResolutionScale);let Ie=x.getRenderTarget(),Te=x.getActiveCubeFace(),He=x.getActiveMipmapLevel();x.setRenderTarget(le),x.getClearColor(P),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),k&&Le.render(X);let $e=x.toneMapping;x.toneMapping=qi;let Fe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),m.setupLightsView(K),Be===!0&&oe.setGlobalState(x.clippingPlanes,K),ma(A,X,K),de.updateMultisampleRenderTarget(le),de.updateRenderTargetMipmap(le),Re.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let ut=0,wt=V.length;ut<wt;ut++){let xt=V[ut],dt=xt.object,ke=xt.geometry,_t=xt.material,rt=xt.group;if(_t.side===vn&&dt.layers.test(K.layers)){let Sn=_t.side;_t.side=Xt,_t.needsUpdate=!0,pd(dt,X,K,ke,_t,rt),_t.side=Sn,_t.needsUpdate=!0,nt=!0}}nt===!0&&(de.updateMultisampleRenderTarget(le),de.updateRenderTargetMipmap(le))}x.setRenderTarget(Ie,Te,He),x.setClearColor(P,N),Fe!==void 0&&(K.viewport=Fe),x.toneMapping=$e}function ma(A,V,X){let K=V.isScene===!0?V.overrideMaterial:null;for(let G=0,le=A.length;G<le;G++){let ve=A[G],Ie=ve.object,Te=ve.geometry,He=ve.group,$e=ve.material;$e.allowOverride===!0&&K!==null&&($e=K),Ie.layers.test(X.layers)&&pd(Ie,V,X,Te,$e,He)}}function pd(A,V,X,K,G,le){A.onBeforeRender(x,V,X,K,G,le),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(x,V,X,K,A,le),G.transparent===!0&&G.side===vn&&G.forceSinglePass===!1?(G.side=Xt,G.needsUpdate=!0,x.renderBufferDirect(X,V,K,G,A,le),G.side=jn,G.needsUpdate=!0,x.renderBufferDirect(X,V,K,G,A,le),G.side=vn):x.renderBufferDirect(X,V,K,G,A,le),A.onAfterRender(x,V,X,K,G,le)}function ga(A,V,X){V.isScene!==!0&&(V=be);let K=q.get(A),G=m.state.lights,le=m.state.shadowsArray,ve=G.state.version,Ie=Y.getParameters(A,G.state,le,V,X),Te=Y.getProgramCacheKey(Ie),He=K.programs;K.environment=A.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(A.isMeshStandardMaterial?Je:Ge).get(A.envMap||K.environment),K.envMapRotation=K.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,He===void 0&&(A.addEventListener("dispose",ie),He=new Map,K.programs=He);let $e=He.get(Te);if($e!==void 0){if(K.currentProgram===$e&&K.lightsStateVersion===ve)return gd(A,Ie),$e}else Ie.uniforms=Y.getUniforms(A),A.onBeforeCompile(Ie,x),$e=Y.acquireProgram(Ie,Te),He.set(Te,$e),K.uniforms=Ie.uniforms;let Fe=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=oe.uniform),gd(A,Ie),K.needsLights=tg(A),K.lightsStateVersion=ve,K.needsLights&&(Fe.ambientLightColor.value=G.state.ambient,Fe.lightProbe.value=G.state.probe,Fe.directionalLights.value=G.state.directional,Fe.directionalLightShadows.value=G.state.directionalShadow,Fe.spotLights.value=G.state.spot,Fe.spotLightShadows.value=G.state.spotShadow,Fe.rectAreaLights.value=G.state.rectArea,Fe.ltc_1.value=G.state.rectAreaLTC1,Fe.ltc_2.value=G.state.rectAreaLTC2,Fe.pointLights.value=G.state.point,Fe.pointLightShadows.value=G.state.pointShadow,Fe.hemisphereLights.value=G.state.hemi,Fe.directionalShadowMap.value=G.state.directionalShadowMap,Fe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Fe.spotShadowMap.value=G.state.spotShadowMap,Fe.spotLightMatrix.value=G.state.spotLightMatrix,Fe.spotLightMap.value=G.state.spotLightMap,Fe.pointShadowMap.value=G.state.pointShadowMap,Fe.pointShadowMatrix.value=G.state.pointShadowMatrix),K.currentProgram=$e,K.uniformsList=null,$e}function md(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=qr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function gd(A,V){let X=q.get(A);X.outputColorSpace=V.outputColorSpace,X.batching=V.batching,X.batchingColor=V.batchingColor,X.instancing=V.instancing,X.instancingColor=V.instancingColor,X.instancingMorph=V.instancingMorph,X.skinning=V.skinning,X.morphTargets=V.morphTargets,X.morphNormals=V.morphNormals,X.morphColors=V.morphColors,X.morphTargetsCount=V.morphTargetsCount,X.numClippingPlanes=V.numClippingPlanes,X.numIntersection=V.numClipIntersection,X.vertexAlphas=V.vertexAlphas,X.vertexTangents=V.vertexTangents,X.toneMapping=V.toneMapping}function Qm(A,V,X,K,G){V.isScene!==!0&&(V=be),de.resetTextureUnits();let le=V.fog,ve=K.isMeshStandardMaterial?V.environment:null,Ie=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:qt,Te=(K.isMeshStandardMaterial?Je:Ge).get(K.envMap||ve),He=K.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,$e=!!X.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Fe=!!X.morphAttributes.position,nt=!!X.morphAttributes.normal,ut=!!X.morphAttributes.color,wt=qi;K.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(wt=x.toneMapping);let xt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,dt=xt!==void 0?xt.length:0,ke=q.get(K),_t=m.state.lights;if(Be===!0&&(Z===!0||A!==T)){let rn=A===T&&K.id===_;oe.setState(K,A,rn)}let rt=!1;K.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==_t.state.version||ke.outputColorSpace!==Ie||G.isBatchedMesh&&ke.batching===!1||!G.isBatchedMesh&&ke.batching===!0||G.isBatchedMesh&&ke.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ke.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ke.instancing===!1||!G.isInstancedMesh&&ke.instancing===!0||G.isSkinnedMesh&&ke.skinning===!1||!G.isSkinnedMesh&&ke.skinning===!0||G.isInstancedMesh&&ke.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ke.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ke.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ke.instancingMorph===!1&&G.morphTexture!==null||ke.envMap!==Te||K.fog===!0&&ke.fog!==le||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==oe.numPlanes||ke.numIntersection!==oe.numIntersection)||ke.vertexAlphas!==He||ke.vertexTangents!==$e||ke.morphTargets!==Fe||ke.morphNormals!==nt||ke.morphColors!==ut||ke.toneMapping!==wt||ke.morphTargetsCount!==dt)&&(rt=!0):(rt=!0,ke.__version=K.version);let Sn=ke.currentProgram;rt===!0&&(Sn=ga(K,V,G));let js=!1,Mn=!1,io=!1,bt=Sn.getUniforms(),Dn=ke.uniforms;if(Me.useProgram(Sn.program)&&(js=!0,Mn=!0,io=!0),K.id!==_&&(_=K.id,Mn=!0),js||T!==A){Me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),bt.setValue(I,"projectionMatrix",A.projectionMatrix),bt.setValue(I,"viewMatrix",A.matrixWorldInverse);let dn=bt.map.cameraPosition;dn!==void 0&&dn.setValue(I,re.setFromMatrixPosition(A.matrixWorld)),Ue.logarithmicDepthBuffer&&bt.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&bt.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),T!==A&&(T=A,Mn=!0,io=!0)}if(G.isSkinnedMesh){bt.setOptional(I,G,"bindMatrix"),bt.setOptional(I,G,"bindMatrixInverse");let rn=G.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),bt.setValue(I,"boneTexture",rn.boneTexture,de))}G.isBatchedMesh&&(bt.setOptional(I,G,"batchingTexture"),bt.setValue(I,"batchingTexture",G._matricesTexture,de),bt.setOptional(I,G,"batchingIdTexture"),bt.setValue(I,"batchingIdTexture",G._indirectTexture,de),bt.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&bt.setValue(I,"batchingColorTexture",G._colorsTexture,de));let Nn=X.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&ae.update(G,X,Sn),(Mn||ke.receiveShadow!==G.receiveShadow)&&(ke.receiveShadow=G.receiveShadow,bt.setValue(I,"receiveShadow",G.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Dn.envMap.value=Te,Dn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&V.environment!==null&&(Dn.envMapIntensity.value=V.environmentIntensity),Mn&&(bt.setValue(I,"toneMappingExposure",x.toneMappingExposure),ke.needsLights&&eg(Dn,io),le&&K.fog===!0&&ne.refreshFogUniforms(Dn,le),ne.refreshMaterialUniforms(Dn,K,z,$,m.state.transmissionRenderTarget[A.id]),qr.upload(I,md(ke),Dn,de)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(qr.upload(I,md(ke),Dn,de),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&bt.setValue(I,"center",G.center),bt.setValue(I,"modelViewMatrix",G.modelViewMatrix),bt.setValue(I,"normalMatrix",G.normalMatrix),bt.setValue(I,"modelMatrix",G.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let rn=K.uniformsGroups;for(let dn=0,Ll=rn.length;dn<Ll;dn++){let Ss=rn[dn];Ye.update(Ss,Sn),Ye.bind(Ss,Sn)}}return Sn}function eg(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function tg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(A,V,X){let K=q.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),q.get(A.texture).__webglTexture=V,q.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:X,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let X=q.get(A);X.__webglFramebuffer=V,X.__useDefaultFramebuffer=V===void 0};let ng=I.createFramebuffer();this.setRenderTarget=function(A,V=0,X=0){L=A,S=V,C=X;let K=!0,G=null,le=!1,ve=!1;if(A){let Te=q.get(A);if(Te.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(I.FRAMEBUFFER,null),K=!1;else if(Te.__webglFramebuffer===void 0)de.setupRenderTarget(A);else if(Te.__hasExternalTextures)de.rebindTextures(A,q.get(A.texture).__webglTexture,q.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Fe=A.depthTexture;if(Te.__boundDepthTexture!==Fe){if(Fe!==null&&q.has(Fe)&&(A.width!==Fe.image.width||A.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(A)}}let He=A.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(ve=!0);let $e=q.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[V])?G=$e[V][X]:G=$e[V],le=!0):A.samples>0&&de.useMultisampledRTT(A)===!1?G=q.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?G=$e[X]:G=$e,D.copy(A.viewport),F.copy(A.scissor),E=A.scissorTest}else D.copy(ee).multiplyScalar(z).floor(),F.copy(he).multiplyScalar(z).floor(),E=Se;if(X!==0&&(G=ng),Me.bindFramebuffer(I.FRAMEBUFFER,G)&&K&&Me.drawBuffers(A,G),Me.viewport(D),Me.scissor(F),Me.setScissorTest(E),le){let Te=q.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,Te.__webglTexture,X)}else if(ve){let Te=V;for(let He=0;He<A.textures.length;He++){let $e=q.get(A.textures[He]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+He,$e.__webglTexture,X,Te)}}else if(A!==null&&X!==0){let Te=q.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Te.__webglTexture,X)}_=-1},this.readRenderTargetPixels=function(A,V,X,K,G,le,ve,Ie=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=q.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te){Me.bindFramebuffer(I.FRAMEBUFFER,Te);try{let He=A.textures[Ie],$e=He.format,Fe=He.type;if(!Ue.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-K&&X>=0&&X<=A.height-G&&(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ie),I.readPixels(V,X,K,G,Ne.convert($e),Ne.convert(Fe),le))}finally{let He=L!==null?q.get(L).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,V,X,K,G,le,ve,Ie=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=q.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te)if(V>=0&&V<=A.width-K&&X>=0&&X<=A.height-G){Me.bindFramebuffer(I.FRAMEBUFFER,Te);let He=A.textures[Ie],$e=He.format,Fe=He.type;if(!Ue.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.bufferData(I.PIXEL_PACK_BUFFER,le.byteLength,I.STREAM_READ),A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ie),I.readPixels(V,X,K,G,Ne.convert($e),Ne.convert(Fe),0);let ut=L!==null?q.get(L).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,ut);let wt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Op(I,wt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,le),I.deleteBuffer(nt),I.deleteSync(wt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,X=0){let K=Math.pow(2,-X),G=Math.floor(A.image.width*K),le=Math.floor(A.image.height*K),ve=V!==null?V.x:0,Ie=V!==null?V.y:0;de.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,ve,Ie,G,le),Me.unbindTexture()};let ig=I.createFramebuffer(),sg=I.createFramebuffer();this.copyTextureToTexture=function(A,V,X=null,K=null,G=0,le=null){le===null&&(G!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=G,G=0):le=0);let ve,Ie,Te,He,$e,Fe,nt,ut,wt,xt=A.isCompressedTexture?A.mipmaps[le]:A.image;if(X!==null)ve=X.max.x-X.min.x,Ie=X.max.y-X.min.y,Te=X.isBox3?X.max.z-X.min.z:1,He=X.min.x,$e=X.min.y,Fe=X.isBox3?X.min.z:0;else{let Nn=Math.pow(2,-G);ve=Math.floor(xt.width*Nn),Ie=Math.floor(xt.height*Nn),A.isDataArrayTexture?Te=xt.depth:A.isData3DTexture?Te=Math.floor(xt.depth*Nn):Te=1,He=0,$e=0,Fe=0}K!==null?(nt=K.x,ut=K.y,wt=K.z):(nt=0,ut=0,wt=0);let dt=Ne.convert(V.format),ke=Ne.convert(V.type),_t;V.isData3DTexture?(de.setTexture3D(V,0),_t=I.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(de.setTexture2DArray(V,0),_t=I.TEXTURE_2D_ARRAY):(de.setTexture2D(V,0),_t=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);let rt=I.getParameter(I.UNPACK_ROW_LENGTH),Sn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),js=I.getParameter(I.UNPACK_SKIP_PIXELS),Mn=I.getParameter(I.UNPACK_SKIP_ROWS),io=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,xt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,xt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,He),I.pixelStorei(I.UNPACK_SKIP_ROWS,$e),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Fe);let bt=A.isDataArrayTexture||A.isData3DTexture,Dn=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let Nn=q.get(A),rn=q.get(V),dn=q.get(Nn.__renderTarget),Ll=q.get(rn.__renderTarget);Me.bindFramebuffer(I.READ_FRAMEBUFFER,dn.__webglFramebuffer),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ll.__webglFramebuffer);for(let Ss=0;Ss<Te;Ss++)bt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,q.get(A).__webglTexture,G,Fe+Ss),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,q.get(V).__webglTexture,le,wt+Ss)),I.blitFramebuffer(He,$e,ve,Ie,nt,ut,ve,Ie,I.DEPTH_BUFFER_BIT,I.NEAREST);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||q.has(A)){let Nn=q.get(A),rn=q.get(V);Me.bindFramebuffer(I.READ_FRAMEBUFFER,ig),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,sg);for(let dn=0;dn<Te;dn++)bt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Nn.__webglTexture,G,Fe+dn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Nn.__webglTexture,G),Dn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,rn.__webglTexture,le,wt+dn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,rn.__webglTexture,le),G!==0?I.blitFramebuffer(He,$e,ve,Ie,nt,ut,ve,Ie,I.COLOR_BUFFER_BIT,I.NEAREST):Dn?I.copyTexSubImage3D(_t,le,nt,ut,wt+dn,He,$e,ve,Ie):I.copyTexSubImage2D(_t,le,nt,ut,He,$e,ve,Ie);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Dn?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(_t,le,nt,ut,wt,ve,Ie,Te,dt,ke,xt.data):V.isCompressedArrayTexture?I.compressedTexSubImage3D(_t,le,nt,ut,wt,ve,Ie,Te,dt,xt.data):I.texSubImage3D(_t,le,nt,ut,wt,ve,Ie,Te,dt,ke,xt):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,le,nt,ut,ve,Ie,dt,ke,xt.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,le,nt,ut,xt.width,xt.height,dt,xt.data):I.texSubImage2D(I.TEXTURE_2D,le,nt,ut,ve,Ie,dt,ke,xt);I.pixelStorei(I.UNPACK_ROW_LENGTH,rt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Sn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,js),I.pixelStorei(I.UNPACK_SKIP_ROWS,Mn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,io),le===0&&V.generateMipmaps&&I.generateMipmap(_t),Me.unbindTexture()},this.initRenderTarget=function(A){q.get(A).__webglFramebuffer===void 0&&de.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?de.setTextureCube(A,0):A.isData3DTexture?de.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?de.setTexture2DArray(A,0):de.setTexture2D(A,0),Me.unbindTexture()},this.resetState=function(){S=0,C=0,L=null,Me.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var ra=new B;function zn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ra.copy(e),ra[n]=0,ra.normalize();let c=.5*o/(o+a),u=1-ra.angleTo(i)/l;return Math.sign(ra[t])===1?u*c:a/(o+a)+c+c*(1-u)}var _n=class i extends pi{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new B,c=new B,u=new B(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,y=new B,p=.5/o;for(let m=0,b=0;m<h.length;m+=3,b+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:y.set(1,0,0),f[b+0]=zn(y,c,"z","y",r,n),f[b+1]=1-zn(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),f[b+0]=1-zn(y,c,"z","y",r,n),f[b+1]=1-zn(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),f[b+0]=1-zn(y,c,"x","z",r,e),f[b+1]=zn(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),f[b+0]=1-zn(y,c,"x","z",r,e),f[b+1]=1-zn(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),f[b+0]=1-zn(y,c,"x","y",r,e),f[b+1]=1-zn(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),f[b+0]=zn(y,c,"x","y",r,e),f[b+1]=1-zn(y,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Zr=class extends Fi{constructor(){super();let e=new pi;e.deleteAttribute("uv");let t=new Rt({side:Xt}),n=new Rt,s=new Hs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ze(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Fs(e,n,6),a=new gt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Ze(e,Kr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ze(e,Kr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Ze(e,Kr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Ze(e,Kr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new Ze(e,Kr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Ze(e,Kr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Kr(i){return new Go({color:0,emissive:16777215,emissiveIntensity:i})}function yh(i,e){if(e===qu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Gr||e===ia){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Gr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var _l=class extends xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new wh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Oh(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=$i.extractUrlBase(e);o=$i.resolveURL(c,this.path)}else o=$i.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Fr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Sm){try{o[et.KHR_BINARY_GLTF]=new kh(e)}catch(h){s&&s(h);return}r=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new qh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case et.KHR_MATERIALS_UNLIT:o[h]=new Sh;break;case et.KHR_DRACO_MESH_COMPRESSION:o[h]=new zh(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[h]=new Hh;break;case et.KHR_MESH_QUANTIZATION:o[h]=new Vh;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function lb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},bh=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Oe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],qt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Gi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Hs(u),c.distance=h;break;case"spot":c=new Yo(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),bi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Sh=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(e,t,n){let s=[];e.color=new Oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],qt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Et))}return Promise.all(s)}},Mh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},wh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ke(a,a)}return Promise.all(r)}},Th=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Eh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Ah=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],qt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Et)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Ch=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Rh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(a[0],a[1],a[2],qt),Promise.all(r)}},Ih=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ph=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(a[0],a[1],a[2],qt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Et)),Promise.all(r)}},Lh=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Dh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Nh=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Uh=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Bh=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Fh=class{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Oh=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Hn.TRIANGLES&&c.mode!==Hn.TRIANGLE_STRIP&&c.mode!==Hn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let y=new qe,p=new B,m=new cn,b=new B(1,1,1),w=new Fs(g.geometry,g.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,x),l.SCALE&&b.fromBufferAttribute(l.SCALE,x),w.setMatrixAt(x,y.compose(p,m,b));for(let x in l)if(x==="_COLOR_0"){let v=l[x];w.instanceColor=new hs(v.array,v.itemSize,v.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);gt.prototype.copy.call(w,g),this.parser.assignFinalMaterial(w),f.push(w)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Sm="glTF",oa=12,xm={JSON:1313821514,BIN:5130562},kh=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,oa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Sm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-oa,r=new DataView(e,oa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===xm.JSON){let c=new Uint8Array(e,oa+o,a);this.content=n.decode(c)}else if(l===xm.BIN){let c=oa+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=$h[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=$h[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=jr[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let y=f.attributes[g],p=l[g];p!==void 0&&(y.normalized=p)}h(f)},a,c,qt,d)})})}},Hh=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Vh=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},bl=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,y=g-c,p=-2*f+3*d,m=f-d,b=1-p,w=m-d+h;for(let x=0;x!==a;x++){let v=o[y+x+a],S=o[y+x+l]*u,C=o[g+x+a],L=o[g+x]*u;r[x]=b*v+w*S+p*C+m*L}return r}},ub=new cn,Gh=class extends bl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ub.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},jr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vm={9728:Wt,9729:an,9984:Dc,9985:Or,9986:$s,9987:Qn},_m={33071:hi,33648:wr,10497:ls},xh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$h={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},hb={CUBICSPLINE:void 0,LINEAR:Us,STEP:Ns},vh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function db(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:jn})),i.DefaultMaterial}function Zs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function bi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function fb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function pb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function mb(i){let e,t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_h(t.attributes):e=i.indices+":"+_h(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+_h(i.targets[n]);return e}function _h(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Wh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function gb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var yb=new qe,qh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new lb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new ks(this.options.manager):this.textureLoader=new Ko(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Zs(r,a,s),bi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load($i.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=xh[s.type],a=jr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Nt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=xh[s.type],c=jr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,p;if(f&&f!==h){let m=Math.floor(d/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,w=t.cache.get(b);w||(y=new c(a,m*f,s.count*f/u),w=new Pr(y,f/u),t.cache.add(b,w)),p=new Lr(w,l,d%f/u,g)}else a===null?y=new c(s.count*l):y=new c(a,d,s.count*l),p=new Nt(y,l,g);if(s.sparse!==void 0){let m=xh.SCALAR,b=jr[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,v=new b(o[1],w,s.sparse.count*m),S=new c(o[2],x,s.sparse.count*l);a!==null&&(p=new Nt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let C=0,L=v.length;C<L;C++){let _=v[C];if(p.setX(_,S[C*l]),l>=2&&p.setY(_,S[C*l+1]),l>=3&&p.setZ(_,S[C*l+2]),l>=4&&p.setW(_,S[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=vm[d.magFilter]||an,u.minFilter=vm[d.minFilter]||Qn,u.wrapS=_m[d.wrapS]||ls,u.wrapT=_m[d.wrapT]||ls,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Wt&&u.minFilter!==an,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(y){let p=new Ft(y);p.needsUpdate=!0,d(p)}),t.load($i.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),bi(h,o),h.userData.mimeType=o.mimeType||gb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Br,ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ur,ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Rt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){let h=s[et.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Oe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],qt),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Et)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=vn);let u=r.alphaMode||vh.OPAQUE;if(u===vh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===vh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==tn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ke(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==tn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==tn){let h=r.emissiveFactor;a.emissive=new Oe().setRGB(h[0],h[1],h[2],qt)}return r.emissiveTexture!==void 0&&o!==tn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Et)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),bi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Zs(s,h,r),h})}createUniqueName(e){let t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return bm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=mb(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=bm(new nn,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?db(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let y=u[f],p=o[f],m,b=c[f];if(p.mode===Hn.TRIANGLES||p.mode===Hn.TRIANGLE_STRIP||p.mode===Hn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Po(y,b):new Ze(y,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Hn.TRIANGLE_STRIP?m.geometry=yh(m.geometry,ia):p.mode===Hn.TRIANGLE_FAN&&(m.geometry=yh(m.geometry,Gr));else if(p.mode===Hn.LINES)m=new No(y,b);else if(p.mode===Hn.LINE_STRIP)m=new Os(y,b);else if(p.mode===Hn.LINE_LOOP)m=new Uo(y,b);else if(p.mode===Hn.POINTS)m=new Bo(y,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&pb(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),bi(m,r),p.extensions&&Zs(s,m,p),t.assignFinalMaterial(m),h.push(m)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Zs(s,h[0],r),h[0];let d=new Dt;r.extensions&&Zs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Lt(Zu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Vi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new qe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Do(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],y=f.target,p=y.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",b)),c.push(g),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],y=h[3],p=h[4],m=[];for(let w=0,x=d.length;w<x;w++){let v=d[w],S=f[w],C=g[w],L=y[w],_=p[w];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let T=n._createAnimationTracks(v,S,C,L,_);if(T)for(let D=0;D<T.length;D++)m.push(T[D])}let b=new Wo(r,void 0,m);return bi(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,yb)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Dr:c.length>1?u=new Dt:c.length===1?u=c[0]:u=new gt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),bi(u,r),r.extensions&&Zs(n,u,r),r.matrix!==void 0){let h=new qe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Dt;n.name&&(r.name=s.createUniqueName(n.name)),bi(r,n),n.extensions&&Zs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof ln||d instanceof Ft)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];ps[r.path]===ps.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ps[r.path]){case ps.weights:c=mi;break;case ps.rotation:c=gi;break;case ps.translation:case ps.scale:c=yi;break;default:switch(n.itemSize){case 1:c=mi;break;case 2:case 3:default:c=yi;break}break}let u=s.interpolation!==void 0?hb[s.interpolation]:Us,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+ps[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof gi?Gh:bl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function xb(i,e,t){let n=e.attributes,s=new en;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new B(l[0],l[1],l[2]),new B(c[0],c[1],c[2])),a.normalized){let u=Wh(jr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new B,l=new B;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let y=Wh(jr[d.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new gn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function bm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=$h[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return it.workingColorSpace!==qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),bi(i,e),xb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?fb(i,e.targets,t):i})}var Jr,Yi,ti,Cn=2433844,ni=12042193,Qr=16774635,Mm=16745368,Sl=5726939,aa=15313753;function wm(i){i&&(Array.isArray(i)?i.forEach(e=>e?.dispose()):i.dispose())}function vb(i){i.traverse(e=>{e.geometry?.dispose(),wm(e.material)})}function Tm(i){let e=new Dt,t=(d=0,f=0,g=0,y=e)=>{let p=new Dt;return p.position.set(d,f,g),y.add(p),p};function n(d,f,g,y,p,m=e,b=.15){let w=new Ze(d,new Rt({color:f,roughness:.32,metalness:b}));return m.add(w),w.position.set(g,y,p),w}let s=(d,f,g,y,p,m=0,b=0,w=0,x,v)=>n(new _n(d,f,g,5,y),p,m,b,w,x,v),r=(d,f,g,y=0,p=0,m=0,b,w)=>n(new zo(d,d,f,64),g,y,p,m,b,w),o=(...d)=>{let f=r(...d);return f.rotation.x=Math.PI/2,f},a=(d,f,g,y,p,m,b,w=Math.PI*2)=>n(new Vo(d,f,20,80,w),g,y,p,m,b);if(i===0){a(1,.119,Cn,0,.2,0,e,Math.PI),a(1,.117,ni,0,.27,0,e,Math.PI);for(let d of[-1,1]){r(.079,.68,ni,d,.01,0);let f=t(d,-.56,0);f.rotation.z=d*.23,s(.42,1.3,1.04,.205,ni,0,0,0,f,.62),s(.38,1.22,1,.18,Cn,-d*.31,0,0,f),s(.12,.81,.62,.06,1118234,-d*.5,0,0,f),r(.09,.1,Cn,0,.65,.23,f)}}else if(i===1)s(2.85,1.66,1.2,.31,15895176,0,-.31),s(2.9,.34,1.24,.14,16759725,0,.23),s(.92,.35,.64,.09,Qr,0,.01,.61),r(.45,.58,16761524,0,.62),r(.49,.12,aa,0,.88,0,e,.8),s(1.19,.67,.95,.2,6501438,0,1.27);else if(i===2)s(3.1,1.94,1.25,.25,Cn),s(3.13,.47,1.28,.12,ni,0,.72,0,e,.7),s(1,.45,.96,.08,ni,0,1),r(.22,.22,Cn,-1,1.04),r(.15,.13,16738629,1,1),o(.76,.64,1578791,.13,-.05,.84),o(.72,.11,ni,.13,-.05,1.13),o(.69,.17,Cn,.13,-.05,1.23),o(.53,.05,591896,.13,-.05,1.33),o(.39,.04,2503531,.13,-.05,1.37,e,.75),o(.11,.02,7503045,-.01,.08,1.4),s(.49,.23,.08,.04,Qr,.99,.72,.65);else if(i===3){s(2.96,1.26,.91,.42,Qr,0,.18);for(let d of[-1,1])s(.87,1.78,.92,.4,Qr,d*1.13,-.17).rotation.z=d*.36,o(.23,.22,Cn,d*.47,-.18,.49),o(.18,.06,4342356,d*.47,-.18,.61);s(.6,.17,.14,.05,Cn,-.99,.35,.49),s(.17,.59,.14,.05,Cn,-.99,.35,.49),[Mm,Sl,aa,4243091].forEach((d,f)=>o(.115,.15,d,.97+.22*Math.cos(f*1.57),.35+.22*Math.sin(f*1.57),.49)),s(.75,.43,.1,.05,Cn,0,.52,.45)}else if(i===4)s(1.28,3.4,.51,.24,16090428),s(1.95,2.11,.8,.45,ni,0,0,.21,e,.65),s(1.8,1.96,.39,.19,1315361,0,0,.49),a(.65,.066,Mm,0,0,.7,e,5.3),a(.46,.067,12710212,0,0,.7,e,4.6),a(.27,.069,6348287,0,0,.7,e,3.6),r(.18,.19,ni,1,.35,.19).rotation.z=1.57;else if(i===5)for(let d of[-1,1]){let f=t(d*.42,d*.29,0);f.rotation.z=-.61,a(.55,.125,d<0?aa:ni,0,.73,0,f),s(.31,1.47,.21,.08,d<0?aa:ni,0,-.49,0,f,.68);for(let g=0;g<3;g++)s(.31,.19,.21,.03,d<0?aa:ni,.14,-.61-g*.26,0,f)}else if(i===6){s(2,2.48,1.2,.54,5470565),a(.34,.084,Cn,0,1.19,0,e,3.14),s(1.68,1.09,.69,.27,8296833,0,-.54,.51),s(1.43,.06,.1,.03,Cn,0,-.28,.85),s(.5,.34,.1,.03,13404242,0,.61,.6);for(let d of[-1,1])s(.32,2.1,.61,.15,Cn,d*.57,.01,-.6)}else r(.93,1.94,Qr,0,-.25),r(.72,.45,Qr,0,.73),r(.88,.58,Sl,0,1.06),r(.94,1.21,11652863,0,-.25),s(.76,.26,.12,.04,Sl,0,-.25,.94),s(.26,.76,.12,.04,Sl,0,-.25,.94);e.rotation.set(.18,[-.65,-.39,-.46,.38,-.5,.35,-.48,-.37][i]||-.4,[-.16,.12,.09,-.17,-.21,.1,.09,-.18][i]||0);let l=new en().setFromObject(e,!0),c=l.getSize(new B),u=Math.max(c.x,c.y)||1,h=new Dt;return h.add(e),e.position.sub(l.getCenter(new B)),h.scale.setScalar(3.48/u),h}function Em(i){return Tm(i)}var _b=new B(0,1,0),bb=new B(1,0,0);function Xh(i,e){if(!Jr){Jr=new Xr({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),Jr.setSize(600,600,!1),Yi=new Fi;let l=new fs(Jr),c=new Zr;Yi.environment=l.fromScene(c).texture,Yi.environmentIntensity=.85,l.dispose(),c.dispose(),ti=new Vi(-2,2,2,-2,.1,40),ti.position.z=10;let u=new Gi(16774637,1.7);u.position.set(-4,6,5),Yi.add(u)}for(;Yi.children.length>1;){let l=Yi.children[1];vb(l),Yi.remove(l)}let t=e||Tm(i);Yi.add(t),ti.zoom=1,ti.updateProjectionMatrix();let n=()=>Jr.render(Yi,ti),s=(l,c)=>{let u=new cn().setFromAxisAngle(_b,l),h=new cn().setFromAxisAngle(bb,c);t.quaternion.premultiply(u).premultiply(h).normalize(),n()},r=(l=0,c=0)=>{t.rotation.set(c,l,0),n()},o=l=>(ti.zoom=Math.max(.55,Math.min(2.5,ti.zoom*l)),ti.updateProjectionMatrix(),n(),ti.zoom),a=()=>{t.quaternion.identity(),ti.zoom=1,ti.updateProjectionMatrix(),n()};return n(),{canvas:Jr.domElement,draw:r,rotate:s,zoom:o,reset:a}}async function Am(i){let{scene:e}=await new _l().parseAsync(i,""),t=new en().setFromObject(e),n=t.getSize(new B),s=Math.max(n.x,n.y,n.z);if(!Number.isFinite(s)||s<=0)throw Error("\u6A21\u578B\u51E0\u4F55\u5C3A\u5BF8\u5F02\u5E38");e.position.sub(t.getCenter(new B)),e.traverse(o=>{o.isMesh&&(o.geometry.computeVertexNormals(),wm(o.material),o.material=new Rt({vertexColors:!0,roughness:1,color:12829635,envMapIntensity:.55,metalness:0,side:vn}))});let r=new Dt;return r.add(e),r.scale.setScalar(3.36/s),Xh(0,r)}function Yh(){return typeof window<"u"&&"DeviceOrientationEvent"in window}async function Cm(){if(!Yh())return"unsupported";if(typeof DeviceOrientationEvent.requestPermission=="function")try{return await DeviceOrientationEvent.requestPermission()}catch{return"denied"}return"granted"}function Rm(i,e){let t=null,n=null,s=r=>{if(e?.matches||typeof r.beta!="number"||typeof r.gamma!="number")return;t===null&&(t=r.beta,n=r.gamma);let o=Math.max(-25,Math.min(25,r.beta-t)),l=.5+Math.max(-25,Math.min(25,r.gamma-n))/50,c=.5+o/50,u=12;i.style.setProperty("--x",`${(l*100).toFixed(1)}%`),i.style.setProperty("--y",`${(c*100).toFixed(1)}%`),i.style.setProperty("--rx",`${((.5-c)*u).toFixed(2)}deg`),i.style.setProperty("--ry",`${((l-.5)*u).toFixed(2)}deg`),i.style.setProperty("--angle",`${(110+l*35).toFixed(1)}deg`)};return window.addEventListener("deviceorientation",s),()=>{window.removeEventListener("deviceorientation",s);for(let r of["rx","ry","x","y","angle"])i.style.removeProperty("--"+r)}}var Im={prism:{bg1:"#cabffc",bg2:"#b7d8ff",bg3:"#ffffff",ink:"#23233a",line:"rgba(255,255,255,0.62)"},ice:{bg1:"#fafcff",bg2:"#a4d8fc",bg3:"#bbc5ef",ink:"#1d2b44",line:"rgba(255,255,255,0.72)"},rose:{bg1:"#ffedde",bg2:"#f9afc0",bg3:"#ffdec5",ink:"#3b1f2b",line:"rgba(255,255,255,0.65)"},gold:{bg1:"#15151d",bg2:"#39343a",bg3:"#17161b",ink:"#fff0c9",line:"rgba(244,193,116,0.5)"}};function Pm(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function Sb(i){return new Promise((e,t)=>{let n=new Image;n.crossOrigin="anonymous",n.onload=()=>e(n),n.onerror=t,n.src=i})}async function Mb(i,{artSource:e,dueThreshold:t=30}={}){let r=document.createElement("canvas");r.width=900,r.height=1320;let o=r.getContext("2d"),a=i.finish||"prism",l={...Im[a]||Im.prism};if(a==="prism"&&Ti[i.k]){let[J,se]=Ti[i.k].split(" ");l.bg1=`#${J}`,l.bg2=`#${se}`}let c=o.createLinearGradient(0,0,900,1320);c.addColorStop(0,a==="gold"?"#0d0c14":"#eceaf8"),c.addColorStop(1,a==="gold"?"#1e1b2c":"#f7f4fb"),o.fillStyle=c,o.fillRect(0,0,900,1320);let u=64,h=900-u*2,d=1320-u*2-48,f=o.createLinearGradient(u,u,u+h,u+d);a==="gold"?(f.addColorStop(0,"#ffd698"),f.addColorStop(.5,"#996324"),f.addColorStop(1,"#fff0ac")):(f.addColorStop(0,"#ffffff"),f.addColorStop(.3,"#b7bfef"),f.addColorStop(.6,"#fbcde6"),f.addColorStop(1,"#9ae6ec")),o.save(),o.shadowColor="rgba(20, 16, 48, 0.22)",o.shadowBlur=42,o.shadowOffsetY=18,Pm(o,u,u,h,d,46),o.fillStyle=f,o.fill(),o.restore();let g=12,y=u+g,p=u+g,m=h-g*2,b=d-g*2;o.save(),Pm(o,y,p,m,b,38),o.clip();let w=o.createLinearGradient(y,p,y+m,p+b);w.addColorStop(0,l.bg1),w.addColorStop(.62,l.bg2),w.addColorStop(1,l.bg3),o.fillStyle=w,o.fillRect(y,p,m,b);let x=o.createLinearGradient(y,p,y+m,p+b);x.addColorStop(.15,"rgba(255,255,255,0)"),x.addColorStop(.38,"rgba(255,248,187,0.34)"),x.addColorStop(.52,"rgba(162,255,255,0.28)"),x.addColorStop(.68,"rgba(255,186,226,0.24)"),x.addColorStop(.85,"rgba(255,255,255,0)"),o.fillStyle=x,o.fillRect(y,p,m,b);let v=900/2,S=p+470;o.strokeStyle=l.line,o.lineWidth=2;for(let J of[240,265,295])o.beginPath(),o.arc(v,S,J,0,Math.PI*2),o.stroke();o.fillStyle=l.ink,o.globalAlpha=.84,o.font="600 28px monospace",o.fillText(`\u2726 #${String(i.id).padStart(4,"0")}`,y+44,p+66),o.font="700 32px Arial, sans-serif";let C="mythings",L=o.measureText(C).width;o.fillText(C,y+m-44-L,p+66),o.globalAlpha=1;let _={x:y+74,y:p+130,w:m-148,h:660};try{let J=null;if(e instanceof HTMLCanvasElement?J=e:typeof e=="string"&&e&&(J=await Sb(e)),J){let se=J.naturalWidth||J.width||1,ee=J.naturalHeight||J.height||1,he=Math.min(_.w/se,_.h/ee),Se=se*he,De=ee*he;o.save(),o.shadowColor="rgba(24, 16, 62, 0.26)",o.shadowBlur=24,o.shadowOffsetY=16,o.drawImage(J,_.x+(_.w-Se)/2,_.y+(_.h-De)/2,Se,De),o.restore()}}catch{}o.fillStyle="rgba(255,255,255,0.9)",o.font="40px Arial",o.fillText("\u2726",y+62,p+240),o.font="28px Arial",o.fillText("\u2726",y+m-92,p+640),o.fillStyle=l.ink,o.font='700 46px "Microsoft YaHei", system-ui, sans-serif';let T=String(i.name||"").slice(0,18);o.fillText(T,y+44,p+b-196),o.globalAlpha=.82,o.font='500 28px "Microsoft YaHei", system-ui, sans-serif',o.fillText(`\u{1F4CD} ${String(i.loc||"").slice(0,26)}`,y+44,p+b-142);let D=Ji(i,t),F=St(i,t),E=[`${D.badge} ${D.label}`,F.date?`${F.source==="pao"?"\u5F00\u5C01\u5230\u671F":"\u5230\u671F"} ${F.date} (${Zt(F.date)})`:""].filter(Boolean).join("  \xB7  ");o.font='500 23px "Microsoft YaHei", system-ui, sans-serif',o.fillText(E,y+44,p+b-96),o.globalAlpha=1,o.strokeStyle=l.line,o.lineWidth=2,o.beginPath(),o.moveTo(y+44,p+b-68),o.lineTo(y+m-44,p+b-68),o.stroke();let P=Math.max(0,tr.indexOf(a));o.fillStyle=l.ink,o.globalAlpha=.86,o.font='600 24px "Microsoft YaHei", system-ui, sans-serif',o.fillText(i.cat||"\u5176\u4ED6",y+44,p+b-28);let N=`\u2727  ${nr[P]}  \u2727`,U=o.measureText(N).width;o.fillText(N,y+m-44-U,p+b-28),o.restore(),o.fillStyle=a==="gold"?"rgba(255,240,201,0.55)":"rgba(60,58,86,0.55)",o.font='500 22px system-ui, "Microsoft YaHei", sans-serif';let $="mythings \xB7 \u6211\u7684\u5B9E\u4F53\u7269\u54C1 3D \u95EA\u5361\u6536\u85CF\u518C",z=o.measureText($).width;return o.fillText($,(900-z)/2,1286),new Promise((J,se)=>{r.toBlob(ee=>ee?J(ee):se(Error("\u6D77\u62A5\u5BFC\u51FA\u5931\u8D25")),"image/png")})}async function Lm(i,e){let t=await Mb(i,e),n=`${ba(i.name,`card-${i.id}`)}-poster.png`,s=new File([t],n,{type:"image/png"});if(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches&&typeof navigator<"u"&&navigator.canShare&&navigator.canShare({files:[s]}))try{return await navigator.share({title:i.name,text:`${i.name} \xB7 mythings \u6536\u85CF\u5361`,files:[s]}),"shared"}catch{}let o=document.createElement("a");return o.href=URL.createObjectURL(t),o.download=n,o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),3e4),"downloaded"}var Ki=null;function Kh(i){let[e,t]=(Ti[i.k]||Ti[0]).split(" ");return`--c:#${e};--d:#${t}`}function ms(i,e=!1){if(i.hasPhoto){if(i.useCut&&i.hasCut){let n=$n("cut",i.id);if(n)return n}if(!e){let n=$n("thumb",i.id);if(n)return n}let t=$n("photo",i.id);if(t)return t}return`${i.k??0}.png`}function Ml(i,{preferFull:e=!1,dueThreshold:t=30}={}){let n=i.hasPhoto?i.useCut&&i.hasCut?"photo cut":"photo":"",s=i.status||"normal",r=St(i,t),o=s!=="used"&&s!=="archived"&&r.date&&Vt(r.date)<=r.threshold,a=ai(s),l=s!=="normal"?`<span class="statusPill status-${s}">${a.badge} ${s==="lent"&&i.lentTo?`\u501F\u7ED9 ${W(i.lentTo)}`:a.label}</span>`:"",c=o?r.source==="pao"?`\u5F00\u5C01\xB7${Zt(r.date)}`:Zt(r.date):"";return`<div class="art"><img alt="" class="${n}" src="${ms(i,e)}">${l}${o?`<span class="badge">${c}</span>`:""}</div>`}function Zh(i,e,t=!1){i.onpointermove=n=>{if(e.matches||!t&&n.pointerType==="touch")return;let s=i.getBoundingClientRect(),r=Math.max(0,Math.min(1,(n.clientX-s.left)/s.width)),o=Math.max(0,Math.min(1,(n.clientY-s.top)/s.height)),a=t?9:14;for(let[l,c]of Object.entries({x:r*100+"%",y:o*100+"%",rx:(.5-o)*a+"deg",ry:(r-.5)*a+"deg",angle:110+r*35+"deg"}))i.style.setProperty("--"+l,c)},i.onpointerleave=i.onpointercancel=()=>{for(let n of["rx","ry","x","y","angle"])i.style.removeProperty("--"+n)},i.onpointerup=n=>{n.pointerType==="touch"&&i.onpointerleave()}}function Dm(i,e){let{modal:t,state:n,motion:s,openModal:r,toast:o,onEdit:a,onBind:l,onRemove:c,onMarkOpened:u,onFind:h}=e,d=String(i.id).padStart(4,"0"),f=n.notes.filter(ee=>ee.link===i.id),g=`<div class="serial"><b>\u2726</b> #${d}</div>`,y=Math.max(0,tr.indexOf(i.finish||"prism")),p=Ji(i,n.dueThreshold||30),m=p.exp,b=ai(i.status||"normal"),w=`${p.badge} ${p.label}`;if(i.status==="lent"){let ee=[i.lentTo?`\u501F\u7ED9 ${i.lentTo}`:"\u5DF2\u501F\u51FA"];i.returnBy&&ee.push(`\u9884\u8BA1 ${i.returnBy} \u5F52\u8FD8`),w=`${b.badge} ${ee.join(" \xB7 ")}`}let x=[["\u72B6\u6001",w],["\u5B58\u653E\u4F4D\u7F6E",i.loc],["\u5206\u7C7B",i.cat],["\u8D2D\u4E70\u65E5\u671F",i.buy||"\u672A\u586B\u5199"],["\u5305\u88C5\u5230\u671F",i.end?`${i.end} \xB7 ${Zt(i.end)}`:"\u672A\u8BBE\u7F6E"]];if(i.opened||i.paoMonths>0){let ee=i.opened?`\u5DF2\u5F00\u5C01\uFF08${i.openedAt||"\u672A\u586B\u65E5\u671F"}${i.paoMonths?` \xB7 ${i.paoMonths}\u4E2A\u6708 \u2192 ${m.paoEnd}`:""}\uFF09`:`\u672A\u5F00\u5C01${i.paoMonths?`\uFF08\u5F00\u5C01\u540E\u53EF\u7528 ${i.paoMonths} \u4E2A\u6708\uFF09`:""}`;x.push(["\u5F00\u5C01\u7BA1\u7406",ee])}m.date&&x.push(["\u751F\u6548\u5230\u671F",`${m.date}\uFF08${m.source==="pao"?"\u6309\u5F00\u5C01\u671F\u8F83\u65E9":"\u6309\u5305\u88C5\u671F"} \xB7 \u63D0\u9192\u65E5 ${m.remindDate}\uFF09`]),i.qty&&Number(i.qty)>1&&x.push(["\u6570\u91CF",`${i.qty}`]),i.price!==""&&i.price!=null&&x.push(["\u8D2D\u5165\u4EF7\u683C",`\xA5${i.price}`]),(i.owner||i.shared===!1)&&x.push(["\u5F52\u5C5E\u4E0E\u5171\u4EAB",`${i.owner||"\u6211"} \xB7 ${i.shared===!1?"\u{1F512} \u4EC5\u4E2A\u4EBA\u79C1\u5BC6":"\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5BB6\u5EAD\u5171\u4EAB"}`]),i.memo&&x.push(["\u5907\u6CE8",i.memo]);let v=Array.isArray(i.locHistory)?[...i.locHistory].reverse():[];r("\u6536\u85CF\u5361",`
    <div class="tilt ${i.finish||"prism"}" style="${Kh(i)}">
      <div class="turn">
        <section class="side front" aria-label="\u5361\u7247\u6B63\u9762">
          <div class="face">
            <div class="row between">${g}<span class="stamp">mythings</span></div>
            ${Ml(i,{preferFull:!0,dueThreshold:n.dueThreshold})}
            <div class="caption"><h2>${W(i.name)}</h2><span class="loc">${$t(6)}${W(i.loc)}</span></div>
            <div class="row between edition"><span>${W(i.cat)}</span><span>\u2727\u3000${nr[y]}\u3000\u2727</span></div>
          </div>
        </section>
        <section class="side back" aria-label="\u5361\u7247\u80CC\u9762" inert>
          <div class="face">
            <div class="row between">${g}<span class="stamp">mythings</span></div>
            <div class="records">
              <h2>${W(i.name)}</h2>
              ${x.map(([ee,he])=>`<div class="field"><span>${ee}</span><b>${W(he)}</b></div>`).join("")}
              ${i.hasExtra?'<div class="extraWrap"><img id="extraPreview" alt="\u9644\u4EF6\u7167\u7247"></div>':""}
              ${v.length?`<details class="locHistoryBox">
                      <summary>\u4F4D\u7F6E\u53D8\u66F4\u5386\u53F2 \xB7 ${v.length}</summary>
                      <ul class="historyList">
                        ${v.map(ee=>`<li><span>${W(ee.from)} \u2192 <b>${W(ee.to)}</b></span><small>${W((ee.at||"").slice(0,16).replace("T"," "))}</small></li>`).join("")}
                      </ul>
                    </details>`:""}
              <h4>\u5173\u8054\u5907\u5FD8 \xB7 ${f.length}</h4>
              ${f.map(ee=>`<button class="task" data-note="${ee.id}">${ee.done?"\u2713":"\u25CB"} ${W(ee.text)}</button>`).join("")}
            </div>
            <div class="row between actions">
              <button id="edit">\u7F16\u8F91\u7269\u54C1</button>
              ${!i.opened&&u?'<button id="markOpened">\u6807\u8BB0\u5F00\u5C01</button>':""}
              <button id="bind">\u5173\u8054\u5907\u5FD8</button>
              <button class="danger" id="remove">\u5220\u9664</button>
            </div>
          </div>
        </section>
      </div>
    </div>
    <div class="hint">${i.hasPhoto?"\u7167\u7247\u5361 \xB7 \u70B9\u51FB\u7167\u7247\u7FFB\u9762":"\u62D6\u52A8\u65CB\u8F6C\u6A21\u578B \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u8F7B\u70B9\u7FFB\u9762"}</div>
    <div class="viewerButtons">
      <button id="flip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3 13a9 9 0 0 1 16-7l2 3m0-6v6h-6M21 11a9 9 0 0 1-16 7l-2-3m0 6v-6h6"/></svg><span>\u7FFB\u9762\u67E5\u770B\u8BE6\u60C5</span></button>
      ${h?'<button type="button" id="findItemBtn" class="viewerPill" title="\u8FDB\u5165\u7269\u54C1\u5BFB\u627E\u5F15\u5BFC\u6A21\u5F0F">\u{1F9ED} \u5BFB\u627E</button>':""}
      <button type="button" id="sharePoster" class="viewerPill" title="\u751F\u6210\u5E76\u5206\u4EAB\u9AD8\u6E05\u6536\u85CF\u5361\u6D77\u62A5">\u5206\u4EAB\u6D77\u62A5</button>
      ${Yh()?'<button type="button" id="gyroToggle" class="viewerPill" aria-pressed="false" title="\u7528\u624B\u673A\u503E\u659C\u611F\u5E94\u9A71\u52A8\u956D\u5C04\u53CD\u5149">\u{1F9ED} \u9640\u87BA\u4EEA</button>':""}
      <div id="viewTools" hidden>
        <button type="button" id="zoomOut" aria-label="\u7F29\u5C0F" title="\u7F29\u5C0F">\uFF0D</button>
        <button type="button" id="zoomIn" aria-label="\u653E\u5927" title="\u653E\u5927">\uFF0B</button>
        <button type="button" id="resetView" title="\u91CD\u7F6E\u89C6\u89D2">\u91CD\u7F6E</button>
      </div>
      ${i.hasPhoto?'<div id="modelBar"><button id="build3d" disabled>\u751F\u6210 3D</button><button id="cancel3d" hidden>\u53D6\u6D88</button><button id="download3d" hidden>\u4E0B\u8F7D GLB</button></div>':""}
    </div>`),t.classList.add("viewer");let S=t.querySelector(".tilt"),C=t.querySelector(".front"),L=t.querySelector(".back"),_=t.querySelector(".hint"),T=t.querySelector("#viewTools");Zh(S,s,!0);let D=null,F=t.onclose;t.onclose=()=>{D?.(),D=null,F?.()};let E=t.querySelector("#gyroToggle");E&&(E.onclick=async()=>{if(D){D(),D=null,E.setAttribute("aria-pressed","false"),E.textContent="\u{1F9ED} \u9640\u87BA\u4EEA";return}if(await Cm()!=="granted"){o("\u672A\u83B7\u5F97\u8BBE\u5907\u9640\u87BA\u4EEA\u6743\u9650");return}D=Rm(S,s),E.setAttribute("aria-pressed","true"),E.textContent="\u{1F9ED} \u611F\u5E94\u4E2D",o("\u503E\u659C\u624B\u673A\u5373\u53EF\u4F53\u9A8C\u956D\u5C04\u5149\u6548")});let P=t.querySelector("#sharePoster");P.onclick=async()=>{P.disabled=!0,P.textContent="\u751F\u6210\u4E2D\u2026";try{let he=t.querySelector(".front .art canvas")||ms(i,!0),Se=await Lm(i,{artSource:he,dueThreshold:n.dueThreshold||30});o(Se==="shared"?"\u6D77\u62A5\u5DF2\u8C03\u7528\u7CFB\u7EDF\u5206\u4EAB":"\u9AD8\u6E05\u6536\u85CF\u5361\u6D77\u62A5\u5DF2\u4E0B\u8F7D")}catch(ee){o("\u6D77\u62A5\u751F\u6210\u5931\u8D25\uFF1A"+(ee?.message||""))}finally{P.disabled=!1,P.textContent="\u5206\u4EAB\u6D77\u62A5"}},i.hasExtra&&li("extra",i.id).then(ee=>{let he=t.querySelector("#extraPreview");he&&ee&&(he.src=ee)}),t.querySelector("#edit").onclick=()=>a(i);let N=t.querySelector("#findItemBtn");N&&h&&(N.onclick=()=>h(i));let U=t.querySelector("#markOpened");U&&(U.onclick=()=>u(i)),t.querySelector("#bind").onclick=()=>l(i),t.querySelector("#remove").onclick=()=>c(i);let $=!1;function z(){cr("light");let ee=S.classList.toggle("reversed");C.inert=ee,L.inert=!ee,t.querySelector("#flip span").textContent=ee?"\u7FFB\u56DE\u6B63\u9762":"\u7FFB\u9762\u67E5\u770B\u8BE6\u60C5",_.style.visibility=ee?"hidden":"visible"}t.querySelector("#flip").onclick=z,C.addEventListener("pointerdown",()=>$=!1,!0),C.onclick=()=>{$||z()};function J(ee){let{canvas:he,rotate:Se,zoom:De,reset:Be}=ee,Z=t.querySelector(".art img");Z&&Z.replaceWith(he),he.tabIndex=0,he.setAttribute("aria-label",`${i.name} 3D \u89C6\u56FE\uFF0C\u53EF\u62D6\u52A8\u6216\u4F7F\u7528\u65B9\u5411\u952E\u65CB\u8F6C`);let j=new Map,re=null,Ee=0;he.onpointerdown=k=>{if(he.setPointerCapture(k.pointerId),j.set(k.pointerId,{x:k.clientX,y:k.clientY}),j.size===1)re={x:k.clientX,y:k.clientY,startX:k.clientX,startY:k.clientY};else if(j.size===2){$=!0;let[te,I]=[...j.values()];Ee=Math.hypot(I.x-te.x,I.y-te.y)}},he.onpointermove=k=>{if(!j.has(k.pointerId))return;if(j.set(k.pointerId,{x:k.clientX,y:k.clientY}),j.size===2){let[I,ze]=[...j.values()],Re=Math.hypot(ze.x-I.x,ze.y-I.y);Ee>0&&Re>0&&De(Re/Ee),Ee=Re;return}if(!re)return;if(Math.hypot(k.clientX-re.startX,k.clientY-re.startY)>5&&($=!0),$){let I=k.clientX-re.x,ze=k.clientY-re.y;Se(I*.015,ze*.015),re.x=k.clientX,re.y=k.clientY}};let be=k=>{j.delete(k.pointerId),j.size<2&&(Ee=0),j.size===0&&(re=null)};he.onpointerup=be,he.onpointercancel=be,he.onwheel=k=>{k.preventDefault(),De(k.deltaY<0?1.12:.89)},he.onkeydown=k=>{k.key==="ArrowLeft"?(k.preventDefault(),Se(-.18,0)):k.key==="ArrowRight"?(k.preventDefault(),Se(.18,0)):k.key==="ArrowUp"?(k.preventDefault(),Se(0,-.18)):k.key==="ArrowDown"?(k.preventDefault(),Se(0,.18)):k.key==="+"||k.key==="="?(k.preventDefault(),De(1.15)):k.key==="-"?(k.preventDefault(),De(.87)):k.key==="0"&&(k.preventDefault(),Be())},T.hidden=!1,t.querySelector("#zoomIn").onclick=()=>De(1.18),t.querySelector("#zoomOut").onclick=()=>De(.84),t.querySelector("#resetView").onclick=()=>Be()}function se(){let ee=t.querySelector("#modelBar"),he=t.querySelector("#build3d"),Se=t.querySelector("#cancel3d"),De=t.querySelector("#download3d"),Be=null,Z=!1,j=()=>t.open&&ee.isConnected;function re(k){_.textContent=k,he.disabled=!1,he.textContent=Be?Z?"\u67E5\u770B\u7167\u7247":"\u67E5\u770B 3D":"\u751F\u6210 3D",Se.hidden=!0,De.hidden=!Be}async function Ee(){if(j())try{let k=await Am(Be);if(!j())return;J(k),Z=!0,re("\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u80CC\u9762\u7531 AI \u63A8\u6D4B")}catch{re("\u5F53\u524D\u8BBE\u5907\u65E0\u6CD5\u9884\u89C8\uFF0C\u53EF\u4E0B\u8F7D\u6A21\u578B")}}async function be(k){he.disabled=!0,he.textContent="\u751F\u6210\u4E2D\u2026",Se.hidden=!1,_.textContent=k.stageText||"\u6B63\u5728\u672C\u673A\u5EFA\u6A21\uFF0C\u53EF\u5173\u95ED\u5361\u7247\uFF0C\u4FDD\u6301\u9875\u9762\u6253\u5F00",k.onStage=te=>{j()&&(_.textContent=te)};try{Be=await k.job,await Ee(),j()||o("3D \u6A21\u578B\u5DF2\u4FDD\u5B58\uFF0C\u91CD\u65B0\u6253\u5F00\u5361\u7247\u5373\u53EF\u67E5\u770B")}catch(te){let I=te instanceof TypeError||te.message==="\u542F\u52A8\u670D\u52A1"?"\u8BF7\u53CC\u51FB\u9879\u76EE\u4E2D\u7684\u300C\u542F\u52A8mythings.cmd\u300D\u540E\u91CD\u8BD5":te.message;j()?re(I):o(I)}}Se.onclick=async()=>{!Ki||Ki.id!==i.id||(Se.disabled=!0,_.textContent="\u6B63\u5728\u53D6\u6D88\u5EFA\u6A21\u2026",Ki.controller?.abort(),await Kd().catch(()=>{}),Se.disabled=!1)},he.onclick=()=>{if(Z){t.querySelector(".art").outerHTML=Ml(i,{preferFull:!0,dueThreshold:n.dueThreshold}),T.hidden=!0,Z=!1,re("\u7167\u7247\u5361 \xB7 \u70B9\u51FB\u7167\u7247\u7FFB\u9762");return}if(Be)return Ee();if(Ki){re("\u8BF7\u7B49\u5F85\u4E0A\u4E00\u4EF6\u7269\u54C1\u751F\u6210\u5B8C\u6210");return}let k=new AbortController,te={id:i.id,controller:k,stageText:"",onStage:null};te.job=jd(i,{signal:k.signal,onProgress:(I,ze)=>{let Re=Yd(I,ze);te.stageText=Re,te.onStage?.(Re)}}).finally(()=>{Ki===te&&(Ki=null)}),Ki=te,be(te)},De.onclick=()=>{let k=document.createElement("a");k.href=URL.createObjectURL(new Blob([Be],{type:"model/gltf-binary"})),k.download=ba(i.name,`item-${i.id}`)+".glb",k.click(),setTimeout(()=>URL.revokeObjectURL(k.href),3e4)},Ki?.id===i.id?be(Ki):zd(i.id).then(k=>{j()&&(k?(Be=k,Ee()):re(i.hasCut?"\u4F7F\u7528\u62A0\u56FE\u5728\u672C\u673A\u5EFA\u6A21 \xB7 \u80CC\u9762\u7531 AI \u63A8\u6D4B":"\u5EFA\u8BAE\u4F7F\u7528\u80CC\u666F\u5E72\u51C0\u7684\u5355\u4EF6\u7269\u54C1\u7167\u7247"))}).catch(()=>re("\u65E0\u6CD5\u8BFB\u53D6\u6A21\u578B\u7F13\u5B58"))}if(i.hasPhoto)se();else try{J(Xh(i.k))}catch{_.textContent="\u9759\u6001\u9884\u89C8 \xB7 \u8F7B\u70B9\u7FFB\u9762"}}function wb(i,e=[]){let t=new Map(e.map(a=>[a.id,a])),n=[],s=i.spaceId?t.get(i.spaceId):null;if(!s&&i.loc){let a=i.loc.replace(/\s*·\s*/g," \xB7 ").trim();s=e.find(l=>Mt(e,l.id)===a)||null}if(s){let a=s,l=new Set;for(;a&&!l.has(a.id);)l.add(a.id),n.unshift({id:a.id,name:a.name,icon:a.icon||"\u{1F4E6}"}),a=a.parentId?t.get(a.parentId):null}else if(i.loc)for(let a of String(i.loc).split(/[·/\\>-]+/).map(l=>l.trim()).filter(Boolean))n.push({id:"",name:a,icon:"\u{1F4CD}"});let r=null,o=null;for(let a=n.length-1;a>=0;a--){let l=t.get(n[a].id);if(!l||!l.hasPhoto)continue;r=l;let c=l.pins||[];o=c.find(u=>Number(u.itemId)===Number(i.id))||(a+1<n.length?c.find(u=>u.childSpaceId===n[a+1].id):null)||null;break}return{steps:[{id:"",name:"\u6211\u7684\u5BB6",icon:"\u{1F3E0}"},...n],photoSpace:r,highlightPin:o}}function Nm(i,e){let{modal:t,getState:n,openModal:s,onCommitMutate:r,onOpenDetail:o,toast:a}=e,c=n().spaces||[],u=wb(i,c),h=ai(i.status||"normal");s("\u{1F9ED} \u7269\u54C1\u5BFB\u627E\u6A21\u5F0F",`<div class="finderPanel">
      <div class="finderHeader">
        <img src="${ms(i)}" alt="">
        <div>
          <h3>${W(i.name)}</h3>
          <small>${h.badge} ${h.label}${i.status==="lent"&&i.lentTo?` \xB7 \u501F\u7ED9 ${W(i.lentTo)}`:""}</small>
        </div>
      </div>

      <div class="finderSteps">
        <h4>\u{1F4CD} \u6700\u540E\u5B58\u653E\u8DEF\u5F84</h4>
        ${u.steps.map((y,p)=>`<div class="finderStep ${p===u.steps.length-1?"target":""}">
                <span>${W(y.icon)}</span><b>${W(y.name)}</b>
              </div>${p<u.steps.length-1?'<div class="finderArrow">\u2193</div>':""}`).join("")}
      </div>

      ${u.photoSpace?`<div class="finderPhotoBox">
              <h4>\u{1F4F7} ${W(u.photoSpace.name)} \u5B9E\u666F\u4F4D\u7F6E</h4>
              <div class="spaceStage">
                <img id="finderSpaceImg" alt="${W(u.photoSpace.name)} \u5B9E\u666F\u56FE">
                ${u.highlightPin?`<div class="pinMarker finderPulse" style="left:${u.highlightPin.x*100}%;top:${u.highlightPin.y*100}%">
                        <span class="pinDot"><span class="pinPulse"></span><span>${W(u.highlightPin.label||i.name)}</span></span>
                      </div>`:""}
              </div>
            </div>`:'<p class="scanHelp">\u63D0\u793A\uFF1A\u5728\u300C\u7A7A\u95F4\u300D\u9875\u4E3A\u623F\u95F4\u6216\u67DC\u5B50\u4E0A\u4F20\u5B9E\u666F\u7167\u7247\u5E76\u6807\u6CE8\u4F4D\u7F6E\u540E\uFF0C\u6B64\u5904\u5C06\u76F4\u63A5\u9AD8\u4EAE\u5B9E\u666F\u4F4D\u7F6E\u3002</p>'}

      <div id="finderMoveBox" class="settingGroup" hidden style="margin-top:12px">
        <label>\u9009\u62E9\u65B0\u7A7A\u95F4\uFF08\u9009\u586B\uFF09
          <select id="finderNewSpace">
            <option value="">\u4E0D\u7ED1\u5B9A\u7A7A\u95F4\u6811</option>
            ${c.map(y=>`<option value="${W(y.id)}" ${y.id===i.spaceId?"selected":""}>${W(y.icon)} ${W(Mt(c,y.id))}</option>`).join("")}
          </select>
        </label>
        <label>\u65B0\u5B58\u653E\u4F4D\u7F6E<input id="finderNewLoc" maxlength="100" value="${W(i.loc)}"></label>
        <button type="button" class="primary wide" id="finderSaveMove">\u4FDD\u5B58\u65B0\u4F4D\u7F6E\u5E76\u8BB0\u5F55\u5386\u53F2</button>
      </div>

      <div class="row wrapRow" style="margin-top:14px">
        <button type="button" class="primary" id="finderFoundBtn" style="flex:1">\u627E\u5230\u4E86 \u2713</button>
        <button type="button" class="soft" id="finderMoveBtn">\u5DF2\u79FB\u52A8\u4F4D\u7F6E</button>
        <button type="button" class="soft" id="finderOpenCard">\u6253\u5F00\u95EA\u5361</button>
      </div>
    </div>`),u.photoSpace&&li("space-photo",u.photoSpace.id).then(y=>{let p=t.querySelector("#finderSpaceImg");p&&y&&(p.src=y)}),t.querySelector("#finderFoundBtn").onclick=async()=>{cr("medium"),i.status==="lost"||i.status==="lent"?await r(y=>({...y,items:y.items.map(p=>p.id===i.id?{...p,status:"normal",lentTo:"",returnBy:"",updatedAt:new Date().toISOString()}:p)}),`\u2713 \u592A\u597D\u4E86\uFF01\u300C${i.name}\u300D\u5DF2\u6062\u590D\u4E3A\u6B63\u5E38\u72B6\u6001`):(t.close(),a(`\u2713 \u5DF2\u627E\u5230\u300C${i.name}\u300D\uFF08${i.loc}\uFF09`))};let d=t.querySelector("#finderMoveBox"),f=t.querySelector("#finderNewSpace"),g=t.querySelector("#finderNewLoc");f.onchange=()=>{if(f.value){let y=Mt(c,f.value);y&&(g.value=y)}},t.querySelector("#finderMoveBtn").onclick=()=>{d.hidden=!d.hidden,d.hidden||g.focus()},t.querySelector("#finderSaveMove").onclick=async()=>{let y=g.value.trim();if(!y)return;let p=f.value||"",m=new Date().toISOString();await r(b=>({...b,items:b.items.map(w=>{if(w.id!==i.id)return w;let x=w.loc!==y?[...w.locHistory||[],{from:w.loc,to:y,at:m}].slice(-30):w.locHistory||[];return{...w,loc:y,spaceId:p,locHistory:x,updatedAt:m}})}),`\u5DF2\u66F4\u65B0\u300C${i.name}\u300D\u7684\u4F4D\u7F6E\u81F3 ${y}`)},t.querySelector("#finderOpenCard").onclick=()=>o(i)}var Um=[{key:"private",label:"\u{1F512} \u4EC5\u81EA\u5DF1\u53EF\u89C1"},{key:"family",label:"\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5BB6\u5EAD\u5171\u4EAB"},{key:"member",label:"\u{1F464} \u6307\u5B9A\u6210\u5458\u53EF\u89C1"}];function jh(i,{targetMember:e=""}={}){let t=i.items||[],n=i.notes||[],s=t.filter(c=>c.shared!==!1),r=t.length-s.length,o=new Set(s.map(c=>c.id)),a=n.filter(c=>{let u=c.visibility||"private";return!(u==="private"||u==="member"&&e&&c.visibleTo&&c.visibleTo!==e||c.link&&!o.has(c.link))}),l=n.length-a.length;return{sharedItems:s,sharedNotes:a,excludedPrivateItems:r,excludedPrivateNotes:l}}async function Bm(i,{sharedBy:e="",targetMember:t=""}={}){let n=i.family?.name||"\u6211\u7684\u5BB6",s=e||i.family?.activeMember||"\u6211",{sharedItems:r,sharedNotes:o}=jh(i,{targetMember:t}),a={};for(let l of r){let c={};if(l.hasPhoto){let u=await Tt(_e("photo",l.id));u instanceof Blob&&(c.photo=await Qi(u))}if(l.hasCut){let u=await Tt(_e("cut",l.id));u instanceof Blob&&(c.cut=await Qi(u))}Object.keys(c).length&&(a[String(l.id)]=c)}return{format:"mythings-family-share",version:1,exportedAt:new Date().toISOString(),familyName:n,sharedBy:s,targetMember:t||"",members:i.family?.members||["\u6211","\u5BB6\u4EBA"],spaces:i.spaces||[],categories:i.categories||[],items:r,notes:o,media:a}}function Fm(i){if(!i||typeof i!="object"||i.format!=="mythings-family-share")throw Error("\u4E0D\u662F\u6709\u6548\u7684 mythings \u5BB6\u5EAD\u5171\u4EAB\u5305");if(i.version!==1)throw Error(`\u4E0D\u652F\u6301\u7684\u5BB6\u5EAD\u5171\u4EAB\u5305\u7248\u672C\uFF1A${i.version}`);if(!Array.isArray(i.items))throw Error("\u5BB6\u5EAD\u5171\u4EAB\u5305\u7F3A\u5C11\u7269\u54C1\u5217\u8868");for(let[e,t]of i.items.entries())if(!t||typeof t!="object"||!t.name||typeof t.loc!="string")throw Error(`\u5BB6\u5EAD\u5171\u4EAB\u5305\u7B2C ${e+1} \u4EF6\u7269\u54C1\u6570\u636E\u4E0D\u5B8C\u6574`);return i}function Tb(i,e){let t=Fm(e),n=Math.max(Number(i.next)||1,...(i.items||[]).map(y=>Number(y.id)||0),0)+1,s=[...i.items||[]],r=new Map(s.map((y,p)=>[y.uid||`legacy-${y.id}`,p])),o=new Map,a=[],l=0,c=0;for(let y of t.items){let p=y.uid||`family-${t.sharedBy}-${y.id}`,m=r.get(p),b=y.owner||t.sharedBy||"\u5BB6\u4EBA";if(m!==void 0){let w=s[m];if(w.shared===!1)continue;let x=Date.parse(y.updatedAt||"")||0,v=Date.parse(w.updatedAt||"")||0;o.set(y.id,w.id),x>=v&&(s[m]={...y,id:w.id,uid:p,owner:b,shared:!0,demo:!1},a.push({remoteId:y.id,targetId:w.id}),c++)}else{let w=n++;s.unshift({...y,id:w,uid:p,owner:b,shared:!0,demo:!1}),r.clear(),s.forEach((x,v)=>r.set(x.uid||`legacy-${x.id}`,v)),o.set(y.id,w),a.push({remoteId:y.id,targetId:w}),l++}}let u=new Map((i.spaces||[]).map(y=>[y.id,y]));for(let y of t.spaces||[])y?.id&&!u.has(y.id)&&u.set(y.id,y);let h=new Set((i.notes||[]).map(y=>y.uid||`note-${y.id}`)),d=[...i.notes||[]],f=Date.now();for(let y of t.notes||[]){let p=y.uid||`fnote-${y.id}`;h.has(p)||(h.add(p),d.unshift({...y,id:f++,uid:p,visibility:y.visibility==="member"?"member":"family",link:y.link&&o.has(y.link)?o.get(y.link):0}))}let g=[...new Set([...i.family?.members||["\u6211","\u5BB6\u4EBA"],...t.members||[],t.sharedBy].filter(Boolean))];return{state:{...i,version:3,next:n,categories:[...new Set([...i.categories||[],...t.categories||[]])],spaces:[...u.values()],family:{name:i.family?.name||t.familyName||"\u6211\u7684\u5BB6",activeMember:i.family?.activeMember||"\u6211",members:g},items:s,notes:d},mediaJobs:a,stats:{added:l,updated:c,sharedBy:t.sharedBy||"\u5BB6\u4EBA"}}}async function Om(i,e){let t=JSON.parse(e),n=Fm(t),{state:s,mediaJobs:r,stats:o}=Tb(i,n),a=[];for(let{remoteId:d,targetId:f}of r){let g=n.media?.[String(d)];if(g){if(g.photo){let y=Ut(g.photo);if(y){a.push([_e("photo",f),y]);let p=await pn(y).catch(()=>null);p&&a.push([_e("thumb",f),p])}}if(g.cut){let y=Ut(g.cut);y&&a.push([_e("cut",f),y])}}}let l=Bt({...s,rev:(i.rev||1)+1}),u=(await It()).transaction("data","readwrite"),h=u.objectStore("data");for(let[d,f]of a)h.put(f,d);return h.put(l,1),await new Promise((d,f)=>{u.oncomplete=d,u.onabort=()=>f(u.error||Error("\u5BFC\u5165\u5BB6\u5EAD\u5171\u4EAB\u5305\u5931\u8D25")),u.onerror=()=>f(u.error||Error("\u5BFC\u5165\u5BB6\u5EAD\u5171\u4EAB\u5305\u5931\u8D25"))}),await Bn(l.items,l.spaces),Gn(l.rev),{state:l,stats:o}}function km(){return`mythings-family-${ht()}.json`}var zm="mythings-notified-v1";function gs(){return ar()?!!window.Capacitor?.Plugins?.LocalNotifications:typeof Notification<"u"&&location.protocol!=="file:"}function Jh(){return ar()?"native":gs()?Notification.permission:"unsupported"}async function Qh(){return ar()?(await window.Capacitor?.Plugins?.LocalNotifications?.requestPermissions?.())?.display==="granted"?"granted":"denied":gs()?Notification.permission==="granted"?"granted":Notification.requestPermission():"unsupported"}async function eo(i){if(ar())return hf(i);let e=ed(i);return{mode:or(),dispatched:e}}function Eb(){try{let i=JSON.parse(localStorage.getItem(zm)||"{}");return i.day!==ht()?new Set:new Set(Array.isArray(i.ids)?i.ids:[])}catch{return new Set}}function Ab(i){try{localStorage.setItem(zm,JSON.stringify({day:ht(),ids:[...i]}))}catch{}}function wl(){return!gs()||Notification.permission!=="granted"?!1:(new Notification("mythings \u63D0\u9192\u6D4B\u8BD5",{body:"\u684C\u9762\u63D0\u9192\u5DF2\u5F00\u542F\uFF01\u9875\u9762\u8FD0\u884C\u65F6\u5C06\u81EA\u52A8\u63A8\u9001\u7269\u54C1\u5230\u671F\u4E0E\u5907\u5FD8\u63D0\u9192\u3002"}),!0)}function ed(i){if(!i?.notificationsEnabled||!gs()||Notification.permission!=="granted")return 0;let e=Eb(),t=new Date,n=0;for(let s of i.items||[]){let r=s.status||"normal";if(r==="used"||r==="archived")continue;let o=St(s,i.dueThreshold||30);if(!o.date)continue;let a=Vt(o.date);if(a>o.threshold)continue;let l=`item:${s.id}:${o.date}`;if(e.has(l))continue;e.add(l);let c=s.cat==="\u836F\u54C1"?"\u{1F48A}":s.cat==="\u7F8E\u5986"?"\u{1F9F4}":"\u23F3",u=a<0?`${c} \u7269\u54C1\u5DF2\u8FC7\u671F`:`${c} \u7269\u54C1\u5373\u5C06\u8FC7\u671F`,h=o.source==="pao"?"\u5F00\u5C01\u4F7F\u7528\u671F":"\u6709\u6548\u671F";new Notification(u,{body:`${s.name}\uFF08${h}\uFF09${Zt(o.date)}
\u5B58\u653E\u4F4D\u7F6E\uFF1A${s.loc}`}),n++}for(let s of i.notes||[]){if(s.done||!s.when)continue;let r=Date.parse(s.when);if(!Number.isFinite(r)||r>t.getTime())continue;let o=`note:${s.id}:${s.when}`;if(e.has(o))continue;e.add(o);let a=(i.items||[]).find(l=>l.id===s.link);new Notification("\u{1F4DD} mythings \u5907\u5FD8\u63D0\u9192",{body:a?`${s.text}
\u5173\u8054\u7269\u54C1\uFF1A${a.name}\uFF08${a.loc}\uFF09`:s.text}),n++}return n>0&&Ab(e),n}function Cb(i){let{modal:e,getState:t,openModal:n,toast:s}=i,r=t(),o=r.family?.members||["\u6211","\u5BB6\u4EBA"],a=l=>{let c=jh(r,{targetMember:l});n("\u786E\u8BA4\u5BFC\u51FA\u5BB6\u5EAD\u5171\u4EAB\u5305",`<div class="settings">
        <section class="settingGroup">
          <h3>\u9690\u79C1\u4FDD\u62A4\u6838\u5BF9</h3>
          <label>\u63A5\u6536\u6210\u5458\u7B5B\u9009\uFF08\u9009\u586B\uFF09
            <select id="shareTargetMember">
              <option value="">\u5168\u90E8\u5BB6\u5EAD\u6210\u5458</option>
              ${o.map(u=>`<option value="${W(u)}" ${l===u?"selected":""}>\u53D1\u9001\u7ED9\uFF1A${W(u)}</option>`).join("")}
            </select>
          </label>
          <div class="field"><span>\u5C06\u5171\u4EAB\u7684\u7269\u54C1</span><b>${c.sharedItems.length} \u4EF6\uFF08\u5DF2\u81EA\u52A8\u6392\u9664 ${c.excludedPrivateItems} \u4EF6\u79C1\u5BC6\u7269\u54C1\uFF09</b></div>
          <div class="field"><span>\u5C06\u5171\u4EAB\u7684\u5907\u5FD8</span><b>${c.sharedNotes.length} \u6761\uFF08\u5DF2\u81EA\u52A8\u6392\u9664 ${c.excludedPrivateNotes} \u6761\u79C1\u4EBA\u5907\u5FD8\uFF09</b></div>
          ${c.sharedItems.length?`<p class="scanHelp" style="margin-top:8px">\u5171\u4EAB\u7269\u54C1\u9884\u89C8\uFF1A${W(c.sharedItems.slice(0,6).map(u=>u.name).join("\u3001"))}${c.sharedItems.length>6?" \u7B49":""}</p>`:""}
          ${c.sharedNotes.length?`<p class="scanHelp">\u5171\u4EAB\u5907\u5FD8\u9884\u89C8\uFF1A${W(c.sharedNotes.slice(0,5).map(u=>u.text).join("\u3001"))}${c.sharedNotes.length>5?" \u7B49":""}</p>`:'<p class="scanHelp">\u672C\u6B21\u4E0D\u5305\u542B\u4EFB\u4F55\u79C1\u4EBA\u5907\u5FD8\uFF08\u4EC5\u6807\u6CE8\u4E3A\u300C\u5BB6\u5EAD\u5171\u4EAB\u300D\u6216\u300C\u6307\u5B9A\u6210\u5458\u53EF\u89C1\u300D\u7684\u5907\u5FD8\u624D\u4F1A\u88AB\u5BFC\u51FA\uFF09\u3002</p>'}
        </section>
        <div class="row wrapRow">
          <button type="button" class="soft" id="backToSettings">\u8FD4\u56DE</button>
          <button type="button" class="primary" id="confirmFamilyExport">\u786E\u8BA4\u5BFC\u51FA\u5BB6\u5EAD\u5171\u4EAB\u5305</button>
        </div>
      </div>`),e.querySelector("#shareTargetMember").onchange=u=>a(u.target.value),e.querySelector("#backToSettings").onclick=()=>ca(i),e.querySelector("#confirmFamilyExport").onclick=async()=>{let u=e.querySelector("#confirmFamilyExport");u.disabled=!0,u.textContent="\u6253\u5305\u4E2D\u2026";try{let h=await Bm(t(),{targetMember:l});Ts(new Blob([JSON.stringify(h)],{type:"application/json"}),km()),s(`\u5DF2\u5BFC\u51FA\u5BB6\u5EAD\u5171\u4EAB\u5305\uFF08${h.items.length} \u4EF6\u7269\u54C1\u3001${h.notes.length} \u6761\u5171\u4EAB\u5907\u5FD8\uFF09`),ca(i)}catch(h){s("\u5BFC\u51FA\u5931\u8D25\uFF1A"+h.message),u.disabled=!1,u.textContent="\u786E\u8BA4\u5BFC\u51FA\u5BB6\u5EAD\u5171\u4EAB\u5305"}}};a("")}function Rb(i,e,t){let{modal:n,getState:s,openModal:r,toast:o,onStateReplaced:a}=t,l=i.summary,c=i.exportedAt?new Date(i.exportedAt).toLocaleString("zh-CN"):"\u672A\u77E5\u65F6\u95F4";r(e==="replace"?"\u786E\u8BA4\u8986\u76D6\u6062\u590D":"\u786E\u8BA4\u5408\u5E76\u5BFC\u5165",`<div class="settings">
      <div class="settingGroup">
        <h3>\u5907\u4EFD\u6587\u4EF6\u6821\u9A8C\u901A\u8FC7 \u2713</h3>
        <div class="field"><span>\u5907\u4EFD\u7248\u672C</span><b>v${i.version}</b></div>
        <div class="field"><span>\u5BFC\u51FA\u65F6\u95F4</span><b>${W(c)}</b></div>
        <div class="field"><span>\u7269\u54C1 / \u5907\u5FD8 / \u7A7A\u95F4</span><b>${l.itemCount} \u4EF6 \xB7 ${l.noteCount} \u6761 \xB7 ${l.spaceCount} \u4E2A</b></div>
        <div class="field"><span>\u56FE\u7247 / 3D \u6A21\u578B</span><b>${l.imageCount} \u4EFD \xB7 ${l.meshCount} \u4E2A</b></div>
        ${l.sampleNames.length?`<p class="scanHelp" style="margin-top:10px">\u793A\u4F8B\u7269\u54C1\uFF1A${W(l.sampleNames.join("\u3001"))}${l.itemCount>5?" \u7B49":""}</p>`:""}
      </div>
      <p class="scanHelp">${e==="replace"?"\u26A0\uFE0F \u8986\u76D6\u6062\u590D\u5C06\u66FF\u6362\u5F53\u524D\u6570\u636E\u3002\u7CFB\u7EDF\u4F1A\u5148\u81EA\u52A8\u4FDD\u5B58\u4E00\u4EFD\u56DE\u6EDA\u5FEB\u7167\uFF0C\u5982\u53D1\u73B0\u8BEF\u64CD\u4F5C\u53EF\u5728\u300C\u6570\u636E\u4E0E\u8BBE\u7F6E\u300D\u4E2D\u4E00\u952E\u56DE\u6EDA\u3002":"\u5408\u5E76\u5BFC\u5165\u4F1A\u628A\u5907\u4EFD\u4E2D\u7684\u7269\u54C1\u3001\u7A7A\u95F4\u4E0E\u5907\u5FD8\u8FFD\u52A0\u5230\u5F53\u524D\u6536\u85CF\u4E2D\uFF0C\u4E0D\u4F1A\u5220\u9664\u73B0\u6709\u5185\u5BB9\u3002"}</p>
      <div class="row wrapRow">
        <button type="button" class="soft" id="cancelImport">\u53D6\u6D88</button>
        <button type="button" class="${e==="replace"?"primary dangerBg":"primary"}" id="confirmImport">${e==="replace"?"\u786E\u8BA4\u8986\u76D6\u6062\u590D":"\u786E\u8BA4\u5408\u5E76\u5BFC\u5165"}</button>
      </div>
    </div>`),n.querySelector("#cancelImport").onclick=()=>ca(t),n.querySelector("#confirmImport").onclick=async()=>{let u=n.querySelector("#confirmImport");u.disabled=!0,u.textContent="\u5BFC\u5165\u4E2D\u2026";try{let h=await sf(s(),i,e);a(h.state,`\u5DF2${e==="replace"?"\u6062\u590D":"\u5BFC\u5165"} ${h.importedItems} \u4EF6\u7269\u54C1\u548C ${h.importedNotes} \u6761\u5907\u5FD8`)}catch(h){o("\u5BFC\u5165\u5931\u8D25\uFF1A"+h.message),u.disabled=!1,u.textContent=e==="replace"?"\u786E\u8BA4\u8986\u76D6\u6062\u590D":"\u786E\u8BA4\u5408\u5E76\u5BFC\u5165"}}}function ca(i){let{modal:e,getState:t,openModal:n,toast:s,onStateReplaced:r,onMutate:o}=i,a=t(),l=location.protocol==="file:",c=a.album||{title:"\u6211\u7684\u6536\u85CF",subtitle:"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361",cover:"aurora"},u={...es,...a.aiConfig||{}},h={...Ra,...a.syncConfig||{}},d=a.family||{name:"\u6211\u7684\u5BB6",activeMember:"\u6211",members:["\u6211","\u5BB6\u4EBA"]},f=a.items.filter(E=>E.shared!==!1).length,g=a.items.length-f;n("\u6570\u636E\u4E0E\u8BBE\u7F6E",`<div class="settings">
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
              ${Ma.map(E=>`<option value="${E.key}" ${c.cover===E.key?"selected":""}>${E.label}</option>`).join("")}
            </select>
          </label>
        </div>
        <div class="row wrapRow">
          <label>\u6536\u85CF\u518C\u6807\u9898<input id="albumTitleInput" maxlength="24" value="${W(c.title)}"></label>
          <label>\u526F\u6807\u9898<input id="albumSubInput" maxlength="50" value="${W(c.subtitle)}"></label>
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
        <h3>\u5230\u671F\u63D0\u9192\u9608\u503C\u4E0E\u684C\u9762\u901A\u77E5</h3>
        <div class="row">
          <label>\u5168\u5C40\u63D0\u524D\u63D0\u9192\u5929\u6570\uFF08\u5355\u54C1\u53EF\u5355\u72EC\u8986\u76D6\uFF09
            <input type="number" id="dueDays" min="1" max="365" value="${a.dueThreshold||30}">
          </label>
          <button type="button" class="soft" id="saveDueDays" style="align-self:flex-end;height:42px">\u4FDD\u5B58</button>
        </div>
        <label class="inlineCheck">
          <input type="checkbox" id="toggleNotify" ${a.notificationsEnabled?"checked":""} ${gs()?"":"disabled"}>
          \u5F00\u542F\u6D4F\u89C8\u5668\u684C\u9762\u63D0\u9192\u901A\u77E5\uFF08\u5E94\u7528\u6253\u5F00\u671F\u95F4\u81EA\u52A8\u63A8\u9001\u4E34\u671F\u4E0E\u5230\u671F\u5907\u5FD8\uFF09
        </label>
        <p class="scanHelp" id="notifyStatus">${gs()?Jh()==="denied"?"\u6D4F\u89C8\u5668\u5DF2\u62D2\u7EDD\u901A\u77E5\u6743\u9650\uFF0C\u8BF7\u5728\u5730\u5740\u680F\u5DE6\u4FA7\u7AD9\u70B9\u8BBE\u7F6E\u4E2D\u624B\u52A8\u5141\u8BB8\u3002":a.notificationsEnabled&&Jh()==="granted"?"\u684C\u9762\u63D0\u9192\u5DF2\u5F00\u542F \u2713\uFF08\u5173\u95ED\u6D4F\u89C8\u5668\u540E\u6682\u4E0D\u63A8\u9001\uFF0C\u79FB\u52A8\u7AEF\u79BB\u7EBF\u63A8\u9001\u5C06\u5728\u72EC\u7ACB App \u7248\u63D0\u4F9B\uFF09":"\u5F00\u542F\u540E\u53EF\u5728\u9875\u9762\u8FD0\u884C\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5\u3002":"\u5F53\u524D\u4EE5 file:// \u6253\u5F00\uFF0C\u6D4F\u89C8\u5668\u9650\u5236\u901A\u77E5 API\uFF1B\u901A\u8FC7\u300C\u542F\u52A8mythings.cmd\u300D\u6253\u5F00 127.0.0.1 \u540E\u5373\u53EF\u5F00\u542F\u3002"}</p>
        ${gs()?'<div class="row wrapRow"><button type="button" class="soft slim" id="testNotify">\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5</button></div>':""}
        <details id="schedulePreview" style="margin-top:8px">
          <summary style="cursor:pointer;font-size:13px;color:var(--muted)">\u67E5\u770B\u5373\u5C06\u89E6\u53D1\u7684\u63D0\u9192\u8BA1\u5212\u961F\u5217</summary>
          <div id="scheduleList" class="scanHelp" style="margin-top:6px"></div>
        </details>
      </section>

      <section class="settingGroup">
        <h3>\u{1F4F1} \u79FB\u52A8\u7AEF\u5B89\u88C5\u4E0E\u72EC\u7ACB App\uFF08PWA / Capacitor\uFF09</h3>
        <p class="scanHelp">\u5F53\u524D\u8FD0\u884C\u73AF\u5883\uFF1A<b>${W(or().toUpperCase())}</b>\u3002\u5728\u624B\u673A\u6D4F\u89C8\u5668\u4E2D\u53EF\u5C06 mythings \u5B89\u88C5\u5230\u4E3B\u5C4F\u5E55\u79BB\u7EBF\u4F7F\u7528\uFF1B\u539F\u751F Android/iOS \u5B89\u88C5\u5305\u652F\u6301\u79BB\u7EBF\u7CFB\u7EDF\u7EA7\u672C\u5730\u901A\u77E5\uFF08\u8BE6\u89C1 MOBILE.md\uFF09\u3002</p>
        <div class="row wrapRow">
          <button type="button" class="primary slim" id="installPwaBtn" ${af()?"":"hidden"}>\u{1F4F2} \u5B89\u88C5\u5230\u4E3B\u5C4F\u5E55 / \u684C\u9762</button>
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
        <p class="scanHelp">\u652F\u6301 WebDAV\uFF08\u575A\u679C\u4E91 / Nextcloud / \u7FA4\u6656 NAS\uFF09\u3001\u672C\u673A\u5C40\u57DF\u7F51\u4E2D\u67A2\u6216\u81EA\u5B9A\u4E49 HTTP \u7AEF\u70B9\u3002\u91C7\u7528\u65F6\u95F4\u6233 + \u5220\u9664\u5893\u7891\u53CC\u5411\u5408\u5E76\uFF0C\u907F\u514D\u8986\u76D6\u53E6\u4E00\u53F0\u8BBE\u5907\u7684\u4FEE\u6539\u3002${h.lastSyncAt?`\u4E0A\u6B21\u540C\u6B65\uFF1A${new Date(h.lastSyncAt).toLocaleString("zh-CN")}`:""}</p>
        <label>\u540C\u6B65\u65B9\u5F0F
          <select id="syncModeSelect">
            <option value="lan" ${h.mode==="lan"?"selected":""}>\u672C\u673A / \u5C40\u57DF\u7F51\u79C1\u6709\u4E2D\u67A2 (/sync/snapshot)</option>
            <option value="webdav" ${h.mode==="webdav"?"selected":""}>WebDAV \u4E91\u76D8\uFF08\u575A\u679C\u4E91 / Nextcloud / NAS\uFF09</option>
            <option value="custom" ${h.mode==="custom"?"selected":""}>\u81EA\u5B9A\u4E49 HTTP JSON \u63A5\u53E3</option>
          </select>
        </label>
        <label>\u540C\u6B65\u5730\u5740 URL
          <input id="syncUrl" type="url" placeholder="http://127.0.0.1:47831/sync/snapshot" value="${W(h.url)}">
        </label>
        <div id="webdavFields" class="row wrapRow" ${h.mode==="webdav"?"":"hidden"}>
          <label>\u8D26\u53F7<input id="syncUser" value="${W(h.username)}"></label>
          <label>\u5E94\u7528\u5BC6\u7801<input id="syncPass" type="password" value="${W(h.password)}"></label>
        </div>
        <div id="tokenField" ${h.mode==="webdav"?"hidden":""}>
          <label>\u8BBF\u95EE\u4EE4\u724C Token\uFF08\u5C40\u57DF\u7F51\u7559\u7A7A\u81EA\u52A8\u8BFB\u53D6\u672C\u673A\u5BC6\u94A5\uFF09
            <input id="syncToken" type="password" placeholder="\u9009\u586B Bearer Token" value="${W(h.token)}">
          </label>
        </div>
        <label class="inlineCheck">
          <input type="checkbox" id="syncIncludeMeshes" ${h.includeMeshes?"checked":""}>
          \u540C\u6B65\u65F6\u5305\u542B 3D \u6A21\u578B GLB\uFF08\u4F53\u79EF\u8F83\u5927\uFF0C\u5EFA\u8BAE\u5C40\u57DF\u7F51/\u9AD8\u901F\u4E91\u76D8\u5F00\u542F\uFF09
        </label>
        <div class="row wrapRow">
          <button type="button" class="soft slim" id="saveSyncConfig">\u4FDD\u5B58\u540C\u6B65\u914D\u7F6E</button>
          <button type="button" class="primary slim" id="runSyncNow">\u{1F504} \u7ACB\u5373\u53CC\u5411\u540C\u6B65</button>
        </div>
      </section>

      <section class="settingGroup">
        <h3>\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5BB6\u5EAD\u5171\u4EAB\u4E0E\u6210\u5458\u7BA1\u7406</h3>
        <p class="scanHelp">\u5F53\u524D\u5171 ${f} \u4EF6\u5BB6\u5EAD\u5171\u4EAB\u7269\u54C1\u3001${g} \u4EF6\u4E2A\u4EBA\u79C1\u5BC6\u7269\u54C1\u3002\u5BFC\u51FA\u5171\u4EAB\u5305\u4F1A\u81EA\u52A8\u5254\u9664\u6240\u6709\u79C1\u5BC6\u7269\u54C1\uFF0C\u5BB6\u4EBA\u5BFC\u5165\u65F6\u6309\u5168\u5C40 ID \u5E42\u7B49\u5408\u5E76\u3001\u7EDD\u4E0D\u91CD\u590D\u3002</p>
        <div class="row wrapRow">
          <label>\u5BB6\u5EAD\u540D\u79F0<input id="familyNameInput" maxlength="24" value="${W(d.name)}"></label>
          <label>\u5F53\u524D\u9ED8\u8BA4\u5F52\u5C5E\u6210\u5458
            <select id="activeMemberSelect">
              ${d.members.map(E=>`<option value="${W(E)}" ${d.activeMember===E?"selected":""}>${W(E)}</option>`).join("")}
            </select>
          </label>
        </div>
        <div class="tagList" id="memberList"></div>
        <div class="row">
          <input id="newMemberInput" maxlength="16" placeholder="\u6DFB\u52A0\u5BB6\u5EAD\u6210\u5458\uFF0C\u4F8B\u5982 \u5988\u5988\u3001\u4F34\u4FA3">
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
            <input id="aiEndpoint" type="url" placeholder="https://api.openai.com/v1/chat/completions" value="${W(u.endpoint)}">
          </label>
          <div class="row wrapRow">
            <label>\u89C6\u89C9\u6A21\u578B\u540D
              <input id="aiModel" placeholder="gpt-4o-mini" value="${W(u.model)}">
            </label>
            <label>API Key\uFF08\u4EC5\u5B58\u672C\u673A\u6D4F\u89C8\u5668\uFF0C\u4E0D\u968F\u5907\u4EFD\u5BFC\u51FA\uFF09
              <input id="aiKey" type="password" placeholder="sk-..." value="${W(u.apiKey)}">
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
    </div>`);let y=()=>{let E=t(),P=e.querySelector("#catList");P&&(P.innerHTML=E.categories.map(N=>`<span class="tag">${W(N)}${N!=="\u5176\u4ED6"?`<button type="button" class="tagDel" data-del-cat="${W(N)}" aria-label="\u5220\u9664\u5206\u7C7B ${W(N)}">\xD7</button>`:""}</span>`).join(""),P.querySelectorAll("[data-del-cat]").forEach(N=>{N.onclick=async()=>{let U=N.dataset.delCat;await o($=>{let z=$.categories.filter(J=>J!==U);return z.length||z.push(...Kt),{...$,categories:z,items:$.items.map(J=>J.cat===U?{...J,cat:"\u5176\u4ED6"}:J)}},`\u5DF2\u5220\u9664\u5206\u7C7B\u300C${U}\u300D`,{keepModal:!0}),y()}}))};y(),e.querySelector("#addCatBtn").onclick=async()=>{let E=e.querySelector("#newCatInput"),P=E.value.trim();if(P){if(t().categories.includes(P)){s("\u8BE5\u5206\u7C7B\u5DF2\u5B58\u5728");return}await o(N=>({...N,categories:[...new Set([...N.categories,P])]}),`\u5DF2\u6DFB\u52A0\u5206\u7C7B\u300C${P}\u300D`,{keepModal:!0}),E.value="",y()}},e.querySelector("#saveDueDays").onclick=async()=>{let E=Math.min(365,Math.max(1,Math.round(Number(e.querySelector("#dueDays").value)||30)));await o(P=>({...P,dueThreshold:E}),`\u5DF2\u8BBE\u7F6E\u63D0\u524D ${E} \u5929\u63D0\u9192`,{keepModal:!0})};let p=e.querySelector("#toggleNotify");p&&(p.onchange=async()=>{let E=p.checked;if(E&&await Qh()!=="granted"){p.checked=!1,s("\u672A\u83B7\u5F97\u6D4F\u89C8\u5668\u901A\u77E5\u6743\u9650");return}await o(P=>({...P,notificationsEnabled:E}),E?"\u5DF2\u5F00\u542F\u63D0\u9192\u901A\u77E5\u5E76\u66F4\u65B0\u8BA1\u5212\u961F\u5217":"\u5DF2\u5173\u95ED\u63D0\u9192\u901A\u77E5",{keepModal:!0}),eo(t())});let m=e.querySelector("#scheduleList");if(m){let E=ho(t()),P=E.filter($=>$.scheduleState==="scheduled"),N=E.filter($=>$.scheduleState==="deferred"),U=`<p style="margin-bottom:6px">\u5171 ${E.length} \u6761\u63D0\u9192 \xB7 \u5DF2\u6392\u7A0B <b>${P.length}</b> \u6761${N.length?` \xB7 \u8D85\u7CFB\u7EDF 60 \u6761\u4E0A\u9650\u987A\u5EF6 <b>${N.length}</b> \u6761`:""}</p>`;m.innerHTML=E.length?U+E.slice(0,10).map($=>{let z=$.scheduleState==="scheduled"?"\u2713 \u5DF2\u6392\u7A0B":$.scheduleState==="deferred"?"\u23F3 \u987A\u5EF6":"\u5DF2\u8FC7\u70B9";return`<div class="field" style="padding:6px 0"><span>${W($.title)} <small>[${z}]</small></span><b>${W($.at.replace("T"," "))}</b></div>`}).join(""):"\u6682\u65E0\u5F85\u89E6\u53D1\u7684\u63D0\u9192\u8BA1\u5212\u3002"}let b=e.querySelector("#installPwaBtn");b&&(b.onclick=async()=>{await cf()==="accepted"&&(b.hidden=!0,s("\u5DF2\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55"))});let w=e.querySelector("#testNotify");w&&(w.onclick=async()=>{if(await Qh()!=="granted"){s("\u8BF7\u5148\u5141\u8BB8\u6D4F\u89C8\u5668\u901A\u77E5\u6743\u9650");return}wl(),s("\u5DF2\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5")}),e.querySelector("#exportBackup").onclick=async()=>{let E=e.querySelector("#exportBackup");E.disabled=!0,E.textContent="\u6253\u5305\u4E2D\u2026";try{let P=e.querySelector("#includeMeshes").checked,N=await sr(t(),{includeMeshes:P}),U=new Blob([JSON.stringify(N)],{type:"application/json"});Ts(U,Pa()),s("\u5907\u4EFD\u6587\u4EF6\u5DF2\u5BFC\u51FA")}catch(P){s("\u5BFC\u51FA\u5931\u8D25\uFF1A"+P.message)}finally{E.disabled=!1,E.textContent="\u5BFC\u51FA\u5907\u4EFD (.json)"}};let x=E=>{let P=document.createElement("input");P.type="file",P.accept=".json,application/json",P.onchange=async()=>{if(P.files?.length)try{let N=await P.files[0].text(),U=nf(N);Rb(U,E,i)}catch(N){s("\u5907\u4EFD\u6821\u9A8C\u5931\u8D25\uFF1A"+N.message)}},P.click()};e.querySelector("#importMerge").onclick=()=>x("merge"),e.querySelector("#importReplace").onclick=()=>x("replace"),qd().then(E=>{let P=e.querySelector("#rollbackRow"),N=e.querySelector("#rollbackBtn");if(!E||!P||!N)return;let U=new Date(E.savedAt).toLocaleString("zh-CN");N.textContent=`\u21A9 \u56DE\u6EDA\u81F3\u8986\u76D6\u524D\u81EA\u52A8\u5907\u4EFD\uFF08${U} \xB7 ${E.itemCount} \u4EF6\u7269\u54C1\uFF09`,P.hidden=!1,N.onclick=async()=>{N.disabled=!0;try{let $=await Xd();r($,"\u5DF2\u56DE\u6EDA\u81F3\u8986\u76D6\u524D\u7684\u81EA\u52A8\u5907\u4EFD")}catch($){s("\u56DE\u6EDA\u5931\u8D25\uFF1A"+$.message),N.disabled=!1}}}).catch(()=>{}),e.querySelector("#exportIcs").onclick=()=>{let E=Ia(t());Ts(new Blob([E],{type:"text/calendar;charset=utf-8"}),`mythings-reminders-${ht()}.ics`),s("\u65E5\u5386\u6587\u4EF6\u5DF2\u5BFC\u51FA")},e.querySelector("#saveAppearance").onclick=async()=>{let E=e.querySelector("#themeSelect").value,P=e.querySelector("#albumCoverSelect").value,N=e.querySelector("#albumTitleInput").value.trim()||"\u6211\u7684\u6536\u85CF",U=e.querySelector("#albumSubInput").value.trim()||"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361";await o($=>({...$,theme:E,album:{title:N,subtitle:U,cover:P}}),"\u5916\u89C2\u4E0E\u6536\u85CF\u518C\u5C01\u9762\u5DF2\u66F4\u65B0",{keepModal:!0})};let v=e.querySelector("#syncModeSelect"),S=e.querySelector("#webdavFields"),C=e.querySelector("#tokenField");v.onchange=()=>{S.hidden=v.value!=="webdav",C.hidden=v.value==="webdav"};let L=()=>({mode:v.value,url:e.querySelector("#syncUrl").value.trim(),username:e.querySelector("#syncUser").value.trim(),password:e.querySelector("#syncPass").value,token:e.querySelector("#syncToken").value.trim(),includeMeshes:e.querySelector("#syncIncludeMeshes").checked,lastSyncAt:t().syncConfig?.lastSyncAt||""});e.querySelector("#saveSyncConfig").onclick=async()=>{let E=L();await o(P=>({...P,syncConfig:E}),"\u540C\u6B65\u914D\u7F6E\u5DF2\u4FDD\u5B58",{keepModal:!0})},e.querySelector("#runSyncNow").onclick=async()=>{let E=e.querySelector("#runSyncNow"),P=L();E.disabled=!0,E.textContent="\u540C\u6B65\u4E2D\u2026";try{let N=await ef(t(),P,{includeMeshes:P.includeMeshes}),U=N.stats,$=U.conflicts?`\uFF08\u68C0\u6D4B\u5230 ${U.conflicts} \u5904\u5E76\u53D1\u7F16\u8F91\u5DF2\u6309\u6700\u65B0\u65F6\u95F4\u81EA\u52A8\u5408\u5E76\uFF09`:"";r(N.state,N.createdRemote?"\u9996\u6B21\u540C\u6B65\u5B8C\u6210\uFF0C\u5DF2\u4E0A\u4F20\u672C\u673A\u5FEB\u7167":`\u540C\u6B65\u5B8C\u6210\uFF1A\u7269\u54C1 +${U.addedItems}/\u66F4\u65B0${U.updatedItems}/\u5220${U.deletedItems} \xB7 \u7A7A\u95F4\u66F4\u65B0${U.updatedSpaces}${$}`)}catch(N){s("\u540C\u6B65\u5931\u8D25\uFF1A"+N.message),E.disabled=!1,E.textContent="\u{1F504} \u7ACB\u5373\u53CC\u5411\u540C\u6B65"}};let _=()=>{let E=t().family||{name:"\u6211\u7684\u5BB6",activeMember:"\u6211",members:["\u6211","\u5BB6\u4EBA"]},P=e.querySelector("#memberList"),N=e.querySelector("#activeMemberSelect");P&&(P.innerHTML=E.members.map(U=>`<span class="tag">${W(U)}${E.members.length>1?`<button type="button" class="tagDel" data-del-member="${W(U)}" aria-label="\u79FB\u9664\u6210\u5458 ${W(U)}">\xD7</button>`:""}</span>`).join(""),P.querySelectorAll("[data-del-member]").forEach(U=>{U.onclick=async()=>{let $=U.dataset.delMember;await o(z=>{let J=z.family.members.filter(se=>se!==$);return{...z,family:{...z.family,members:J.length?J:["\u6211"],activeMember:z.family.activeMember===$?J[0]||"\u6211":z.family.activeMember}}},`\u5DF2\u79FB\u9664\u6210\u5458\u300C${$}\u300D`,{keepModal:!0}),_()}})),N&&(N.innerHTML=E.members.map(U=>`<option value="${W(U)}" ${E.activeMember===U?"selected":""}>${W(U)}</option>`).join(""))};_(),e.querySelector("#familyNameInput").onchange=async E=>{let P=E.target.value.trim()||"\u6211\u7684\u5BB6";await o(N=>({...N,family:{...N.family,name:P}}),"\u5BB6\u5EAD\u540D\u79F0\u5DF2\u66F4\u65B0",{keepModal:!0})},e.querySelector("#activeMemberSelect").onchange=async E=>{let P=E.target.value;await o(N=>({...N,family:{...N.family,activeMember:P}}),"",{keepModal:!0})},e.querySelector("#addMemberBtn").onclick=async()=>{let E=e.querySelector("#newMemberInput"),P=E.value.trim();P&&(await o(N=>({...N,family:{...N.family,members:[...new Set([...N.family.members,P])]}}),`\u5DF2\u6DFB\u52A0\u6210\u5458\u300C${P}\u300D`,{keepModal:!0}),E.value="",_())},e.querySelector("#exportFamilyShare").onclick=()=>{Cb(i)},e.querySelector("#importFamilyShare").onclick=()=>{let E=document.createElement("input");E.type="file",E.accept=".json,application/json",E.onchange=async()=>{if(E.files?.length)try{let P=await E.files[0].text(),N=await Om(t(),P);r(N.state,`\u5DF2\u5408\u5E76\u6765\u81EA\u300C${N.stats.sharedBy}\u300D\u7684\u5171\u4EAB\uFF1A\u65B0\u589E ${N.stats.added} \u4EF6\u3001\u66F4\u65B0 ${N.stats.updated} \u4EF6`)}catch(P){s("\u5BB6\u5EAD\u5171\u4EAB\u5305\u5BFC\u5165\u5931\u8D25\uFF1A"+P.message)}},E.click()};let T=e.querySelector("#aiModeSelect"),D=e.querySelector("#cloudAiFields");T.onchange=()=>{D.hidden=T.value!=="cloud"},e.querySelector("#saveAiConfig").onclick=async()=>{let E=T.value==="cloud"?"cloud":"local",P=e.querySelector("#aiEndpoint").value.trim()||es.endpoint,N=e.querySelector("#aiModel").value.trim()||es.model,U=e.querySelector("#aiKey").value.trim();if(E==="cloud"&&!U){s("\u4E91\u7AEF\u6A21\u5F0F\u9700\u8981\u586B\u5199 API Key");return}await o($=>({...$,aiConfig:{mode:E,endpoint:P,model:N,apiKey:U}}),E==="cloud"?"\u5DF2\u5207\u6362\u81F3\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\u6A21\u5F0F":"\u5DF2\u5207\u6362\u81F3\u672C\u5730\u79BB\u7EBF\u8BC6\u522B\u6A21\u5F0F",{keepModal:!0})};let F=()=>{Vd().then(E=>{let P=e.querySelector("#storageInfo");P&&(P.textContent=`\u5171 ${t().items.length} \u4EF6\u7269\u54C1 \xB7 \u56FE\u7247\u7F13\u5B58 ${E.photoCount} \u4EFD (${Bl(E.photoBytes)}) \xB7 3D \u6A21\u578B ${E.meshCount} \u4E2A (${Bl(E.meshBytes)})`);let N=wa(t(),E),U=e.querySelector("#achieveSummary"),$=e.querySelector("#achieveGrid");U&&(U.textContent=`\u5DF2\u89E3\u9501 ${N.unlockedCount} / ${N.totalCount}`),$&&($.innerHTML=N.list.map(z=>`<div class="achieveCard ${z.unlocked?"unlocked":"locked"}">
                <span class="achieveIcon">${z.icon}</span>
                <div><b>${W(z.title)}</b><small>${W(z.desc)} \xB7 ${W(z.progress)}</small></div>
              </div>`).join(""))}).catch(()=>{})};F(),e.querySelector("#clearMeshes").onclick=async()=>{let E=await Gd();s(E?`\u5DF2\u6E05\u7406 ${E} \u4E2A 3D \u6A21\u578B\u7F13\u5B58`:"\u5F53\u524D\u6CA1\u6709 3D \u6A21\u578B\u7F13\u5B58"),F()},Vl().then(E=>{let P=e.querySelector("#serviceInfo"),N=e.querySelector("#stopLocal3d");P&&(E.ok?(P.textContent=`\u672C\u5730 3D \u670D\u52A1\u8FD0\u884C\u4E2D\uFF08PID ${E.pid}\uFF0C\u72B6\u6001\uFF1A${E.busy?"\u5EFA\u6A21\u4E2D":"\u7A7A\u95F2"}\uFF09`,N.hidden=!1,N.onclick=async()=>{try{await Zd(),P.textContent="\u672C\u5730 3D \u670D\u52A1\u5DF2\u5B89\u5168\u5173\u95ED",N.hidden=!0,s("\u672C\u5730 3D \u670D\u52A1\u5DF2\u5173\u95ED")}catch{s("\u5173\u95ED\u670D\u52A1\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6743\u9650\u6216\u4F7F\u7528\u505C\u6B62\u811A\u672C")}}):P.textContent="\u672C\u5730 3D \u670D\u52A1\u672A\u542F\u52A8\uFF08\u53CC\u51FB\u300C\u542F\u52A8mythings.cmd\u300D\u5373\u53EF\u542F\u7528\uFF09")})}var Tl={warm:{label:"\u6696\u6728\u65E5\u5149",bg:15920614,floor:14468260,wall:16249836,rug:15327992,shelf:16775923,shelfTrim:12754548,ambient:16774891,keyLight:16773855},cyber:{label:"\u8D5B\u535A\u6697\u591C",bg:987163,floor:1711150,wall:1382184,rug:2498887,shelf:2303292,shelfTrim:8085247,ambient:10063103,keyLight:13624575},minimal:{label:"\u6781\u7B80\u753B\u5ECA",bg:15988218,floor:15132912,wall:16777215,rug:15659256,shelf:16777215,shelfTrim:12107220,ambient:16777215,keyLight:16317439}},Hm=[14208767,16766433,12905471,16770237,13103065,15259135];function Ib(i){let e=i.spaces||[],t=i.items||[],n=e.filter(d=>!d.parentId),s=[],r=new Set;for(let d of n){let f=t.filter(g=>r.has(g.id)?!1:ci(g,e,d.id));f.forEach(g=>r.add(g.id)),s.push({id:d.id,name:d.name,icon:d.icon||"\u{1F3E0}",items:f})}let o=t.filter(d=>!r.has(d.id));(o.length||!s.length)&&s.push({id:"",name:"\u5176\u4ED6\u6536\u85CF",icon:"\u2726",items:o});let a=Math.min(3,Math.max(1,Math.ceil(Math.sqrt(s.length)))),l=Math.ceil(s.length/a),c=4.6,u=4.2;return{zones:s.map((d,f)=>{let g=f%a,y=Math.floor(f/a),p=(g-(a-1)/2)*c,m=(y-(l-1)/2)*u,b=d.items.slice(0,8).map((w,x)=>{let v=x<4?0:1,S=x%4,C=Math.min(4,v===0?d.items.length:d.items.length-4),L=(S-(C-1)/2)*.78;return{item:w,localX:L,localY:v===0?1.02:2.02,localZ:.08}});return{...d,x:p,z:m,colorIndex:f%Hm.length,itemSlots:b}}),floorWidth:Math.max(11,a*c+4.5),floorDepth:Math.max(9.5,l*u+4.5)}}function Pb(i,e,t){let n=document.createElement("canvas");n.width=512,n.height=128;let s=n.getContext("2d");s.fillStyle=t?"rgba(26, 27, 46, 0.92)":"rgba(255, 255, 255, 0.94)",s.beginPath(),s.roundRect(12,12,488,104,28),s.fill(),s.strokeStyle=t?"rgba(138, 114, 255, 0.7)":"rgba(112, 82, 234, 0.35)",s.lineWidth=4,s.stroke(),s.fillStyle=t?"#f1f0ff":"#23233a",s.font='700 38px "Microsoft YaHei", system-ui, sans-serif',s.textAlign="center",s.fillText(i.slice(0,14),256,62),s.fillStyle=t?"#b5b2d9":"#6c6e85",s.font='500 24px "Microsoft YaHei", system-ui, sans-serif',s.fillText(e,256,98);let r=new Fo(n);return r.colorSpace=Et,r}function Lb(i,e){let t=new Dt,[n]=(Ti[i.k]||Ti[0]).split(" "),s=i.finish==="gold"?15317092:parseInt(n,16),r=new Ze(new _n(.56,.06,.24,3,.02),new Rt({color:3157574,roughness:.4,metalness:.3}));r.position.y=.03,t.add(r);let o=new Ze(new _n(.52,.68,.05,3,.02),new Rt({color:s,roughness:.25,metalness:.45}));o.position.y=.39,t.add(o);let a=(i.useCut&&i.hasCut?$n("cut",i.id):"")||$n("thumb",i.id)||$n("photo",i.id);if(a){let l=new ks().load(a);l.colorSpace=Et,e.push(l);let c=new Ze(new Oi(.44,.56),new tn({map:l,transparent:!0}));c.position.set(0,.39,.028),t.add(c)}return t}function Db(i){let t={expired:16726876,expiring:16752430,lent:16765255,lost:16736929}[i];return t?new Ze(new Ho(.055,12,12),new tn({color:t})):null}function Nb(i,e){i.traverse(t=>{t.geometry?.dispose(),Array.isArray(t.material)?t.material.forEach(n=>{n?.map?.dispose(),n?.dispose()}):t.material&&(t.material.map?.dispose(),t.material.dispose())}),e.forEach(t=>t?.dispose())}function Vm(i,e,t={}){let{styleKey:n="warm",onSelectItem:s,onSelectSpace:r,onHoverText:o}=t,a=Tl[n]||Tl.warm,l=n==="cyber",c=Ib(e),u;try{u=new Xr({antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(q){throw Error("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 WebGL 3D \u623F\u95F4\u9884\u89C8\uFF1A"+(q?.message||""))}u.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let h=i.getBoundingClientRect(),d=Math.max(300,Math.round(h.width||640)),f=Math.max(360,Math.round(h.height||460));u.setSize(d,f,!1),u.shadowMap.enabled=!0,u.shadowMap.type=Sc,u.domElement.className="roomCanvas",u.domElement.tabIndex=0,u.domElement.setAttribute("aria-label","3D \u865A\u62DF\u6536\u85CF\u623F\u95F4\uFF0C\u53EF\u62D6\u62FD\u65CB\u8F6C\u3001\u6EDA\u8F6E\u7F29\u653E\u3001\u70B9\u51FB\u5C55\u54C1\u6253\u5F00\u95EA\u5361"),i.replaceChildren(u.domElement);let g=new Fi;g.background=new Oe(a.bg),g.fog=new Io(a.bg,18,42);let y=new fs(u),p=new Zr,m=y.fromScene(p).texture;g.environment=m,g.environmentIntensity=l?.55:.72,y.dispose(),p.dispose();let b=new Lt(42,d/f,.1,80),w=new qo(a.ambient,a.floor,l?.8:1.05);g.add(w);let x=new Gi(a.keyLight,l?1.25:1.45);x.position.set(7,13,8),x.castShadow=!0,x.shadow.mapSize.set(1024,1024),x.shadow.camera.near=2,x.shadow.camera.far=36;let v=Math.max(c.floorWidth,c.floorDepth)*.7;x.shadow.camera.left=-v,x.shadow.camera.right=v,x.shadow.camera.top=v,x.shadow.camera.bottom=-v,g.add(x);let S=[m],C=[],L=[],_=new Ze(new _n(c.floorWidth,.28,c.floorDepth,3,.08),new Rt({color:a.floor,roughness:.78,metalness:.04}));_.position.y=-.14,_.receiveShadow=!0,g.add(_);let T=new Rt({color:a.wall,roughness:.9,metalness:.02}),D=new Ze(new _n(c.floorWidth,4.4,.2,2,.04),T);D.position.set(0,2.06,-c.floorDepth/2-.05),D.receiveShadow=!0,g.add(D);let F=new Ze(new _n(.2,4.4,c.floorDepth,2,.04),T);F.position.set(-c.floorWidth/2-.05,2.06,0),F.receiveShadow=!0,g.add(F);let E=new Ze(new Oi(3.2,1.9),new tn({color:l?2897515:16775662}));E.position.set(0,2.55,-c.floorDepth/2+.08),g.add(E);for(let q of c.zones){let de=new Dt;de.position.set(q.x,0,q.z);let Ge=l?a.rug:Hm[q.colorIndex],Je=new Ze(new _n(3.75,.04,2.25,3,.015),new Rt({color:Ge,roughness:.92,metalness:.02}));Je.position.y=.02,Je.receiveShadow=!0,Je.userData={hitType:"space",zone:q},de.add(Je),C.push(Je);let R=new Rt({color:a.shelf,roughness:.45,metalness:.08}),M=new Rt({color:a.shelfTrim,roughness:.35,metalness:.25}),H=new Ze(new _n(3.35,.92,1.05,4,.08),R);H.position.y=.48,H.castShadow=!0,H.receiveShadow=!0,H.userData={hitType:"space",zone:q},de.add(H),C.push(H);for(let Ae of[-1.58,1.58]){let oe=new Ze(new _n(.14,1.15,.92,3,.03),M);oe.position.set(Ae,1.48,0),oe.castShadow=!0,de.add(oe)}let Y=new Ze(new _n(3.32,.1,.96,3,.03),M);Y.position.y=1.98,Y.castShadow=!0,Y.receiveShadow=!0,de.add(Y);let ne=Pb(`${q.icon} ${q.name}`,`${q.items.length} \u4EF6\u7269\u54C1`,l);S.push(ne);let Q=new Ze(new Oi(2.1,.52),new tn({map:ne,transparent:!0}));Q.position.set(0,2.75,.2),Q.userData={hitType:"space",zone:q},de.add(Q),C.push(Q);for(let Ae of q.itemSlots){let oe=Ae.item,we;if(oe.hasPhoto)we=Lb(oe,S);else{let fe=Em(oe.k??0);fe.scale.multiplyScalar(.185),fe.position.y=.34,we=new Dt,we.add(fe)}we.position.set(Ae.localX,Ae.localY,Ae.localZ),we.traverse(fe=>{fe.isMesh&&(fe.castShadow=!0,fe.userData={hitType:"item",item:oe,zone:q},C.push(fe))});let Le=Ji(oe,e.dueThreshold||30),ae=Db(Le.key);ae&&(ae.position.set(.24,.62,.14),we.add(ae)),de.add(we),L.push({obj:we,baseY:Ae.localY,phase:(oe.id||1)*.9})}g.add(de)}let P=new B(0,1.1,0),N=new B(0,1.1,0),U=.56,$=.52,z=Math.max(10.5,Math.max(c.floorWidth,c.floorDepth)*.95),J=z,se=()=>{P.lerp(N,.12),z+=(J-z)*.14;let q=Math.cos($);b.position.set(P.x+z*q*Math.sin(U),P.y+z*Math.sin($),P.z+z*q*Math.cos(U)),b.lookAt(P)},ee=new jo,he=new Ke,Se=new Map,De=null,Be=0,Z=!1,j=(q,de)=>{let Ge=u.domElement.getBoundingClientRect();he.x=(q-Ge.left)/Ge.width*2-1,he.y=-((de-Ge.top)/Ge.height)*2+1,ee.setFromCamera(he,b);let Je=ee.intersectObjects(C,!1);return Je.length?Je[0].object.userData:null},re=u.domElement;re.onpointerdown=q=>{if(re.setPointerCapture(q.pointerId),Se.set(q.pointerId,{x:q.clientX,y:q.clientY}),Se.size===1)Z=!1,De={x:q.clientX,y:q.clientY,startX:q.clientX,startY:q.clientY};else if(Se.size===2){Z=!0;let[de,Ge]=[...Se.values()];Be=Math.hypot(Ge.x-de.x,Ge.y-de.y)}},re.onpointermove=q=>{if(Se.has(q.pointerId)){if(Se.set(q.pointerId,{x:q.clientX,y:q.clientY}),Se.size===2){let[Ge,Je]=[...Se.values()],R=Math.hypot(Je.x-Ge.x,Je.y-Ge.y);Be>0&&R>0&&(J=Math.max(4.5,Math.min(26,J*(Be/R)))),Be=R;return}De&&(Math.hypot(q.clientX-De.startX,q.clientY-De.startY)>5&&(Z=!0),Z&&(U-=(q.clientX-De.x)*.0085,$=Math.max(.18,Math.min(1.28,$+(q.clientY-De.y)*.0075)),De.x=q.clientX,De.y=q.clientY));return}let de=j(q.clientX,q.clientY);re.style.cursor=de?"pointer":"grab",o&&(de?.hitType==="item"?o(`\u2726 ${de.item.name} \xB7 ${de.item.loc}\uFF08\u70B9\u51FB\u6253\u5F00 3D \u95EA\u5361\uFF09`):de?.hitType==="space"?o(`${de.zone.icon} ${de.zone.name} \xB7 ${de.zone.items.length} \u4EF6\u7269\u54C1\uFF08\u70B9\u51FB\u805A\u7126\u5C55\u67DC\uFF09`):o(""))};let Ee=q=>{let de=!Z&&Se.size===1;if(Se.delete(q.pointerId),Se.size<2&&(Be=0),Se.size===0&&(De=null),de){let Ge=j(q.clientX,q.clientY);Ge?.hitType==="item"?s?.(Ge.item):Ge?.hitType==="space"&&(N.set(Ge.zone.x,1.35,Ge.zone.z),J=6.2,r?.(Ge.zone))}};re.onpointerup=Ee,re.onpointercancel=Ee,re.onwheel=q=>{q.preventDefault(),J=Math.max(4.5,Math.min(26,J*(q.deltaY>0?1.1:.91)))},re.onkeydown=q=>{q.key==="ArrowLeft"||q.key==="a"||q.key==="A"?(q.preventDefault(),U-=.14):q.key==="ArrowRight"||q.key==="d"||q.key==="D"?(q.preventDefault(),U+=.14):q.key==="ArrowUp"||q.key==="w"||q.key==="W"?(q.preventDefault(),J=Math.max(4.5,J-.6)):q.key==="ArrowDown"||q.key==="s"||q.key==="S"?(q.preventDefault(),J=Math.min(26,J+.6)):q.key==="0"&&(q.preventDefault(),be())};let be=()=>{N.set(0,1.1,0),U=.56,$=.52,J=Math.max(10.5,Math.max(c.floorWidth,c.floorDepth)*.95)},k=q=>{J=Math.max(4.5,Math.min(26,J/q))},te=q=>{let de=c.zones.find(Ge=>Ge.id===q);de&&(N.set(de.x,1.35,de.z),J=6.2,r?.(de))},I=typeof ResizeObserver<"u"?new ResizeObserver(()=>{let q=i.getBoundingClientRect();!q.width||!q.height||(b.aspect=q.width/q.height,b.updateProjectionMatrix(),u.setSize(Math.round(q.width),Math.round(q.height),!1))}):null;I?.observe(i);let ze=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Re=0,Ue=!1,Me=new Zo,tt=()=>{if(Ue)return;let q=Me.getElapsedTime();if(!ze)for(let de of L)de.obj.position.y=de.baseY+Math.sin(q*1.4+de.phase)*.028;se(),u.render(g,b),Re=requestAnimationFrame(tt)};return tt(),{resetView:be,zoom:k,focusZone:te,zones:c.zones,destroy(){Ue=!0,cancelAnimationFrame(Re),I?.disconnect(),Nb(g,S),u.dispose(),re.remove()}}}var In="",Rn=!1,ys="tree",la="auto",ji=null;function td(i){ys=i==="room3d"?"room3d":"tree"}function nd(){ji&&(ji.destroy(),ji=null)}function Gm(i){In=i||"",Rn=!1}function $m(i,e,t=null,n=0){let s=i.filter(o=>(o.parentId||null)===t),r="";for(let o of s){let a=e.filter(c=>ci(c,i,o.id)).length,l=In===o.id;r+=`<button type="button" class="spaceNode ${l?"on":""}" data-space="${W(o.id)}" style="--depth:${n}">
      <span class="spaceIcon">${W(o.icon||"\u{1F4E6}")}</span>
      <span class="spaceName">${W(o.name)}</span>
      ${o.hasPhoto?'<span class="spaceTag" title="\u6709\u5B9E\u666F\u56FE">\u{1F4F7}</span>':""}
      <small class="spaceCount">${a}</small>
    </button>`,r+=$m(i,e,o.id,n+1)}return r}function to(i,{editSpace:e=null,defaultParentId:t=null}={}){let{modal:n,getState:s,openModal:r,onMutate:o}=i,l=s().spaces||[],c=e?_a(l,e.id):new Set,u=l.filter(f=>!c.has(f.id)),h=e?e.parentId||"":t||"",d=e?.icon||(h?"\u{1F5C4}\uFE0F":"\u{1F6CF}\uFE0F");r(e?"\u7F16\u8F91\u7A7A\u95F4":"\u65B0\u5EFA\u7A7A\u95F4",`<form id="spaceForm">
      <label>\u7A7A\u95F4\u540D\u79F0<input name="name" required maxlength="30" placeholder="\u4F8B\u5982 \u5367\u5BA4\u3001\u5E8A\u5934\u67DC\u3001\u7B2C\u4E00\u5C42\u62BD\u5C49" value="${W(e?.name||"")}"></label>
      <label>\u4E0A\u7EA7\u7A7A\u95F4
        <select name="parentId">
          <option value="">\u{1F3E0} \u6211\u7684\u5BB6\uFF08\u9876\u5C42\u623F\u95F4\uFF09</option>
          ${u.map(f=>`<option value="${W(f.id)}" ${f.id===h?"selected":""}>${W(Mt(l,f.id))}</option>`).join("")}
        </select>
      </label>
      <fieldset>
        <legend>\u7A7A\u95F4\u56FE\u6807</legend>
        <div class="iconPicker">
          ${bd.map(f=>`<label><input type="radio" name="icon" value="${f}" ${d===f?"checked":""}><span>${f}</span></label>`).join("")}
        </div>
      </fieldset>
      <button class="primary wide" type="submit">${e?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u7A7A\u95F4"}</button>
    </form>`),n.querySelector("#spaceForm").onsubmit=async f=>{f.preventDefault();let g=new FormData(f.target),y=String(g.get("name")||"").trim(),p=String(g.get("parentId")||"")||null,m=String(g.get("icon")||"\u{1F4E6}");if(!y)return;let b=new Date().toISOString();if(e)await o(w=>({...w,spaces:w.spaces.map(x=>x.id===e.id?{...x,name:y,parentId:p,icon:m,updatedAt:b}:x)}),"\u7A7A\u95F4\u5DF2\u66F4\u65B0");else{let w=`sp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`;In=w,await o(x=>({...x,spaces:[...x.spaces,{id:w,name:y,icon:m,parentId:p,hasPhoto:!1,updatedAt:b,pins:[]}]}),`\u5DF2\u521B\u5EFA\u7A7A\u95F4\u300C${y}\u300D`)}}}function Ub(i,e,t,n){let{modal:s,getState:r,openModal:o,onMutate:a}=n,l=r(),c=l.spaces.filter(d=>d.parentId===i.id),u=l.items.filter(d=>ci(d,l.spaces,i.id));o("\u5728\u5B9E\u666F\u56FE\u4E0A\u6DFB\u52A0\u4F4D\u7F6E\u6807\u6CE8",`<form id="pinForm">
      <label>\u6807\u6CE8\u540D\u79F0<input name="label" required maxlength="30" placeholder="\u4F8B\u5982 \u7B2C\u4E00\u5C42\u62BD\u5C49 / \u76F8\u673A"></label>
      <label>\u70B9\u51FB\u540E\u8DF3\u8F6C\u5230\u5B50\u7A7A\u95F4\uFF08\u53EF\u9009\uFF09
        <select name="childSpaceId">
          <option value="">\u4E0D\u5173\u8054\u5B50\u7A7A\u95F4</option>
          ${c.map(d=>`<option value="${W(d.id)}">${W(d.icon)} ${W(d.name)}</option>`).join("")}
        </select>
      </label>
      <label>\u6216\u76F4\u63A5\u6253\u5F00\u7269\u54C1\u95EA\u5361\uFF08\u53EF\u9009\uFF09
        <select name="itemId">
          <option value="0">\u4E0D\u5173\u8054\u5177\u4F53\u7269\u54C1</option>
          ${u.map(d=>`<option value="${d.id}">${W(d.name)} \xB7 ${W(d.loc)}</option>`).join("")}
        </select>
      </label>
      <button class="primary wide" type="submit">\u4FDD\u5B58\u6807\u6CE8\u70B9</button>
    </form>`);let h=s.querySelector("#pinForm");h.childSpaceId.onchange=()=>{if(h.childSpaceId.value&&!h.label.value.trim()){let d=c.find(f=>f.id===h.childSpaceId.value);d&&(h.label.value=d.name)}},h.itemId.onchange=()=>{if(Number(h.itemId.value)&&!h.label.value.trim()){let d=u.find(f=>f.id===Number(h.itemId.value));d&&(h.label.value=d.name)}},h.onsubmit=async d=>{d.preventDefault();let f=h.label.value.trim();if(!f)return;let g=h.childSpaceId.value||"",y=Number(h.itemId.value)||0,p={id:`pin-${Date.now().toString(36)}`,x:Number(e.toFixed(4)),y:Number(t.toFixed(4)),label:f,childSpaceId:g,itemId:y},m=new Date().toISOString();await a(b=>({...b,spaces:b.spaces.map(w=>w.id===i.id?{...w,updatedAt:m,pins:[...w.pins||[],p]}:w)}),"\u5DF2\u6DFB\u52A0\u5B9E\u666F\u6807\u6CE8\u70B9")}}function Zi(i,e){nd();let{getState:t,cardHtml:n,bindAllCards:s,onAddItemInSpace:r,onOpenItem:o,onMutate:a,toast:l}=e,c=t(),u=c.spaces||[],h=`
    <div class="spaceModeBar">
      <div class="viewSwitch" role="group" aria-label="\u7A7A\u95F4\u89C6\u56FE\u6A21\u5F0F">
        <button type="button" class="${ys==="tree"?"on":""}" data-space-mode="tree">\u{1F4CB} \u7A7A\u95F4\u6811\u4E0E\u5B9E\u666F</button>
        <button type="button" class="${ys==="room3d"?"on":""}" data-space-mode="room3d">\u{1F9CA} 3D \u865A\u62DF\u623F\u95F4</button>
      </div>
      ${ys==="room3d"?`<div class="row wrapRow" style="margin:0">
              <select id="roomStyleSelect" aria-label="\u623F\u95F4\u5149\u7167\u98CE\u683C" style="width:auto;padding:7px 10px;font-size:13px">
                <option value="auto" ${la==="auto"?"selected":""}>\u81EA\u52A8\u98CE\u683C</option>
                ${Object.entries(Tl).map(([x,v])=>`<option value="${x}" ${la===x?"selected":""}>${v.label}</option>`).join("")}
              </select>
              <button type="button" class="soft slim" id="roomZoomOut">\uFF0D</button>
              <button type="button" class="soft slim" id="roomZoomIn">\uFF0B</button>
              <button type="button" class="soft slim" id="roomReset">\u91CD\u7F6E\u4FEF\u77B0</button>
            </div>`:""}
    </div>`;if(ys==="room3d"){let x=la==="auto"?document.documentElement.dataset.theme==="dark"?"cyber":"warm":la;i.innerHTML=`
      ${h}
      <div class="roomShell">
        <div id="roomCanvasHost" class="roomCanvasHost"></div>
        <div id="roomHud" class="roomHud">\u62D6\u52A8\u65CB\u8F6C 3D \u623F\u95F4 \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u51FB\u5C55\u54C1\u6253\u5F00 3D \u95EA\u5361 \xB7 \u70B9\u51FB\u5C55\u67DC\u805A\u7126\u7A7A\u95F4</div>
        <div id="roomFocusBar" class="roomFocusBar" hidden></div>
      </div>
      <div class="subSpaceChips" id="roomJumpBar" style="margin-top:12px"></div>`,i.querySelectorAll("[data-space-mode]").forEach(_=>{_.onclick=()=>{ys=_.dataset.spaceMode,Zi(i,e)}}),i.querySelector("#roomStyleSelect").onchange=_=>{la=_.target.value,Zi(i,e)};let v=i.querySelector("#roomCanvasHost"),S=i.querySelector("#roomHud"),C=i.querySelector("#roomFocusBar"),L=i.querySelector("#roomJumpBar");try{ji=Vm(v,c,{styleKey:x,onHoverText:_=>{S.textContent=_||"\u62D6\u52A8\u65CB\u8F6C 3D \u623F\u95F4 \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u51FB\u5C55\u54C1\u6253\u5F00 3D \u95EA\u5361 \xB7 \u70B9\u51FB\u5C55\u67DC\u805A\u7126\u7A7A\u95F4"},onSelectItem:_=>o(_.id),onSelectSpace:_=>{C.hidden=!1,C.innerHTML=`
            <span><b>${W(_.icon)} ${W(_.name)}</b> \xB7 ${_.items.length} \u4EF6\u7269\u54C1</span>
            <div class="row" style="margin:0">
              ${_.id?`<button type="button" class="soft slim" id="focusEnter2d">\u8FDB\u5165\u5E73\u9762\u7BA1\u7406</button>
                     <button type="button" class="primary slim" id="focusAddItem">+ \u5728\u6B64\u6DFB\u52A0</button>`:""}
            </div>`;let T=C.querySelector("#focusEnter2d");T&&(T.onclick=()=>{In=_.id,ys="tree",Zi(i,e)});let D=C.querySelector("#focusAddItem");D&&(D.onclick=()=>r(_.id,Mt(u,_.id)))}}),i.querySelector("#roomZoomIn").onclick=()=>ji?.zoom(1.18),i.querySelector("#roomZoomOut").onclick=()=>ji?.zoom(.84),i.querySelector("#roomReset").onclick=()=>{C.hidden=!0,ji?.resetView()},L.innerHTML=ji.zones.map(_=>`<button type="button" class="spaceChip" data-focus-zone="${W(_.id)}"><span>${W(_.icon)}</span><b>${W(_.name)}</b><small>${_.items.length} \u4EF6</small></button>`).join(""),L.querySelectorAll("[data-focus-zone]").forEach(_=>{_.onclick=()=>ji?.focusZone(_.dataset.focusZone)})}catch(_){v.innerHTML=`<p class="hint" style="padding:48px 16px">${W(_?.message||"\u5F53\u524D\u8BBE\u5907\u65E0\u6CD5\u6E32\u67D3 3D \u623F\u95F4\uFF0C\u8BF7\u5207\u6362\u81F3\u300C\u7A7A\u95F4\u6811\u4E0E\u5B9E\u666F\u300D\u89C6\u56FE\u3002")}</p>`}return}In&&!u.some(x=>x.id===In)&&(In="");let d=In?u.find(x=>x.id===In):null,f=u.filter(x=>(x.parentId||null)===(d?d.id:null)),g=d?c.items.filter(x=>ci(x,u,d.id)):c.items,y=d?`<div class="spaceCrumb">
        <button type="button" data-space="">\u{1F3E0} \u6211\u7684\u5BB6</button>
        ${(()=>{let x=[],v=d,S=new Map(u.map(L=>[L.id,L])),C=new Set;for(;v&&!C.has(v.id);)C.add(v.id),x.unshift(v),v=v.parentId?S.get(v.parentId):null;return x.map((L,_)=>`<span>\u203A</span><button type="button" class="${_===x.length-1?"current":""}" data-space="${W(L.id)}">${W(L.icon)} ${W(L.name)}</button>`).join("")})()}
      </div>`:'<div class="spaceCrumb"><span class="current">\u{1F3E0} \u6211\u7684\u5BB6 \xB7 \u5168\u90E8\u7A7A\u95F4</span></div>',p=d?.hasPhoto?$n("space-photo",d.id):"",m=d?`<div class="spacePhotoCard">
        <div class="row between wrapRow">
          <h3>\u5B9E\u666F\u7167\u7247\u4E0E\u4F4D\u7F6E\u6807\u6CE8</h3>
          <div class="row wrapRow" style="margin:0">
            <button type="button" class="soft slim" id="uploadSpacePhoto">${d.hasPhoto?"\u66F4\u6362\u5B9E\u666F\u56FE":"\u4E0A\u4F20\u5B9E\u666F\u56FE"}</button>
            ${d.hasPhoto?`<button type="button" class="soft slim ${Rn?"on":""}" id="togglePinMode">${Rn?"\u9000\u51FA\u6807\u6CE8\u6A21\u5F0F":"\u70B9\u51FB\u56FE\u7247\u6807\u6CE8"}</button>
                  <button type="button" class="soft slim danger" id="removeSpacePhoto">\u79FB\u9664\u7167\u7247</button>`:""}
          </div>
        </div>
        ${d.hasPhoto?`<p class="scanHelp">${Rn?"\u{1F4CD} \u6807\u6CE8\u6A21\u5F0F\u5DF2\u5F00\u542F\uFF1A\u76F4\u63A5\u70B9\u51FB\u7167\u7247\u4E0A\u7684\u62BD\u5C49\u3001\u9694\u5C42\u6216\u7269\u54C1\u533A\u57DF\u5373\u53EF\u6DFB\u52A0\u6807\u6CE8\u70B9\u3002":"\u70B9\u51FB\u7167\u7247\u4E0A\u7684\u6807\u6CE8\u70B9\u53EF\u76F4\u63A5\u8FDB\u5165\u5B50\u7A7A\u95F4\u6216\u6253\u5F00\u5BF9\u5E94\u7269\u54C1\u95EA\u5361\u3002"}</p>
              <div class="spaceStage ${Rn?"pinning":""}" id="spaceStage">
                <img id="spacePhotoImg" src="${p}" alt="${W(d.name)} \u5B9E\u666F\u7167\u7247">
                ${(d.pins||[]).map(x=>`<div class="pinMarker" style="left:${x.x*100}%;top:${x.y*100}%">
                      <button type="button" class="pinDot" data-pin-id="${W(x.id)}" data-pin-space="${W(x.childSpaceId||"")}" data-pin-item="${x.itemId||0}">
                        <span class="pinPulse"></span>
                        <span class="pinLabel">${W(x.label)}</span>
                      </button>
                      ${Rn?`<button type="button" class="pinDel" data-del-pin="${W(x.id)}" aria-label="\u5220\u9664\u6807\u6CE8">\xD7</button>`:""}
                    </div>`).join("")}
              </div>`:'<p class="scanHelp">\u4E3A\u623F\u95F4\u3001\u8863\u67DC\u6216\u62BD\u5C49\u62CD\u4E00\u5F20\u5B9E\u666F\u7167\u7247\uFF0C\u5373\u53EF\u5728\u7167\u7247\u4E0A\u76F4\u63A5\u6253\u70B9\u6807\u6CE8\u6BCF\u4E2A\u62BD\u5C49\u548C\u7269\u54C1\u7684\u4F4D\u7F6E\u3002</p>'}
      </div>`:"";i.innerHTML=`
    ${h}
    <div class="spacesLayout">
      <aside class="spaceTreePanel">
        <div class="row between">
          <h3>\u{1F3E0} \u7A7A\u95F4\u7ED3\u6784</h3>
          <button type="button" class="soft slim" id="addRootSpace">+ \u623F\u95F4</button>
        </div>
        <div class="spaceTree">
          <button type="button" class="spaceNode ${In?"":"on"}" data-space="" style="--depth:0">
            <span class="spaceIcon">\u{1F3E0}</span>
            <span class="spaceName">\u5168\u90E8\u7A7A\u95F4</span>
            <small class="spaceCount">${c.items.length}</small>
          </button>
          ${$m(u,c.items)}
        </div>
      </aside>
      <div class="spaceDetailPanel">
        <div class="spaceHeader">
          ${y}
          <div class="row wrapRow" style="margin:0">
            ${d?`<button type="button" class="soft slim" id="addChildSpace">+ \u5B50\u7A7A\u95F4</button>
                   <button type="button" class="soft slim" id="editSpaceBtn">\u7F16\u8F91</button>
                   <button type="button" class="soft slim danger" id="delSpaceBtn">\u5220\u9664</button>
                   <button type="button" class="primary slim" id="addItemHere">${$t(3)}\u5728\u6B64\u6DFB\u52A0\u7269\u54C1</button>`:`<button type="button" class="primary slim" id="addTopSpace">${$t(3)}\u65B0\u5EFA\u623F\u95F4</button>`}
          </div>
        </div>

        ${m}

        ${f.length?`<div class="subSpaces">
                <h4>${d?"\u4E0B\u7EA7\u533A\u57DF":"\u623F\u95F4\u5217\u8868"}\uFF08${f.length}\uFF09</h4>
                <div class="subSpaceChips">
                  ${f.map(x=>{let v=c.items.filter(S=>ci(S,u,x.id)).length;return`<button type="button" class="spaceChip" data-space="${W(x.id)}">
                        <span>${W(x.icon)}</span>
                        <b>${W(x.name)}</b>
                        <small>${v} \u4EF6</small>
                      </button>`}).join("")}
                </div>
              </div>`:""}

        <div class="spaceItemsBlock">
          <h4>${d?`\u300C${W(d.name)}\u300D\u5185\u7684\u7269\u54C1`:"\u5168\u90E8\u7269\u54C1"}\uFF08${g.length}\uFF09</h4>
          ${g.length?`<div class="grid">${g.map(n).join("")}</div>`:'<p class="hint">\u8FD9\u4E2A\u7A7A\u95F4\u8FD8\u6CA1\u6709\u6536\u5F55\u7269\u54C1\uFF0C\u70B9\u4E0A\u65B9\u300C\u5728\u6B64\u6DFB\u52A0\u7269\u54C1\u300D\u5373\u53EF\u5FEB\u901F\u5F55\u5165\u3002</p>'}
        </div>
      </div>
    </div>`,s(),d?.hasPhoto&&!p&&li("space-photo",d.id).then(x=>{let v=i.querySelector("#spacePhotoImg");v&&x&&(v.src=x)}),i.querySelectorAll("[data-space-mode]").forEach(x=>{x.onclick=()=>{ys=x.dataset.spaceMode,Zi(i,e)}}),i.querySelectorAll("[data-space]").forEach(x=>{x.onclick=()=>{In=x.dataset.space||"",Rn=!1,Zi(i,e)}});let b=i.querySelector("#addRootSpace");b&&(b.onclick=()=>to(e,{defaultParentId:null}));let w=i.querySelector("#addTopSpace");if(w&&(w.onclick=()=>to(e,{defaultParentId:null})),d){i.querySelector("#addChildSpace").onclick=()=>to(e,{defaultParentId:d.id}),i.querySelector("#editSpaceBtn").onclick=()=>to(e,{editSpace:d}),i.querySelector("#delSpaceBtn").onclick=async()=>{let C=_a(u,d.id);confirm(`\u786E\u8BA4\u5220\u9664\u7A7A\u95F4\u300C${d.name}\u300D${C.size>1?`\u53CA\u5176 ${C.size-1} \u4E2A\u5B50\u7A7A\u95F4`:""}\uFF1F\u5176\u4E2D\u7684\u7269\u54C1\u4E0D\u4F1A\u88AB\u5220\u9664\u3002`)&&(In=d.parentId||"",Rn=!1,await a(L=>({...L,spaces:L.spaces.filter(_=>!C.has(_.id)),items:L.items.map(_=>C.has(_.spaceId)?{..._,spaceId:""}:_)}),`\u5DF2\u5220\u9664\u7A7A\u95F4\u300C${d.name}\u300D`))},i.querySelector("#addItemHere").onclick=()=>r(d.id,Mt(u,d.id)),i.querySelector("#uploadSpacePhoto").onclick=()=>{let C=document.createElement("input");C.type="file",C.accept="image/*",C.onchange=async()=>{if(C.files?.length)try{let L=await createImageBitmap(C.files[0]),_=document.createElement("canvas"),T=Math.min(1,1600/Math.max(L.width,L.height));_.width=Math.max(1,Math.round(L.width*T)),_.height=Math.max(1,Math.round(L.height*T)),_.getContext("2d").drawImage(L,0,0,_.width,_.height),L.close();let D=await Vn(_,"image/webp",.88),F=new Date().toISOString();await a(E=>({...E,spaces:E.spaces.map(P=>P.id===d.id?{...P,hasPhoto:!0,updatedAt:F}:P)}),"\u5DF2\u4E0A\u4F20\u7A7A\u95F4\u5B9E\u666F\u7167\u7247",{spaceMediaChange:{spaceId:d.id,photo:D}})}catch{l("\u65E0\u6CD5\u8BFB\u53D6\u56FE\u7247\uFF0C\u8BF7\u6362\u7528 JPG \u6216 PNG")}},C.click()};let x=i.querySelector("#togglePinMode");x&&(x.onclick=()=>{Rn=!Rn,Zi(i,e)});let v=i.querySelector("#removeSpacePhoto");v&&(v.onclick=async()=>{Rn=!1;let C=new Date().toISOString();await a(L=>({...L,spaces:L.spaces.map(_=>_.id===d.id?{..._,hasPhoto:!1,updatedAt:C,pins:[]}:_)}),"\u5DF2\u79FB\u9664\u7A7A\u95F4\u7167\u7247",{spaceMediaChange:{spaceId:d.id,photo:null}})});let S=i.querySelector("#spaceStage");S&&(S.onclick=C=>{if(!Rn||C.target.closest(".pinMarker"))return;let _=S.querySelector("#spacePhotoImg").getBoundingClientRect();if(!_.width||!_.height)return;let T=Math.max(.03,Math.min(.97,(C.clientX-_.left)/_.width)),D=Math.max(.03,Math.min(.97,(C.clientY-_.top)/_.height));Ub(d,T,D,e)},S.querySelectorAll(".pinDot").forEach(C=>{C.onclick=L=>{if(L.stopPropagation(),Rn)return;let _=C.dataset.pinSpace,T=Number(C.dataset.pinItem);_?(In=_,Zi(i,e)):T?o(T):l(`\u4F4D\u7F6E\u6807\u6CE8\uFF1A${C.querySelector(".pinLabel")?.textContent||""}`)}}),S.querySelectorAll("[data-del-pin]").forEach(C=>{C.onclick=async L=>{L.stopPropagation();let _=C.dataset.delPin,T=new Date().toISOString();await a(D=>({...D,spaces:D.spaces.map(F=>F.id===d.id?{...F,updatedAt:T,pins:(F.pins||[]).filter(E=>E.id!==_)}:F)}),"\u5DF2\u5220\u9664\u6807\u6CE8\u70B9")}}))}}var me=i=>document.querySelector(i),yt=me("dialog"),qm=me("main"),ua=me("#toast"),od=matchMedia("(prefers-reduced-motion: reduce)"),Bb=matchMedia("(pointer: coarse)"),Xm=matchMedia("(prefers-color-scheme: dark)"),Fb=[{id:"home",label:"\u9996\u9875",iconIndex:9},{id:"0",label:"\u6536\u85CF\u518C",iconIndex:0},{id:"spaces",label:"\u7A7A\u95F4",iconIndex:10},{id:"1",label:"\u5230\u671F\u63D0\u9192",iconIndex:1},{id:"2",label:"\u5907\u5FD8\u5F55",iconIndex:2}],ge=null,st="home",bn="\u5168\u90E8",hn="\u5168\u90E8\u72B6\u6001",ii="\u5168\u90E8\u8303\u56F4",un="\u5168\u90E8\u4F4D\u7F6E",vs=!1,Mi="recent",xs="grid",Si=0,zt="",ha="",El=!1,Pn=!1,Ym=!1,vt=new Set,id=null,Al=null,da=null;function Ht(i,e=null){if(clearTimeout(id),Al=e,ua.replaceChildren(),!i)return;let t=document.createElement("span");if(t.textContent=i,ua.append(t),e){let n=document.createElement("button");n.type="button",n.className="undoBtn",n.textContent="\u64A4\u9500",n.onclick=async()=>{let s=Al;Al=null,clearTimeout(id),ua.replaceChildren(),s&&await s()},ua.append(n)}id=setTimeout(()=>{Al=null,ua.replaceChildren()},e?6500:2800)}function _s(i){return ge.items.find(e=>e.id===Number(i))}function ad(){let i=ge.items.map(t=>t.loc.trim()).filter(Boolean),e=(ge.spaces||[]).map(t=>Mt(ge.spaces,t.id)).filter(Boolean);return[...new Set([...i,...e])].sort((t,n)=>t.localeCompare(n,"zh-CN"))}function si(i,e){yt.onclose=null,yt.classList.remove("viewer"),yt.innerHTML=`<div class="row between"><h2>${W(i)}</h2><button aria-label="\u5173\u95ED" id="close">${$t(7)}</button></div>${e}`,me("#close").onclick=()=>yt.close(),yt.showModal(),yt.scrollTop=0}yt.addEventListener("click",i=>{i.target===yt&&yt.close()});async function Ct(i,e="",t={}){let{added:n=!1,mediaChanges:s=null,spaceMediaChange:r=null,keepModal:o=!1,undoAction:a=null}=t;try{return ge=await Fd(i,{mediaChanges:s,spaceMediaChange:r}),!o&&yt.open&&yt.close(),Ln(),n&&Ob(),e&&Ht(e,a),eo(ge),ge}catch(l){return Ht("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u7A7A\u95F4\uFF1A"+(l?.message||"")),null}}function Ob(){let i=me(".card");i&&(i.getBoundingClientRect().top<0&&window.scrollTo(0,0),!od.matches&&(i.classList.add("arrive"),i.addEventListener("animationend",e=>{e.animationName==="arrive"&&i.classList.remove("arrive")})))}function Cl(i,e){if(!e)return!0;let t=ge.notes.filter(n=>n.link===i.id).map(n=>n.text).join(" ");return[i.name,i.loc,i.cat,i.memo||"",i.lentTo||"",t].join(" ").toLowerCase().includes(e)}function Km(i){let e=bn==="\u5168\u90E8"||i.cat===bn||bn==="\u7279\u522B\u6536\u85CF"&&i.fav,t=un==="\u5168\u90E8\u4F4D\u7F6E"||i.loc===un;if(!e||!t)return!1;if(hn!=="\u5168\u90E8\u72B6\u6001"){let n=Ji(i,ge.dueThreshold||30);if(hn==="expiring"||hn==="expired"){if(n.key!==hn)return!1}else if((i.status||"normal")!==hn)return!1}return ii==="shared"&&i.shared===!1||ii==="private"&&i.shared!==!1||ii.startsWith("owner:")&&(i.owner||"\u6211")!==ii.slice(6)?!1:Cl(i,zt.trim().toLowerCase())}function kb(i){let e=[...i];return Mi==="due"?e.sort((t,n)=>Vt(St(t,ge.dueThreshold).date)-Vt(St(n,ge.dueThreshold).date)):Mi==="name"?e.sort((t,n)=>t.name.localeCompare(n.name,"zh-CN")):Mi==="loc"?e.sort((t,n)=>t.loc.localeCompare(n.loc,"zh-CN")||t.name.localeCompare(n.name,"zh-CN")):Mi==="cat"&&e.sort((t,n)=>t.cat.localeCompare(n.cat,"zh-CN")||t.name.localeCompare(n.name,"zh-CN")),e}function Zm(){let i=ge?.theme||"auto",e=i==="auto"?Xm.matches?"dark":"light":i;document.documentElement.dataset.theme=e;let t=me("#themeBtn");t&&(t.textContent=e==="dark"?"\u2600\uFE0F":"\u{1F319}",t.title=e==="dark"?"\u5207\u6362\u6D45\u8272\u6A21\u5F0F":"\u5207\u6362\u6DF1\u8272\u6A21\u5F0F")}Xm.addEventListener("change",()=>Zm());function no(i){let e=vt.has(i.id),t=Pn&&st===0;return`<article class="card ${i.finish||"prism"} ${t&&e?"picked":""}" style="${Kh(i)}">
    <div class="face">
      <button class="open" data-show="${i.id}">
        <div class="serial"><b>\u2726</b> #${String(i.id).padStart(4,"0")}</div>
        ${Ml(i,{preferFull:!1,dueThreshold:ge.dueThreshold})}
        <div class="name">${W(i.name)}</div>
        <span class="loc">${$t(6)}${W(i.loc)}</span>
      </button>
      ${t?`<button class="pickBox ${e?"checked":""}" aria-label="\u9009\u62E9\u7269\u54C1" aria-pressed="${e}" data-pick="${i.id}">${e?"\u2713":""}</button>`:`<button class="fav ${i.fav?"liked":""}" aria-label="\u7279\u522B\u6536\u85CF" aria-pressed="${!!i.fav}" data-fav="${i.id}">${$t(5)}</button>`}
    </div>
  </article>`}function cd(){document.querySelectorAll(".card").forEach(i=>Zh(i,od))}function zb(){if(Ym)return"";let i=location.protocol==="file:",e=ge.items.some(t=>!t.demo);return i&&e?`<div class="migrationBanner">
      <span>\u5F53\u524D\u4EE5\u672C\u5730\u6587\u4EF6 (file://) \u6253\u5F00\u3002\u82E5\u6539\u7528\u300C\u542F\u52A8mythings.cmd\u300D(127.0.0.1)\uFF0C\u9700\u5148\u5BFC\u51FA\u8FC1\u79FB\u5305\u518D\u5BFC\u5165\u3002</span>
      <div class="row" style="margin:0">
        <button type="button" class="soft slim" id="quickExportMigrate">\u4E00\u952E\u5BFC\u51FA\u8FC1\u79FB\u5305</button>
        <button type="button" class="soft slim" id="dismissBanner">\u77E5\u9053\u4E86</button>
      </div>
    </div>`:!i&&!e&&ge.notes.length===0?`<div class="migrationBanner">
      <span>\u6B22\u8FCE\u4F7F\u7528\u672C\u5730\u670D\u52A1\u5165\u53E3\uFF01\u5982\u679C\u4F60\u4E4B\u524D\u76F4\u63A5\u6253\u5F00\u8FC7 index.html \u5E76\u5F55\u5165\u8FC7\u7269\u54C1\uFF0C\u53EF\u4ECE\u65E7\u9875\u9762\u5BFC\u51FA\u540E\u5728\u6B64\u5BFC\u5165\u3002</span>
      <div class="row" style="margin:0">
        <button type="button" class="soft slim" id="openSettingsFromBanner">\u524D\u5F80\u5BFC\u5165\u8FC1\u79FB\u5305</button>
        <button type="button" class="soft slim" id="dismissBanner">\u77E5\u9053\u4E86</button>
      </div>
    </div>`:""}function jm(i,e){i&&(i.onclick=()=>{if(da){da(),da=null,i.classList.remove("listening");return}if(!Id()){Ht("\u5F53\u524D\u6D4F\u89C8\u5668\u6682\u4E0D\u652F\u6301\u8BED\u97F3\u641C\u7D22\uFF0C\u5EFA\u8BAE\u4F7F\u7528 Edge / Chrome");return}i.classList.add("listening"),Ht("\u6B63\u5728\u8046\u542C\uFF0C\u8BF7\u8BF4\u51FA\u4F60\u60F3\u627E\u7684\u7269\u54C1\u6216\u95EE\u9898\u2026"),da=Pd({onInterim:t=>e(t,!1),onResult:t=>e(t,!0),onError:t=>Ht(t),onEnd:()=>{da=null,i.classList.remove("listening")}})})}function fa(i){let e=ge.notes.filter(p=>!p.done).sort((p,m)=>(p.when||"z").localeCompare(m.when||"z")),t=ge.items.filter(p=>p.status==="lent"||p.status==="lost"),n=i.length+e.length+t.length,s=zt.trim(),r=s.toLowerCase(),o=s?(()=>{let m=Ol(s)?kl(s,ge):null,b=m?m.items:ge.items.filter(x=>Cl(x,r)),w=m?m.notes:[];return`<div class="homeBlock">
          ${m?`<div class="nlAnswerCard">
                  <div class="nlHead">
                    <span>\u2728 \u667A\u80FD\u67E5\u7269\u56DE\u7B54</span>
                    <div class="row" style="margin:0">
                      ${b[0]?'<button type="button" class="primary slim" id="nlFindFirst">\u{1F9ED} \u7ACB\u5373\u5BFB\u627E</button>':""}
                      <button type="button" class="soft slim" id="clearHomeQuery">\u6E05\u9664</button>
                    </div>
                  </div>
                  <p class="nlText">${W(m.answer)}</p>
                </div>`:`<div class="row between">
                  <h3>\u{1F50D} \u641C\u7D22\u7ED3\u679C\uFF08${b.length}\uFF09</h3>
                  <div class="row" style="margin:0">
                    ${b[0]?'<button type="button" class="primary slim" id="nlFindFirst">\u{1F9ED} \u5BFB\u627E\u9996\u4E2A\u7ED3\u679C</button>':""}
                    <button type="button" class="soft slim" id="goGallerySearch">\u5728\u6536\u85CF\u518C\u4E2D\u7B5B\u9009 \u2192</button>
                  </div>
                </div>`}
          ${b.length?`<div class="grid">${b.map(no).join("")}</div>`:w.length||m?"":'<p class="hint">\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u7269\u54C1\uFF0C\u8BD5\u8BD5\u6362\u4E2A\u5173\u952E\u8BCD\u3002</p>'}
          ${w.length?`<div style="margin-top:12px">${w.map(x=>`<div class="entry compact">
                      <button data-note="${x.id}">
                        <span class="${x.done?"done":""}">\u25CB ${W(x.text)}<small>${x.when?W(x.when.replace("T"," ")):"\u65E0\u8BA1\u5212\u65F6\u95F4"}</small></span>
                      </button>
                      <button class="soft slim" data-toggle="${x.id}">${x.done?"\u64A4\u9500":"\u5B8C\u6210"}</button>
                    </div>`).join("")}</div>`:""}
        </div>`})():"",a=ge.items.slice(0,4),l=(ge.spaces||[]).filter(p=>!p.parentId).slice(0,6);me("section").innerHTML=`
    <div class="homeHero">
      <div class="homeHeroTop">
        <div>
          <h2>${wd()} \u{1F44B}</h2>
          <p class="heroSub">${n?`\u4ECA\u5929\u6709 <b>${n}</b> \u4EF6\u4E8B\u60C5\u9700\u8981\u5173\u6CE8`:"\u4E00\u5207\u4E95\u4E95\u6709\u6761\uFF0C\u4ECA\u5929\u6CA1\u6709\u7D27\u6025\u63D0\u9192"}</p>
        </div>
        <div class="search homeSearch">
          ${$t(4)}
          <input type="search" id="homeSearchInput" placeholder="\u641C\u7269\u54C1\uFF0C\u6216\u76F4\u63A5\u95EE\uFF1A\u8033\u673A\u5728\u54EA\uFF1F\u54EA\u4E9B\u5316\u5986\u54C1\u4E0B\u4E2A\u6708\u8FC7\u671F\uFF1F" value="${W(zt)}">
          <button type="button" class="voiceBtn" id="homeVoiceBtn" aria-label="\u8BED\u97F3\u641C\u7D22" title="\u8BED\u97F3\u641C\u7D22">\u{1F399}\uFE0F</button>
        </div>
      </div>
      ${s?"":`<div class="quickActionRow">
              <button type="button" class="primary slim" id="homeQuickAdd">\u26A1 5 \u79D2\u5FEB\u901F\u8BB0\u5F55</button>
              <button type="button" class="soft slim" id="homeBatchCapture">\u{1F4F7} \u8FDE\u7EED\u62CD\u7167\u6279\u91CF\u5165\u5E93</button>
            </div>
            <div class="nlPrompts">
              ${Rd.map(p=>`<button type="button" class="promptChip" data-nl-prompt="${W(p)}">${W(p)}</button>`).join("")}
            </div>`}
    </div>

    ${o}

    <div class="statGrid">
      <button type="button" class="statCard" data-page="0">
        <span class="statNum">${ge.items.length}</span>
        <span class="statLabel">\u5168\u90E8\u7269\u54C1</span>
      </button>
      <button type="button" class="statCard warn" data-page="1">
        <span class="statNum">${i.length}</span>
        <span class="statLabel">\u5373\u5C06\u8FC7\u671F</span>
      </button>
      <button type="button" class="statCard accent" data-page="2">
        <span class="statNum">${e.length}</span>
        <span class="statLabel">\u5F85\u529E\u4E8B\u9879</span>
      </button>
    </div>

    ${s?"":`<div class="homeBlock">
            <div class="row between">
              <h3>\u2726 \u6700\u8FD1\u6536\u85CF</h3>
              <button type="button" class="soft slim" data-page="0">\u67E5\u770B\u5168\u90E8\u6536\u85CF\u518C \u2192</button>
            </div>
            ${a.length?`<div class="grid">${a.map(no).join("")}</div>`:'<p class="hint">\u8FD8\u6CA1\u6709\u6536\u85CF\u7269\u54C1\uFF0C\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u6DFB\u52A0\u7269\u54C1\u300D\u5236\u4F5C\u7B2C\u4E00\u5F20\u95EA\u5361\u5427\u3002</p>'}
          </div>`}

    <div class="homeColumns">
      <div class="homeBlock">
        <div class="row between">
          <h3>\u23F3 \u5373\u5C06\u8FC7\u671F</h3>
          <button type="button" class="soft slim" data-page="1">\u5168\u90E8 (${i.length})</button>
        </div>
        ${i.length?i.slice(0,4).map(({item:p,exp:m})=>`<div class="entry compact">
                    <button data-show="${p.id}">
                      <img src="${ms(p)}">
                      <span>${W(p.name)}<small>${W(p.loc)} \xB7 ${m.source==="pao"?"\u5F00\u5C01\u5230\u671F ":""}${m.date}</small></span>
                    </button>
                    <span class="danger">${Zt(m.date)}</span>
                  </div>`).join(""):'<p class="hint">\u6682\u65E0\u4E34\u671F\u6216\u8FC7\u671F\u7269\u54C1</p>'}
      </div>

      <div class="homeBlock">
        <div class="row between">
          <h3>\u{1F4DD} \u5F85\u529E\u5907\u5FD8</h3>
          <button type="button" class="soft slim" data-page="2">\u5168\u90E8 (${e.length})</button>
        </div>
        ${e.length?e.slice(0,4).map(p=>{let m=ao(p.repeat);return`<div class="entry compact">
                    <button data-note="${p.id}">
                      <span>\u25CB ${W(p.text)}${m.key!=="none"?`<em class="repeatBadge">\u{1F501} ${m.label}</em>`:""}<small>${p.when?W(p.when.replace("T"," ")):"\u65E0\u8BA1\u5212\u65F6\u95F4"}</small></span>
                    </button>
                    <button class="soft slim" data-toggle="${p.id}">\u5B8C\u6210</button>
                  </div>`}).join(""):'<p class="hint">\u6CA1\u6709\u5F85\u529E\u5907\u5FD8\uFF0C\u751F\u6D3B\u8F7B\u677E\u81EA\u5728</p>'}
      </div>
    </div>

    ${t.length?`<div class="homeBlock">
            <h3>\u{1F4CC} \u72B6\u6001\u5173\u6CE8\uFF08\u501F\u51FA / \u627E\u4E0D\u5230\uFF09</h3>
            <div class="subSpaceChips">
              ${t.map(p=>`<button type="button" class="spaceChip" data-show="${p.id}">
                    <span>${p.status==="lent"?"\u{1F7E1}":"\u2753"}</span>
                    <b>${W(p.name)}</b>
                    <small>${p.status==="lent"?p.lentTo?`\u501F\u7ED9 ${W(p.lentTo)}`:"\u5DF2\u501F\u51FA":"\u627E\u4E0D\u5230"}</small>
                  </button>`).join("")}
            </div>
          </div>`:""}

    <div class="homeBlock">
      <div class="row between">
        <h3>\u{1F3E0} \u6211\u7684\u7A7A\u95F4</h3>
        <div class="row wrapRow" style="margin:0">
          <button type="button" class="primary slim" id="enterRoom3dHome">\u{1F9CA} 3D \u865A\u62DF\u623F\u95F4</button>
          <button type="button" class="soft slim" data-page="spaces">\u7A7A\u95F4\u7BA1\u7406 \u2192</button>
        </div>
      </div>
      <div class="subSpaceChips">
        ${l.map(p=>`<button type="button" class="spaceChip" data-jump-space="${W(p.id)}">
              <span>${W(p.icon)}</span>
              <b>${W(p.name)}</b>
            </button>`).join("")}
      </div>
    </div>`,cd();let c=me("#homeSearchInput");c.oninput=p=>{zt=p.target.value,fa(i);let m=me("#homeSearchInput");m&&(m.focus(),m.setSelectionRange(zt.length,zt.length))},jm(me("#homeVoiceBtn"),p=>{zt=p,fa(i)});let u=me("#clearHomeQuery");u&&(u.onclick=()=>{zt="",fa(i)});let h=me("#nlFindFirst");h&&(h.onclick=()=>{let p=Ol(s)?kl(s,ge):null,m=p?p.items[0]:ge.items.find(b=>Cl(b,r));m&&Jm(m)});let d=me("#homeQuickAdd");d&&(d.onclick=()=>$b());let f=me("#homeBatchCapture");f&&(f.onclick=()=>Wb()),document.querySelectorAll("[data-nl-prompt]").forEach(p=>{p.onclick=()=>{zt=p.dataset.nlPrompt,fa(i)}});let g=me("#goGallerySearch");g&&(g.onclick=()=>{st=0,Ln()}),document.querySelectorAll("[data-jump-space]").forEach(p=>{p.onclick=()=>{td("tree"),Gm(p.dataset.jumpSpace),st="spaces",Ln()}});let y=me("#enterRoom3dHome");y&&(y.onclick=()=>{td("room3d"),st="spaces",Ln()})}function Yt(){let i=ge.categories||Kt;bn!=="\u5168\u90E8"&&bn!=="\u7279\u522B\u6536\u85CF"&&!i.includes(bn)&&(bn="\u5168\u90E8");let e=ad();un!=="\u5168\u90E8\u4F4D\u7F6E"&&!e.includes(un)&&(un="\u5168\u90E8\u4F4D\u7F6E");let t=kb(ge.items.filter(Km)),n=vs?`<div class="locMenu" role="menu">
        <button type="button" class="${un==="\u5168\u90E8\u4F4D\u7F6E"?"on":""}" data-loc="\u5168\u90E8\u4F4D\u7F6E">\u5168\u90E8\u4F4D\u7F6E</button>
        ${e.map(h=>`<button type="button" class="${un===h?"on":""}" data-loc="${W(h)}">${W(h)}</button>`).join("")}
      </div>`:"",s=`
    <div class="filters">
      ${["\u5168\u90E8",...i,"\u7279\u522B\u6536\u85CF"].map(h=>`<button class="${bn===h?"on":""}" data-filter="${W(h)}">${h==="\u7279\u522B\u6536\u85CF"?$t(5):""}${W(h)}</button>`).join("")}
    </div>
    <div class="subbar">
      <div class="locWrap">
        <button type="button" class="soft slim ${un!=="\u5168\u90E8\u4F4D\u7F6E"?"on":""}" id="locFilterBtn" aria-expanded="${vs}">${$t(6)}<span>${W(un)}</span></button>
        ${n}
      </div>
      <select id="statusSelect" aria-label="\u6309\u72B6\u6001\u7B5B\u9009">
        <option value="\u5168\u90E8\u72B6\u6001" ${hn==="\u5168\u90E8\u72B6\u6001"?"selected":""}>\u5168\u90E8\u72B6\u6001</option>
        ${Ms.map(h=>`<option value="${h.key}" ${hn===h.key?"selected":""}>${h.badge} ${h.label}</option>`).join("")}
        <option value="expiring" ${hn==="expiring"?"selected":""}>\u{1F7E0} \u5373\u5C06\u8FC7\u671F</option>
        <option value="expired" ${hn==="expired"?"selected":""}>\u{1F534} \u5DF2\u8FC7\u671F</option>
      </select>
      <select id="scopeSelect" aria-label="\u6309\u6210\u5458\u6216\u5171\u4EAB\u8303\u56F4\u7B5B\u9009">
        <option value="\u5168\u90E8\u8303\u56F4" ${ii==="\u5168\u90E8\u8303\u56F4"?"selected":""}>\u5168\u90E8\u6210\u5458</option>
        <option value="shared" ${ii==="shared"?"selected":""}>\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u4EC5\u5BB6\u5EAD\u5171\u4EAB</option>
        <option value="private" ${ii==="private"?"selected":""}>\u{1F512} \u4EC5\u4E2A\u4EBA\u79C1\u5BC6</option>
        ${(ge.family?.members||["\u6211","\u5BB6\u4EBA"]).map(h=>`<option value="owner:${W(h)}" ${ii===`owner:${h}`?"selected":""}>\u6210\u5458\uFF1A${W(h)}</option>`).join("")}
      </select>
      <select id="sortSelect" aria-label="\u6392\u5E8F\u65B9\u5F0F">
        <option value="recent" ${Mi==="recent"?"selected":""}>\u9ED8\u8BA4\u6392\u5E8F</option>
        <option value="due" ${Mi==="due"?"selected":""}>\u5230\u671F\u65F6\u95F4\u4F18\u5148</option>
        <option value="name" ${Mi==="name"?"selected":""}>\u6309\u540D\u79F0\u6392\u5E8F</option>
        <option value="loc" ${Mi==="loc"?"selected":""}>\u6309\u4F4D\u7F6E\u5206\u7EC4</option>
        <option value="cat" ${Mi==="cat"?"selected":""}>\u6309\u5206\u7C7B\u6392\u5E8F</option>
      </select>
      <div class="viewSwitch" role="group" aria-label="\u5207\u6362\u6D4F\u89C8\u6A21\u5F0F">
        <button type="button" class="${xs==="grid"?"on":""}" data-view="grid">\u7F51\u683C</button>
        <button type="button" class="${xs==="deck"?"on":""}" data-view="deck">\u5361\u5806</button>
        <button type="button" class="${xs==="timeline"?"on":""}" data-view="timeline">\u65F6\u95F4\u8F74</button>
      </div>
      <button type="button" class="soft slim ${Pn?"on":""}" id="toggleBatch">${Pn?"\u5B8C\u6210\u6279\u91CF":"\u6279\u91CF\u7BA1\u7406"}</button>
    </div>
    ${Pn?`<div class="batchBar">
            <span>\u5DF2\u9009 ${vt.size} \u9879</span>
            <button type="button" class="soft slim" id="batchAll">${vt.size===t.length&&t.length?"\u53D6\u6D88\u5168\u9009":"\u5168\u9009\u5F53\u524D"}</button>
            <button type="button" class="soft slim" id="batchMove" ${vt.size?"":"disabled"}>\u6279\u91CF\u6539\u4F4D\u7F6E</button>
            <button type="button" class="soft slim" id="batchCat" ${vt.size?"":"disabled"}>\u6279\u91CF\u6539\u5206\u7C7B</button>
            <button type="button" class="soft slim danger" id="batchDel" ${vt.size?"":"disabled"}>\u6279\u91CF\u5220\u9664</button>
          </div>`:""}`,r=ge.album||{title:"\u6211\u7684\u6536\u85CF",subtitle:"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361",cover:"aurora"},o=Td(r.cover),a=wa(ge),l=`
    <div class="albumBanner" style="background:${o.grad}">
      <div>
        <div class="albumTitle">${W(r.title)}</div>
        <div class="albumSub">${W(r.subtitle)}</div>
      </div>
      <button type="button" class="albumPill" id="openAlbumSettings">\u{1F3C6} \u6210\u5C31 ${a.unlockedCount}/${a.totalCount} \xB7 \u81EA\u5B9A\u4E49\u5C01\u9762</button>
    </div>`,c="";if(!t.length)c='<p class="hint">\u8FD9\u91CC\u8FD8\u6CA1\u6709\u7269\u54C1\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u5206\u7C7B\u6216\u6DFB\u52A0\u4E00\u4EF6\u3002</p>';else if(xs==="deck")Si>=t.length&&(Si=0),Si<0&&(Si=t.length-1),c=`
      <div class="deckView">
        <div class="deckStage" id="deckStage">
          ${[0,1,2].map(d=>({item:t[(Si+d)%t.length],offset:d})).filter((d,f,g)=>g.findIndex(y=>y.item.id===d.item.id)===f).reverse().map(({item:d,offset:f})=>`<div class="deckSlot offset-${f}">${no(d)}</div>`).join("")}
        </div>
        <div class="deckControls">
          <button type="button" class="soft slim" id="deckPrev">\u2190 \u4E0A\u4E00\u5F20</button>
          <span class="deckCounter">${Si+1} / ${t.length}</span>
          <button type="button" class="soft slim" id="deckNext">\u4E0B\u4E00\u5F20 \u2192</button>
        </div>
      </div>`;else if(xs==="timeline"){let h=new Map;for(let f of t){let g=f.buy?f.buy.slice(0,7):"\u672A\u6807\u6CE8\u8D2D\u5165\u65E5\u671F";h.has(g)||h.set(g,[]),h.get(g).push(f)}c=`<div class="timelineList">
      ${[...h.keys()].sort((f,g)=>f==="\u672A\u6807\u6CE8\u8D2D\u5165\u65E5\u671F"?1:g==="\u672A\u6807\u6CE8\u8D2D\u5165\u65E5\u671F"?-1:g.localeCompare(f)).map(f=>`<div class="timelineGroup">
            <div class="timelineDate"><span>\u2726</span><b>${W(f)}</b><small>${h.get(f).length} \u4EF6</small></div>
            <div class="grid">${h.get(f).map(no).join("")}</div>
          </div>`).join("")}
    </div>`}else c='<div class="grid">'+t.map(no).join("")+"</div>";me("section").innerHTML=l+s+c;let u=me("#openAlbumSettings");if(u&&(u.onclick=()=>Il()),document.querySelectorAll(".viewSwitch [data-view]").forEach(h=>{h.onclick=()=>{xs=h.dataset.view,xs!=="grid"&&(Pn=!1,vt.clear()),Yt()}}),xs==="deck"&&t.length){let h=()=>{Si=(Si+1)%t.length,Yt()},d=()=>{Si=(Si-1+t.length)%t.length,Yt()};me("#deckNext").onclick=h,me("#deckPrev").onclick=d;let f=me("#deckStage"),g=null;f.onpointerdown=y=>{g=y.clientX},f.onpointerup=y=>{if(g===null)return;let p=y.clientX-g;g=null,p<-45?h():p>45&&d()}}me("#locFilterBtn").onclick=h=>{h.stopPropagation(),vs=!vs,Yt()},document.querySelectorAll(".locMenu [data-loc]").forEach(h=>{h.onclick=d=>{d.stopPropagation(),un=h.dataset.loc,vs=!1,Yt()}}),me("#statusSelect").onchange=h=>{hn=h.target.value,Yt()},me("#scopeSelect").onchange=h=>{ii=h.target.value,Yt()},me("#sortSelect").onchange=h=>{Mi=h.target.value,Yt()},me("#toggleBatch").onclick=()=>{Pn=!Pn,vt.clear(),Yt()},Pn&&(me("#batchAll").onclick=()=>{vt.size===t.length&&t.length?vt.clear():t.forEach(h=>vt.add(h.id)),Yt()},me("#batchMove").onclick=()=>Hb(),me("#batchCat").onclick=()=>Vb(),me("#batchDel").onclick=()=>ld(h=>vt.has(h.id),{skipConfirm:!1})),cd()}function Hb(){let i=ad(),e=new Set(vt);si(`\u6279\u91CF\u4FEE\u6539\u4F4D\u7F6E\uFF08${e.size} \u4EF6\uFF09`,`<form id="batchForm">
      <label>\u65B0\u7684\u5B58\u653E\u4F4D\u7F6E
        <input name="loc" list="batchLocList" required maxlength="100" placeholder="\u4F8B\u5982 \u4E66\u623F\u7B2C\u4E8C\u5C42\u62BD\u5C49">
        <datalist id="batchLocList">${i.map(t=>`<option value="${W(t)}">`).join("")}</datalist>
      </label>
      <button class="primary wide" type="submit">\u786E\u8BA4\u4FEE\u6539</button>
    </form>`),me("#batchForm").onsubmit=async t=>{t.preventDefault();let n=t.target.loc.value.trim();if(!n)return;let s=new Date().toISOString();Pn=!1,vt.clear(),await Ct(r=>({...r,items:r.items.map(o=>{if(!e.has(o.id))return o;let a=o.loc!==n?[...o.locHistory||[],{from:o.loc,to:n,at:s}].slice(-30):o.locHistory||[];return{...o,loc:n,locHistory:a}})}),`\u5DF2\u66F4\u65B0 ${e.size} \u4EF6\u7269\u54C1\u7684\u4F4D\u7F6E`)}}function Vb(){let i=new Set(vt);si(`\u6279\u91CF\u4FEE\u6539\u5206\u7C7B\uFF08${i.size} \u4EF6\uFF09`,`<form id="batchForm">
      <label>\u76EE\u6807\u5206\u7C7B
        <select name="cat">${ge.categories.map(e=>`<option>${W(e)}</option>`).join("")}</select>
      </label>
      <button class="primary wide" type="submit">\u786E\u8BA4\u4FEE\u6539</button>
    </form>`),me("#batchForm").onsubmit=async e=>{e.preventDefault();let t=e.target.cat.value;Pn=!1,vt.clear(),await Ct(n=>({...n,items:n.items.map(s=>i.has(s.id)?{...s,cat:t}:s)}),`\u5DF2\u5C06 ${i.size} \u4EF6\u7269\u54C1\u79FB\u81F3\u300C${t}\u300D`)}}function sd(){let i=ha.trim().toLowerCase(),e=[...ge.notes].filter(r=>{if(El&&r.done)return!1;if(!i)return!0;let o=_s(r.link);return[r.text,r.when||"",o?.name||"",o?.loc||""].join(" ").toLowerCase().includes(i)}).sort((r,o)=>Number(r.done)-Number(o.done)||(r.when||"z").localeCompare(o.when||"z")),t=`
    <div class="subbar notesBar">
      <div class="search slimSearch">${$t(4)}<input id="noteSearch" type="search" placeholder="\u641C\u7D22\u5907\u5FD8\u6216\u5173\u8054\u7269\u54C1" value="${W(ha)}"></div>
      <button type="button" class="soft slim ${El?"on":""}" id="toggleTodoOnly">\u4EC5\u770B\u5F85\u529E</button>
      <button type="button" class="soft slim" id="exportNotesIcs">\u5BFC\u51FA .ics</button>
    </div>`,n=e.map(r=>{let o=ao(r.repeat),a=r.visibility==="family"?'<em class="visBadge">\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5171\u4EAB</em>':r.visibility==="member"?`<em class="visBadge">\u{1F464} ${W(r.visibleTo||"\u6210\u5458")}</em>`:"";return`<div class="entry">
        <button data-note="${r.id}">
          <span class="${r.done?"done":""}">${W(r.text)}${o.key!=="none"?`<em class="repeatBadge">\u{1F501} ${o.label}</em>`:""}${a}<small>${r.when?W(r.when.replace("T"," ")):""}</small></span>
        </button>
        ${_s(r.link)?`<button data-show="${r.link}">${W(_s(r.link).name)}</button>`:""}
        <button class="soft" data-toggle="${r.id}">${r.done?"\u64A4\u9500":"\u5B8C\u6210"}</button>
      </div>`}).join("");me("section").innerHTML=t+(n||'<p class="hint">\u8FD8\u6CA1\u6709\u5339\u914D\u7684\u5907\u5FD8\uFF0C\u70B9\u51FB\u300C\u65B0\u5EFA\u5907\u5FD8\u300D\u8BB0\u5F55\u4E00\u4EF6\u4E8B</p>');let s=me("#noteSearch");s.oninput=r=>{ha=r.target.value,sd();let o=me("#noteSearch");o&&(o.focus(),o.setSelectionRange(ha.length,ha.length))},me("#toggleTodoOnly").onclick=()=>{El=!El,sd()},me("#exportNotesIcs").onclick=()=>{let r=Ia(ge);Ts(new Blob([r],{type:"text/calendar;charset=utf-8"}),`mythings-reminders-${ht()}.ics`),Ht("\u65E5\u5386\u6587\u4EF6\u5DF2\u5BFC\u51FA")}}function Gb(i){let e=i.filter(y=>y.diff<0),t=i.filter(y=>y.diff>=0&&y.diff<=7),n=i.filter(y=>y.diff>7),s=ge.items.filter(y=>y.status==="lent"&&y.returnBy).map(y=>({item:y,diff:Vt(y.returnBy)})).sort((y,p)=>y.diff-p.diff),r=(y,p,m)=>m.length?`<div class="reminderGroup ${p}">
          <h3>${y}\uFF08${m.length}\uFF09</h3>
          ${m.map(({item:b,exp:w})=>`<div class="entry">
                <button data-show="${b.id}">
                  <img src="${ms(b)}">
                  <span>${W(b.name)}<small>${W(b.loc)} \xB7 ${w.source==="pao"?`\u5F00\u5C01\u5230\u671F ${w.date} (${b.paoMonths}M)`:`\u5305\u88C5\u5230\u671F ${w.date}`}</small></span>
                </button>
                <span class="danger">${Zt(w.date)}</span>
                <button type="button" class="soft slim" data-mark-used="${b.id}" title="\u6807\u8BB0\u4E3A\u5DF2\u7528\u5B8C\u5E76\u79FB\u51FA\u8FC7\u671F\u63D0\u9192">\u5DF2\u7528\u5B8C</button>
              </div>`).join("")}
        </div>`:"",o=s.length?`<div class="reminderGroup lent">
        <h3>\u{1F7E1} \u501F\u51FA\u5F52\u8FD8\u8DDF\u8E2A\uFF08${s.length}\uFF09</h3>
        ${s.map(({item:y})=>`<div class="entry">
              <button data-show="${y.id}">
                <img src="${ms(y)}">
                <span>${W(y.name)}<small>\u501F\u7ED9 ${W(y.lentTo||"\u672A\u586B\u5199")} \xB7 \u9884\u8BA1 ${y.returnBy} \u5F52\u8FD8</small></span>
              </button>
              <span class="danger">${Zt(y.returnBy)}</span>
              <button type="button" class="soft slim" data-mark-returned="${y.id}">\u5DF2\u5F52\u8FD8</button>
            </div>`).join("")}
      </div>`:"",a=ho(ge),l=a.filter(y=>y.scheduleState==="scheduled"),c=a.filter(y=>y.scheduleState==="deferred"),h=`
    <details class="reminderCenter">
      <summary>
        <span>\u{1F514} \u63D0\u9192\u7BA1\u7406\u4E2D\u5FC3 \xB7 \u5DF2\u6392\u7A0B <b>${l.length}</b> \u6761${c.length?`\uFF08\u53E6\u6709 ${c.length} \u6761\u987A\u5EF6\uFF09`:""}</span>
      </summary>
      <div class="reminderCenterBody">
        <div class="row wrapRow" style="margin:0 0 10px">
          <button type="button" class="soft slim" id="resyncNotifyBtn">\u91CD\u65B0\u540C\u6B65\u63D0\u9192\u961F\u5217</button>
          <button type="button" class="soft slim" id="centerTestNotify">\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5</button>
          <button type="button" class="soft slim" id="openNotifySettings">\u901A\u77E5\u8BBE\u7F6E</button>
        </div>
        ${a.length?a.slice(0,12).map(y=>{let p=y.scheduleState==="scheduled"?"\u2713 \u5DF2\u6392\u7A0B":y.scheduleState==="deferred"?"\u23F3 \u987A\u5EF6":"\u5DF2\u8FC7\u70B9";return`<div class="field" style="padding:7px 0"><span>${W(y.title)} \xB7 ${W(y.body.split(`
`)[0].slice(0,32))} <small>[${p}]</small></span><b>${W(y.at.replace("T"," "))}</b></div>`}).join(""):'<p class="hint">\u5F53\u524D\u6CA1\u6709\u5F85\u89E6\u53D1\u7684\u63D0\u9192\u8BA1\u5212</p>'}
      </div>
    </details>`+r("\u{1F534} \u5DF2\u8FC7\u671F","expired",e)+r("\u{1F7E0} 7 \u5929\u5185\u7D27\u6025\u5904\u7406","urgent",t)+r("\u{1F7E1} \u5373\u5C06\u5230\u671F","upcoming",n)+o;me("section").innerHTML=h||'<p class="hint">\u6682\u65E0\u4E34\u671F\u3001\u8FC7\u671F\u6216\u5F85\u5F52\u8FD8\u7269\u54C1</p>';let d=me("#resyncNotifyBtn");d&&(d.onclick=async()=>{let y=await eo(ge);Ht(`\u63D0\u9192\u961F\u5217\u5DF2\u5237\u65B0\uFF08\u5DF2\u6392\u7A0B ${y?.scheduled??l.length} \u6761\uFF09`)});let f=me("#centerTestNotify");f&&(f.onclick=()=>{wl()?Ht("\u5DF2\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5"):Ht("\u8BF7\u5728\u300C\u6570\u636E\u4E0E\u8BBE\u7F6E\u300D\u4E2D\u5148\u5F00\u542F\u901A\u77E5\u6743\u9650\uFF08\u9700 127.0.0.1 \u6216\u539F\u751F App\uFF09")});let g=me("#openNotifySettings");g&&(g.onclick=()=>Il())}function Ln(){st!=="spaces"&&nd(),Zm();let{items:i,notes:e}=ge,t=ge.dueThreshold||30,n=i.map(c=>{let u=c.status||"normal";if(u==="used"||u==="archived")return null;let h=St(c,t);if(!h.date)return null;let d=Vt(h.date);return d>h.threshold?null:{item:c,exp:h,diff:d}}).filter(Boolean).sort((c,u)=>c.diff-u.diff);me("nav").innerHTML=Fb.map(c=>{let u=String(st)===c.id,h=c.id==="1"&&n.length?`<small>${n.length}</small>`:"";return`<button class="${u?"on":""}" data-page="${c.id}">${$t(c.iconIndex)}<span>${c.label}</span>${h}</button>`}).join("");let s=st===2?"\u65B0\u5EFA\u5907\u5FD8":st==="spaces"?"\u65B0\u5EFA\u7A7A\u95F4":"\u6DFB\u52A0\u7269\u54C1";me("#add").innerHTML=$t(3)+s;let r=st==="home"?"":st===0?`<h1>\u6211\u7684\u6536\u85CF<small>${i.length} \u4EF6\u7269\u54C1</small></h1>`:st==="spaces"?`<h1>\u7A7A\u95F4\u7BA1\u7406<small>${(ge.spaces||[]).length} \u4E2A\u7A7A\u95F4</small></h1>`:st===1?`<h1>\u5230\u671F\u63D0\u9192<small>${t} \u5929\u5185\u53CA\u5DF2\u8FC7\u671F</small></h1>`:`<h1>\u5907\u5FD8\u5F55<small>${e.filter(c=>!c.done).length} \u9879\u5F85\u529E</small></h1>`;qm.innerHTML=`
    ${zb()}
    ${r?`<div class="title">
            ${r}
            ${st===0?`<div class="search">${$t(4)}<input type="search" placeholder="\u641C\u7D22\u7269\u54C1\u3001\u4F4D\u7F6E\u3001\u5206\u7C7B\u6216\u5907\u6CE8" value="${W(zt)}"><button type="button" class="voiceBtn" id="galleryVoiceBtn" aria-label="\u8BED\u97F3\u641C\u7D22" title="\u8BED\u97F3\u641C\u7D22">\u{1F399}\uFE0F</button></div>`:""}
          </div>`:""}
    ${st===1||st===2?'<p class="hint">\u63D0\u9192\u4EC5\u5728\u5E94\u7528\u5185\u663E\u793A\uFF0C\u53EF\u5728\u300C\u6570\u636E\u4E0E\u8BBE\u7F6E\u300D\u4E2D\u5BFC\u51FA .ics \u65E5\u5386</p>':""}
    <section></section>
    <footer>
      <span>\u672C\u5730\u79BB\u7EBF\u5B58\u50A8</span>
      <button type="button" id="openSettings">${$t(8)}\u6570\u636E\u4E0E\u8BBE\u7F6E</button>
      ${i.some(c=>c.demo)?'<button type="button" id="clear">\u6E05\u9664\u793A\u4F8B\u7269\u54C1</button>':""}
    </footer>`;let o=me("#dismissBanner");o&&(o.onclick=()=>{Ym=!0,Ln()});let a=me("#quickExportMigrate");a&&(a.onclick=async()=>{let c=await sr(ge,{includeMeshes:!1});Ts(new Blob([JSON.stringify(c)],{type:"application/json"}),Pa()),Ht("\u8FC1\u79FB\u5907\u4EFD\u5305\u5DF2\u5BFC\u51FA\uFF0C\u53EF\u5728 127.0.0.1 \u9875\u9762\u5BFC\u5165")});let l=me("#openSettingsFromBanner");l&&(l.onclick=()=>Il()),st==="home"?fa(n):st===0?(me(".search input").oninput=c=>{zt=c.target.value,Yt()},jm(me("#galleryVoiceBtn"),c=>{zt=c;let u=me(".search input");u&&(u.value=c),Yt()}),Yt()):st==="spaces"?Zi(me("section"),{modal:yt,getState:()=>ge,openModal:si,cardHtml:no,bindAllCards:cd,toast:Ht,onMutate:Ct,onOpenItem:c=>Rl(_s(c)),onAddItemInSpace:(c,u)=>pa({spaceId:c,loc:u})}):st===1?Gb(n):sd()}async function ld(i,{skipConfirm:e=!1}={}){let t=ge.items.filter(i);if(!t.length||!e&&!confirm(`\u786E\u8BA4\u5220\u9664\u8FD9 ${t.length} \u4EF6\u7269\u54C1\uFF1F\u5173\u8054\u5907\u5FD8\u4F1A\u4FDD\u7559\uFF0C\u5220\u9664\u540E\u53EF\u7ACB\u5373\u64A4\u9500\u3002`))return;let n=new Map;for(let o of t)n.set(o.id,await Od(o.id));let s=new Set(t.map(o=>o.id)),r=new Map;for(let o of ge.notes)s.has(o.link)&&r.set(o.id,o.link);Pn=!1,vt.clear(),await Ct(o=>({...o,items:o.items.filter(a=>!s.has(a.id)),notes:o.notes.map(a=>s.has(a.link)?{...a,link:0}:a)}),`\u5DF2\u5220\u9664 ${t.length} \u4EF6\u7269\u54C1`,{undoAction:async()=>{ge=await kd(t,r,n),Ln(),Ht("\u5DF2\u6062\u590D\u5220\u9664\u7684\u7269\u54C1")}})}function $b(){rf({modal:yt,getState:()=>ge,openModal:si,toast:Ht,onCommitMutate:async(i,e,t)=>(st=0,bn="\u5168\u90E8",hn="\u5168\u90E8\u72B6\u6001",ii="\u5168\u90E8\u8303\u56F4",un="\u5168\u90E8\u4F4D\u7F6E",zt="",Ct(i,e,t)),onSwitchFullEdit:i=>pa(i)})}function Wb(){of({modal:yt,getState:()=>ge,openModal:si,toast:Ht,onStateUpdated:(i,e)=>{ge=i,st=0,bn="\u5168\u90E8",hn="\u5168\u90E8\u72B6\u6001",ii="\u5168\u90E8\u8303\u56F4",un="\u5168\u90E8\u4F4D\u7F6E",zt="",Ln(),Ht(e)}})}function Jm(i){i&&Nm(i,{modal:yt,getState:()=>ge,openModal:si,toast:Ht,onCommitMutate:Ct,onOpenDetail:e=>Rl(_s(e.id)||e)})}function Rl(i){i&&Dm(i,{modal:yt,state:ge,motion:od,openModal:si,toast:Ht,onEdit:e=>pa(e),onFind:e=>Jm(e),onBind:e=>rd({link:e.id}),onRemove:e=>ld(t=>t.id===e.id,{skipConfirm:!0}),onMarkOpened:async e=>{let t=ht(),n=e.paoMonths>0?e.paoMonths:e.cat==="\u7F8E\u5986"?12:6,r=(await Ct(o=>({...o,items:o.items.map(a=>a.id===e.id?{...a,opened:!0,openedAt:t,paoMonths:n}:a)}),`\u5DF2\u6807\u8BB0\u4ECA\u65E5\u5F00\u5C01\uFF08\u5F00\u5C01\u671F ${n} \u4E2A\u6708\uFF09`))?.items?.find(o=>o.id===e.id);r&&Rl(r)}})}async function pa(i={}){let e=i.k??0,t=i.id&&i.hasPhoto?await li("photo",i.id):"",n=i.id&&i.hasCut?await li("cut",i.id):"",s=i.id&&i.hasExtra?await li("extra",i.id):"",r=null,o=null,a=null,l=null,c=!1,u=!1,h=!1,d=!!(n&&i.useCut),f=null,g=0,y=!1,p=ge.categories||Kt,m=i.cat&&p.includes(i.cat)?i.cat:p[0],b=ad(),w=ge.spaces||[],x=i.status||"normal",v=Bb.matches;si(i.id?"\u7F16\u8F91\u7269\u54C1":"\u6DFB\u52A0\u7269\u54C1",`<form>
      <div class="icons">
        ${Nl.map((k,te)=>`<button type="button" title="${k}"><img src="${te}.png" alt="${k}"></button>`).join("")}
      </div>
      <input type="file" accept="image/*" hidden>
      <div class="row capture">
        ${v?'<button type="button" class="primary" id="snap">\u62CD\u7167\u8BC6\u522B</button>':""}
        <button type="button" class="${v?"soft":"primary"}" id="pick">\u9009\u62E9\u7167\u7247</button>
      </div>
      <p class="scanHelp">\u62CD\u6E05\u7269\u54C1\u3001\u4F4D\u7F6E\u6807\u7B7E\u6216\u5305\u88C5\u65E5\u671F\uFF0C\u81EA\u52A8\u586B\u5199\u53EF\u8BC6\u522B\u7684\u4FE1\u606F\u3002</p>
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
      <fieldset>
        <legend>\u5361\u9762\u6750\u8D28</legend>
        <div class="materials">
          ${tr.map((k,te)=>`<label class="${k}"><input type="radio" name="finish" value="${k}" ${(i.finish||"prism")===k?"checked":""}><span>${nr[te]}</span></label>`).join("")}
        </div>
      </fieldset>
      <label>\u7269\u54C1\u540D\u79F0<input name="item" required maxlength="60" placeholder="\u4F8B\u5982 \u65C5\u884C\u76F8\u673A" value="${W(i.name)}"></label>
      <label>\u5173\u8054\u7A7A\u95F4\uFF08\u9009\u586B\uFF09
        <select name="spaceId">
          <option value="">\u4E0D\u7ED1\u5B9A\u7A7A\u95F4\u6811</option>
          ${w.map(k=>`<option value="${W(k.id)}" ${i.spaceId===k.id?"selected":""}>${W(k.icon)} ${W(Mt(w,k.id))}</option>`).join("")}
        </select>
      </label>
      <label>\u5B58\u653E\u4F4D\u7F6E
        <input name="loc" list="locSuggestions" required maxlength="100" placeholder="\u4F8B\u5982 \u4E66\u623F\u7B2C\u4E8C\u5C42\u62BD\u5C49" value="${W(i.loc)}">
        <datalist id="locSuggestions">${b.map(k=>`<option value="${W(k)}">`).join("")}</datalist>
      </label>
      <div class="row">
        <label>\u5206\u7C7B
          <select name="cat">${p.map(k=>`<option ${m===k?"selected":""}>${W(k)}</option>`).join("")}</select>
        </label>
        <label>\u7269\u54C1\u72B6\u6001
          <select name="status">
            ${Ms.map(k=>`<option value="${k.key}" ${x===k.key?"selected":""}>${k.badge} ${k.label}</option>`).join("")}
          </select>
        </label>
      </div>
      <div id="lentFields" class="row" ${x==="lent"?"":"hidden"}>
        <label>\u501F\u7ED9\u8C01<input name="lentTo" maxlength="40" placeholder="\u4F8B\u5982 \u5C0F\u660E" value="${W(i.lentTo||"")}"></label>
        <label>\u9884\u8BA1\u5F52\u8FD8<input type="date" name="returnBy" value="${i.returnBy||""}"></label>
      </div>
      <details id="dates">
        <summary></summary>
        <div class="row">
          <label>\u8D2D\u4E70\u65E5\u671F<input type="date" name="buy" value="${i.buy||""}"></label>
          <label>\u5305\u88C5\u5230\u671F\u65E5\u671F<input type="date" name="end" value="${i.end||""}"></label>
        </div>
        <label class="inlineCheck">
          <input type="checkbox" name="opened" ${i.opened?"checked":""}>
          \u5DF2\u5F00\u5C01\uFF08\u5316\u5986\u54C1 / \u836F\u54C1 / \u98DF\u54C1\u5F00\u5C01\u540E\u671F\u9650\u7BA1\u7406 PAO\uFF09
        </label>
        <div id="paoFields" class="row" ${i.opened||i.paoMonths?"":"hidden"}>
          <label>\u5F00\u5C01\u65E5\u671F<input type="date" name="openedAt" value="${i.openedAt||""}"></label>
          <label>\u5F00\u5C01\u540E\u4F7F\u7528\u671F\u9650
            <select name="paoMonths">
              ${Sd.map(k=>`<option value="${k.value}" ${Number(i.paoMonths||0)===k.value?"selected":""}>${k.label}</option>`).join("")}
            </select>
          </label>
        </div>
        <label>\u5355\u54C1\u63D0\u524D\u63D0\u9192\u5929\u6570\uFF08\u7559\u7A7A\u5219\u8DDF\u968F\u5168\u5C40 ${ge.dueThreshold||30} \u5929\uFF09
          <input type="number" name="remindDays" min="1" max="365" placeholder="\u4F8B\u5982 \u98DF\u54C1\u586B 7\u3001\u836F\u54C1\u586B 60" value="${i.remindDays||""}">
        </label>
        <p id="paoPreview" class="scanHelp" style="margin-top:6px"></p>
      </details>
      <details id="moreFields" ${i.qty>1||i.price||i.memo||i.hasExtra||i.shared===!1?"open":""}>
        <summary>\u66F4\u591A\u4FE1\u606F\uFF08\u6570\u91CF\u3001\u4EF7\u683C\u3001\u5F52\u5C5E\u6210\u5458\u3001\u5907\u6CE8\u3001\u9644\u56FE\uFF09</summary>
        <div class="row">
          <label>\u6570\u91CF<input type="number" name="qty" min="1" max="9999" value="${i.qty||1}"></label>
          <label>\u4EF7\u683C\uFF08\u5143\uFF09<input type="number" name="price" min="0" step="0.01" placeholder="\u9009\u586B" value="${W(i.price??"")}"></label>
        </div>
        <div class="row">
          <label>\u5F52\u5C5E\u6210\u5458
            <select name="owner">
              ${(ge.family?.members||["\u6211","\u5BB6\u4EBA"]).map(k=>`<option value="${W(k)}" ${(i.owner||ge.family?.activeMember||"\u6211")===k?"selected":""}>${W(k)}</option>`).join("")}
            </select>
          </label>
          <label>\u5171\u4EAB\u8303\u56F4
            <select name="shared">
              <option value="1" ${i.shared!==!1?"selected":""}>\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5BB6\u5EAD\u5171\u4EAB</option>
              <option value="0" ${i.shared===!1?"selected":""}>\u{1F512} \u4EC5\u4E2A\u4EBA\u79C1\u5BC6</option>
            </select>
          </label>
        </div>
        <label>\u5907\u6CE8<textarea name="memo" rows="2" maxlength="300" placeholder="\u578B\u53F7\u3001\u5E8F\u5217\u53F7\u3001\u4F7F\u7528\u8BF4\u660E\u7B49">${W(i.memo||"")}</textarea></label>
        <div class="row extraRow">
          <button type="button" class="soft slim" id="pickExtra">${s?"\u66F4\u6362\u9644\u56FE/\u51ED\u8BC1":"\u6DFB\u52A0\u9644\u56FE/\u51ED\u8BC1"}</button>
          <button type="button" class="soft slim danger" id="clearExtra" ${s?"":"hidden"}>\u79FB\u9664\u9644\u56FE</button>
          <img id="extraThumb" class="extraThumb" alt="" ${s?`src="${s}"`:"hidden"}>
        </div>
      </details>
      <p id="formError" class="formError" hidden></p>
      <button class="primary wide" type="submit">\u4FDD\u5B58\u5361\u7247</button>
    </form>`);let S=me("form"),C=me("[type=file]"),L=[...document.querySelectorAll(".icons button")],_=new Set(i.id?["item","loc","cat","buy","end"]:i.loc?["loc"]:[]),T=new Set,D=me("#pick"),F=me("#photoTools"),E=me("#status"),P=me("#choices"),N=me("#preview"),U=S.querySelector("[type=submit]"),$=me("#dates"),z=me("#formError"),J=me("#lentFields"),se=[],ee=k=>{let te=URL.createObjectURL(k);return se.push(te),te};function he(k){z.textContent=k,z.hidden=!k}function Se(){$.querySelector("summary").textContent=S.buy.value||S.end.value||S.opened.checked?"\u8D2D\u4E70\u3001\u5230\u671F\u4E0E\u5F00\u5C01\u671F\u9650\uFF08\u9009\u586B\uFF09":"\u6DFB\u52A0\u8D2D\u4E70\u3001\u5230\u671F\u6216\u5F00\u5C01\u671F\u9650\uFF08\u9009\u586B\uFF09";let k=me("#paoPreview");if(k){let te=St({end:S.end.value,opened:S.opened.checked,openedAt:S.openedAt.value,paoMonths:Number(S.paoMonths.value)||0,remindDays:Number(S.remindDays.value)||0},ge.dueThreshold||30);te.date?k.textContent=`\u751F\u6548\u5230\u671F\u65E5\uFF1A${te.date}\uFF08${te.source==="pao"?"\u6309\u5F00\u5C01\u671F\u9650\u8F83\u65E9":"\u6309\u5305\u88C5\u5230\u671F"}\uFF09\xB7 \u63D0\u9192\u65E5\uFF1A${te.remindDate}`:k.textContent=""}}S.opened.onchange=()=>{let k=me("#paoFields");k.hidden=!S.opened.checked&&!Number(S.paoMonths.value),S.opened.checked&&!S.openedAt.value&&(S.openedAt.value=ht()),S.opened.checked&&!Number(S.paoMonths.value)&&(S.paoMonths.value="12"),Se()},S.openedAt.oninput=S.paoMonths.onchange=S.remindDays.oninput=Se,S.spaceId.onchange=()=>{if(S.spaceId.value){let k=Mt(w,S.spaceId.value);k&&(S.loc.value=k,_.add("loc"),T.delete("loc"),S.loc.classList.remove("autofilled"))}},S.status.onchange=()=>{J.hidden=S.status.value!=="lent"};for(let k of["item","loc","cat","buy","end"]){let te=S.elements.namedItem(k);te.oninput=te.onchange=()=>{_.add(k),T.delete(k),te.classList.remove("autofilled"),he(""),Se()}}function De(k,te){if(!te||_.has(k))return;let I=S.elements.namedItem(k);k==="cat"&&!p.includes(te)||(I.value=te,T.add(k),I.classList.add("autofilled"),(k==="buy"||k==="end")&&($.open=!0,Se()))}function Be(){for(let k of T){let te=S.elements.namedItem(k);te.value=k==="cat"?p.includes("\u5176\u4ED6")?"\u5176\u4ED6":p[0]:"",te.classList.remove("autofilled")}T.clear(),Se()}$.open=!!(i.buy||i.end||i.opened||i.paoMonths||i.remindDays),Se();function Z(){if(L.forEach((k,te)=>k.classList.toggle("selected",te===e&&!t)),F.hidden=!t,D.innerHTML=t?`<img width="32" height="32" style="object-fit:cover;border-radius:6px" src="${t}"> \u66F4\u6362\u7167\u7247`:"\u9009\u62E9\u7167\u7247",!!t){N.className=S.querySelector("[name=finish]:checked").value,N.querySelector("img").src=d&&n?n:t;for(let[k,te]of[...F.querySelectorAll("[data-version]")].entries())te.disabled=!!k&&!n,te.setAttribute("aria-pressed",String(!!k===d))}}S.querySelectorAll("[name=finish]").forEach(k=>k.onchange=Z),F.querySelectorAll("[data-version]").forEach((k,te)=>{k.onclick=()=>{d=!!te,Z()}});function j(){g++,y=!1,f?.abort(),U.disabled=!1,P.replaceChildren(),E.textContent=""}yt.onclose=()=>{j();for(let k of se)URL.revokeObjectURL(k);se.length=0};function re(k){S.item.value=k.name,S.item.oninput(),_.has("cat")||De("cat",k.category)}async function Ee(k){let te=g;y=!0,f=new AbortController;let I=f.signal,ze=ge.aiConfig?.mode==="cloud"&&!!ge.aiConfig?.apiKey;E.textContent=ze?"\u6B63\u5728\u672C\u5730\u62A0\u56FE\u5E76\u8C03\u7528\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\u2026\uFF08\u53EF\u5148\u76F4\u63A5\u4FDD\u5B58\uFF09":"\u6B63\u5728\u672C\u673A\u8BC6\u522B\u7269\u54C1\u3001\u4F4D\u7F6E\u548C\u6807\u7B7E\u2026\uFF08\u53EF\u5148\u76F4\u63A5\u4FDD\u5B58\uFF09";let Re=Js(k,I),Ue=Qs(k,Y=>{te===g&&(Y?(o=Ut(Y),n=o?ee(o):"",u=!0,d=!!n):(o=null,n="",u=!0,d=!1),Z())},I),Me=ze?Ta(k,ge.aiConfig,p,I):Promise.resolve(null),[tt,q,de]=await Promise.allSettled([Ue,Re,Me]);if(te!==g||I.aborted)return;y=!1;let Ge=tt.status==="fulfilled"?tt.value?.items||[]:[],Je=Ge[0],R=q.status==="fulfilled"?q.value||{}:{},M=de.status==="fulfilled"&&de.value?de.value:{};Be(),De("item",M.item||R.item||Je?.name),De("cat",M.cat||R.cat||Je?.category),De("loc",M.loc||R.loc||(tt.status==="fulfilled"?tt.value?.location:"")),De("buy",M.buy||R.buy),De("end",M.end||R.end),M.paoMonths&&!S.paoMonths.value&&(S.paoMonths.value=String(M.paoMonths),$.open=!0,me("#paoFields").hidden=!1,Se()),M.memo&&!S.memo.value&&(S.memo.value=M.memo);let H=[];ze&&de.status==="fulfilled"&&Object.keys(M).length?H.push("\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\u5B8C\u6210"):ze&&de.status==="rejected"&&H.push("\u4E91\u7AEF\u6682\u4E0D\u53EF\u7528\uFF0C\u5DF2\u56DE\u9000\u672C\u5730\u8BC6\u522B"),T.size&&H.push(`\u5DF2\u81EA\u52A8\u586B\u5199 ${T.size} \u9879\uFF0C\u8BF7\u6838\u5BF9`),S.item.value||H.push("\u8BF7\u624B\u52A8\u586B\u5199\u540D\u79F0"),S.loc.value||H.push("\u8BF7\u624B\u52A8\u586B\u5199\u5B58\u653E\u4F4D\u7F6E"),H.length||H.push("\u5DF2\u4FDD\u7559\u624B\u52A8\u586B\u5199\u7684\u5185\u5BB9"),(tt.status==="rejected"||q.status==="rejected")&&H.push("\u90E8\u5206\u8BC6\u522B\u4E0D\u53EF\u7528"),E.textContent=H.join(" \xB7 "),P.replaceChildren();for(let Y of Ge){if(S.item.value===Y.name)continue;let ne=document.createElement("button");ne.type="button",ne.textContent=Y.name,ne.onclick=()=>re(Y),P.append(ne)}}L.forEach((k,te)=>{k.onclick=()=>{if(j(),t="",n="",r=null,o=null,a=null,c=!0,u=!0,d=!1,e=te,C.value="",Be(),!_.has("cat")){let I=Kt[Ul[te]];p.includes(I)&&(S.cat.value=I)}Z()}}),Z(),D.onclick=()=>{C.removeAttribute("capture"),C.click()};let be=me("#snap");be&&(be.onclick=()=>{C.setAttribute("capture","environment"),C.click()}),me("#retry").onclick=async()=>{if(!t)return;j();let k=g,te=new Image;te.src=t,await te.decode(),g===k&&Ee(te)},me("#pickExtra").onclick=()=>{let k=document.createElement("input");k.type="file",k.accept="image/*",k.onchange=async()=>{if(k.files?.length)try{let te=await createImageBitmap(k.files[0]),I=document.createElement("canvas"),ze=Math.min(1,1400/Math.max(te.width,te.height));I.width=Math.max(1,Math.round(te.width*ze)),I.height=Math.max(1,Math.round(te.height*ze)),I.getContext("2d").drawImage(te,0,0,I.width,I.height),te.close(),l=await Vn(I,"image/webp",.88),s=ee(l),h=!0;let Re=me("#extraThumb");Re.src=s,Re.hidden=!1,me("#clearExtra").hidden=!1,me("#pickExtra").textContent="\u66F4\u6362\u9644\u56FE/\u51ED\u8BC1"}catch{he("\u65E0\u6CD5\u8BFB\u53D6\u9644\u56FE\uFF0C\u8BF7\u6362\u7528 JPG \u6216 PNG\u3002")}},k.click()},me("#clearExtra").onclick=()=>{l=null,s="",h=!0,me("#extraThumb").hidden=!0,me("#clearExtra").hidden=!0,me("#pickExtra").textContent="\u6DFB\u52A0\u9644\u56FE/\u51ED\u8BC1"},C.onchange=async()=>{if(!C.files.length)return;j();let k=g;U.disabled=!0,he("");try{let te=await createImageBitmap(C.files[0]);if(k!==g){te.close();return}let I=document.createElement("canvas"),ze=Math.min(1,1400/Math.max(te.width,te.height));if(I.width=Math.max(1,Math.round(te.width*ze)),I.height=Math.max(1,Math.round(te.height*ze)),I.getContext("2d").drawImage(te,0,0,I.width,I.height),te.close(),r=await Vn(I,"image/webp",.9),a=await pn(I,420,.85),k!==g)return;t=ee(r),n="",o=null,c=!0,u=!0,d=!1,Be(),!_.has("cat")&&p.includes("\u5176\u4ED6")&&(S.cat.value="\u5176\u4ED6"),Z(),Ee(I)}catch{he("\u65E0\u6CD5\u8BFB\u53D6\u7167\u7247\uFF0C\u8BF7\u6362\u7528 JPG\u3001PNG \u6216 WebP \u683C\u5F0F\u3002")}finally{k===g&&(U.disabled=!1),C.value=""}},S.onsubmit=async k=>{k.preventDefault(),he("");let te=Object.fromEntries(new FormData(S)),I=String(te.item||"").trim(),ze=String(te.loc||"").trim();if(!I||!ze){he("\u8BF7\u8F93\u5165\u7269\u54C1\u540D\u79F0\u548C\u5B58\u653E\u4F4D\u7F6E");return}if(te.buy&&te.end&&te.buy>te.end){$.open=!0,he("\u5230\u671F\u65E5\u671F\u4E0D\u80FD\u65E9\u4E8E\u8D2D\u4E70\u65E5\u671F");return}if(!i.id){let Y=await lo(ge.rev);Y&&(ge=Y)}let Re=i.id||ge.next,Ue=!!t,Me=!!n,tt=!!s,q=c||u?(i.photoRev||0)+1:i.photoRev||0,de=te.status||"normal",Ge=Array.isArray(i.locHistory)?i.locHistory:[],Je=i.id&&i.loc&&i.loc!==ze?[...Ge,{from:i.loc,to:ze,at:new Date().toISOString()}].slice(-30):Ge,R={id:Re,uid:i.uid||`item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,updatedAt:new Date().toISOString(),owner:String(te.owner||ge.family?.activeMember||"\u6211"),shared:te.shared!=="0",k:e,name:I,loc:ze,spaceId:String(te.spaceId||""),status:de,lentTo:de==="lent"?String(te.lentTo||"").trim():"",returnBy:de==="lent"?String(te.returnBy||""):"",locHistory:Je,finish:te.finish||"prism",cat:te.cat,buy:te.buy||"",end:te.end||"",opened:S.opened.checked,openedAt:S.opened.checked?te.openedAt||ht():te.openedAt||"",paoMonths:Math.max(0,Math.round(Number(te.paoMonths)||0)),remindDays:Math.max(0,Math.round(Number(te.remindDays)||0)),qty:Math.max(1,Math.round(Number(te.qty)||1)),price:te.price!==""?String(te.price).trim():"",memo:String(te.memo||"").trim(),fav:!!i.fav,hasPhoto:Ue,hasCut:Me,hasExtra:tt,useCut:Me&&d,photoRev:q,demo:!1},M={id:Re};c&&(M.photo=Ue?r:null,M.thumb=Ue?a:null),u&&(M.cut=Me?o:null),h&&(M.extra=tt?l:null),i.id?(st===0&&!Km(R)||st==="home"&&zt.trim()&&!Cl(R,zt.trim().toLowerCase()))&&(bn="\u5168\u90E8",hn="\u5168\u90E8\u72B6\u6001",un="\u5168\u90E8\u4F4D\u7F6E",zt=""):(st!=="spaces"&&(st=0),bn="\u5168\u90E8",hn="\u5168\u90E8\u72B6\u6001",un="\u5168\u90E8\u4F4D\u7F6E",zt="");let H=y;j(),await Ct(Y=>({...Y,next:Math.max(Y.next,Re+1),items:i.id?Y.items.map(ne=>ne.id===i.id?R:ne):[R,...Y.items]}),i.id?H?"\u5361\u7247\u5DF2\u4FDD\u5B58\uFF08\u8BC6\u522B\u672A\u5B8C\u6210\uFF0C\u53EF\u7A0D\u540E\u91CD\u65B0\u8BC6\u522B\uFF09":"\u5361\u7247\u5DF2\u4FDD\u5B58":"\u2726  \u65B0\u5361\u5DF2\u5165\u518C",{added:!i.id,mediaChanges:M})}}function rd(i={}){let e=i.repeat||"none",t=i.visibility||"private",n=ge.family?.members||["\u6211","\u5BB6\u4EBA"];si(i.id?"\u7F16\u8F91\u5907\u5FD8":"\u65B0\u5EFA\u5907\u5FD8",`<form>
      <label>\u8BB0\u5F97\u505A\u4EC0\u4E48<input name="task" required maxlength="160" value="${W(i.text)}"></label>
      <div class="row">
        <label>\u8BA1\u5212\u65F6\u95F4<input type="datetime-local" name="when" value="${i.when||""}"></label>
        <label>\u91CD\u590D\u5468\u671F
          <select name="repeat">
            ${er.map(r=>`<option value="${r.key}" ${e===r.key?"selected":""}>${r.label}</option>`).join("")}
          </select>
        </label>
      </div>
      <div class="row">
        <label>\u9690\u79C1\u6743\u9650\uFF08\u5BB6\u5EAD\u5171\u4EAB\u9694\u79BB\uFF09
          <select name="visibility">
            ${Um.map(r=>`<option value="${r.key}" ${t===r.key?"selected":""}>${r.label}</option>`).join("")}
          </select>
        </label>
        <label id="visibleToWrap" ${t==="member"?"":"hidden"}>\u6307\u5B9A\u53EF\u89C1\u6210\u5458
          <select name="visibleTo">
            ${n.map(r=>`<option value="${W(r)}" ${(i.visibleTo||n[0])===r?"selected":""}>${W(r)}</option>`).join("")}
          </select>
        </label>
      </div>
      <label>\u5173\u8054\u7269\u54C1
        <select name="link">
          <option value="0">\u4E0D\u5173\u8054</option>
          ${ge.items.map(r=>`<option value="${r.id}" ${r.id===i.link?"selected":""}>${W(r.name)} \xB7 ${W(r.loc)}</option>`).join("")}
        </select>
      </label>
      <button class="primary wide" type="submit">\u4FDD\u5B58\u5907\u5FD8</button>
    </form>
    ${i.id?'<button class="wide danger" id="del">\u5220\u9664\u5907\u5FD8</button>':""}`);let s=me("form");s.visibility.onchange=()=>{me("#visibleToWrap").hidden=s.visibility.value!=="member"},i.id&&(me("#del").onclick=()=>{let r={...i};Ct(o=>({...o,notes:o.notes.filter(a=>a.id!==i.id)}),"\u5DF2\u5220\u9664\u5907\u5FD8",{undoAction:()=>Ct(o=>({...o,notes:o.notes.some(a=>a.id===r.id)?o.notes:[r,...o.notes]}),"\u5DF2\u6062\u590D\u5907\u5FD8")})}),me("form").onsubmit=r=>{r.preventDefault();let o=r.target,a=o.task.value.trim();if(!a)return;let l=o.visibility?.value||"private",c={id:i.id||Date.now()+Math.floor(Math.random()*1e3),uid:i.uid||`note-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`,updatedAt:new Date().toISOString(),text:a,when:o.when.value,repeat:o.repeat.value||"none",visibility:l,visibleTo:l==="member"&&o.visibleTo?.value||"",link:Number(o.link.value),done:!!i.done};st=2,Ct(u=>({...u,notes:[c,...u.notes.filter(h=>h.id!==c.id)]}),"\u5907\u5FD8\u5DF2\u4FDD\u5B58")}}function Il(){ca({modal:yt,getState:()=>ge,openModal:si,toast:Ht,onStateReplaced:(i,e)=>{ge=i,st="home",bn="\u5168\u90E8",hn="\u5168\u90E8\u72B6\u6001",un="\u5168\u90E8\u4F4D\u7F6E",zt="",yt.open&&yt.close(),Ln(),Ht(e)},onMutate:Ct})}async function ud(){if(ge)try{let i=await lo(ge.rev);if(!i)return;ge=i,(!yt.open||yt.classList.contains("viewer"))&&Ln()}catch{}}Nd(()=>ud());window.addEventListener("focus",()=>ud());document.addEventListener("visibilitychange",()=>{document.hidden||ud()});document.addEventListener("click",i=>{vs&&!i.target.closest(".locWrap")&&(vs=!1,st===0&&ge&&Yt());let e=i.target.closest("button");if(!e||!ge)return;let t=e.dataset;if(e.id==="add")st===2?rd():st==="spaces"?to({modal:yt,getState:()=>ge,openModal:si,onMutate:Ct}):pa();else if(e.id==="clear")ld(n=>n.demo,{skipConfirm:!1});else if(e.id==="openSettings"||e.id==="settingsBtn")Il();else if(e.id==="themeBtn"){let s=(document.documentElement.dataset.theme==="dark"?"dark":"light")==="dark"?"light":"dark";document.documentElement.dataset.theme=s,e.textContent=s==="dark"?"\u2600\uFE0F":"\u{1F319}",Ct(r=>({...r,theme:s}),s==="dark"?"\u5DF2\u5207\u6362\u6DF1\u8272\u6A21\u5F0F":"\u5DF2\u5207\u6362\u6D45\u8272\u6A21\u5F0F",{keepModal:!0})}else if(t.page!==void 0)st=t.page==="home"||t.page==="spaces"?t.page:Number(t.page),Pn=!1,vs=!1,vt.clear(),Ln();else if(t.filter!==void 0)bn=t.filter,Yt();else if(t.pick!==void 0){let n=Number(t.pick);vt.has(n)?vt.delete(n):vt.add(n),Yt()}else if(t.show!==void 0)if(Pn&&st===0&&!yt.open){let n=Number(t.show);vt.has(n)?vt.delete(n):vt.add(n),Yt()}else Rl(_s(t.show));else if(t.fav!==void 0){cr("light");let n=Number(t.fav);Ct(s=>({...s,items:s.items.map(r=>r.id===n?{...r,fav:!r.fav}:r)}),"",{keepModal:!0})}else if(t.markUsed!==void 0){let n=Number(t.markUsed),s=_s(n)?.status||"normal";Ct(r=>({...r,items:r.items.map(o=>o.id===n?{...o,status:"used"}:o)}),"\u5DF2\u6807\u8BB0\u4E3A\u300C\u5DF2\u7528\u5B8C\u300D",{keepModal:!0,undoAction:()=>Ct(r=>({...r,items:r.items.map(o=>o.id===n?{...o,status:s}:o)}),"\u5DF2\u64A4\u9500\u72B6\u6001\u4FEE\u6539")})}else if(t.markReturned!==void 0){let n=Number(t.markReturned),s=_s(n);Ct(r=>({...r,items:r.items.map(o=>o.id===n?{...o,status:"normal",lentTo:"",returnBy:""}:o)}),"\u5DF2\u6807\u8BB0\u4E3A\u5F52\u8FD8",{keepModal:!0,undoAction:()=>s?Ct(r=>({...r,items:r.items.map(o=>o.id===n?{...o,status:"lent",lentTo:s.lentTo,returnBy:s.returnBy}:o)}),"\u5DF2\u6062\u590D\u501F\u51FA\u72B6\u6001"):null})}else if(t.note!==void 0)rd(ge.notes.find(n=>n.id===Number(t.note)));else if(t.toggle!==void 0){let n=Number(t.toggle),s=ge.notes.find(r=>r.id===n);if(s&&!s.done&&s.repeat&&s.repeat!=="none"){let r=Md(s.when,s.repeat),o=Date.now()+Math.floor(Math.random()*1e3)+1,a={...s,id:o,done:!1,when:r};Ct(l=>({...l,notes:[a,...l.notes.map(c=>c.id===n?{...c,done:!0}:c)]}),`\u5DF2\u5B8C\u6210\uFF0C\u5DF2\u751F\u6210\u4E0B\u6B21\u91CD\u590D\u5907\u5FD8\uFF08${r.replace("T"," ")}\uFF09`,{keepModal:!0,undoAction:()=>Ct(l=>({...l,notes:l.notes.filter(c=>c.id!==o).map(c=>c.id===n?{...c,done:!1}:c)}),"\u5DF2\u64A4\u9500\u672C\u6B21\u5B8C\u6210")})}else Ct(r=>({...r,notes:r.notes.map(o=>o.id===n?{...o,done:!o.done}:o)}),"",{keepModal:!0})}});var Wm=ht();setInterval(()=>{ge&&(ht()!==Wm&&(Wm=ht(),Ln()),ed(ge))},3e4);Bd().then(i=>{ge=i;let e=new URLSearchParams(location.search),t=e.get("page");t==="spaces"||t==="home"?st=t:(t==="0"||t==="1"||t==="2")&&(st=Number(t)),Ln(),e.get("action")==="add"&&pa(),uf(),lf(()=>{yt.open?yt.close():st!=="home"&&(st="home",Ln())}),eo(ge)}).catch(()=>{qm.textContent="\u8BF7\u5141\u8BB8\u6D4F\u89C8\u5668\u4F7F\u7528\u672C\u5730\u5B58\u50A8\u540E\u91CD\u8BD5"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

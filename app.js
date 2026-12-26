(()=>{var _a=null,oi=null,gg=0;function yg(){return _a||(_a=new Promise((n,e)=>{if(window.textWorker){n(window.textWorker);return}let t=document.createElement("script");t.src="ai/text.js",t.onload=()=>n(window.textWorker),t.onerror=()=>{_a=null,e(Error("OCR unavailable"))},document.head.append(t)})),_a}function xg(n,e){return new Date(Date.UTC(n,e,0)).getUTCDate()}function oo(n,{allowYearMonth:e=!1}={}){let t=String(n??"").trim(),i=t.match(/(?:^|[^\d])(20\d{2})[-/.年](\d{1,2})[-/.月](\d{1,2})日?(?!\d)|(?:^|[^\d])(20\d{2})(\d{2})(\d{2})(?!\d)/);if(i){let[s,r,o]=i[1]?i.slice(1,4):i.slice(4,7),a=`${s}-${r.padStart(2,"0")}-${o.padStart(2,"0")}`,l=new Date(a);return Number.isFinite(+l)&&l.toISOString().startsWith(a)?a:""}if(e){let s=t.match(/(?:^|[^\d])(20\d{2})[-/.年](\d{1,2})月?(?!\d)/);if(s){let r=Number(s[1]),o=Number(s[2]);if(o>=1&&o<=12){let a=xg(r,o);return`${r}-${String(o).padStart(2,"0")}-${String(a).padStart(2,"0")}`}}}return""}var vg=[["\u6570\u7801",/耳机|音箱|相机|电脑|手机|平板|键盘|鼠标|充电|硬盘|路由器|手柄|手表|显示|镜头|麦克风/],["\u7F8E\u5986",/乳液|精华|口红|防晒|面霜|香水|洁面|粉饼|眼霜|面膜|护手霜|化妆/],["\u836F\u54C1",/胶囊|药片|药膏|颗粒剂?|维生素|创可贴|滴眼液|口服液|退烧|感冒/],["\u65E5\u7528",/毛巾|水杯|钥匙|背包|雨伞|收纳|牙刷|洗发|沐浴|纸巾|保温杯|水壶/]];function _g(n){let e={},t=String(n??"").normalize("NFKC").split(/\r?\n/);for(let i of t){let s=i.trim();if(!s)continue;let r=s.replace(/\s+/g,""),o=r.match(/^(?:物品名称|产品名称|商品名称|品名|物品名|ITEM|PRODUCTNAME)[:：]?([\u4e00-\u9fffA-Za-z0-9·()\-]{2,40})$/i),a=r.match(/^(?:存放位置|收纳位置|存放地点|位置|LOCATION)[:：]?([\u4e00-\u9fffA-Za-z0-9·层号()\-]{2,50})$/i),l=r.match(/^(?:分类|类别)[:：]?(数码|美妆|日用|药品|其他)$/);if(o&&(e.item=o[1]),a&&(e.loc=a[1].replace(/抽居/g,"\u62BD\u5C49")),l&&(e.cat=l[1]),/^(?:生产日期|制造日期|出厂日期|MFG|MFD|PRO|PRODUCTIONDATE)/i.test(r))continue;let c=r.match(/(?:购买日期|购买时间|购入日期|购入时间|PURCHASEDATE|DATEOFPURCHASE)[:：.]?(.+)$/i);if(c&&!e.buy){let h=oo(c[1],{allowYearMonth:!1});h&&(e.buy=h)}let u=r.match(/(?:到期日期|到期时间|到期日|有效期至|有效期限至|限用日期|保质期至|失效日期|EXPIRYDATE|EXPIRATIONDATE|EXPIRY|EXP|USEBY|BESTBEFORE)[:：.]?(.+)$/i);if(u&&!e.end){let h=oo(u[1],{allowYearMonth:!0});h&&(e.end=h)}}if(e.buy&&e.end&&e.buy>e.end&&(delete e.buy,delete e.end),!e.cat&&e.item){for(let[i,s]of vg)if(s.test(e.item)){e.cat=i;break}}return e}async function bg(n){let t=n.naturalWidth||n.width,i=n.naturalHeight||n.height,s=Math.min(1,1200/Math.max(t,i,1)),r=document.createElement("canvas");r.width=Math.max(1,Math.round(t*s)),r.height=Math.max(1,Math.round(i*s));let o=r.getContext("2d");return o.fillStyle="white",o.fillRect(0,0,r.width,r.height),o.drawImage(n,0,0,r.width,r.height),(await new Promise(l=>r.toBlob(l,"image/png"))).arrayBuffer()}function Sd(n,e,t,i){if(!oi){let r=URL.createObjectURL(n);oi=new Worker(r),URL.revokeObjectURL(r)}let s=++gg;return new Promise((r,o)=>{let a=()=>{oi?.terminate(),oi=null},l=()=>u({}),c=setTimeout(()=>{a(),u(null,Error("OCR timeout"))},25e3);function u(d,f){clearTimeout(c),i?.removeEventListener("abort",l),oi&&(oi.onmessage=null,oi.onerror=null),f?o(f):r(d)}if(i?.aborted){u({});return}i?.addEventListener("abort",l,{once:!0}),oi.onmessage=({data:d})=>{d.id&&d.id!==s||(d.error?(a(),u(null,Error(d.error))):u(_g(d.text)))},oi.onerror=d=>{a(),u(null,Error(d.message||"OCR worker error"))};let h=e.slice(0);oi.postMessage({id:s,buffer:h,psm:t},[h])})}async function Js(n,e){let[t,i]=await Promise.all([yg(),bg(n)]);if(e?.aborted)return{};let s=await Sd(t,i,"6",e);return e?.aborted||Object.keys(s).length>0?s:Sd(t,i,"11",e)}var Td={};for(let[n,e]of Object.entries({\u6570\u7801:"481\u78C1\u5E26 482\u5F55\u97F3\u673A 485\u5149\u76D8\u673A 487\u624B\u673A 508\u952E\u76D8 527\u53F0\u5F0F\u7535\u8111 528\u7535\u8BDD 530\u7535\u5B50\u949F 531\u7535\u5B50\u624B\u8868 590\u638C\u4E0A\u7535\u8111 592\u786C\u76D8 598\u5BB6\u5EAD\u5F71\u9662 605\u97F3\u4E50\u64AD\u653E\u5668 613\u6E38\u620F\u624B\u67C4 620\u7B14\u8BB0\u672C\u7535\u8111 622\u955C\u5934\u76D6 632\u97F3\u7BB1 650\u9EA6\u514B\u98CE 662\u8C03\u5236\u89E3\u8C03\u5668 664\u663E\u793A\u5668 673\u9F20\u6807 681\u7B14\u8BB0\u672C\u7535\u8111 713\u590D\u5370\u673A 732\u76F8\u673A 742\u6253\u5370\u673A 745\u6295\u5F71\u4EEA 754\u6536\u97F3\u673A 759\u76F8\u673A 761\u9065\u63A7\u5668 782\u663E\u793A\u5668 826\u79D2\u8868 848\u5F55\u97F3\u673A 851\u7535\u89C6\u673A 872\u4E09\u811A\u67B6",\u7F8E\u5986:"551\u7C89\u997C 584\u53D1\u5939 585\u53D1\u80F6 589\u5439\u98CE\u673A 629\u53E3\u7EA2 631\u4E73\u6DB2 711\u9999\u6C34 838\u9632\u6652\u971C 903\u5047\u53D1",\u836F\u54C1:"419\u521B\u53EF\u8D34 648\u836F\u7BB1 720\u836F\u74F6",\u65E5\u7528:"398\u7B97\u76D8 401\u624B\u98CE\u7434 402\u5409\u4ED6 409\u65F6\u949F 411\u56F4\u88D9 412\u5783\u573E\u6876 414\u80CC\u5305 417\u6C14\u7403 418\u5706\u73E0\u7B14 422\u6760\u94C3 429\u68D2\u7403 430\u7BEE\u7403 433\u6CF3\u5E3D 434\u6BDB\u5DFE 438\u70E7\u676F 440\u5564\u9152\u74F6 441\u5564\u9152\u676F 443\u56F4\u5634 445\u6CF3\u8863 446\u6587\u4EF6\u5939 447\u671B\u8FDC\u955C 453\u4E66\u67DC 455\u74F6\u76D6 457\u9886\u7ED3 459\u5185\u8863 462\u626B\u5E1A 463\u6C34\u6876 464\u76AE\u5E26\u6263 470\u8721\u70DB 473\u5F00\u7F50\u5668 474\u5F00\u886B 477\u5DE5\u5177\u7BB1 478\u7EB8\u7BB1 486\u5927\u63D0\u7434 488\u94FE\u6761 492\u6536\u7EB3\u7BB1 493\u62BD\u5C49\u67DC 502\u6728\u5C50 503\u6447\u9152\u58F6 504\u9A6C\u514B\u676F 505\u5496\u5561\u673A 507\u5BC6\u7801\u9501 512\u5F00\u74F6\u5668 514\u9774\u5B50 515\u5E3D\u5B50 518\u5934\u76D4 519\u7BB1\u5B50 521\u7096\u9505 526\u4E66\u684C 529\u7EB8\u5C3F\u88E4 533\u62B9\u5E03 534\u6D17\u7897\u673A 539\u5730\u57AB 543\u54D1\u94C3 544\u7096\u9505 545\u7535\u98CE\u6247 546\u7535\u5409\u4ED6 549\u4FE1\u5C01 550\u5496\u5561\u673A 558\u957F\u7B1B 559\u6298\u53E0\u6905 563\u94A2\u7B14 567\u5E73\u5E95\u9505 572\u9AD8\u811A\u676F 574\u9AD8\u5C14\u592B\u7403 579\u94A2\u7434 587\u9524\u5B50 588\u6D17\u8863\u7BEE 591\u624B\u5E15 593\u53E3\u7434 600\u6302\u94A9 604\u6C99\u6F0F 606\u71A8\u6597 608\u725B\u4ED4\u88E4 610T\u6064 611\u62FC\u56FE 615\u62A4\u819D 618\u6C64\u52FA 619\u706F\u7F69 630\u4FBF\u978B 633\u653E\u5927\u955C 635\u6307\u5357\u9488 638\u8FDE\u88E4\u889C 643\u9762\u5177 647\u91CF\u676F 651\u5FAE\u6CE2\u7089 655\u77ED\u88D9 658\u624B\u5957 659\u6405\u62CC\u7897 671\u5C71\u5730\u8F66 672\u5E10\u7BF7 679\u9879\u94FE 695\u6302\u9501 696\u753B\u7B14 697\u7761\u8863 700\u7EB8\u5DFE 709\u7B14\u888B 710\u5377\u7B14\u5200 719\u5B58\u94B1\u7F50 721\u6795\u5934 722\u4E52\u4E53\u7403 725\u6C34\u58F6 728\u5851\u6599\u888B 735\u96E8\u8863 737\u996E\u6599\u74F6 738\u82B1\u76C6 740\u7535\u94BB 748\u624B\u63D0\u5305 750\u88AB\u5B50 752\u7403\u62CD 760\u51B0\u7BB1 767\u6A61\u76AE 768\u6A44\u6984\u7403 769\u5C3A\u5B50 770\u8FD0\u52A8\u978B 771\u4FDD\u9669\u7BB1 772\u522B\u9488 774\u51C9\u978B 778\u79E4 783\u87BA\u4E1D 784\u87BA\u4E1D\u5200 786\u7F1D\u7EAB\u673A 790\u8D2D\u7269\u7BEE 793\u6D74\u5E3D 797\u7761\u888B 804\u6D17\u624B\u6DB2\u74F6 805\u8DB3\u7403 806\u889C\u5B50 809\u6C64\u7897 811\u53D6\u6696\u5668 813\u9505\u94F2 824\u56F4\u5DFE 828\u6EE4\u7F51 831\u6C99\u53D1 834\u897F\u88C5 836\u592A\u9633\u955C 837\u592A\u9633\u955C 840\u62D6\u628A 841\u536B\u8863 842\u6CF3\u8863 846\u53F0\u706F 849\u8336\u58F6 850\u6BDB\u7ED2\u718A 852\u7F51\u7403 859\u70E4\u9762\u5305\u673A 868\u6258\u76D8 869\u98CE\u8863 879\u96E8\u4F1E 882\u5438\u5C18\u5668 883\u82B1\u74F6 889\u5C0F\u63D0\u7434 890\u6392\u7403 892\u6302\u949F 893\u94B1\u5305 897\u6D17\u8863\u673A 898\u6C34\u74F6 899\u6C34\u58F6 902\u54E8\u5B50 906\u9886\u5E26 907\u9152\u74F6 909\u7092\u9505 910\u6728\u52FA 917\u6F2B\u753B\u4E66 921\u4E66\u7C4D 923\u76D8\u5B50 968\u676F\u5B50 999\u536B\u751F\u7EB8",\u5176\u4ED6:"928\u51B0\u6DC7\u6DCB 930\u9762\u5305 937\u897F\u5170\u82B1 938\u83DC\u82B1 943\u9EC4\u74DC 945\u751C\u6912 947\u8611\u83C7 948\u82F9\u679C 949\u8349\u8393 950\u6A59\u5B50 951\u67E0\u6AAC 953\u83E0\u841D 954\u9999\u8549 957\u77F3\u69B4 963\u62AB\u8428 966\u7EA2\u9152 967\u5496\u5561 987\u7389\u7C73"}))for(let t of e.split(" "))Td[parseInt(t,10)]={category:n,name:t.replace(/^\d+/,"")};var Md={453:"\u4E66\u67DC",492:"\u6536\u7EB3\u7BB1",493:"\u62BD\u5C49\u67DC",495:"\u9910\u5177\u67DC",526:"\u4E66\u684C",532:"\u9910\u684C",553:"\u6587\u4EF6\u67DC",564:"\u5367\u5BA4",648:"\u836F\u7BB1",760:"\u51B0\u7BB1",831:"\u5BA2\u5385\u6C99\u53D1",885:"\u8863\u5E3D\u95F4",894:"\u8863\u67DC"},ba=null,fn=null,Sg=0;function Mg(){return ba||(ba=new Promise((n,e)=>{if(window.mythingsWorker){n(window.mythingsWorker);return}let t=document.createElement("script");t.src="ai/offline.js",t.onload=()=>n(window.mythingsWorker),t.onerror=()=>{ba=null,e(Error("\u6A21\u578B\u6587\u4EF6\u4E0D\u53EF\u7528"))},document.head.append(t)})),ba}function ao(n,e=n){let t=document.createElement("canvas");return t.width=n,t.height=e,t.getContext("2d",{willReadFrequently:!0})}function Sa(n,e,t){let i=ao(e),s=n.naturalWidth||n.width,r=n.naturalHeight||n.height,o=e/Math.max(s,r)*(t?1.12:1),a=t?s*o:e,l=t?r*o:e;i.fillStyle="white",i.fillRect(0,0,e,e),i.drawImage(n,(e-a)/2,(e-l)/2,a,l);let c=i.getImageData(0,0,e,e).data,u=e*e,h=new Float32Array(u*3);for(let d=0;d<3;d++){let f=[.485,.456,.406][d],g=[.229,.224,.225][d];for(let y=0;y<u;y++)h[y+d*u]=(c[y*4+d]/255-f)/g}return h}function wd(n,e){let t=n.naturalWidth||n.width,i=n.naturalHeight||n.height,s=ao(t,i);if(s.drawImage(n,0,0),e){let d=ao(320),f=d.createImageData(320,320);for(let g=0;g<e.length;g++)f.data[g*4+3]=255*((e[g]-.08)/.84);d.putImageData(f,0,0),s.globalCompositeOperation="destination-in",s.drawImage(d.canvas,0,0,t,i)}let r=s.getImageData(0,0,t,i).data,o=t,a=i,l=0,c=0,u=0;for(let d=0;d<i;d++)for(let f=0;f<t;f++)r[(d*t+f)*4+3]>100&&(o=Math.min(o,f),a=Math.min(a,d),l=Math.max(l,f),c=Math.max(c,d),u++);if(u<t*i*.012||u>t*i*.98)return"";let h=ao(l-o+1,c-a+1);return h.drawImage(s.canvas,-o,-a),h.canvas}async function Qs(n,e,t){let i=++Sg,s=ao(32);s.drawImage(n,0,0,32,32);let r=s.getImageData(0,0,32,32).data,o=0;for(let h=3;h<r.length;h+=4)r[h]<32&&o++;let a=o>80,c=a?(()=>{let h=wd(n);return h&&e(h.toDataURL("image/webp",.94)),h||n})():n,u=await Mg();if(!t?.aborted){if(!fn){let h=URL.createObjectURL(u);fn=new Worker(h),URL.revokeObjectURL(h)}return new Promise((h,d)=>{let f=()=>{fn?.terminate(),fn=null},g=()=>m(),y=setTimeout(()=>{f(),m(null,Error("\u5904\u7406\u8D85\u65F6"))},45e3);function m(_,w){clearTimeout(y),t?.removeEventListener("abort",g),fn&&fn._activeId===i&&(fn.onmessage=null,fn.onerror=null),w?d(w):h(_)}if(t?.aborted){m();return}t?.addEventListener("abort",g,{once:!0}),fn._activeId=i,fn.onerror=_=>{f(),m(null,Error(_.message||"Worker error"))};let p=[];fn.onmessage=({data:_})=>{if(_.id===i){if(_.error){f(),m(null,Error(_.error));return}if(_.mask){let w=wd(n,_.mask);e(w?w.toDataURL("image/webp",.94):""),fn.postMessage({id:i,cls:Sa(w||n,224,!0)});return}if(_.scene){let[w,b]=_.ranked[0],x=b>=.55&&Md[w]!==p[0]?.name?Md[w]:"";m({items:p,location:x});return}for(let[w,b]of _.ranked){let x=Td[w];x&&b>=.38&&b>=_.ranked[0][1]*.6&&!p.some(M=>M.name===x.name)&&p.push({...x,score:b})}a?m({items:p}):fn.postMessage({id:i,scene:!0,cls:Sa(n,224,!1)})}},fn.postMessage(a?{id:i,cls:Sa(c,224,!0)}:{id:i,seg:Sa(n,320,!1)})})}}var Kt=["\u6570\u7801","\u7F8E\u5986","\u65E5\u7528","\u836F\u54C1","\u5176\u4ED6"],Bl=["\u5934\u6234\u5F0F\u8033\u673A","\u73AB\u7470\u9999\u6C34","\u590D\u53E4\u76F8\u673A","\u6E38\u620F\u624B\u67C4","\u8FD0\u52A8\u624B\u8868","\u5907\u7528\u94A5\u5319","\u65C5\u884C\u80CC\u5305","\u7EF4\u751F\u7D20 C"],Fl=[0,1,0,0,0,2,2,3],Ei=["cabffc b7d8ff","ffc7dc ffdbc4","afd7ff 9ce7e6","d1c2fc f3ccf2","ffd395 ffcbad","fae5ac f9d9d3","aae2d3 bce9bc","bdcafb ddd4ff"],tr=["prism","ice","rose","gold"],nr=["\u8679\u5F69","\u51B0\u6676","\u73AB\u7470","\u9ED1\u91D1"],Ms=[{key:"normal",label:"\u6B63\u5E38",badge:"\u{1F7E2}",desc:"\u6B63\u5728\u4F7F\u7528\u6216\u5B58\u653E"},{key:"lent",label:"\u501F\u51FA",badge:"\u{1F7E1}",desc:"\u8BB0\u5F55\u501F\u7ED9\u8C01\u4E0E\u5F52\u8FD8\u65E5\u671F"},{key:"idle",label:"\u95F2\u7F6E",badge:"\u{1F535}",desc:"\u6682\u65F6\u4E0D\u7528"},{key:"used",label:"\u5DF2\u7528\u5B8C",badge:"\u26AA",desc:"\u4FDD\u7559\u5386\u53F2\u8BB0\u5F55"},{key:"archived",label:"\u5DF2\u5F52\u6863",badge:"\u{1F4E6}",desc:"\u6536\u5165\u5386\u53F2\u6536\u85CF\u518C"},{key:"lost",label:"\u627E\u4E0D\u5230",badge:"\u2753",desc:"\u6807\u8BB0\u9057\u5931\u7269\u54C1"}],Ad=["\u{1F3E0}","\u{1F6CF}\uFE0F","\u{1F6CB}\uFE0F","\u{1F4DA}","\u{1F373}","\u{1F6AA}","\u{1F457}","\u{1F6C1}","\u{1F4E6}","\u{1F5C4}\uFE0F","\u{1F9F0}","\u{1F48A}"],Ed=[{value:0,label:"\u672A\u8BBE\u7F6E"},{value:3,label:"3 \u4E2A\u6708 (3M)"},{value:6,label:"6 \u4E2A\u6708 (6M)"},{value:9,label:"9 \u4E2A\u6708 (9M)"},{value:12,label:"12 \u4E2A\u6708 (12M)"},{value:18,label:"18 \u4E2A\u6708 (18M)"},{value:24,label:"24 \u4E2A\u6708 (24M)"}],er=[{key:"none",label:"\u4E0D\u91CD\u590D",rrule:""},{key:"daily",label:"\u6BCF\u5929",rrule:"FREQ=DAILY"},{key:"weekly",label:"\u6BCF\u5468",rrule:"FREQ=WEEKLY"},{key:"monthly",label:"\u6BCF\u6708",rrule:"FREQ=MONTHLY"},{key:"yearly",label:"\u6BCF\u5E74",rrule:"FREQ=YEARLY"}];function lo(n){return er.find(e=>e.key===n)||er[0]}function Ul(n,e){if(!n||!e||e<=0)return"";let t=String(n).match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!t)return"";let i=Number(t[1]),s=Number(t[2])-1,r=Number(t[3]),o=i*12+s+Math.round(Number(e)),a=Math.floor(o/12),l=o%12,c=new Date(Date.UTC(a,l+1,0)).getUTCDate(),u=Math.min(r,c);return`${a}-${String(l+1).padStart(2,"0")}-${String(u).padStart(2,"0")}`}function co(n,e){if(!n)return"";let t=Date.parse(n);return Number.isFinite(t)?new Date(t+e*864e5).toISOString().slice(0,10):""}function Cd(n,e,t=ht()){if(!e||e==="none")return"";let i=typeof n=="string"&&n.includes("T"),s=typeof n=="string"&&/^\d{4}-\d{2}-\d{2}/.test(n)?n.slice(0,10):t,r=i?n.slice(10):"T09:00",o=s;return e==="daily"?o=co(s,1):e==="weekly"?o=co(s,7):e==="monthly"?o=Ul(s,1):e==="yearly"&&(o=Ul(s,12)),o?o+r:""}function wg(n,e=30){let t=Number(n?.remindDays);return Number.isFinite(t)&&t>0?Math.min(365,Math.round(t)):Math.max(1,Number(e)||30)}function wt(n,e=30){let t=n?.end||"",i=Number(n?.paoMonths)||0,s=n?.opened&&n?.openedAt&&i>0?Ul(n.openedAt,i):"",r="",o="";t&&s?s<=t?(r=s,o="pao"):(r=t,o="package"):s?(r=s,o="pao"):t&&(r=t,o="package");let a=wg(n,e),l=r?co(r,-a):"";return{date:r,source:o,packageEnd:t,paoEnd:s,threshold:a,remindDate:l}}function ai(n){return Ms.find(e=>e.key===n)||Ms[0]}function ts(n,e=30,t=ht()){let i=n.status||"normal",s=wt(n,e);if(i!=="used"&&i!=="archived"&&s.date){let o=Vt(s.date,t);if(o<0)return{key:"expired",label:s.source==="pao"?"\u5F00\u5C01\u5DF2\u8FC7\u671F":"\u5DF2\u8FC7\u671F",badge:"\u{1F534}",raw:i,exp:s};if(o<=s.threshold)return{key:"expiring",label:s.source==="pao"?"\u5F00\u5C01\u4E34\u671F":"\u5373\u5C06\u8FC7\u671F",badge:"\u{1F7E0}",raw:i,exp:s}}return{...ai(i),raw:i,exp:s}}function Ci(){return[{id:"sp-bedroom",name:"\u5367\u5BA4",icon:"\u{1F6CF}\uFE0F",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-nightstand",name:"\u5E8A\u5934\u67DC",icon:"\u{1F5C4}\uFE0F",parentId:"sp-bedroom",hasPhoto:!1,pins:[]},{id:"sp-vanity",name:"\u68B3\u5986\u53F0",icon:"\u{1F5C4}\uFE0F",parentId:"sp-bedroom",hasPhoto:!1,pins:[]},{id:"sp-living",name:"\u5BA2\u5385",icon:"\u{1F6CB}\uFE0F",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-tvstand",name:"\u7535\u89C6\u67DC",icon:"\u{1F5C4}\uFE0F",parentId:"sp-living",hasPhoto:!1,pins:[]},{id:"sp-medbox",name:"\u836F\u7BB1",icon:"\u{1F48A}",parentId:"sp-living",hasPhoto:!1,pins:[]},{id:"sp-study",name:"\u4E66\u623F",icon:"\u{1F4DA}",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-showcase",name:"\u5C55\u793A\u67DC",icon:"\u{1F5C4}\uFE0F",parentId:"sp-study",hasPhoto:!1,pins:[]},{id:"sp-entry",name:"\u7384\u5173",icon:"\u{1F6AA}",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-entry-d1",name:"\u7B2C\u4E00\u5C42\u62BD\u5C49",icon:"\u{1F4E6}",parentId:"sp-entry",hasPhoto:!1,pins:[]},{id:"sp-closet",name:"\u8863\u5E3D\u95F4",icon:"\u{1F457}",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-closet-top",name:"\u9876\u5C42",icon:"\u{1F4E6}",parentId:"sp-closet",hasPhoto:!1,pins:[]}]}function vt(n,e){if(!e||!Array.isArray(n))return"";let t=new Map(n.map(o=>[o.id,o])),i=[],s=t.get(e),r=new Set;for(;s&&!r.has(s.id);)r.add(s.id),i.unshift(s.name),s=s.parentId?t.get(s.parentId):null;return i.join(" \xB7 ")}function Ma(n,e){let t=new Set([e]),i=!0;for(;i;){i=!1;for(let s of n||[])s.parentId&&t.has(s.parentId)&&!t.has(s.id)&&(t.add(s.id),i=!0)}return t}function ci(n,e,t){if(!t)return!0;let i=Ma(e,t);if(n.spaceId&&i.has(n.spaceId))return!0;let s=vt(e,t);if(!s)return!1;let r=String(n.loc||"").replace(/\s*·\s*/g," \xB7 ").trim();return r===s||r.startsWith(s+" \xB7 ")}var Tg=["M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z","M5 10a7 7 0 0 1 14 0q0 6 2 7H3q2-1 2-7M10 21h4","M9 5H5v16h14V5h-4M9 3h6v4H9zM8 13l3 3 5-5","M12 4v16M4 12h16","M18 18l4 4M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0","M12 21S2 15 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8q0 6-10 13Z","M20 10q0 5-8 12Q4 15 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0","M5 5l14 14M19 5 5 19","M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7.4-2.1a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V19a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H5a2 2 0 1 1 0-4h.2a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h.1a1.7 1.7 0 0 0 1-1.5V5a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.1a1.7 1.7 0 0 0 1.5 1H19a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.5 1Z","M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z","M3 7.5 12 3l9 4.5-9 4.5-9-4.5Zm0 4.5 9 4.5 9-4.5M3 16.5 12 21l9-4.5"];function $t(n){return`<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${Tg[n]}"/></svg>`}function V(n){return String(n??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function ht(n=0){let e=new Date;return e.setDate(e.getDate()+n),new Date(+e-e.getTimezoneOffset()*6e4).toISOString().slice(0,10)}function Vt(n,e=ht()){return n?Math.round((Date.parse(n)-Date.parse(e))/864e5):1/0}function Zt(n,e=ht()){let t=Vt(n,e);return Number.isFinite(t)?t<0?`\u5DF2\u8FC7\u671F ${Math.abs(t)} \u5929`:t===0?"\u4ECA\u5929\u5230\u671F":`${t} \u5929\u540E\u5230\u671F`:""}function Rd(n=new Date().getHours()){return n<6?"\u591C\u6DF1\u4E86":n<11?"\u65E9\u4E0A\u597D":n<14?"\u4E2D\u5348\u597D":n<18?"\u4E0B\u5348\u597D":"\u665A\u4E0A\u597D"}function ir(n,e="model"){return String(n??"").replace(/[<>:"/\\|?*\x00-\x1f]/g,"_").replace(/\s+/g," ").trim().replace(/\.+$/,"").slice(0,80)||e}function Ol(n){return!n||n<1024?`${n||0} B`:n<1024*1024?`${(n/1024).toFixed(1)} KB`:`${(n/(1024*1024)).toFixed(2)} MB`}function wa(){let n=[["\u5367\u5BA4 \xB7 \u5E8A\u5934\u67DC","sp-nightstand"],["\u5367\u5BA4 \xB7 \u68B3\u5986\u53F0","sp-vanity"],["\u4E66\u623F \xB7 \u5C55\u793A\u67DC","sp-showcase"],["\u5BA2\u5385 \xB7 \u7535\u89C6\u67DC","sp-tvstand"],["\u5367\u5BA4 \xB7 \u5E8A\u5934\u67DC","sp-nightstand"],["\u7384\u5173 \xB7 \u7B2C\u4E00\u5C42\u62BD\u5C49","sp-entry-d1"],["\u8863\u5E3D\u95F4 \xB7 \u9876\u5C42","sp-closet-top"],["\u5BA2\u5385 \xB7 \u836F\u7BB1","sp-medbox"]];return{version:3,rev:1,next:9,categories:[...Kt],dueThreshold:30,spaces:Ci(),notes:[],items:Bl.map((e,t)=>({id:t+1,k:t,name:e,cat:Kt[Fl[t]],loc:n[t][0],spaceId:n[t][1],status:"normal",lentTo:"",returnBy:"",locHistory:[],fav:t===0||t===2,end:t===1?ht(12):t===7?ht(5):"",buy:"",opened:!1,openedAt:"",paoMonths:t===1?12:0,remindDays:0,qty:1,price:"",memo:"",finish:"prism",hasPhoto:!1,hasCut:!1,hasExtra:!1,useCut:!1,photoRev:0,demo:!0}))}}function Bt(n){if(!n||typeof n!="string")return null;let e=n.match(/^data:([^;]+);base64,(.+)$/);if(!e)return null;let t=atob(e[2]),i=new Uint8Array(t.length);for(let s=0;s<t.length;s++)i[s]=t.charCodeAt(s);return new Blob([i],{type:e[1]})}function ns(n){return new Promise((e,t)=>{let i=new FileReader;i.onload=()=>e(String(i.result)),i.onerror=()=>t(i.error),i.readAsDataURL(n)})}async function Gn(n,e="image/webp",t=.9){return new Promise((i,s)=>{n.toBlob(r=>{r?i(r):s(Error("Canvas export failed"))},e,t)})}async function pn(n,e=420,t=.85){let i;try{if(n instanceof Blob)i=await createImageBitmap(n);else if(n instanceof HTMLCanvasElement||n instanceof HTMLImageElement){let o=n.naturalWidth||n.width,a=n.naturalHeight||n.height,l=Math.min(1,e/Math.max(o,a,1)),c=document.createElement("canvas");return c.width=Math.max(1,Math.round(o*l)),c.height=Math.max(1,Math.round(a*l)),c.getContext("2d").drawImage(n,0,0,c.width,c.height),await Gn(c,"image/webp",t)}else return null;let s=Math.min(1,e/Math.max(i.width,i.height,1)),r=document.createElement("canvas");return r.width=Math.max(1,Math.round(i.width*s)),r.height=Math.max(1,Math.round(i.height*s)),r.getContext("2d").drawImage(i,0,0,r.width,r.height),await Gn(r,"image/webp",t)}finally{i?.close()}}var Ta=[{key:"aurora",label:"\u6781\u5149\u7D2B",grad:"linear-gradient(135deg, #6849da 0%, #8f7bff 50%, #64c2ff 100%)"},{key:"sunset",label:"\u6696\u65E5\u73AB\u7470",grad:"linear-gradient(135deg, #e86f8c 0%, #f59f7f 55%, #ffd39b 100%)"},{key:"glacier",label:"\u6DF1\u6D77\u51B0\u6676",grad:"linear-gradient(135deg, #275d8c 0%, #4d9cd6 55%, #8ce2ec 100%)"},{key:"obsidian",label:"\u9ED1\u91D1\u5178\u85CF",grad:"linear-gradient(135deg, #161621 0%, #2f2a36 55%, #8c6628 100%)"}];function Id(n){return Ta.find(e=>e.key===n)||Ta[0]}function Aa(n,e={}){let t=n.items||[],i=n.spaces||[],s=n.notes||[],r=t.filter(f=>!f.demo),o=t.some(f=>f.hasPhoto),a=i.some(f=>f.hasPhoto&&(f.pins||[]).length>0),l=t.some(f=>f.opened&&f.paoMonths>0),c=t.some(f=>wt(f).date)&&s.length>0,u=(e.meshCount||0)>0,h=[{id:"first-card",icon:"\u2726",title:"\u521D\u5165\u85CF\u9986",desc:"\u62E5\u6709\u81F3\u5C11 1 \u4EF6\u6536\u85CF\u7269\u54C1",unlocked:t.length>=1,progress:`${Math.min(t.length,1)}/1`},{id:"collector-10",icon:"\u{1F48E}",title:"\u95EA\u5361\u85CF\u5BB6",desc:"\u6536\u85CF\u7269\u54C1\u8FBE\u5230 10 \u4EF6",unlocked:t.length>=10,progress:`${Math.min(t.length,10)}/10`},{id:"photo-maker",icon:"\u{1F4F8}",title:"\u5B9E\u62CD\u5236\u5361\u5E08",desc:"\u4F7F\u7528\u771F\u5B9E\u7167\u7247\u5236\u4F5C\u6536\u85CF\u5361",unlocked:o,progress:o?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210"},{id:"space-architect",icon:"\u{1F3E0}",title:"\u7A7A\u95F4\u89C4\u5212\u5E08",desc:"\u5EFA\u7ACB 5 \u4E2A\u4EE5\u4E0A\u7A7A\u95F4\u5E76\u4E0A\u4F20\u5B9E\u666F\u6807\u6CE8",unlocked:i.length>=5&&a,progress:a?"\u5DF2\u8FBE\u6210":`${i.length} \u7A7A\u95F4`},{id:"pao-keeper",icon:"\u{1F9F4}",title:"\u5F00\u5C01\u671F\u9650\u7BA1\u5BB6",desc:"\u4E3A\u7269\u54C1\u542F\u7528 PAO \u5F00\u5C01\u671F\u9650\u7BA1\u7406",unlocked:l,progress:l?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210"},{id:"time-master",icon:"\u23F0",title:"\u672A\u96E8\u7EF8\u7F2A",desc:"\u540C\u65F6\u7BA1\u7406\u5230\u671F\u7269\u54C1\u4E0E\u5907\u5FD8\u63D0\u9192",unlocked:c,progress:c?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210"},{id:"mesh-creator",icon:"\u{1F9CA}",title:"3D \u9020\u7269\u5E08",desc:"\u901A\u8FC7\u672C\u673A TripoSR \u751F\u6210 3D \u6A21\u578B",unlocked:u,progress:u?`${e.meshCount} \u4E2A`:"\u672A\u8FBE\u6210"},{id:"real-collection",icon:"\u{1F31F}",title:"\u751F\u6D3B\u56FE\u9274",desc:"\u4EB2\u624B\u5F55\u5165 5 \u4EF6\u81EA\u5DF1\u7684\u771F\u5B9E\u7269\u54C1",unlocked:r.length>=5,progress:`${Math.min(r.length,5)}/5`}],d=h.filter(f=>f.unlocked).length;return{list:h,unlockedCount:d,totalCount:h.length}}var is={mode:"local",endpoint:"https://api.openai.com/v1/chat/completions",model:"gpt-4o-mini",apiKey:""};function Pd(n){return!n||typeof n!="object"?{...is}:{mode:n.mode==="cloud"?"cloud":"local",endpoint:String(n.endpoint||is.endpoint),model:String(n.model||is.model),apiKey:""}}function Ag(n){let e=String(n||"").trim(),t=e.match(/```(?:json)?\s*([\s\S]*?)```/i),i=t?t[1].trim():e,s=i.indexOf("{"),r=i.lastIndexOf("}");if(s<0||r<=s)throw Error("\u4E91\u7AEF\u8FD4\u56DE\u672A\u5305\u542B JSON \u5BF9\u8C61");return JSON.parse(i.slice(s,r+1))}function Eg(n){let t=n.naturalWidth||n.width||1,i=n.naturalHeight||n.height||1,s=Math.min(1,1024/Math.max(t,i)),r=document.createElement("canvas");return r.width=Math.max(1,Math.round(t*s)),r.height=Math.max(1,Math.round(i*s)),r.getContext("2d").drawImage(n,0,0,r.width,r.height),r.toDataURL("image/jpeg",.85)}function Cg(n,e=[]){if(!n||typeof n!="object")return{};let t={};if(typeof n.item=="string"&&n.item.trim()&&(t.item=n.item.trim().slice(0,60)),typeof n.cat=="string"&&e.includes(n.cat.trim())&&(t.cat=n.cat.trim()),typeof n.loc=="string"&&n.loc.trim()&&(t.loc=n.loc.trim().slice(0,100)),typeof n.buy=="string"){let s=oo(n.buy,{allowYearMonth:!1});s&&(t.buy=s)}if(typeof n.end=="string"){let s=oo(n.end,{allowYearMonth:!0});s&&(t.end=s)}let i=Number(n.paoMonths);return Number.isFinite(i)&&i>0&&i<=60&&(t.paoMonths=Math.round(i)),typeof n.memo=="string"&&n.memo.trim()&&(t.memo=n.memo.trim().slice(0,200)),t}async function Ea(n,e,t,i){if(!e||e.mode!=="cloud"||!e.endpoint||!e.apiKey)throw Error("\u4E91\u7AEF AI \u672A\u914D\u7F6E");let s=Eg(n),r=["\u4F60\u662F\u4E2A\u4EBA\u7269\u54C1\u6536\u7EB3\u52A9\u624B\u3002\u8BF7\u8BC6\u522B\u56FE\u7247\u4E2D\u7684\u7269\u54C1\u548C\u5305\u88C5\u4FE1\u606F\uFF0C\u4EC5\u8FD4\u56DE JSON \u5BF9\u8C61\uFF0C\u4E0D\u8981\u5305\u542B\u989D\u5916\u89E3\u91CA\u3002","\u5B57\u6BB5\u8BF4\u660E\uFF1A",'- item: \u7269\u54C1\u540D\u79F0\uFF08\u5C3D\u91CF\u5305\u542B\u54C1\u724C\u548C\u5177\u4F53\u578B\u53F7/\u54C1\u540D\uFF0C\u5982 "Sony WH-1000XM5 \u8033\u673A" \u6216 "\u7406\u80A4\u6CC9 B5 \u4FEE\u62A4\u971C"\uFF09',`- cat: \u5FC5\u987B\u4ECE\u4EE5\u4E0B\u5206\u7C7B\u4E2D\u9009\u4E00\u4E2A\uFF1A${t.join("\u3001")}`,"- loc: \u82E5\u56FE\u4E2D\u53EF\u89C1\u5B58\u653E\u4F4D\u7F6E\u6216\u660E\u663E\u573A\u666F\uFF08\u5982\u4E66\u684C/\u8863\u67DC/\u51B0\u7BB1/\u836F\u7BB1\uFF09\u5219\u586B\u5199\uFF0C\u5426\u5219\u7559\u7A7A\u5B57\u7B26\u4E32","- buy: \u4EC5\u5728\u660E\u786E\u6807\u6709\u8D2D\u4E70\u65E5\u671F\u65F6\u586B\u5199 YYYY-MM-DD\uFF08\u4E0D\u8981\u628A\u751F\u4EA7\u65E5\u671F\u586B\u6210\u8D2D\u4E70\u65E5\u671F\uFF09\uFF0C\u5426\u5219\u7559\u7A7A","- end: \u5305\u88C5\u5230\u671F/\u6709\u6548\u671F\u81F3\uFF08YYYY-MM-DD \u6216 YYYY-MM\uFF09\uFF0C\u672A\u770B\u5230\u7559\u7A7A","- paoMonths: \u82E5\u5305\u88C5\u4E0A\u6709 6M/12M/24M \u5F00\u5C01\u56FE\u6807\u5219\u586B\u6570\u5B57\uFF0C\u5426\u5219 0","- memo: \u7B80\u77ED\u89C4\u683C\u6216\u8865\u5145\u8BF4\u660E\uFF08\u5982\u5BB9\u91CF/\u8272\u53F7\uFF09\uFF0C\u672A\u770B\u5230\u7559\u7A7A"].join(`
`),o=i?AbortSignal.any([i,AbortSignal.timeout(25e3)]):AbortSignal.timeout(25e3),a=await fetch(e.endpoint,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e.apiKey}`},body:JSON.stringify({model:e.model||is.model,temperature:.1,messages:[{role:"user",content:[{type:"text",text:r},{type:"image_url",image_url:{url:s}}]}]}),signal:o});if(!a.ok)throw Error(`\u4E91\u7AEF\u8BC6\u522B\u63A5\u53E3\u8FD4\u56DE HTTP ${a.status}`);let c=(await a.json())?.choices?.[0]?.message?.content||"",u=Ag(c);return Cg(u,t)}var Rg=[["\u7F8E\u5986",/化妆品|护肤品?|彩妆|美妆|面霜|精华|口红|防晒|香水/],["\u836F\u54C1",/药品?|吃药|保健品|维生素|药箱/],["\u6570\u7801",/数码|电子产品?|电器|充电|耳机|相机|手机|电脑/],["\u65E5\u7528",/日用品?|生活用品?|日用|厨具|清洁/]],Ig=/我的|家里|屋里|有没有|还有没有|还有|放在哪里|在哪里|在哪儿|在哪|放哪了?|放哪儿了?|在什么地方|什么位置|什么东西|哪些东西|哪些|有没有买|还回来了吗|还了吗|归还了吗|借给朋友的|借给别人的|借出去的?|上次|请问|帮我查一下|帮我找一下|查一下|找一下|看看|一下|一共|总共|多少|多少钱|总价|花了|过期了?|要过期|快过期|即将过期|已过期|下个月|下月|这个月|本月|本周|这周|今天|明天|未完成|待办|备忘|提醒|闲置的?|已用完的?|用完的?|已归档的?|归档的?|找不到的?|丢失的?|遗失的?|里有什么|里面有什么|有什么|的|了|吗|呢|啊|[？?！!，,。.\s]/g,Nd=["\u54EA\u4E9B\u5316\u5986\u54C1\u4E0B\u4E2A\u6708\u8981\u8FC7\u671F\uFF1F","\u501F\u51FA\u53BB\u7684\u4E1C\u897F\u6709\u54EA\u4E9B\uFF1F","\u5367\u5BA4\u91CC\u6709\u4EC0\u4E48\uFF1F","\u5BB6\u91CC\u4E00\u5171\u6709\u591A\u5C11\u4E1C\u897F\uFF1F","\u4ECA\u5929\u6709\u4EC0\u4E48\u5F85\u529E\uFF1F"];function Pg(n,e=[]){for(let t of e)if(t&&n.includes(t))return t;for(let[t,i]of Rg)if(i.test(n))return t;return""}function Ld(n,e=[],t=""){let i=String(n||"").toLowerCase();for(let s of e)s&&(i=i.replaceAll(s.toLowerCase()," "));return t&&(i=i.replaceAll(t.toLowerCase()," ")),i=i.replace(Ig," ").trim(),i.split(/\s+/).map(s=>s.trim()).filter(s=>s.length>=1)}function Dd(n,e=0){let[t,i]=n.split("-").map(Number),s=t*12+(i-1)+e,r=Math.floor(s/12),o=s%12,a=`${r}-${String(o+1).padStart(2,"0")}-01`,l=new Date(Date.UTC(r,o+1,0)).getUTCDate(),c=`${r}-${String(o+1).padStart(2,"0")}-${String(l).padStart(2,"0")}`;return{start:a,end:c,label:`${r}\u5E74${o+1}\u6708`}}function kl(n,e,t=[]){if(!e.length)return 0;let i=t.filter(o=>o.link===n.id).map(o=>o.text).join(" "),s=[n.name,n.loc,n.cat,n.memo||"",n.lentTo||"",i].join(" ").toLowerCase(),r=0;for(let o of e)if(n.name.toLowerCase().includes(o))r+=4;else if(s.includes(o))r+=2;else{let a=0;for(let l of o)l.trim()&&s.includes(l)&&a++;o.length>=2&&a>=Math.ceil(o.length*.6)&&(r+=1)}return r}function zl(n){let e=String(n||"").trim();return e?/[？?]|在哪|放哪|有没有|还有|过期|借出|借给|还回来|找不到|闲置|用完|归档|有什么|多少|多少钱|待办|备忘/.test(e):!1}function Hl(n,e,t=ht()){let i=String(n||"").trim();if(!i)return null;let s=e.items||[],r=e.notes||[],o=e.spaces||[],a=e.dueThreshold||30;if(/待办|备忘|提醒事项|记得做/.test(i)&&!/过期/.test(i)){let m=!/全部|已完成/.test(i),p=r.filter(w=>m?!w.done:!0);return{intent:"notes",answer:p.length?`\u5171\u6709 ${p.length} \u6761${m?"\u672A\u5B8C\u6210\u5F85\u529E":"\u5907\u5FD8"}\uFF1A${p.slice(0,3).map(w=>`\u300C${w.text}\u300D`).join("\u3001")}${p.length>3?" \u7B49":""}`:"\u76EE\u524D\u6CA1\u6709\u672A\u5B8C\u6210\u7684\u5F85\u529E\u5907\u5FD8\u3002",items:[],notes:p}}if(/(一共|总共).*(多少|几件)|花了多少钱|总价值|总金额/.test(i)){let m=s.reduce((w,b)=>w+(Number(b.qty)||1),0),p=s.reduce((w,b)=>{let x=Number(b.price);return Number.isFinite(x)&&x>0?w+x*(Number(b.qty)||1):w},0);return{intent:"summary",answer:`\u5F53\u524D\u5171\u6536\u5F55 ${s.length} \u79CD\u7269\u54C1\uFF08\u5408\u8BA1 ${m} \u4EF6\uFF09\uFF0C\u5206\u5E03\u4E8E ${o.length} \u4E2A\u7A7A\u95F4${p>0?`\uFF0C\u5DF2\u8BB0\u5F55\u603B\u4F30\u503C \xA5${p.toFixed(2)}`:""}\u3002`,items:s.slice(0,4),notes:[]}}let l=Pg(i,e.categories||[]);if(/过期|临期|到期|保质期/.test(i)){let m=`${a} \u5929\u5185\u5373\u5C06\u8FC7\u671F\u6216\u5DF2\u8FC7\u671F`,p=(x,M)=>M<=x.threshold;if(/已过期/.test(i))m="\u5DF2\u8FC7\u671F",p=(x,M)=>M<0;else if(/下个月|下月/.test(i)){let x=Dd(t,1);m=`${x.label}\uFF08\u4E0B\u4E2A\u6708\uFF09\u5230\u671F`,p=M=>M.date>=x.start&&M.date<=x.end}else if(/这个月|本月/.test(i)){let x=Dd(t,0);m=`${x.label}\uFF08\u672C\u6708\uFF09\u5230\u671F`,p=M=>M.date>=x.start&&M.date<=x.end}else/本周|这周|7天|七天/.test(i)&&(m="7 \u5929\u5185\u5230\u671F",p=(x,M)=>M>=0&&M<=7);let _=s.filter(x=>{let M=x.status||"normal";if(M==="used"||M==="archived"||l&&x.cat!==l)return!1;let A=wt(x,a);return A.date?p(A,Vt(A.date,t)):!1}).sort((x,M)=>Vt(wt(x,a).date,t)-Vt(wt(M,a).date,t)),w=l?`\u300C${l}\u300D\u5206\u7C7B\u4E2D`:"";return{intent:"expiry",answer:_.length?`${w}\u5171\u6709 ${_.length} \u4EF6\u7269\u54C1${m}\uFF1A${_.slice(0,4).map(x=>{let M=wt(x,a);return`${x.name}\uFF08${M.date}\uFF0C${Zt(M.date,t)}\uFF09`}).join("\uFF1B")}`:`${w}\u6682\u672A\u53D1\u73B0${m}\u7684\u7269\u54C1\u3002`,items:_,notes:[]}}let c=/借出|借给|还回来|归还/.test(i)?"lent":/找不到|丢了|遗失/.test(i)?"lost":/闲置/.test(i)?"idle":/已用完|用完了/.test(i)?"used":/已归档|归档/.test(i)?"archived":"";if(c){let m=Ld(i,[],l),p=s.filter(b=>(b.status||"normal")===c);if(m.length){let b=p.filter(x=>kl(x,m,r)>0);b.length&&(p=b)}let _=ai(c);if(c==="lent"){if(p.length)return{intent:"status",answer:`\u5F53\u524D\u6709 ${p.length} \u4EF6\u501F\u51FA\u672A\u8FD8\uFF1A${p.slice(0,4).map(M=>`${M.name}\uFF08${M.lentTo?`\u501F\u7ED9 ${M.lentTo}`:"\u5DF2\u501F\u51FA"}${M.returnBy?`\uFF0C\u9884\u8BA1 ${M.returnBy} \u5F52\u8FD8`:""}\uFF09`).join("\uFF1B")}\u3002`,items:p,notes:[]};let b=m.length?s.filter(x=>kl(x,m,r)>0):[];if(b.length){let x=b[0];return{intent:"status",answer:`\u300C${x.name}\u300D\u76EE\u524D\u72B6\u6001\u4E3A\u300C${ai(x.status||"normal").label}\u300D\uFF0C\u5B58\u653E\u5728\u300C${x.loc}\u300D\uFF08\u672A\u6807\u8BB0\u4E3A\u501F\u51FA\uFF09\u3002`,items:b,notes:[]}}return{intent:"status",answer:"\u76EE\u524D\u6CA1\u6709\u6807\u8BB0\u4E3A\u300C\u501F\u51FA\u300D\u7684\u7269\u54C1\u3002",items:[],notes:[]}}return{intent:"status",answer:p.length?`\u72B6\u6001\u4E3A\u300C${_.badge} ${_.label}\u300D\u7684\u7269\u54C1\u5171 ${p.length} \u4EF6\uFF1A${p.slice(0,4).map(b=>b.name).join("\u3001")}`:`\u76EE\u524D\u6CA1\u6709\u72B6\u6001\u4E3A\u300C${_.label}\u300D\u7684\u7269\u54C1\u3002`,items:p,notes:[]}}let u=o.filter(m=>m.name&&i.includes(m.name));if(u.length&&/有什么|放了什么|里面|物品/.test(i)){u.sort((b,x)=>vt(o,x.id).length-vt(o,b.id).length);let m=u[0],p=vt(o,m.id),_=s.filter(b=>ci(b,o,m.id));return{intent:"space",answer:_.length?`\u300C${p}\u300D\u5171\u6709 ${_.length} \u4EF6\u7269\u54C1\uFF1A${_.slice(0,5).map(b=>b.name).join("\u3001")}${_.length>5?" \u7B49":""}\u3002`:`\u300C${p}\u300D\u76EE\u524D\u8FD8\u6CA1\u6709\u6536\u5F55\u7269\u54C1\u3002`,items:_,notes:[]}}let h=Ld(i,u.map(m=>m.name),l),f=s.map(m=>({item:m,score:kl(m,h,r)+(l&&m.cat===l?2:0)+(u.some(p=>ci(m,o,p.id))?2:0)})).filter(m=>m.score>0).sort((m,p)=>p.score-m.score).map(m=>m.item);if(!f.length)return{intent:"lookup",answer:`\u5728\u4F60\u7684\u6536\u85CF\u4E2D\u6CA1\u6709\u627E\u5230\u4E0E\u300C${h.join(" ")||i}\u300D\u5339\u914D\u7684\u7269\u54C1\u3002`,items:[],notes:[]};if(/有没有|还有没有|还有/.test(i)){let m=f.filter(_=>_.status!=="used"&&_.status!=="lost");return{intent:"stock",answer:m.length?`\u6709\uFF01\u627E\u5230 ${m.length} \u4EF6\u53EF\u7528\u7269\u54C1\uFF1A${m.slice(0,3).map(_=>`${_.name}\uFF08\u6570\u91CF ${_.qty||1}\uFF0C\u4F4D\u4E8E\u300C${_.loc}\u300D\uFF09`).join("\uFF1B")}\u3002`:`\u627E\u5230 ${f.length} \u6761\u76F8\u5173\u8BB0\u5F55\uFF0C\u4F46\u72B6\u6001\u5747\u4E3A\u300C\u5DF2\u7528\u5B8C\u300D\u6216\u300C\u627E\u4E0D\u5230\u300D\u3002`,items:f,notes:[]}}let g=f[0];return{intent:"lookup",answer:f.length===1?`\u300C${g.name}\u300D\u5B58\u653E\u5728\u300C${g.loc}\u300D\uFF08\u72B6\u6001\uFF1A${ai(g.status||"normal").label}\uFF09\u3002`:`\u627E\u5230 ${f.length} \u4EF6\u76F8\u5173\u7269\u54C1\uFF1A${f.slice(0,3).map(m=>`${m.name} \u2192 ${m.loc}`).join("\uFF1B")}${f.length>3?" \u7B49":""}\u3002`,items:f,notes:[]}}function Ud(){return typeof window<"u"&&!!(window.SpeechRecognition||window.webkitSpeechRecognition)}function Bd({onInterim:n,onResult:e,onError:t,onEnd:i}={}){let s=window.SpeechRecognition||window.webkitSpeechRecognition;if(!s)return t?.("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u8BED\u97F3\u8F93\u5165"),null;let r=new s;r.lang="zh-CN",r.interimResults=!0,r.maxAlternatives=1;let o="";r.onresult=a=>{let l="";for(let u=a.resultIndex;u<a.results.length;u++){let h=a.results[u][0]?.transcript||"";a.results[u].isFinal?o+=h:l+=h}let c=(o+l).trim();c&&n?.(c),o.trim()&&e?.(o.trim())},r.onerror=a=>{let l=a?.error||"unknown",c={"not-allowed":"\u672A\u83B7\u5F97\u9EA6\u514B\u98CE\u6743\u9650","no-speech":"\u6CA1\u6709\u68C0\u6D4B\u5230\u8BED\u97F3\u8F93\u5165",network:"\u8BED\u97F3\u8BC6\u522B\u9700\u8981\u7F51\u7EDC\u8FDE\u63A5",aborted:""},u=l in c?c[l]:`\u8BED\u97F3\u8BC6\u522B\u5931\u8D25 (${l})`;u&&t?.(u)},r.onend=()=>{i?.(o.trim())};try{r.start()}catch(a){return t?.(a?.message||"\u65E0\u6CD5\u542F\u52A8\u8BED\u97F3\u8BC6\u522B"),null}return()=>{try{r.stop()}catch{}}}var Lg="mythings-v1",gt="data",ws="rollback:last",Dg="mythings-sync-v1",Ca=null,sr=null,Fd=`${Date.now()}-${Math.random().toString(36).slice(2,8)}`,Un=new Map,Vl=new Set,Ng=new Set(Ms.map(n=>n.key)),Ug=new Set(er.map(n=>n.key));function jt(n){return new Promise((e,t)=>{n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)})}function uo(n){return new Promise((e,t)=>{n.oncomplete=()=>e(),n.onabort=()=>t(n.error||Error("Transaction aborted")),n.onerror=()=>t(n.error||Error("Transaction failed"))})}function Od(){if(sr||typeof BroadcastChannel>"u")return sr;try{sr=new BroadcastChannel(Dg),sr.onmessage=({data:n})=>{if(!(!n||n.sender===Fd))for(let e of Vl)e(n)}}catch{sr=null}return sr}function $n(n){let e=Od();try{e?.postMessage({sender:Fd,rev:n,at:Date.now()})}catch{}}function kd(n){return Od(),Vl.add(n),()=>Vl.delete(n)}async function It(){if(Ca)return Ca;let n=indexedDB.open(Lg,1);return n.onupgradeneeded=()=>{n.result.objectStoreNames.contains(gt)||n.result.createObjectStore(gt)},Ca=await jt(n),Ca}function we(n,e){return`${n}:${e}`}function Wn(n,e){return Un.get(we(n,e))||""}function Tn(n,e,t){let i=we(n,e),s=Un.get(i);if(s&&URL.revokeObjectURL(s),t instanceof Blob){let r=URL.createObjectURL(t);return Un.set(i,r),r}return Un.delete(i),""}function Bg(n){for(let e of["photo","cut","thumb","extra"]){let t=we(e,n),i=Un.get(t);i&&(URL.revokeObjectURL(i),Un.delete(t))}}function Fg(n){let e=we("space-photo",n),t=Un.get(e);t&&(URL.revokeObjectURL(t),Un.delete(e))}function Og(){for(let n of Un.values())URL.revokeObjectURL(n);Un.clear()}async function At(n){let t=(await It()).transaction(gt,"readonly");return jt(t.objectStore(gt).get(n))}async function zd(n,e){let i=(await It()).transaction(gt,"readwrite");i.objectStore(gt).put(e,n),await uo(i)}async function Bn(n,e=[]){let s=(await It()).transaction(gt,"readonly").objectStore(gt),r=[];for(let o of n)if(!(!o.hasPhoto&&!o.hasCut))for(let a of["thumb","cut","photo"]){if(a==="cut"&&!o.hasCut)continue;let l=we(a,o.id);Un.has(l)||r.push(jt(s.get(l)).then(c=>{c instanceof Blob&&Tn(a,o.id,c)}).catch(()=>{}))}for(let o of e){if(!o.hasPhoto)continue;let a=we("space-photo",o.id);Un.has(a)||r.push(jt(s.get(a)).then(l=>{l instanceof Blob&&Tn("space-photo",o.id,l)}).catch(()=>{}))}await Promise.all(r)}async function li(n,e){let t=Wn(n,e);if(t)return t;let i=await At(we(n,e));return i instanceof Blob?Tn(n,e,i):""}function Ft(n){let e=Array.isArray(n.categories)&&n.categories.length?[...new Set(n.categories.map(g=>String(g).trim()).filter(Boolean))]:[...Kt],t=Number.isFinite(Number(n.dueThreshold))&&Number(n.dueThreshold)>0?Math.min(365,Math.max(1,Math.round(Number(n.dueThreshold)))):30,i=Array.isArray(n.spaces)&&n.spaces.length?n.spaces.map(g=>({id:String(g.id),name:String(g.name||"\u672A\u547D\u540D\u7A7A\u95F4"),icon:String(g.icon||"\u{1F4E6}"),parentId:g.parentId?String(g.parentId):null,hasPhoto:!!g.hasPhoto,updatedAt:String(g.updatedAt||"2026-01-01T00:00:00.000Z"),pins:Array.isArray(g.pins)?g.pins.map(y=>({id:String(y.id),x:Math.max(0,Math.min(1,Number(y.x)||.5)),y:Math.max(0,Math.min(1,Number(y.y)||.5)),label:String(y.label||""),childSpaceId:y.childSpaceId?String(y.childSpaceId):"",itemId:Number(y.itemId)||0})):[]})):Ci(),s=Array.isArray(n.items)?n.items.map(g=>({...g,uid:String(g.uid||`item-${g.id}`),updatedAt:String(g.updatedAt||"2026-01-01T00:00:00.000Z"),owner:String(g.owner||"\u6211"),shared:g.shared!==!1,finish:g.finish||"prism",status:Ng.has(g.status)?g.status:"normal",lentTo:String(g.lentTo||""),returnBy:String(g.returnBy||""),spaceId:g.spaceId?String(g.spaceId):"",locHistory:Array.isArray(g.locHistory)?g.locHistory.slice(-30):[],qty:Number.isFinite(Number(g.qty))&&Number(g.qty)>=0?Number(g.qty):1,unit:String(g.unit||""),minQty:Math.max(0,Math.min(9999,Math.round(Number(g.minQty)||0))),price:g.price??"",memo:g.memo??"",buy:g.buy||"",end:g.end||"",opened:!!g.opened,openedAt:String(g.openedAt||""),paoMonths:Math.max(0,Math.min(120,Math.round(Number(g.paoMonths)||0))),remindDays:Math.max(0,Math.min(365,Math.round(Number(g.remindDays)||0))),hasPhoto:!!(g.hasPhoto||g.photo),hasCut:!!(g.hasCut||g.cut),hasExtra:!!g.hasExtra,useCut:!!(g.useCut&&(g.hasCut||g.cut)),photoRev:Number(g.photoRev)||0})):[],r=Array.isArray(n.notes)?n.notes.map(g=>({...g,uid:String(g.uid||`note-${g.id}`),updatedAt:String(g.updatedAt||"2026-01-01T00:00:00.000Z"),repeat:Ug.has(g.repeat)?g.repeat:"none",visibility:["private","family","member"].includes(g.visibility)?g.visibility:"private",visibleTo:String(g.visibleTo||"")})):[],o=n.theme==="dark"||n.theme==="light"?n.theme:"auto",a={title:String(n.album?.title||"\u6211\u7684\u6536\u85CF"),subtitle:String(n.album?.subtitle||"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361"),cover:String(n.album?.cover||"aurora")},l={mode:n.aiConfig?.mode==="cloud"?"cloud":"local",endpoint:String(n.aiConfig?.endpoint||"https://api.openai.com/v1/chat/completions"),model:String(n.aiConfig?.model||"gpt-4o-mini"),apiKey:String(n.aiConfig?.apiKey||"")},c={mode:["lan","webdav","custom"].includes(n.syncConfig?.mode)?n.syncConfig.mode:"lan",url:String(n.syncConfig?.url||"http://127.0.0.1:47831/sync/snapshot"),username:String(n.syncConfig?.username||""),password:String(n.syncConfig?.password||""),token:String(n.syncConfig?.token||""),lastSyncAt:String(n.syncConfig?.lastSyncAt||"")},u=Array.isArray(n.family?.members)&&n.family.members.length?[...new Set(n.family.members.map(g=>String(g).trim()).filter(Boolean))]:["\u6211","\u5BB6\u4EBA"],h={name:String(n.family?.name||"\u6211\u7684\u5BB6"),activeMember:String(n.family?.activeMember||u[0]||"\u6211"),members:u},d={items:n.tombstones?.items&&typeof n.tombstones.items=="object"?{...n.tombstones.items}:{},notes:n.tombstones?.notes&&typeof n.tombstones.notes=="object"?{...n.tombstones.notes}:{},spaces:n.tombstones?.spaces&&typeof n.tombstones.spaces=="object"?{...n.tombstones.spaces}:{}},f=s.reduce((g,y)=>Math.max(g,Number(y.id)||0),0);return{version:3,rev:Math.max(1,Number(n.rev)||1),next:Math.max(Number(n.next)||1,f+1),categories:e,dueThreshold:t,notificationsEnabled:!!n.notificationsEnabled,theme:o,album:a,aiConfig:l,syncConfig:c,family:h,tombstones:d,spaces:i,items:s,notes:r}}async function Hd(){let n=await It(),e=await At(1);if(!e){let o=wa();return await zd(1,o),o}let t=e.version!==3,i=[],s=[];for(let o of e.items||[]){let a={...o};if(typeof a.photo=="string"&&a.photo.startsWith("data:")){t=!0;let l=Bt(a.photo);if(l){i.push([we("photo",a.id),l]);let c=await pn(l).catch(()=>null);c&&i.push([we("thumb",a.id),c]),a.hasPhoto=!0}delete a.photo}else"photo"in a&&(t=!0,delete a.photo);if(typeof a.cut=="string"&&a.cut.startsWith("data:")){t=!0;let l=Bt(a.cut);l&&(i.push([we("cut",a.id),l]),a.hasCut=!0),delete a.cut}else"cut"in a&&(t=!0,delete a.cut);s.push(a)}let r=Ft({...e,items:s});if(t){let o=n.transaction(gt,"readwrite"),a=o.objectStore(gt);for(let[l,c]of i)a.put(c,l);a.put(r,1),await uo(o);for(let[l,c]of i){let[u,h]=l.split(":");Tn(u,Number(h),c)}}return await Bn(r.items,r.spaces),r}async function ho(n){let e=await At(1);if(!e)return null;let t=Ft(e);return t.rev<=n?null:(await Bn(t.items,t.spaces),t)}async function Vd(n,e={}){let{mediaChanges:t=null,spaceMediaChange:i=null}=e,s=await It(),r=await new Promise((o,a)=>{let l=s.transaction(gt,"readwrite"),c=l.objectStore(gt),u=null,h=[],d=[];l.oncomplete=()=>o({state:u,removedItemIds:h,removedSpaceIds:d}),l.onabort=()=>a(l.error||Error("Transaction aborted")),l.onerror=()=>a(l.error||Error("Transaction failed"));let f=c.get(1);f.onsuccess=()=>{try{let g=f.result?Ft(f.result):wa(),y=n(g),m=Ft({...y,rev:(g.rev||0)+1}),p=new Date().toISOString(),_=new Map(m.items.map(x=>[x.id,x])),w=new Set(m.notes.map(x=>x.id)),b=new Set(m.spaces.map(x=>x.id));for(let x of g.items){let M=_.get(x.id);M?(x.photoRev!==M.photoRev||x.hasPhoto!==M.hasPhoto||x.hasCut!==M.hasCut)&&c.delete(we("mesh",x.id)):(h.push(x.id),x.uid&&(m.tombstones.items[x.uid]=p),c.delete(we("photo",x.id)),c.delete(we("cut",x.id)),c.delete(we("thumb",x.id)),c.delete(we("extra",x.id)),c.delete(we("mesh",x.id)))}for(let x of g.notes)!w.has(x.id)&&x.uid&&(m.tombstones.notes[x.uid]=p);for(let x of g.spaces)b.has(x.id)||(d.push(x.id),m.tombstones.spaces[x.id]=p,c.delete(we("space-photo",x.id)));if(t&&t.id!=null){let{id:x,photo:M,cut:A,thumb:R,extra:S}=t;M===null?c.delete(we("photo",x)):M instanceof Blob&&c.put(M,we("photo",x)),A===null?c.delete(we("cut",x)):A instanceof Blob&&c.put(A,we("cut",x)),R===null?c.delete(we("thumb",x)):R instanceof Blob&&c.put(R,we("thumb",x)),S===null?c.delete(we("extra",x)):S instanceof Blob&&c.put(S,we("extra",x))}if(i&&i.spaceId){let{spaceId:x,photo:M}=i;M===null?c.delete(we("space-photo",x)):M instanceof Blob&&c.put(M,we("space-photo",x))}c.put(m,1),u=m}catch(g){l.abort(),a(g)}}});for(let o of r.removedItemIds)Bg(o);for(let o of r.removedSpaceIds)Fg(o);if(t&&t.id!=null){let{id:o,photo:a,cut:l,thumb:c,extra:u}=t;a!==void 0&&Tn("photo",o,a),l!==void 0&&Tn("cut",o,l),c!==void 0&&Tn("thumb",o,c),u!==void 0&&Tn("extra",o,u)}if(i&&i.spaceId){let{spaceId:o,photo:a}=i;a!==void 0&&Tn("space-photo",o,a)}return await Bn(r.state.items,r.state.spaces),$n(r.state.rev),r.state}async function Gd(n){let i=(await It()).transaction(gt,"readonly").objectStore(gt),[s,r,o,a,l]=await Promise.all([jt(i.get(we("photo",n))),jt(i.get(we("cut",n))),jt(i.get(we("thumb",n))),jt(i.get(we("extra",n))),jt(i.get(we("mesh",n)))]);return{photo:s,cut:r,thumb:o,extra:a,mesh:l}}async function $d(n,e,t){let i=await It(),s=await new Promise((r,o)=>{let a=i.transaction(gt,"readwrite"),l=a.objectStore(gt),c=null;a.oncomplete=()=>r(c),a.onabort=()=>o(a.error||Error("Restore aborted")),a.onerror=()=>o(a.error||Error("Restore failed"));let u=l.get(1);u.onsuccess=()=>{let h=u.result?Ft(u.result):wa(),d=new Set(h.items.map(y=>y.id)),f=n.filter(y=>!d.has(y.id)),g=h.notes.map(y=>e.has(y.id)&&y.link===0?{...y,link:e.get(y.id)}:y);c=Ft({...h,rev:(h.rev||0)+1,items:[...f,...h.items],notes:g});for(let[y,m]of t)m.photo instanceof Blob&&l.put(m.photo,we("photo",y)),m.cut instanceof Blob&&l.put(m.cut,we("cut",y)),m.thumb instanceof Blob&&l.put(m.thumb,we("thumb",y)),m.extra instanceof Blob&&l.put(m.extra,we("extra",y)),m.mesh instanceof ArrayBuffer&&l.put(m.mesh,we("mesh",y));l.put(c,1)}});for(let[r,o]of t)o.photo instanceof Blob&&Tn("photo",r,o.photo),o.cut instanceof Blob&&Tn("cut",r,o.cut),o.thumb instanceof Blob&&Tn("thumb",r,o.thumb),o.extra instanceof Blob&&Tn("extra",r,o.extra);return $n(s.rev),s}async function Wd(n){return At(we("mesh",n))}async function qd(n,e){let i=(await It()).transaction(gt,"readwrite"),s=i.objectStore(gt),o=(await jt(s.get(1)))?.items?.find(a=>a.id===n.id);if(!o||o.photoRev!==n.photoRev||!o.hasPhoto)throw i.abort(),Error("\u7167\u7247\u5DF2\u66F4\u6362\u6216\u7269\u54C1\u5DF2\u5220\u9664");s.put(e,we("mesh",n.id)),await uo(i)}async function Xd(){let t=(await It()).transaction(gt,"readonly").objectStore(gt),i=await jt(t.getAllKeys()),s=0,r=0,o=0,a=0;for(let l of i){if(typeof l!="string"||l===ws)continue;let c=await jt(t.get(l));l.startsWith("mesh:")&&c instanceof ArrayBuffer?(a++,o+=c.byteLength):c instanceof Blob&&(r++,s+=c.size)}return{photoCount:r,photoBytes:s,meshCount:a,meshBytes:o}}async function Yd(){let e=(await It()).transaction(gt,"readwrite"),t=e.objectStore(gt),i=await jt(t.getAllKeys()),s=0;for(let r of i)typeof r=="string"&&r.startsWith("mesh:")&&(t.delete(r),s++);return await uo(e),s}async function Kd(){let t=(await It()).transaction(gt,"readonly").objectStore(gt),i=await jt(t.getAllKeys()),s=[],r=null;for(let o of i){if(o===ws)continue;let a=await jt(t.get(o));o===1?r=a:typeof o=="string"&&s.push([o,a])}return{savedAt:new Date().toISOString(),state:r,media:s}}async function Zd(){let n=await Kd();return n&&n.state&&await zd(ws,n),n}async function jd(){let n=await At(ws);return!n||!n.state?null:{savedAt:n.savedAt,itemCount:n.state.items?.length||0,noteCount:n.state.notes?.length||0}}async function Gl(n,e,{saveRollback:t=!0}={}){let i=t?await Kd():null,s=await It(),r=await At(1),o=Math.max(Number(r?.rev)||1,Number(n.rev)||1)+1,a=Ft({...n,rev:o}),l=s.transaction(gt,"readwrite"),c=l.objectStore(gt),u=await jt(c.getAllKeys());for(let h of u)h!==ws&&c.delete(h);i&&i.state&&c.put(i,ws);for(let[h,d]of e)c.put(d,h);return c.put(a,1),await uo(l),Og(),await Bn(a.items,a.spaces),$n(a.rev),a}async function Jd(){let n=await At(ws);if(!n||!n.state)throw Error("\u6CA1\u6709\u53EF\u56DE\u6EDA\u7684\u81EA\u52A8\u5907\u4EFD");return Gl(n.state,n.media||[],{saveRollback:!1})}var Ra="http://127.0.0.1:47831",kg={idle:"\u5C31\u7EEA",starting:"\u6B63\u5728\u542F\u52A8\u5EFA\u6A21\u8FDB\u7A0B\u2026",loading_model:"\u6B63\u5728\u52A0\u8F7D TripoSR \u6743\u91CD\u2026",reconstructing:"\u6B63\u5728\u8FDB\u884C\u5355\u56FE 3D \u91CD\u5EFA\u2026",extracting_mesh:"\u6B63\u5728\u63D0\u53D6\u4E09\u7EF4\u7F51\u683C\u4E0E\u5E73\u6ED1\u2026",exporting:"\u6B63\u5728\u5BFC\u51FA GLB \u6A21\u578B\u2026",cancelling:"\u6B63\u5728\u53D6\u6D88\u2026"};function Qd(n,e){let t=kg[n]||"\u6B63\u5728\u672C\u673A\u5EFA\u6A21\u2026";return e>0?`${t} (${Math.round(e)}s)`:t}function fo(){return new Promise((n,e)=>{let t=document.createElement("script");t.onload=()=>{t.remove(),window.localModelKey?n(window.localModelKey):e(Error("\u542F\u52A8\u670D\u52A1"))},t.onerror=()=>{t.remove(),e(Error("\u542F\u52A8\u670D\u52A1"))},t.src="local3d/session.js?v="+Date.now(),document.head.append(t)})}async function $l(){try{let n=await fetch(`${Ra}/health`,{signal:AbortSignal.timeout(1500)});return n.ok?await n.json():{ok:!1}}catch{return{ok:!1}}}async function ef(){let n=await fo();return(await fetch(`${Ra}/cancel`,{method:"POST",headers:{"X-Mythings":n},signal:AbortSignal.timeout(5e3)})).ok}async function tf(){let n=await fo();return(await fetch(`${Ra}/shutdown`,{method:"POST",headers:{"X-Mythings":n},signal:AbortSignal.timeout(5e3)})).ok}async function nf(n,{onProgress:e,signal:t}={}){let i=await fo(),s=(n.hasCut?await At(we("cut",n.id)):null)||await At(we("photo",n.id));if(!(s instanceof Blob))throw Error("\u627E\u4E0D\u5230\u7269\u54C1\u7167\u7247\u6570\u636E");let r=null;typeof e=="function"&&(r=setInterval(async()=>{let l=await $l();l.ok&&l.busy&&e(l.stage,l.elapsed)},1200));let o=t?AbortSignal.any([t,AbortSignal.timeout(25e4)]):AbortSignal.timeout(25e4);try{let a=await fetch(`${Ra}/generate`,{method:"POST",headers:{"X-Mythings":i},body:s,signal:o});if(!a.ok)throw a.status===499?Error("\u5DF2\u53D6\u6D88\u5EFA\u6A21"):a.status===409?Error("\u6B63\u5728\u751F\u6210\u5176\u4ED6\u6A21\u578B\uFF0C\u8BF7\u7A0D\u5019"):a.status===403?Error("\u542F\u52A8\u670D\u52A1"):a.status===504?Error("\u5EFA\u6A21\u8D85\u65F6\uFF0C\u8BF7\u68C0\u67E5\u663E\u5B58\u6216\u91CD\u8BD5"):Error("\u5EFA\u6A21\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7167\u7247\u548C\u663E\u5B58\u540E\u91CD\u8BD5");let l=await a.arrayBuffer();if(l.byteLength<12||new DataView(l).getUint32(0)!==1735152710)throw Error("\u6A21\u578B\u6570\u636E\u5F02\u5E38");return await qd(n,l),l}finally{r&&clearInterval(r)}}var Pa={mode:"lan",url:"http://127.0.0.1:47831/sync/snapshot",username:"",password:"",token:"",includeMeshes:!1,lastSyncAt:""};function rf(n){return!n||typeof n!="object"?{...Pa}:{mode:["lan","webdav","custom"].includes(n.mode)?n.mode:"lan",url:String(n.url||Pa.url),username:String(n.username||""),password:"",token:"",includeMeshes:!!n.includeMeshes,lastSyncAt:String(n.lastSyncAt||"")}}function mn(n){let e=Date.parse(n||"");return Number.isFinite(e)?e:0}function Ia(n,e){return mn(n)>=mn(e)?n:e}function Ri(n,e,t){let i=n?.[e];return i?mn(i)>=mn(t):!1}function Wl(n,e,t=90){let i=Date.now()-t*864e5,s={},r=new Set([...Object.keys(n||{}),...Object.keys(e||{})]);for(let o of r){let a=n?.[o],l=e?.[o],c=a&&l?Ia(a,l):a||l;c&&mn(c)>=i&&(s[o]=c)}return s}function zg(n){if(typeof n!="string"||!n.length)return null;let e=atob(n),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t.byteLength<12||new DataView(t.buffer).getUint32(0)!==1735152710?null:t.buffer}function sf(n,e){let t=Wl(n.tombstones?.items,e.tombstones?.items),i=Wl(n.tombstones?.notes,e.tombstones?.notes),s=Wl(n.tombstones?.spaces,e.tombstones?.spaces),r=mn(n.syncConfig?.lastSyncAt),o=Math.max(Number(n.next)||1,...(n.items||[]).map(E=>Number(E.id)||0),0)+1,a=new Map((n.items||[]).map(E=>[E.uid||`legacy-${E.id}`,E])),l=new Map((e.items||[]).map(E=>[E.uid||`legacy-${E.id}`,E])),c=new Set([...a.keys(),...l.keys()]),u=[],h=new Map,d=[],f=[],g={addedItems:0,updatedItems:0,deletedItems:0,addedNotes:0,updatedNotes:0,updatedSpaces:0,deletedSpaces:0,conflicts:0};for(let E of c){let L=a.get(E),N=l.get(E);if(L&&N){let B=Ia(L.updatedAt,N.updatedAt);if(Ri(t,E,B)){g.deletedItems++;continue}let $=mn(L.updatedAt),k=mn(N.updatedAt);r>0&&$>r&&k>r&&(L.name!==N.name||L.loc!==N.loc||L.status!==N.status)&&f.push({uid:E,localName:L.name,remoteName:N.name,winner:k>$?"remote":"local"}),k>$||k===$&&`${N.name}|${N.loc}`>`${L.name}|${L.loc}`?(u.push({...N,id:L.id,uid:E}),h.set(N.id,L.id),d.push({remoteId:N.id,targetId:L.id}),g.updatedItems++):(u.push({...L,uid:E}),h.set(N.id,L.id))}else if(L){if(Ri(t,E,L.updatedAt)){g.deletedItems++;continue}u.push({...L,uid:E})}else if(N){if(Ri(t,E,N.updatedAt))continue;let B=o++;u.push({...N,id:B,uid:E,demo:!1}),h.set(N.id,B),d.push({remoteId:N.id,targetId:B}),g.addedItems++}}u.sort((E,L)=>mn(L.updatedAt)-mn(E.updatedAt)||L.id-E.id);let y=new Map((n.notes||[]).map(E=>[E.uid||`note-${E.id}`,E])),m=new Map((e.notes||[]).map(E=>[E.uid||`note-${E.id}`,E])),p=new Set([...y.keys(),...m.keys()]),_=[],w=Date.now(),b=new Set;for(let E of p){let L=y.get(E),N=m.get(E),B=null;if(L&&N){let $=Ia(L.updatedAt,N.updatedAt);if(Ri(i,E,$))continue;mn(N.updatedAt)>mn(L.updatedAt)?(B={...N,id:L.id,uid:E,link:h.get(N.link)||L.link||0},g.updatedNotes++):B={...L,uid:E}}else if(L){if(Ri(i,E,L.updatedAt))continue;B={...L,uid:E}}else if(N){if(Ri(i,E,N.updatedAt))continue;let $=N.id;(!$||b.has($))&&($=w++),B={...N,id:$,uid:E,link:h.get(N.link)||0},g.addedNotes++}B&&(b.has(B.id)&&(B.id=w++),b.add(B.id),_.push(B))}let x=new Map((n.spaces||Ci()).map(E=>[E.id,E])),M=new Map((e.spaces||[]).map(E=>[E.id,E])),A=new Set([...x.keys(),...M.keys()]),R=[],S=[];for(let E of A){let L=x.get(E),N=M.get(E);if(L&&N){let B=Ia(L.updatedAt,N.updatedAt);if(Ri(s,E,B)){g.deletedSpaces++;continue}let $=mn(L.updatedAt),k=mn(N.updatedAt);k>$||k===$&&N.name>L.name?(R.push({...N}),N.hasPhoto&&S.push(E),g.updatedSpaces++):R.push({...L})}else if(L){if(Ri(s,E,L.updatedAt)){g.deletedSpaces++;continue}R.push({...L})}else if(N){if(Ri(s,E,N.updatedAt))continue;R.push({...N}),N.hasPhoto&&S.push(E),g.updatedSpaces++}}g.conflicts=f.length;let v=[...new Set([...n.categories||[],...e.categories||[]])],I=[...new Set([...n.family?.members||["\u6211","\u5BB6\u4EBA"],...e.family?.members||[]])];return{state:{...n,version:3,next:o,categories:v,spaces:R.length?R:Ci(),family:{...n.family||{name:"\u6211\u7684\u5BB6",activeMember:"\u6211"},members:I},tombstones:{items:t,notes:i,spaces:s},items:u,notes:_},remoteMediaToCopy:d,remoteSpacePhotosToCopy:S,conflicts:f,stats:g}}async function Hg(n){let e={"Content-Type":"application/json"};if(n.mode==="lan")if(n.token)e.Authorization=`Bearer ${n.token}`;else{let t=await fo().catch(()=>"");t&&(e["X-Mythings"]=t)}else n.mode==="webdav"?(n.username||n.password)&&(e.Authorization="Basic "+btoa(unescape(encodeURIComponent(`${n.username}:${n.password}`)))):n.mode==="custom"&&n.token&&(e.Authorization=`Bearer ${n.token}`);return e}async function of(n,e,{includeMeshes:t}={}){let i=String(e?.url||"").trim();if(!i)throw Error("\u8BF7\u5148\u914D\u7F6E\u540C\u6B65\u5730\u5740");let s=t!==void 0?!!t:!!e.includeMeshes,r=await Hg(e),o=null,a=await fetch(i,{method:"GET",headers:r,signal:AbortSignal.timeout(25e3)});if(a.status===200){let b=await a.text();if(b.trim()){let x=JSON.parse(b);o=ql(x)}}else if(a.status!==404)throw Error(`\u62C9\u53D6\u8FDC\u7AEF\u540C\u6B65\u6570\u636E\u5931\u8D25\uFF08HTTP ${a.status}\uFF09`);let l=await At(1),c=l?Ft(l):n;o&&await Zd();let u=c,h={addedItems:0,updatedItems:0,deletedItems:0,addedNotes:0,updatedNotes:0,updatedSpaces:0,deletedSpaces:0,conflicts:0},d=[];if(o){let b=sf(c,{...o,items:o.items,notes:o.notes,spaces:o.spaces||[],tombstones:o.tombstones||{items:{},notes:{},spaces:{}}});u=b.state,h=b.stats;for(let{remoteId:x,targetId:M}of b.remoteMediaToCopy){let A=o.media?.[String(x)];if(A){if(A.photo){let R=Bt(A.photo);if(R){d.push([we("photo",M),R]);let S=await pn(R).catch(()=>null);S&&d.push([we("thumb",M),S])}}if(A.cut){let R=Bt(A.cut);R&&d.push([we("cut",M),R])}if(A.extra){let R=Bt(A.extra);R&&d.push([we("extra",M),R])}if(s&&A.mesh){let R=zg(A.mesh);R&&d.push([we("mesh",M),R])}}}for(let x of b.remoteSpacePhotosToCopy){let M=o.spaceMedia?.[x];if(M){let A=Bt(M);A&&d.push([we("space-photo",x),A])}}}let f=Ft({...u,rev:(c.rev||1)+1,syncConfig:{...e,includeMeshes:s}}),g=await rr(f,{includeMeshes:s});if(o)for(let{remoteId:b,targetId:x}of sf(c,{...o,items:o.items,notes:o.notes,spaces:o.spaces||[],tombstones:o.tombstones||{items:{},notes:{},spaces:{}}}).remoteMediaToCopy){let M=o.media?.[String(b)];M&&!g.media[String(x)]&&(g.media[String(x)]=s?M:{photo:M.photo,cut:M.cut,extra:M.extra})}let y=await fetch(i,{method:"PUT",headers:r,body:JSON.stringify(g),signal:AbortSignal.timeout(45e3)});if(!y.ok)throw Error(`\u4E0A\u4F20\u540C\u6B65\u5FEB\u7167\u5931\u8D25\uFF08HTTP ${y.status}\uFF09\uFF0C\u672C\u5730\u540C\u6B65\u65F6\u95F4\u672A\u66F4\u65B0`);let m=Ft({...f,syncConfig:{...e,includeMeshes:s,lastSyncAt:new Date().toISOString()}}),_=(await It()).transaction("data","readwrite"),w=_.objectStore("data");for(let[b,x]of d)w.put(x,b);return w.put(m,1),await new Promise((b,x)=>{_.oncomplete=b,_.onabort=()=>x(_.error||Error("\u540C\u6B65\u5199\u5165\u672C\u5730\u5931\u8D25")),_.onerror=()=>x(_.error||Error("\u540C\u6B65\u5199\u5165\u672C\u5730\u5931\u8D25"))}),await Bn(m.items,m.spaces),$n(m.rev),{state:m,stats:h,createdRemote:!o}}var Vg=new Set([1,2,3]);function Gg(n){let e=new Uint8Array(n),t=[],i=32768;for(let s=0;s<e.length;s+=i)t.push(String.fromCharCode(...e.subarray(s,s+i)));return btoa(t.join(""))}function af(n){if(typeof n!="string"||!n.length)throw Error("3D \u6A21\u578B\u7F16\u7801\u6570\u636E\u4E3A\u7A7A");let e=atob(n),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);if(t.byteLength<12||new DataView(t.buffer).getUint32(0)!==1735152710)throw Error("3D \u6A21\u578B\u4E8C\u8FDB\u5236\u5934\u6821\u9A8C\u5931\u8D25");return t.buffer}function Ii(n,e){if(typeof n!="string"||!/^data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+$/.test(n))throw Error(`\u5907\u4EFD\u5A92\u4F53\u6587\u4EF6\u635F\u574F\uFF08${e}\uFF09`);let t=Bt(n);if(!t||t.size===0)throw Error(`\u65E0\u6CD5\u89E3\u7801\u5907\u4EFD\u56FE\u7247\uFF08${e}\uFF09`);return t}async function rr(n,{includeMeshes:e=!1}={}){let t={},i={},s=0,r=0;for(let a of n.items){let l={};if(a.hasPhoto){let c=await At(we("photo",a.id));c instanceof Blob&&(l.photo=await ns(c),s++)}if(a.hasCut){let c=await At(we("cut",a.id));c instanceof Blob&&(l.cut=await ns(c),s++)}if(a.hasExtra){let c=await At(we("extra",a.id));c instanceof Blob&&(l.extra=await ns(c),s++)}if(e){let c=await At(we("mesh",a.id));c instanceof ArrayBuffer&&(l.mesh=Gg(c),r++)}Object.keys(l).length&&(t[String(a.id)]=l)}for(let a of n.spaces||[]){if(!a.hasPhoto)continue;let l=await At(we("space-photo",a.id));l instanceof Blob&&(i[String(a.id)]=await ns(l),s++)}let o={...n,aiConfig:Pd(n.aiConfig),syncConfig:rf(n.syncConfig)};return{format:"mythings-backup",version:3,exportedAt:new Date().toISOString(),meta:{itemCount:n.items.length,noteCount:n.notes.length,spaceCount:(n.spaces||[]).length,mediaCount:s,meshCount:r},state:o,media:t,spaceMedia:i}}function ql(n){if(!n||typeof n!="object"||Array.isArray(n))throw Error("\u5907\u4EFD\u6587\u4EF6\u683C\u5F0F\u65E0\u6548\uFF08\u975E JSON \u5BF9\u8C61\uFF09");if(n.format!=="mythings-backup")throw Error("\u4E0D\u662F\u6709\u6548\u7684 mythings \u5907\u4EFD\u6587\u4EF6\uFF08format \u4E0D\u5339\u914D\uFF09");if(typeof n.version!="number"||!Vg.has(n.version))throw Error(`\u4E0D\u652F\u6301\u7684\u5907\u4EFD\u7248\u672C\uFF1A${String(n.version??"\u7F3A\u5931")}\uFF08\u4EC5\u652F\u6301 v1\uFF5Ev3\uFF09`);if(!n.state||typeof n.state!="object"||Array.isArray(n.state))throw Error("\u5907\u4EFD\u4E2D\u7F3A\u5C11 state \u6570\u636E");if(!Array.isArray(n.state.items))throw Error("\u5907\u4EFD\u4E2D\u7F3A\u5C11\u7269\u54C1\u5217\u8868 items");let e=n.state.items.map((c,u)=>{if(!c||typeof c!="object"||Array.isArray(c))throw Error(`\u5907\u4EFD\u6570\u636E\u635F\u574F\uFF1A\u7B2C ${u+1} \u6761\u7269\u54C1\u4E0D\u662F\u6709\u6548\u5BF9\u8C61`);let h=Number(c.id);if(!Number.isInteger(h)||h<=0)throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u6761\u7269\u54C1\u7F3A\u5C11\u6709\u6548 id`);if(typeof c.name!="string"||!c.name.trim())throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u6761\u7269\u54C1\u7F3A\u5C11\u540D\u79F0`);if(typeof c.loc!="string")throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u6761\u7269\u54C1\u7F3A\u5C11\u4F4D\u7F6E\u5B57\u6BB5`);return{...c,id:h}});if(n.state.notes!==void 0&&!Array.isArray(n.state.notes))throw Error("\u5907\u4EFD\u4E2D notes \u5B57\u6BB5\u683C\u5F0F\u65E0\u6548");let t=(n.state.notes||[]).map((c,u)=>{if(!c||typeof c!="object"||typeof c.text!="string")throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u6761\u5907\u5FD8\u683C\u5F0F\u9519\u8BEF`);return{...c}});if(n.state.spaces!==void 0&&!Array.isArray(n.state.spaces))throw Error("\u5907\u4EFD\u4E2D spaces \u5B57\u6BB5\u683C\u5F0F\u65E0\u6548");let i=Array.isArray(n.state.spaces)?n.state.spaces.map((c,u)=>{if(!c||typeof c!="object"||!c.id||typeof c.name!="string")throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u4E2A\u7A7A\u95F4\u683C\u5F0F\u9519\u8BEF`);return{...c}}):null;if(n.meta&&typeof n.meta=="object"){if(typeof n.meta.itemCount=="number"&&n.meta.itemCount!==e.length)throw Error(`\u5907\u4EFD\u5B8C\u6574\u6027\u6821\u9A8C\u5931\u8D25\uFF1A\u58F0\u660E ${n.meta.itemCount} \u4EF6\u7269\u54C1\uFF0C\u5B9E\u9645\u4E3A ${e.length} \u4EF6`);if(typeof n.meta.noteCount=="number"&&n.meta.noteCount!==t.length)throw Error(`\u5907\u4EFD\u5B8C\u6574\u6027\u6821\u9A8C\u5931\u8D25\uFF1A\u58F0\u660E ${n.meta.noteCount} \u6761\u5907\u5FD8\uFF0C\u5B9E\u9645\u4E3A ${t.length} \u6761`)}if(n.media!==void 0&&(typeof n.media!="object"||Array.isArray(n.media)))throw Error("\u5907\u4EFD\u4E2D media \u5B57\u6BB5\u683C\u5F0F\u65E0\u6548");let s=n.media||{},r=0,o=0;for(let[c,u]of Object.entries(s)){if(!u||typeof u!="object")throw Error(`\u5907\u4EFD\u5A92\u4F53\u7D22\u5F15 #${c} \u635F\u574F`);u.photo!==void 0&&(Ii(u.photo,`\u7269\u54C1#${c}\u539F\u56FE`),r++),u.cut!==void 0&&(Ii(u.cut,`\u7269\u54C1#${c}\u62A0\u56FE`),r++),u.extra!==void 0&&(Ii(u.extra,`\u7269\u54C1#${c}\u9644\u56FE`),r++),u.mesh!==void 0&&(af(u.mesh),o++)}let a=n.spaceMedia&&typeof n.spaceMedia=="object"?n.spaceMedia:{};for(let[c,u]of Object.entries(a))Ii(u,`\u7A7A\u95F4#${c}\u7167\u7247`),r++;let l=Array.isArray(n.state.categories)&&n.state.categories.length?[...new Set(n.state.categories.map(c=>String(c).trim()).filter(Boolean))]:[...Kt];return{version:n.version,exportedAt:typeof n.exportedAt=="string"?n.exportedAt:"",items:e,notes:t,spaces:i,family:n.state.family||null,tombstones:n.state.tombstones||{items:{},notes:{}},categories:l,dueThreshold:Number(n.state.dueThreshold)||30,media:s,spaceMedia:a,summary:{itemCount:e.length,noteCount:t.length,spaceCount:i?i.length:0,imageCount:r,meshCount:o,sampleNames:e.slice(0,5).map(c=>c.name)}}}function cf(n){let e;try{e=JSON.parse(n)}catch{throw Error("\u5907\u4EFD\u6587\u4EF6\u4E0D\u662F\u5408\u6CD5\u7684 JSON \u6587\u672C")}return ql(e)}function $g(n,e){let t=Math.max(n.next||1,...n.items.map(f=>Number(f.id)||0),0)+1,i=new Map,s=[];for(let f of e.items){let g=t++;i.set(f.id,g),s.push({...f,id:g,demo:!1})}let r=new Set(n.notes.map(f=>f.id)),o=Date.now(),a=e.notes.map(f=>{let g=f.id;return(!g||r.has(g))&&(g=o++),r.add(g),{...f,id:g,link:f.link&&i.has(f.link)?i.get(f.link):0}}),l=n.spaces||Ci(),c=new Set(l.map(f=>f.id)),u=[...l],h=[];for(let f of e.spaces||[])c.has(f.id)||(u.push({...f}),c.add(f.id),h.push(f.id));let d=[...new Set([...n.categories,...e.categories])];return{state:{...n,version:3,next:t,categories:d,spaces:u,items:[...s,...n.items],notes:[...a,...n.notes]},idMap:i,addedSpaceIds:h}}async function lf(n,e,t="merge"){let i=[],s=async(g,y)=>{let m=e.media[String(g)];if(m){if(m.photo){let p=Ii(m.photo,`\u7269\u54C1#${g}\u539F\u56FE`);i.push([we("photo",y),p]);let _=await pn(p).catch(()=>null);_&&i.push([we("thumb",y),_])}m.cut&&i.push([we("cut",y),Ii(m.cut,`\u7269\u54C1#${g}\u62A0\u56FE`)]),m.extra&&i.push([we("extra",y),Ii(m.extra,`\u7269\u54C1#${g}\u9644\u56FE`)]),m.mesh&&i.push([we("mesh",y),af(m.mesh)])}};if(t==="replace"){if(e.items.length===0&&n.items.length>0)throw Error("\u62D2\u7EDD\u7528\u7A7A\u7269\u54C1\u5907\u4EFD\u8986\u76D6\u73B0\u6709\u6570\u636E\uFF0C\u8BF7\u68C0\u67E5\u5907\u4EFD\u6587\u4EF6");for(let p of e.items)await s(p.id,p.id);for(let[p,_]of Object.entries(e.spaceMedia||{}))i.push([we("space-photo",p),Ii(_,`\u7A7A\u95F4#${p}`)]);let y={version:3,next:e.items.reduce((p,_)=>Math.max(p,Number(_.id)||0),0)+1,categories:e.categories,dueThreshold:e.dueThreshold,spaces:e.spaces||Ci(),items:e.items,notes:e.notes};return{state:await Gl(y,i,{saveRollback:!0}),importedItems:e.items.length,importedNotes:e.notes.length}}let r=await At(1),o=r?Ft(r):n,{state:a,idMap:l,addedSpaceIds:c}=$g(o,e);for(let[g,y]of l.entries())await s(g,y);for(let g of c){let y=e.spaceMedia?.[g];y&&i.push([we("space-photo",g),Ii(y,`\u7A7A\u95F4#${g}`)])}let u=Ft({...a,rev:(o.rev||1)+1}),d=(await It()).transaction("data","readwrite"),f=d.objectStore("data");for(let[g,y]of i)f.put(y,g);return f.put(u,1),await new Promise((g,y)=>{d.oncomplete=g,d.onabort=()=>y(d.error||Error("\u5BFC\u5165\u5931\u8D25\uFF0C\u5B58\u50A8\u7A7A\u95F4\u53EF\u80FD\u4E0D\u8DB3")),d.onerror=()=>y(d.error||Error("\u5BFC\u5165\u5931\u8D25"))}),await Bn(u.items,u.spaces),$n(u.rev),{state:u,importedItems:e.items.length,importedNotes:e.notes.length}}function or(n){return String(n??"").replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n")}function La(n){let e=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//mythings//Local Inventory//ZH","CALSCALE:GREGORIAN"],t=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z");for(let i of n.items){let s=i.status||"normal";if(s==="used"||s==="archived")continue;let r=wt(i,n.dueThreshold||30);if(!r.date)continue;let o=r.date.replace(/-/g,""),a=r.source==="pao"?"[\u5F00\u5C01\u5230\u671F]":"[\u5230\u671F]";e.push("BEGIN:VEVENT",`UID:mythings-item-${i.id}@local`,`DTSTAMP:${t}`,`DTSTART;VALUE=DATE:${o}`,`SUMMARY:${or(`${a} ${i.name}`)}`,`LOCATION:${or(i.loc)}`,`DESCRIPTION:${or(`\u5206\u7C7B\uFF1A${i.cat}${r.source==="pao"?`
\u5F00\u5C01\u65E5\u671F\uFF1A${i.openedAt}\uFF08${i.paoMonths}\u4E2A\u6708\uFF09`:""}${i.memo?`
\u5907\u6CE8\uFF1A`+i.memo:""}`)}`,"END:VEVENT")}for(let i of n.notes){if(i.done||!i.when)continue;let s=i.when.replace(/[-:]/g,"")+"00",r=n.items.find(a=>a.id===i.link),o=lo(i.repeat);e.push("BEGIN:VEVENT",`UID:mythings-note-${i.id}@local`,`DTSTAMP:${t}`,`DTSTART:${s}`,...o.rrule?[`RRULE:${o.rrule}`]:[],`SUMMARY:${or(`[\u5907\u5FD8] ${i.text}`)}`,...r?[`LOCATION:${or(r.loc)}`]:[],`DESCRIPTION:${or(r?`\u5173\u8054\u7269\u54C1\uFF1A${r.name}`:"mythings \u5907\u5FD8")}`,"END:VEVENT")}return e.push("END:VCALENDAR"),e.join(`\r
`)+`\r
`}function Ts(n,e){let t=document.createElement("a");t.href=URL.createObjectURL(n),t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}function Da(){return`mythings-backup-${ht()}.json`}function Xl(n,e=6){let t=new Set,i=[];for(let s of n.items||[]){let r=String(s.loc||"").trim();if(r&&!t.has(r)&&(t.add(r),i.push({loc:r,spaceId:s.spaceId||""}),i.length>=e))break}return i}function uf(n){let{modal:e,getState:t,openModal:i,onCommitMutate:s,onSwitchFullEdit:r,toast:o}=n,a=t(),l=a.categories||Kt,c=Xl(a,6),u=a.spaces||[],h=null,d=null,f=null,g="",y=l[0]||"\u5176\u4ED6",m=c[0]?.spaceId||"",p=null,_=[],w=v=>{let I=URL.createObjectURL(v);return _.push(I),I};i("\u26A1 \u5FEB\u901F\u8BB0\u5F55",`<form id="quickAddForm" class="quickForm">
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
        <input name="loc" id="quickItemLoc" required maxlength="100" placeholder="\u4F8B\u5982 \u5367\u5BA4 \xB7 \u5E8A\u5934\u67DC" value="${V(c[0]?.loc||"")}">
      </label>

      ${c.length?`<div class="quickRecent">
              <small>\u6700\u8FD1\u4F7F\u7528\uFF1A</small>
              <div class="quickChips">
                ${c.map(v=>`<button type="button" class="promptChip" data-quick-loc="${V(v.loc)}" data-quick-space="${V(v.spaceId)}">${V(v.loc)}</button>`).join("")}
              </div>
            </div>`:""}

      <div class="row between" style="margin-top:14px">
        <button type="button" class="soft slim" id="quickMoreBtn">\uFE40 \u66F4\u591A\u4FE1\u606F\uFF08\u5B8C\u6574\u8868\u5355\uFF09</button>
        <button type="submit" class="primary" id="quickSaveBtn" style="flex:1">\u2726 \u6536\u5165\u5361\u518C</button>
      </div>
    </form>`);let b=e.querySelector("#quickAddForm"),x=e.querySelector("#quickItemName"),M=e.querySelector("#quickItemLoc"),A=e.querySelector("#quickAiHint"),R=e.querySelector("#quickPhotoImg"),S=e.querySelector("#quickPhotoPlaceholder");e.onclose=()=>{p?.abort();for(let v of _)URL.revokeObjectURL(v);_.length=0},e.querySelectorAll("[data-quick-loc]").forEach(v=>{v.onclick=()=>{M.value=v.dataset.quickLoc,m=v.dataset.quickSpace||""}}),e.querySelector("#quickPhotoBtn").onclick=()=>{let v=document.createElement("input");v.type="file",v.accept="image/*",v.onchange=async()=>{if(!v.files?.length)return;p?.abort(),p=new AbortController;let I=p.signal;A.textContent="\u6B63\u5728\u538B\u7F29\u5E76\u8BC6\u522B\u7269\u54C1\u2026";try{let U=await createImageBitmap(v.files[0]),E=document.createElement("canvas"),L=Math.min(1,1400/Math.max(U.width,U.height));E.width=Math.max(1,Math.round(U.width*L)),E.height=Math.max(1,Math.round(U.height*L)),E.getContext("2d").drawImage(U,0,0,E.width,E.height),U.close(),h=await Gn(E,"image/webp",.9),d=await pn(E,420,.85),f=null,g=w(h),R.src=g,R.hidden=!1,S.hidden=!0;let N=t(),B=N.aiConfig?.mode==="cloud"&&!!N.aiConfig?.apiKey,$=Js(E,I),k=Qs(E,Le=>{if(I.aborted||!Le)return;let fe=Bt(Le);fe&&(f=fe,R.src=w(fe))},I),j=B?Ea(E,N.aiConfig,l,I):Promise.resolve(null),[ie,ue,Re]=await Promise.allSettled([k,$,j]);if(I.aborted)return;let Fe=ie.status==="fulfilled"?ie.value?.items?.[0]:null,pe=ue.status==="fulfilled"?ue.value||{}:{},Ae=Re.status==="fulfilled"&&Re.value?Re.value:{},X=Ae.item||pe.item||Fe?.name||"",Q=Ae.cat||pe.cat||Fe?.category||"",he=Ae.loc||pe.loc||(ie.status==="fulfilled"?ie.value?.location:"");X&&!x.value.trim()&&(x.value=X,x.classList.add("autofilled")),Q&&l.includes(Q)&&(y=Q),he&&!M.value.trim()&&(M.value=he,M.classList.add("autofilled")),A.textContent=X?`AI \u2726 \u5DF2\u8BC6\u522B\uFF1A${X}\uFF08${y}\uFF09`:"\u7167\u7247\u5DF2\u5C31\u7EEA\uFF0C\u8BF7\u586B\u5199\u540D\u79F0\u4FDD\u5B58"}catch{A.textContent="\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u7167\u7247\uFF0C\u8BF7\u6362\u7528 JPG / PNG"}},v.click()},e.querySelector("#quickMoreBtn").onclick=()=>{let v={name:x.value.trim(),loc:M.value.trim(),cat:y,spaceId:m};p?.abort(),r(v)},b.onsubmit=async v=>{v.preventDefault();let I=x.value.trim(),U=M.value.trim();if(!I||!U){o("\u8BF7\u586B\u5199\u7269\u54C1\u540D\u79F0\u548C\u5B58\u653E\u4F4D\u7F6E");return}p?.abort();let E=t(),L=await ho(E.rev);L&&(E=L);let N=E.next,B=m;if(!B||vt(u,B)!==U){let ue=u.find(Re=>vt(u,Re.id)===U);B=ue?ue.id:""}let $=!!h,k=!!f,j={id:N,uid:`item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,updatedAt:new Date().toISOString(),owner:E.family?.activeMember||"\u6211",shared:!0,k:0,name:I,loc:U,spaceId:B,status:"normal",lentTo:"",returnBy:"",locHistory:[],finish:"prism",cat:y,buy:"",end:"",opened:!1,openedAt:"",paoMonths:0,remindDays:0,qty:1,unit:"",minQty:0,price:"",memo:"",fav:!1,hasPhoto:$,hasCut:k,hasExtra:!1,useCut:k,photoRev:$?1:0,demo:!1},ie=$?{id:N,photo:h,thumb:d,cut:f||null}:null;await s(ue=>({...ue,next:Math.max(ue.next,N+1),items:[j,...ue.items]}),`\u2726 \u300C${I}\u300D\u5DF2\u6536\u5165\u5361\u518C`,{added:!0,mediaChanges:ie})},setTimeout(()=>x.focus(),50)}function hf(n){let{modal:e,getState:t,openModal:i,onStateUpdated:s,toast:r}=n,o=t(),a=o.spaces||[],l=o.categories||Kt,c=Xl(o,5),u=[],h=new AbortController,d=!1,f=!0;i("\u{1F4F7} \u8FDE\u7EED\u62CD\u7167\u6279\u91CF\u5165\u5E93",`<div class="batchCapture">
      <p class="scanHelp">\u6574\u7406\u623F\u95F4\u65F6\uFF0C\u5148\u9009\u5B9A\u4E00\u4E2A\u5B58\u653E\u4F4D\u7F6E\uFF0C\u7136\u540E\u8FDE\u7EED\u62CD\u6444\u6216\u4E00\u6B21\u9009\u4E2D\u591A\u5F20\u7269\u54C1\u7167\u7247\uFF0C\u540E\u53F0\u9010\u5F20\u8BC6\u522B\uFF0C\u6700\u540E\u4E00\u952E\u751F\u6210\u591A\u5F20\u6536\u85CF\u5361\u3002</p>
      <div class="row wrapRow">
        <label>\u5F52\u5C5E\u7A7A\u95F4\uFF08\u9009\u586B\uFF09
          <select id="bcSpace">
            <option value="">\u4E0D\u7ED1\u5B9A\u7A7A\u95F4\u6811</option>
            ${a.map(x=>`<option value="${V(x.id)}">${V(x.icon)} ${V(vt(a,x.id))}</option>`).join("")}
          </select>
        </label>
        <label>\u7EDF\u4E00\u5B58\u653E\u4F4D\u7F6E
          <input id="bcLoc" required maxlength="100" placeholder="\u4F8B\u5982 \u5367\u5BA4 \xB7 \u5E8A\u5934\u67DC" value="${V(c[0]?.loc||"")}">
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
    </div>`);let g=e.querySelector("#bcSpace"),y=e.querySelector("#bcLoc"),m=e.querySelector("#bcList"),p=e.querySelector("#bcCount"),_=e.querySelector("#bcCommit");g.onchange=()=>{if(g.value){let x=vt(a,g.value);x&&(y.value=x)}},e.querySelector("#bcAiToggle").onchange=x=>{f=x.target.checked},e.onclose=()=>{h.abort();for(let x of u)URL.revokeObjectURL(x.previewUrl);u.length=0};function w(){if(p.textContent=`\u5F85\u5165\u5E93 ${u.length} \u4EF6`,_.disabled=u.length===0,_.textContent=u.length?`\u2726 \u6279\u91CF\u751F\u6210 ${u.length} \u5F20\u6536\u85CF\u5361`:"\u2726 \u6279\u91CF\u751F\u6210\u6536\u85CF\u5361",!u.length){m.innerHTML='<p class="hint">\u5C1A\u672A\u6DFB\u52A0\u7167\u7247\uFF0C\u70B9\u51FB\u4E0A\u65B9\u6309\u94AE\u53EF\u4E00\u6B21\u591A\u9009\u6216\u8FDE\u7EED\u62CD\u6444\u591A\u4EF6\u7269\u54C1\u3002</p>';return}m.innerHTML=u.map((x,M)=>`<div class="bcRow" data-bc-idx="${M}">
          <img src="${x.previewUrl}" alt="">
          <div class="bcFields">
            <input class="bcName" value="${V(x.name)}" maxlength="60" placeholder="\u7269\u54C1\u540D\u79F0">
            <div class="row" style="margin:4px 0 0">
              <select class="bcCat">
                ${l.map(A=>`<option ${x.cat===A?"selected":""}>${V(A)}</option>`).join("")}
              </select>
              <small class="bcStatus">${V(x.aiStatus)}</small>
            </div>
          </div>
          <button type="button" class="tagDel bcRemove" aria-label="\u79FB\u9664">\xD7</button>
        </div>`).join(""),m.querySelectorAll(".bcRow").forEach(x=>{let M=Number(x.dataset.bcIdx);x.querySelector(".bcName").oninput=A=>{u[M].name=A.target.value,u[M].manualName=!0},x.querySelector(".bcCat").onchange=A=>{u[M].cat=A.target.value,u[M].manualCat=!0},x.querySelector(".bcRemove").onclick=()=>{URL.revokeObjectURL(u[M].previewUrl),u.splice(M,1),w()}})}async function b(){if(!(d||!f)){d=!0;try{for(let x of u){if(h.signal.aborted)break;if(x.aiDone||!x.canvas)continue;x.aiStatus="\u8BC6\u522B\u4E2D\u2026",w();let[M,A]=await Promise.allSettled([Qs(x.canvas,U=>{if(!U)return;let E=Bt(U);E&&(x.cutBlob=E,URL.revokeObjectURL(x.previewUrl),x.previewUrl=URL.createObjectURL(E))},h.signal),Js(x.canvas,h.signal)]);if(h.signal.aborted)break;let R=M.status==="fulfilled"?M.value?.items?.[0]:null,S=A.status==="fulfilled"?A.value||{}:{},v=S.item||R?.name||"",I=S.cat||R?.category||"";v&&!x.manualName&&(x.name=v),I&&l.includes(I)&&!x.manualCat&&(x.cat=I),x.aiDone=!0,x.aiStatus=v?"AI \u2713":"\u5F85\u6838\u5BF9",w()}}finally{d=!1}}}e.querySelector("#bcAddPhotos").onclick=()=>{let x=document.createElement("input");x.type="file",x.accept="image/*",x.multiple=!0,x.onchange=async()=>{if(x.files?.length){for(let M of x.files)try{let A=await createImageBitmap(M),R=document.createElement("canvas"),S=Math.min(1,1400/Math.max(A.width,A.height));R.width=Math.max(1,Math.round(A.width*S)),R.height=Math.max(1,Math.round(A.height*S)),R.getContext("2d").drawImage(A,0,0,R.width,R.height),A.close();let v=await Gn(R,"image/webp",.88),I=await pn(R,420,.84),U=M.name.replace(/\.[^.]+$/,"").slice(0,30)||`\u7269\u54C1 ${u.length+1}`;u.push({key:`${Date.now()}-${Math.random()}`,photoBlob:v,thumbBlob:I,cutBlob:null,canvas:R,previewUrl:URL.createObjectURL(I||v),name:U,cat:l[0]||"\u5176\u4ED6",aiStatus:f?"\u6392\u961F\u8BC6\u522B":"\u5DF2\u5C31\u7EEA",aiDone:!f})}catch{r(`\u8DF3\u8FC7\u65E0\u6CD5\u8BFB\u53D6\u7684\u56FE\u7247\uFF1A${M.name}`)}w(),b()}},x.click()},_.onclick=async()=>{let x=y.value.trim();if(!x){r("\u8BF7\u5148\u586B\u5199\u7EDF\u4E00\u5B58\u653E\u4F4D\u7F6E"),y.focus();return}if(u.length){h.abort(),_.disabled=!0,_.textContent="\u6B63\u5728\u6279\u91CF\u5199\u5165\u2026";try{let M=await It(),A=new Date().toISOString(),R=g.value||"",S=await new Promise((I,U)=>{let E=M.transaction("data","readwrite"),L=E.objectStore("data"),N=null;E.oncomplete=()=>I(N),E.onabort=()=>U(E.error||Error("\u6279\u91CF\u5199\u5165\u5931\u8D25")),E.onerror=()=>U(E.error||Error("\u6279\u91CF\u5199\u5165\u5931\u8D25"));let B=L.get(1);B.onsuccess=()=>{let $=Ft(B.result||t()),k=$.next,j=[];for(let ie of u){let ue=k++,Re=!!ie.cutBlob;j.push({id:ue,uid:`item-${Date.now().toString(36)}-${ue}-${Math.random().toString(36).slice(2,5)}`,updatedAt:A,owner:$.family?.activeMember||"\u6211",shared:!0,k:0,name:ie.name.trim()||`\u672A\u547D\u540D\u7269\u54C1 #${ue}`,loc:x,spaceId:R,status:"normal",lentTo:"",returnBy:"",locHistory:[],finish:"prism",cat:ie.cat||"\u5176\u4ED6",buy:"",end:"",opened:!1,openedAt:"",paoMonths:0,remindDays:0,qty:1,unit:"",minQty:0,price:"",memo:"",fav:!1,hasPhoto:!0,hasCut:Re,hasExtra:!1,useCut:Re,photoRev:1,demo:!1}),L.put(ie.photoBlob,we("photo",ue)),ie.thumbBlob&&L.put(ie.thumbBlob,we("thumb",ue)),ie.cutBlob&&L.put(ie.cutBlob,we("cut",ue))}N=Ft({...$,rev:($.rev||1)+1,next:k,items:[...j.reverse(),...$.items]}),L.put(N,1)}});await Bn(S.items,S.spaces),$n(S.rev);let v=u.length;e.close(),s(S,`\u2726 \u5DF2\u6279\u91CF\u5165\u5E93 ${v} \u5F20\u6536\u85CF\u5361`)}catch(M){r("\u6279\u91CF\u5165\u5E93\u5931\u8D25\uFF1A"+M.message),_.disabled=!1,_.textContent=`\u2726 \u6279\u91CF\u751F\u6210 ${u.length} \u5F20\u6536\u85CF\u5361`}}}}var Wg=60,As=null,Kl=new Set;typeof window<"u"&&(window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),As=n;for(let e of Kl)e(!0)}),window.addEventListener("appinstalled",()=>{As=null;for(let n of Kl)n(!1)}));function ar(){if(typeof window>"u")return"node";let n=window.Capacitor;if(n&&typeof n.getPlatform=="function"){let e=n.getPlatform();if(e==="android"||e==="ios")return e}return typeof matchMedia=="function"&&(matchMedia("(display-mode: standalone)").matches||window.navigator?.standalone)?"pwa":location.protocol==="file:"?"file":"web"}function cr(){let n=ar();return n==="android"||n==="ios"}function df(){return!!As}async function ff(){if(!As)return"unavailable";As.prompt();let n=await As.userChoice;As=null;for(let e of Kl)e(!1);return n?.outcome||"dismissed"}function lr(n="light"){try{let e=window.Capacitor?.Plugins?.Haptics;if(e?.impact){e.impact({style:n==="medium"?"MEDIUM":"LIGHT"});return}typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(n==="medium"?18:10)}catch{}}function pf(n){try{let e=window.Capacitor?.Plugins?.App;if(e?.addListener)return e.addListener("backButton",n)}catch{}return null}async function mf(){if(typeof navigator>"u"||!("serviceWorker"in navigator)||location.protocol!=="http:"&&location.protocol!=="https:"||cr())return null;try{return await navigator.serviceWorker.register("./sw.js",{scope:"./"})}catch{return null}}function Yl(n,e){let t=2166136261,i=String(n);for(let r=0;r<i.length;r++)t^=i.charCodeAt(r),t=Math.imul(t,16777619);let s=(t>>>0)%2147483e3+1;for(;e.has(s);)s=s>=2147483e3?1:s+1;return e.add(s),s}function po(n,e=ht(),t=Date.parse(`${e}T09:00:00`)){let i=[],s=new Set,r=new Map((n.items||[]).map(a=>[a.id,a]));for(let a of n.items||[]){let l=a.status||"normal";if(l==="used"||l==="archived")continue;let c=a.uid||`item-${a.id}`,u=wt(a,n.dueThreshold||30);if(u.date){let h=Vt(u.date,e),d=a.cat==="\u836F\u54C1"?"\u{1F48A}":a.cat==="\u7F8E\u5986"?"\u{1F9F4}":"\u23F3",f=u.source==="pao"?"\u5F00\u5C01\u4F7F\u7528\u671F":"\u6709\u6548\u671F",y=`${h<=u.threshold?e:u.remindDate||u.date}T09:00`,m=h<0;i.push({id:Yl(`expiry:${c}:${u.date}`,s),key:`expiry:${c}:${u.date}`,kind:"expiry",at:y,title:m?`${d} \u7269\u54C1\u5DF2\u8FC7\u671F`:`${d} \u7269\u54C1\u5373\u5C06\u8FC7\u671F`,body:`${a.name}\uFF08${f}\uFF09${Zt(u.date,e)}
\u5B58\u653E\u4F4D\u7F6E\uFF1A${a.loc}`,itemId:a.id,urgent:h<=7,isPast:m})}if(l==="lent"&&a.returnBy){let h=Vt(a.returnBy,e),d=co(a.returnBy,-3),f=h>3&&d>=e?d:a.returnBy>=e?a.returnBy:e;i.push({id:Yl(`lent:${c}:${a.returnBy}`,s),key:`lent:${c}:${a.returnBy}`,kind:"lent",at:`${f}T10:00`,title:"\u{1F7E1} \u501F\u51FA\u5F52\u8FD8\u63D0\u9192",body:`${a.name}\uFF08\u501F\u7ED9 ${a.lentTo||"\u670B\u53CB"}\uFF09\u9884\u8BA1 ${a.returnBy} \u5F52\u8FD8`,itemId:a.id,urgent:h<=3,isPast:h<0})}}for(let a of n.notes||[]){if(a.done||!a.when)continue;let l=Date.parse(a.when);if(!Number.isFinite(l))continue;let c=a.uid||`note-${a.id}`,u=a.link?r.get(a.link):null,h=l<t&&(!a.repeat||a.repeat==="none");i.push({id:Yl(`note:${c}:${a.when}`,s),key:`note:${c}:${a.when}`,kind:"note",at:a.when,repeat:a.repeat||"none",title:"\u{1F4DD} mythings \u5907\u5FD8\u63D0\u9192",body:u?`${a.text}
\u5173\u8054\u7269\u54C1\uFF1A${u.name}\uFF08${u.loc}\uFF09`:a.text,noteId:a.id,urgent:l<=t+864e5,isPast:h})}i.sort((a,l)=>Number(a.isPast)-Number(l.isPast)||a.at.localeCompare(l.at));let o=0;for(let a of i)a.isPast?a.scheduleState="past":o<Wg?(a.scheduleState="scheduled",o++):a.scheduleState="deferred";return i}async function gf(n){let e=window.Capacitor?.Plugins?.LocalNotifications,t=po(n,ht(),Date.now()),i=t.filter(r=>r.scheduleState==="scheduled"),s=t.filter(r=>r.scheduleState==="deferred").length;if(!e)return{mode:ar(),scheduled:i.length,deferred:s,total:t.length};try{let r=await e.getPending();if(r?.notifications?.length&&await e.cancel({notifications:r.notifications.map(c=>({id:c.id}))}),!n.notificationsEnabled)return{mode:"native",scheduled:0,deferred:0,total:t.length};if((await e.requestPermissions())?.display!=="granted")return{mode:"native",scheduled:0,deferred:s,total:t.length,denied:!0};let a=Date.now(),l=i.map(c=>{let u=new Date(c.at);if(!Number.isFinite(u.getTime())||u.getTime()<=a&&(!c.repeat||c.repeat==="none"))return null;let h=u.getTime()<=a?new Date(a+6e4):u,d=c.repeat==="daily"?{every:"day"}:c.repeat==="weekly"?{every:"week"}:c.repeat==="monthly"?{every:"month"}:c.repeat==="yearly"?{every:"year"}:{};return{id:c.id,title:c.title,body:c.body,schedule:{at:h,allowWhileIdle:!0,...d}}}).filter(Boolean);return l.length&&await e.schedule({notifications:l}),{mode:"native",scheduled:l.length,deferred:s,total:t.length}}catch{return{mode:"native",scheduled:0,deferred:s,total:t.length,error:!0}}}var tp=0,Uu=1,np=2;var Bu=1,wc=2,vi=3,Jn=0,Xt=1,vn=2,Xi=0,Ls=1,Fu=2,Ou=3,ku=4,ip=5,hs=100,sp=101,rp=102,op=103,ap=104,cp=200,lp=201,up=202,hp=203,rc=204,oc=205,dp=206,fp=207,pp=208,mp=209,gp=210,yp=211,xp=212,vp=213,_p=214,Tc=0,Ac=1,Ec=2,Ds=3,Cc=4,Rc=5,Ic=6,Pc=7,Lc=0,bp=1,Sp=2,Yi=0,Mp=1,wp=2,Tp=3,Ap=4,Ep=5,Cp=6,Rp=7,Mu="attached",Ip="detached",zu=300,Vs=301,Gs=302,Dc=303,Nc=304,ea=306,ds=1e3,hi=1001,Tr=1002,Wt=1003,Uc=1004;var $s=1005;var an=1006,kr=1007;var ei=1008;var ti=1009,Hu=1010,Vu=1011,zr=1012,Bc=1013,ms=1014,kn=1015,Hr=1016,Fc=1017,Oc=1018,Vr=1020,Gu=35902,$u=35899,Wu=1021,qu=1022,Cn=1023,Ar=1026,Gr=1027,kc=1028,zc=1029,Xu=1030,Hc=1031;var Vc=1033,ta=33776,na=33777,ia=33778,sa=33779,Gc=35840,$c=35841,Wc=35842,qc=35843,Xc=36196,Yc=37492,Kc=37496,Zc=37808,jc=37809,Jc=37810,Qc=37811,el=37812,tl=37813,nl=37814,il=37815,sl=37816,rl=37817,ol=37818,al=37819,cl=37820,ll=37821,ul=36492,hl=36494,dl=36495,fl=36283,pl=36284,ml=36285,gl=36286;var Ns=2300,Us=2301,sc=2302,wu=2400,Tu=2401,Au=2402,Pp=2500;var Yu=0,ra=1,$r=2,Lp=3200,Dp=3201;var yl=0,Np=1,Ki="",Et="srgb",qt="srgb-linear",To="linear",lt="srgb";var Ps=7680;var Eu=519,Up=512,Bp=513,Fp=514,Ku=515,Op=516,kp=517,zp=518,Hp=519,ac=35044;var Zu="300 es",Zn=2e3,Ao=2001;var Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yf=1234567,Mo=Math.PI/180,Bs=180/Math.PI;function jn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function ju(n,e){return(n%e+e)%e}function qg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Xg(n,e,t){return n!==e?(t-n)/(e-n):0}function wo(n,e,t){return(1-t)*n+t*e}function Yg(n,e,t,i){return wo(n,e,1-Math.exp(-t*i))}function Kg(n,e=1){return e-Math.abs(ju(n,e*2)-e)}function Zg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function jg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Jg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Qg(n,e){return n+Math.random()*(e-n)}function e0(n){return n*(.5-Math.random())}function t0(n){n!==void 0&&(yf=n);let e=yf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function n0(n){return n*Mo}function i0(n){return n*Bs}function s0(n){return(n&n-1)===0&&n!==0}function r0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function o0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function a0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ct(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ju={DEG2RAD:Mo,RAD2DEG:Bs,generateUUID:jn,clamp:et,euclideanModulo:ju,mapLinear:qg,inverseLerp:Xg,lerp:wo,damp:Yg,pingpong:Kg,smoothstep:Zg,smootherstep:jg,randInt:Jg,randFloat:Qg,randFloatSpread:e0,seededRandom:t0,degToRad:n0,radToDeg:i0,isPowerOfTwo:s0,ceilPowerOfTwo:r0,floorPowerOfTwo:o0,setQuaternionFromProperEuler:a0,normalize:ct,denormalize:Kn},Ze=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(h!==y||l!==d||c!==f||u!==g){let m=1-a,p=l*d+c*f+u*g+h*y,_=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let x=Math.sqrt(w),M=Math.atan2(x,p*_);m=Math.sin(m*M)/x,a=Math.sin(a*M)/x}let b=a*_;if(l=l*m+d*b,c=c*m+f*b,u=u*m+g*b,h=h*m+y*b,m===1-a){let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zl.copy(this).projectOnVector(e),this.sub(Zl)}reflect(e){return this.sub(Zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zl=new F,xf=new cn,Ye=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],y=s[0],m=s[3],p=s[6],_=s[1],w=s[4],b=s[7],x=s[2],M=s[5],A=s[8];return r[0]=o*y+a*_+l*x,r[3]=o*m+a*w+l*M,r[6]=o*p+a*b+l*A,r[1]=c*y+u*_+h*x,r[4]=c*m+u*w+h*M,r[7]=c*p+u*b+h*A,r[2]=d*y+f*_+g*x,r[5]=d*m+f*w+g*M,r[8]=d*p+f*b+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=t*h+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(s*c-u*i)*y,e[2]=(a*i-s*o)*y,e[3]=d*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(jl.makeScale(e,t)),this}rotate(e){return this.premultiply(jl.makeRotation(-e)),this}translate(e,t){return this.premultiply(jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jl=new Ye;function Qu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Er(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vp(){let n=Er("canvas");return n.style.display="block",n}var vf={};function Cr(n){n in vf||(vf[n]=!0,console.warn(n))}function Gp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var _f=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bf=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c0(){let n={enabled:!0,workingColorSpace:qt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===lt&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?To:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Cr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Cr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qt]:{primaries:e,whitePoint:i,transfer:To,toXYZ:_f,fromXYZ:bf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:_f,fromXYZ:bf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),n}var st=c0();function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ur,cc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ur===void 0&&(ur=Er("canvas")),ur.width=e.width,ur.height=e.height;let s=ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ur}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fi(t[i]/255)*255):t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},l0=0,Rr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jl(s[o].image)):r.push(Jl(s[o]))}else r=Jl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Jl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var u0=0,Ql=new F,Ot=class n extends Oi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=hi,s=hi,r=an,o=ei,a=Cn,l=ti,c=n.DEFAULT_ANISOTROPY,u=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=jn(),this.name="",this.source=new Rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ds:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case Tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ds:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case Tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=zu;Ot.DEFAULT_ANISOTROPY=1;var ot=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,b=(f+1)/2,x=(p+1)/2,M=(u+d)/4,A=(h+y)/4,R=(g+m)/4;return w>b&&w>x?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=M/i,r=A/i):b>x?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=R/s):x<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(x),i=A/r,s=R/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-y)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lc=class extends Oi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Ot(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends lc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Eo=class extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var uc=class extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var en=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Na.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Na.copy(i.boundingBox)),Na.applyMatrix4(e.matrixWorld),this.union(Na)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mo),Ua.subVectors(this.max,mo),hr.subVectors(e.a,mo),dr.subVectors(e.b,mo),fr.subVectors(e.c,mo),ss.subVectors(dr,hr),rs.subVectors(fr,dr),Es.subVectors(hr,fr);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Es.z,Es.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Es.z,0,-Es.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Es.y,Es.x,0];return!eu(t,hr,dr,fr,Ua)||(t=[1,0,0,0,1,0,0,0,1],!eu(t,hr,dr,fr,Ua))?!1:(Ba.crossVectors(ss,rs),t=[Ba.x,Ba.y,Ba.z],eu(t,hr,dr,fr,Ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new F,new F,new F,new F,new F,new F,new F,new F],qn=new F,Na=new en,hr=new F,dr=new F,fr=new F,ss=new F,rs=new F,Es=new F,mo=new F,Ua=new F,Ba=new F,Cs=new F;function eu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Cs.fromArray(n,r);let a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=e.dot(Cs),c=t.dot(Cs),u=i.dot(Cs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var h0=new en,go=new F,tu=new F,gn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):h0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);let t=go.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(go,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(tu)),this.expandByPoint(go.copy(e.center).sub(tu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Li=new F,nu=new F,Fa=new F,os=new F,iu=new F,Oa=new F,su=new F,fs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){nu.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),os.copy(this.origin).sub(nu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fa),a=os.dot(this.direction),l=-os.dot(Fa),c=os.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let y=1/u;h*=y,d*=y,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(nu).addScaledVector(Fa,d),f}intersectSphere(e,t){Li.subVectors(e.center,this.origin);let i=Li.dot(this.direction),s=Li.dot(Li)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,i,s,r){iu.subVectors(t,e),Oa.subVectors(i,e),su.crossVectors(iu,Oa);let o=this.direction.dot(su),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;os.subVectors(this.origin,e);let l=a*this.direction.dot(Oa.crossVectors(os,Oa));if(l<0)return null;let c=a*this.direction.dot(iu.cross(os));if(c<0||l+c>o)return null;let u=-a*os.dot(su);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class n{constructor(e,t,i,s,r,o,a,l,c,u,h,d,f,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,d,f,g,y,m)}set(e,t,i,s,r,o,a,l,c,u,h,d,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/pr.setFromMatrixColumn(e,0).length(),r=1/pr.setFromMatrixColumn(e,1).length(),o=1/pr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,y=c*h;t[0]=d+y*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,y=c*h;t[0]=d-y*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+y,t[1]=l*h,t[5]=y*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-y*h}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+y,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(d0,e,f0)}lookAt(e,t,i){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),as.crossVectors(i,An),as.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),as.crossVectors(i,An)),as.normalize(),ka.crossVectors(An,as),s[0]=as.x,s[4]=ka.x,s[8]=An.x,s[1]=as.y,s[5]=ka.y,s[9]=An.y,s[2]=as.z,s[6]=ka.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],y=i[6],m=i[10],p=i[14],_=i[3],w=i[7],b=i[11],x=i[15],M=s[0],A=s[4],R=s[8],S=s[12],v=s[1],I=s[5],U=s[9],E=s[13],L=s[2],N=s[6],B=s[10],$=s[14],k=s[3],j=s[7],ie=s[11],ue=s[15];return r[0]=o*M+a*v+l*L+c*k,r[4]=o*A+a*I+l*N+c*j,r[8]=o*R+a*U+l*B+c*ie,r[12]=o*S+a*E+l*$+c*ue,r[1]=u*M+h*v+d*L+f*k,r[5]=u*A+h*I+d*N+f*j,r[9]=u*R+h*U+d*B+f*ie,r[13]=u*S+h*E+d*$+f*ue,r[2]=g*M+y*v+m*L+p*k,r[6]=g*A+y*I+m*N+p*j,r[10]=g*R+y*U+m*B+p*ie,r[14]=g*S+y*E+m*$+p*ue,r[3]=_*M+w*v+b*L+x*k,r[7]=_*A+w*I+b*N+x*j,r[11]=_*R+w*U+b*B+x*ie,r[15]=_*S+w*E+b*$+x*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*a*d+i*c*d+s*a*f-i*l*f)+y*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+m*(+t*c*h-t*a*f-r*o*h+i*o*f+r*a*u-i*c*u)+p*(-s*a*u-t*l*h+t*a*d+s*o*h-i*o*d+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],_=h*m*c-y*d*c+y*l*f-a*m*f-h*l*p+a*d*p,w=g*d*c-u*m*c-g*l*f+o*m*f+u*l*p-o*d*p,b=u*y*c-g*h*c+g*a*f-o*y*f-u*a*p+o*h*p,x=g*h*l-u*y*l-g*a*d+o*y*d+u*a*m-o*h*m,M=t*_+i*w+s*b+r*x;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return e[0]=_*A,e[1]=(y*d*r-h*m*r-y*s*f+i*m*f+h*s*p-i*d*p)*A,e[2]=(a*m*r-y*l*r+y*s*c-i*m*c-a*s*p+i*l*p)*A,e[3]=(h*l*r-a*d*r-h*s*c+i*d*c+a*s*f-i*l*f)*A,e[4]=w*A,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*A,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*A,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*A,e[8]=b*A,e[9]=(g*h*r-u*y*r-g*i*f+t*y*f+u*i*p-t*h*p)*A,e[10]=(o*y*r-g*a*r+g*i*c-t*y*c-o*i*p+t*a*p)*A,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*f-t*a*f)*A,e[12]=x*A,e[13]=(u*y*s-g*h*s+g*i*d-t*y*d-u*i*m+t*h*m)*A,e[14]=(g*a*s-o*y*s-g*i*l+t*y*l+o*i*m-t*a*m)*A,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*d+t*a*d)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,y=o*u,m=o*h,p=a*h,_=l*c,w=l*u,b=l*h,x=i.x,M=i.y,A=i.z;return s[0]=(1-(y+p))*x,s[1]=(f+b)*x,s[2]=(g-w)*x,s[3]=0,s[4]=(f-b)*M,s[5]=(1-(d+p))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(g+w)*A,s[9]=(m-_)*A,s[10]=(1-(d+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=pr.set(s[0],s[1],s[2]).length(),o=pr.set(s[4],s[5],s[6]).length(),a=pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Xn.copy(this);let c=1/r,u=1/o,h=1/a;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=h,Xn.elements[9]*=h,Xn.elements[10]*=h,t.setFromRotationMatrix(Xn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Zn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===Zn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ao)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Zn,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===Zn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Ao)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},pr=new F,Xn=new Xe,d0=new F(0,0,0),f0=new F(1,1,1),as=new F,ka=new F,An=new F,Sf=new Xe,Mf=new cn,On=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mf.setFromEuler(this),this.setFromQuaternion(Mf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},p0=0,wf=new F,mr=new cn,Di=new Xe,za=new F,yo=new F,m0=new F,g0=new cn,Tf=new F(1,0,0),Af=new F(0,1,0),Ef=new F(0,0,1),Cf={type:"added"},y0={type:"removed"},gr={type:"childadded",child:null},ru={type:"childremoved",child:null},yt=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new On,i=new cn,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ye}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(Tf,e)}rotateY(e){return this.rotateOnAxis(Af,e)}rotateZ(e){return this.rotateOnAxis(Ef,e)}translateOnAxis(e,t){return wf.copy(e).applyQuaternion(this.quaternion),this.position.add(wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tf,e)}translateY(e){return this.translateOnAxis(Af,e)}translateZ(e){return this.translateOnAxis(Ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?za.copy(e):za.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(yo,za,this.up):Di.lookAt(za,yo,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(Di),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cf),gr.child=e,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(y0),ru.child=e,this.dispatchEvent(ru),ru.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cf),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,e,m0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,g0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};yt.DEFAULT_UP=new F(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new F,Ni=new F,ou=new F,Ui=new F,yr=new F,xr=new F,Rf=new F,au=new F,cu=new F,lu=new F,uu=new ot,hu=new ot,du=new ot,us=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Yn.subVectors(s,t),Ni.subVectors(i,t),ou.subVectors(e,t);let o=Yn.dot(Yn),a=Yn.dot(Ni),l=Yn.dot(ou),c=Ni.dot(Ni),u=Ni.dot(ou),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return uu.setScalar(0),hu.setScalar(0),du.setScalar(0),uu.fromBufferAttribute(e,t),hu.fromBufferAttribute(e,i),du.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(uu,r.x),o.addScaledVector(hu,r.y),o.addScaledVector(du,r.z),o}static isFrontFacing(e,t,i,s){return Yn.subVectors(i,t),Ni.subVectors(e,t),Yn.cross(Ni).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),Yn.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;yr.subVectors(s,i),xr.subVectors(r,i),au.subVectors(e,i);let l=yr.dot(au),c=xr.dot(au);if(l<=0&&c<=0)return t.copy(i);cu.subVectors(e,s);let u=yr.dot(cu),h=xr.dot(cu);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(yr,o);lu.subVectors(e,r);let f=yr.dot(lu),g=xr.dot(lu);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(xr,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Rf.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Rf,a);let p=1/(m+y+d);return o=y*p,a=d*p,t.copy(i).addScaledVector(yr,o).addScaledVector(xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function fu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=ju(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=fu(o,r,e+1/3),this.g=fu(o,r,e),this.b=fu(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Et){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let i=$p[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return st.workingToColorSpace(Qt.copy(this),e),Math.round(et(Qt.r*255,0,255))*65536+Math.round(et(Qt.g*255,0,255))*256+Math.round(et(Qt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Qt.copy(this),t);let i=Qt.r,s=Qt.g,r=Qt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Et){st.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,i=Qt.g,s=Qt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(Ha);let i=wo(cs.h,Ha.h,t),s=wo(cs.s,Ha.s,t),r=wo(cs.l,Ha.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new ke;ke.NAMES=$p;var x0=0,ln=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=Ls,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=oc,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(i.blending=this.blending),this.side!==Jn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rc&&(i.blendSrc=this.blendSrc),this.blendDst!==oc&&(i.blendDst=this.blendDst),this.blendEquation!==hs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tn=class extends ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Pt=new F,Va=new Ze,v0=0,Nt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:v0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ac,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Va.fromBufferAttribute(this,t),Va.applyMatrix3(e),this.setXY(t,Va.x,Va.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ct(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),s=ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ac&&(e.usage=this.usage),e}};var Co=class extends Nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ro=class extends Nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ct=class extends Nt{constructor(e,t,i){super(new Float32Array(e),t,i)}},_0=0,Fn=new Xe,pu=new yt,vr=new F,En=new en,xo=new en,Gt=new F,nn=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qu(e)?Ro:Co)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return pu.lookAt(e),pu.updateMatrix(),this.applyMatrix4(pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];xo.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(En.min,xo.min),En.expandByPoint(Gt),Gt.addVectors(En.max,xo.max),En.expandByPoint(Gt)):(En.expandByPoint(xo.min),En.expandByPoint(xo.max))}En.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Gt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Gt.fromBufferAttribute(a,c),l&&(vr.fromBufferAttribute(e,c),Gt.add(vr)),s=Math.max(s,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new F,l[R]=new F;let c=new F,u=new F,h=new F,d=new Ze,f=new Ze,g=new Ze,y=new F,m=new F;function p(R,S,v){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,v),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(I),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(I),a[R].add(y),a[S].add(y),a[v].add(y),l[R].add(m),l[S].add(m),l[v].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,S=_.length;R<S;++R){let v=_[R],I=v.start,U=v.count;for(let E=I,L=I+U;E<L;E+=3)p(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let w=new F,b=new F,x=new F,M=new F;function A(R){x.fromBufferAttribute(s,R),M.copy(x);let S=a[R];w.copy(S),w.sub(x.multiplyScalar(x.dot(S))).normalize(),b.crossVectors(M,S);let I=b.dot(l[R])<0?-1:1;o.setXYZW(R,w.x,w.y,w.z,I)}for(let R=0,S=_.length;R<S;++R){let v=_[R],I=v.start,U=v.count;for(let E=I,L=I+U;E<L;E+=3)A(e.getX(E+0)),A(e.getX(E+1)),A(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,u=new F,h=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Nt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},If=new Xe,Rs=new fs,Ga=new gn,Pf=new F,$a=new F,Wa=new F,qa=new F,mu=new F,Xa=new F,Lf=new F,Ya=new F,je=class extends yt{constructor(e=new nn,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Xa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(mu.fromBufferAttribute(h,e),o?Xa.addScaledVector(mu,u):Xa.addScaledVector(mu.sub(t),u))}t.add(Xa)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ga.copy(i.boundingSphere),Ga.applyMatrix4(r),Rs.copy(e.ray).recast(e.near),!(Ga.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Ga,Pf)===null||Rs.origin.distanceToSquared(Pf)>(e.far-e.near)**2))&&(If.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(If),!(i.boundingBox!==null&&Rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,x=w;b<x;b+=3){let M=a.getX(b),A=a.getX(b+1),R=a.getX(b+2);s=Ka(this,p,e,i,c,u,h,M,A,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=a.getX(m),w=a.getX(m+1),b=a.getX(m+2);s=Ka(this,o,e,i,c,u,h,_,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,x=w;b<x;b+=3){let M=b,A=b+1,R=b+2;s=Ka(this,p,e,i,c,u,h,M,A,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=m,w=m+1,b=m+2;s=Ka(this,o,e,i,c,u,h,_,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function b0(n,e,t,i,s,r,o,a){let l;if(e.side===Xt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Jn,a),l===null)return null;Ya.copy(a),Ya.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ya);return c<t.near||c>t.far?null:{distance:c,point:Ya.clone(),object:n}}function Ka(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,$a),n.getVertexPosition(l,Wa),n.getVertexPosition(c,qa);let u=b0(n,e,t,i,$a,Wa,qa,Lf);if(u){let h=new F;us.getBarycoord(Lf,$a,Wa,qa,h),s&&(u.uv=us.getInterpolatedAttribute(s,a,l,c,h,new Ze)),r&&(u.uv1=us.getInterpolatedAttribute(r,a,l,c,h,new Ze)),o&&(u.normal=us.getInterpolatedAttribute(o,a,l,c,h,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};us.getNormal($a,Wa,qa,d.normal),u.face=d,u.barycoord=h}return u}var pi=class n extends nn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(h,2));function g(y,m,p,_,w,b,x,M,A,R,S){let v=b/A,I=x/R,U=b/2,E=x/2,L=M/2,N=A+1,B=R+1,$=0,k=0,j=new F;for(let ie=0;ie<B;ie++){let ue=ie*I-E;for(let Re=0;Re<N;Re++){let Fe=Re*v-U;j[y]=Fe*_,j[m]=ue*w,j[p]=L,c.push(j.x,j.y,j.z),j[y]=0,j[m]=0,j[p]=M>0?1:-1,u.push(j.x,j.y,j.z),h.push(Re/A),h.push(1-ie/R),$+=1}}for(let ie=0;ie<R;ie++)for(let ue=0;ue<A;ue++){let Re=d+ue+N*ie,Fe=d+ue+N*(ie+1),pe=d+(ue+1)+N*(ie+1),Ae=d+(ue+1)+N*ie;l.push(Re,Fe,Ae),l.push(Fe,pe,Ae),k+=6}a.addGroup(f,k,S),f+=k,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ws(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function sn(n){let e={};for(let t=0;t<n.length;t++){let i=Ws(n[t]);for(let s in i)e[s]=i[s]}return e}function S0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function eh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Wp={clone:Ws,merge:sn},M0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M0,this.fragmentShader=w0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=S0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Io=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ls=new F,Df=new Ze,Nf=new Ze,Lt=class extends Io{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,Df,Nf),t.subVectors(Nf,Df)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_r=-90,br=1,hc=class extends yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Lt(_r,br,e,t);s.layers=this.layers,this.add(s);let r=new Lt(_r,br,e,t);r.layers=this.layers,this.add(r);let o=new Lt(_r,br,e,t);o.layers=this.layers,this.add(o);let a=new Lt(_r,br,e,t);a.layers=this.layers,this.add(a);let l=new Lt(_r,br,e,t);l.layers=this.layers,this.add(l);let c=new Lt(_r,br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ao)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Po=class extends Ot{constructor(e=[],t=Vs,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dc=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Po(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pi(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:Xi});r.uniforms.tEquirect.value=t;let o=new je(s,r),a=t.minFilter;return t.minFilter===ei&&(t.minFilter=an),new hc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Dt=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Lo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ki=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ac,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new F,Dr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ct(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),s=ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Uf=new F,Bf=new ot,Ff=new ot,A0=new F,Of=new Xe,Za=new F,gu=new gn,kf=new Xe,yu=new fs,Do=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Mu,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new en),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Za),this.boundingBox.expandByPoint(Za)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Za),this.boundingSphere.expandByPoint(Za)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gu.copy(this.boundingSphere),gu.applyMatrix4(s),e.ray.intersectsSphere(gu)!==!1&&(kf.copy(s).invert(),yu.copy(e.ray).applyMatrix4(kf),!(this.boundingBox!==null&&yu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Mu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ip?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Bf.fromBufferAttribute(s.attributes.skinIndex,e),Ff.fromBufferAttribute(s.attributes.skinWeight,e),Uf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ff.getComponent(r);if(o!==0){let a=Bf.getComponent(r);Of.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(A0.copy(Uf).applyMatrix4(Of),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Nr=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},No=class extends Ot{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Wt,u=Wt,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zf=new Xe,E0=new Xe,Uo=class n{constructor(e=[],t=[]){this.uuid=jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Xe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:E0;zf.multiplyMatrices(a,t[r]),zf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new No(t,e,e,Cn,kn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Nr),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},ps=class extends Nt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Sr=new Xe,Hf=new Xe,ja=[],Vf=new en,C0=new Xe,vo=new je,_o=new gn,Fs=class extends je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ps(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,C0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new en),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Sr),Vf.copy(e.boundingBox).applyMatrix4(Sr),this.boundingBox.union(Vf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Sr),_o.copy(e.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(_o)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(i),e.ray.intersectsSphere(_o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),Hf.multiplyMatrices(i,Sr),vo.matrixWorld=Hf,vo.raycast(e,ja);for(let o=0,a=ja.length;o<a;o++){let l=ja[o];l.instanceId=r,l.object=this,t.push(l)}ja.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new No(new Float32Array(s*this.count),s,this.count,kc,kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xu=new F,R0=new F,I0=new Ye,ui=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=xu.subVectors(i,t).cross(R0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(xu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||I0.getNormalMatrix(e),s=this.coplanarPoint(xu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Is=new gn,P0=new Ze(.5,.5),Ja=new F,Ur=class{constructor(e=new ui,t=new ui,i=new ui,s=new ui,r=new ui,o=new ui){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],_=r[12],w=r[13],b=r[14],x=r[15];if(s[0].setComponents(c-o,f-u,p-g,x-_).normalize(),s[1].setComponents(c+o,f+u,p+g,x+_).normalize(),s[2].setComponents(c+a,f+h,p+y,x+w).normalize(),s[3].setComponents(c-a,f-h,p-y,x-w).normalize(),i)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,f-d,p-m,x-b).normalize();else if(s[4].setComponents(c-l,f-d,p-m,x-b).normalize(),t===Zn)s[5].setComponents(c+l,f+d,p+m,x+b).normalize();else if(t===Ao)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(e){Is.center.set(0,0,0);let t=P0.distanceTo(e.center);return Is.radius=.7071067811865476+t,Is.applyMatrix4(e.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ja.x=s.normal.x>0?e.max.x:e.min.x,Ja.y=s.normal.y>0?e.max.y:e.min.y,Ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Br=class extends ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fc=new F,pc=new F,Gf=new Xe,bo=new fs,Qa=new gn,vu=new F,$f=new F,Os=class extends yt{constructor(e=new nn,t=new Br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)fc.fromBufferAttribute(t,s-1),pc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=fc.distanceTo(pc);e.setAttribute("lineDistance",new Ct(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qa.copy(i.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,e.ray.intersectsSphere(Qa)===!1)return;Gf.copy(s).invert(),bo.copy(e.ray).applyMatrix4(Gf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=c){let p=u.getX(y),_=u.getX(y+1),w=ec(this,e,bo,l,p,_,y);w&&t.push(w)}if(this.isLineLoop){let y=u.getX(g-1),m=u.getX(f),p=ec(this,e,bo,l,y,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=c){let p=ec(this,e,bo,l,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=ec(this,e,bo,l,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ec(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(fc.fromBufferAttribute(a,s),pc.fromBufferAttribute(a,r),t.distanceSqToSegment(fc,pc,vu,$f)>i)return;vu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(vu);if(!(c<e.near||c>e.far))return{distance:c,point:$f.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Wf=new F,qf=new F,Bo=class extends Os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Wf.fromBufferAttribute(t,s),qf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Wf.distanceTo(qf);e.setAttribute("lineDistance",new Ct(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fo=class extends Os{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fr=class extends ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xf=new Xe,Cu=new fs,tc=new gn,nc=new F,Oo=class extends yt{constructor(e=new nn,t=new Fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,e.ray.intersectsSphere(tc)===!1)return;Xf.copy(s).invert(),Cu.copy(e.ray).applyMatrix4(Xf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,y=f;g<y;g++){let m=c.getX(g);nc.fromBufferAttribute(h,m),Yf(nc,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,y=f;g<y;g++)nc.fromBufferAttribute(h,g),Yf(nc,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yf(n,e,t,i,s,r,o){let a=Cu.distanceSqToPoint(n);if(a<t){let l=new F;Cu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ko=class extends Ot{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},zo=class extends Ot{constructor(e,t,i=ms,s,r,o,a=Wt,l=Wt,c,u=Ar,h=1){if(u!==Ar&&u!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ho=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Vo=class n extends nn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,y=[],m=i/2,p=0;_(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(f,2));function _(){let b=new F,x=new F,M=0,A=(t-e)/i;for(let R=0;R<=r;R++){let S=[],v=R/r,I=v*(t-e)+e;for(let U=0;U<=s;U++){let E=U/s,L=E*l+a,N=Math.sin(L),B=Math.cos(L);x.x=I*N,x.y=-v*i+m,x.z=I*B,h.push(x.x,x.y,x.z),b.set(N,A,B).normalize(),d.push(b.x,b.y,b.z),f.push(E,1-v),S.push(g++)}y.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let v=y[S][R],I=y[S+1][R],U=y[S+1][R+1],E=y[S][R+1];(e>0||S!==0)&&(u.push(v,I,E),M+=3),(t>0||S!==r-1)&&(u.push(I,U,E),M+=3)}c.addGroup(p,M,0),p+=M}function w(b){let x=g,M=new Ze,A=new F,R=0,S=b===!0?e:t,v=b===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;let I=g;for(let U=0;U<=s;U++){let L=U/s*l+a,N=Math.cos(L),B=Math.sin(L);A.x=S*B,A.y=m*v,A.z=S*N,h.push(A.x,A.y,A.z),d.push(0,v,0),M.x=N*.5+.5,M.y=B*.5*v+.5,f.push(M.x,M.y),g++}for(let U=0;U<s;U++){let E=x+U,L=I+U;b===!0?u.push(L,L+1,E):u.push(L+1,L,E),R+=3}c.addGroup(p,R,b===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var zi=class n extends nn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let _=p*d-o;for(let w=0;w<c;w++){let b=w*h-r;g.push(b,-_,0),y.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let w=_+c*p,b=_+c*(p+1),x=_+1+c*(p+1),M=_+1+c*p;f.push(w,b,M),f.push(b,x,M)}this.setIndex(f),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(y,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Go=class n extends nn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new F,d=new F,f=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let _=[],w=p/i,b=0;p===0&&o===0?b=.5/t:p===i&&l===Math.PI&&(b=-.5/t);for(let x=0;x<=t;x++){let M=x/t;h.x=-e*Math.cos(s+M*r)*Math.sin(o+w*a),h.y=e*Math.cos(o+w*a),h.z=e*Math.sin(s+M*r)*Math.sin(o+w*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),m.push(M+b,1-w),_.push(c++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let w=u[p][_+1],b=u[p][_],x=u[p+1][_],M=u[p+1][_+1];(p!==0||o>0)&&f.push(w,b,M),(p!==i-1||l<Math.PI)&&f.push(b,x,M)}this.setIndex(f),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(y,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $o=class n extends nn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new F,h=new F,d=new F;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let y=g/s*r,m=f/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let y=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,_=(s+1)*f+g;o.push(y,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Ct(a,3)),this.setAttribute("normal",new Ct(l,3)),this.setAttribute("uv",new Ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Rt=class extends ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yn=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Wo=class extends ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mc=class extends ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gc=class extends ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ic(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function L0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function D0(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Kf(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function qp(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Hi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yc=class extends Hi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wu,endingEnd:wu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tu:r=e,a=2*t-i;break;case Au:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Tu:o=e,l=2*i-t;break;case Au:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),y=g*g,m=y*g,p=-d*m+2*d*y-d*g,_=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,w=(-1-f)*m+(1.5+f)*y+.5*g,b=f*m-f*y;for(let x=0;x!==a;++x)r[x]=p*o[u+x]+_*o[c+x]+w*o[l+x]+b*o[h+x];return r}},xc=class extends Hi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},vc=class extends Hi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ic(t,this.TimeBufferType),this.values=ic(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ic(e.times,Array),values:ic(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case Us:t=this.InterpolantFactoryMethodLinear;break;case sc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return Us;case this.InterpolantFactoryMethodSmooth:return sc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&L0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let g=0;g!==i;++g){let y=t[h+g];if(y!==t[d+g]||y!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Us;var Vi=class extends xn{constructor(e,t,i){super(e,t,i)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ns;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends xn{constructor(e,t,i,s){super(e,t,i,s)}};qo.prototype.ValueTypeName="color";var mi=class extends xn{constructor(e,t,i,s){super(e,t,i,s)}};mi.prototype.ValueTypeName="number";var _c=class extends Hi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},gi=class extends xn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}};gi.prototype.ValueTypeName="quaternion";gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends xn{constructor(e,t,i){super(e,t,i)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ns;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends xn{constructor(e,t,i,s){super(e,t,i,s)}};yi.prototype.ValueTypeName="vector";var Xo=class{constructor(e="",t=-1,i=[],s=Pp){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(U0(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(xn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=D0(l);l=Kf(l,1,u),c=Kf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new mi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,d,f,g,y){if(f.length!==0){let m=[],p=[];qp(f,m,p,g),m.length!==0&&y.push(new h(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let y=0;y<d[g].morphTargets.length;y++)f[d[g].morphTargets[y]]=-1;for(let y in f){let m=[],p=[];for(let _=0;_!==d[g].morphTargets.length;++_){let w=d[g];m.push(w.time),p.push(w.morphTarget===y?1:0)}s.push(new mi(".morphTargetInfluence["+y+"]",m,p))}l=f.length*o}else{let f=".bones["+t[h].name+"]";i(yi,f+".position",d,"pos",s),i(gi,f+".quaternion",d,"rot",s),i(yi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function N0(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return yi;case"color":return qo;case"quaternion":return gi;case"bool":case"boolean":return Vi;case"string":return Gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function U0(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=N0(n.type);if(n.times===void 0){let t=[],i=[];qp(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var di={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},bc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Xp=new bc,xi=class{constructor(e){this.manager=e!==void 0?e:Xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bi={},Ru=class extends Error{constructor(e,t){super(e),this.response=t}},Or=class extends xi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=di.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Bi[e]!==void 0){Bi[e].push({onLoad:t,onProgress:i,onError:s});return}Bi[e]=[],Bi[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Bi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,y=0,m=new ReadableStream({start(p){_();function _(){h.read().then(({done:w,value:b})=>{if(w)p.close();else{y+=b.byteLength;let x=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let M=0,A=u.length;M<A;M++){let R=u[M];R.onProgress&&R.onProgress(x)}p.enqueue(b),_()}},w=>{p.error(w)})}}});return new Response(m)}else throw new Ru(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{di.add(`file:${e}`,c);let u=Bi[e];delete Bi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Bi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Bi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Mr=new WeakMap,Sc=class extends xi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=di.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Mr.get(o);h===void 0&&(h=[],Mr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Er("img");function l(){u(),t&&t(this);let h=Mr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Mr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),di.remove(`image:${e}`);let d=Mr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}Mr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),di.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ks=class extends xi{constructor(e){super(e)}load(e,t,i,s){let r=new Ot,o=new Sc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},zs=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Yo=class extends zs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_u=new Xe,Zf=new F,jf=new F,Ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Zf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zf),jf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jf),t.updateMatrixWorld(),_u.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_u,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(_u)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Iu=class extends Ko{constructor(){super(new Lt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Bs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Zo=class extends zs{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Iu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Jf=new Xe,So=new F,bu=new F,Pu=class extends Ko{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),So.setFromMatrixPosition(e.matrixWorld),i.position.copy(So),bu.copy(i.position),bu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(bu),i.updateMatrixWorld(),s.makeTranslation(-So.x,-So.y,-So.z),Jf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jf,i.coordinateSystem,i.reversedDepth)}},Hs=class extends zs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Pu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$i=class extends Io{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lu=class extends Ko{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wi=class extends zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Lu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Su=new WeakMap,jo=class extends xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=di.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Su.has(o)===!0)s&&s(Su.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return di.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Su.set(l,c),di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});di.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Mc=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Jo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var th="\\[\\]\\.:\\/",B0=new RegExp("["+th+"]","g"),nh="[^"+th+"]",F0="[^"+th.replace("\\.","")+"]",O0=/((?:WC+[\/:])*)/.source.replace("WC",nh),k0=/(WCOD+)?/.source.replace("WCOD",F0),z0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),H0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),V0=new RegExp("^"+O0+k0+z0+H0+"$"),G0=["material","materials","bones","map"],Du=class{constructor(e,t,i){let s=i||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(B0,"")}static parseTrackName(e){let t=V0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);G0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Du;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ZS=new Float32Array(1);var Qf=new Xe,Qo=class{constructor(e,t,i=0,s=1/0){this.ray=new fs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qf),this}intersectObject(e,t=!0,i=[]){return Nu(e,this,i,t),i.sort(ep),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Nu(e[s],this,i,t);return i.sort(ep),i}};function ep(n,e){return n.distance-e.distance}function Nu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Nu(r[o],e,t,!0)}}function ih(n,e,t,i){let s=$0(i);switch(t){case Wu:return n*e;case kc:return n*e/s.components*s.byteLength;case zc:return n*e/s.components*s.byteLength;case Xu:return n*e*2/s.components*s.byteLength;case Hc:return n*e*2/s.components*s.byteLength;case qu:return n*e*3/s.components*s.byteLength;case Cn:return n*e*4/s.components*s.byteLength;case Vc:return n*e*4/s.components*s.byteLength;case ta:case na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ia:case sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $c:case qc:return Math.max(n,16)*Math.max(e,8)/4;case Gc:case Wc:return Math.max(n,8)*Math.max(e,8)/2;case Xc:case Yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case sl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ul:case hl:case dl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fl:case pl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ml:case gl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $0(n){switch(n){case ti:case Hu:return{byteLength:1,components:1};case zr:case Vu:case Hr:return{byteLength:2,components:1};case Fc:case Oc:return{byteLength:2,components:4};case ms:case Bc:case kn:return{byteLength:4,components:1};case Gu:case $u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ym(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function q0(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],y=h[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,h[d]=y)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let y=h[f];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var X0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y0=`#ifdef USE_ALPHAHASH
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
#endif`,K0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q0=`#ifdef USE_AOMAP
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
#endif`,ey=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ty=`#ifdef USE_BATCHING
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
#endif`,ny=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ry=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oy=`#ifdef USE_IRIDESCENCE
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
#endif`,ay=`#ifdef USE_BUMPMAP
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
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,py=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,my=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gy=`#define PI 3.141592653589793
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
} // validated`,yy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xy=`vec3 transformedNormal = objectNormal;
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
#endif`,vy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_y=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,by=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,My="gl_FragColor = linearToOutputTexel( gl_FragColor );",wy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ty=`#ifdef USE_ENVMAP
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
#endif`,Ay=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ey=`#ifdef USE_ENVMAP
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
#endif`,Cy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ry=`#ifdef USE_ENVMAP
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
#endif`,Iy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Py=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ly=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ny=`#ifdef USE_GRADIENTMAP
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
}`,Uy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,By=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Oy=`uniform bool receiveShadow;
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
#endif`,ky=`#ifdef USE_ENVMAP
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
#endif`,zy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$y=`PhysicalMaterial material;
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
#endif`,Wy=`struct PhysicalMaterial {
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
}`,qy=`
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
#endif`,Xy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nx=`#if defined( USE_POINTS_UV )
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
#endif`,ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ox=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`#ifdef USE_MORPHTARGETS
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
#endif`,lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mx=`#ifdef USE_NORMALMAP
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
#endif`,gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xx=`#ifdef USE_CLEARCOATMAP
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
#endif`,_x=`#ifdef OPAQUE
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
}`,Sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Px=`float getShadowMask() {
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
}`,Lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ox=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xx=`uniform sampler2D t2D;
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`#include <common>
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
}`,Qx=`#if DEPTH_PACKING == 3200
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
}`,ev=`#define DISTANCE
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
}`,tv=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`uniform float scale;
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
}`,rv=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,av=`uniform vec3 diffuse;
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
}`,cv=`#define LAMBERT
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
}`,lv=`#define LAMBERT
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
}`,uv=`#define MATCAP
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
}`,hv=`#define MATCAP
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
}`,dv=`#define NORMAL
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
}`,fv=`#define NORMAL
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
}`,pv=`#define PHONG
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
}`,mv=`#define PHONG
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
}`,gv=`#define STANDARD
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
}`,yv=`#define STANDARD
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
}`,xv=`#define TOON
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
}`,vv=`#define TOON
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
}`,_v=`uniform float size;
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
}`,bv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,Mv=`uniform vec3 color;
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
}`,wv=`uniform float rotation;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:X0,alphahash_pars_fragment:Y0,alphamap_fragment:K0,alphamap_pars_fragment:Z0,alphatest_fragment:j0,alphatest_pars_fragment:J0,aomap_fragment:Q0,aomap_pars_fragment:ey,batching_pars_vertex:ty,batching_vertex:ny,begin_vertex:iy,beginnormal_vertex:sy,bsdfs:ry,iridescence_fragment:oy,bumpmap_pars_fragment:ay,clipping_planes_fragment:cy,clipping_planes_pars_fragment:ly,clipping_planes_pars_vertex:uy,clipping_planes_vertex:hy,color_fragment:dy,color_pars_fragment:fy,color_pars_vertex:py,color_vertex:my,common:gy,cube_uv_reflection_fragment:yy,defaultnormal_vertex:xy,displacementmap_pars_vertex:vy,displacementmap_vertex:_y,emissivemap_fragment:by,emissivemap_pars_fragment:Sy,colorspace_fragment:My,colorspace_pars_fragment:wy,envmap_fragment:Ty,envmap_common_pars_fragment:Ay,envmap_pars_fragment:Ey,envmap_pars_vertex:Cy,envmap_physical_pars_fragment:ky,envmap_vertex:Ry,fog_vertex:Iy,fog_pars_vertex:Py,fog_fragment:Ly,fog_pars_fragment:Dy,gradientmap_pars_fragment:Ny,lightmap_pars_fragment:Uy,lights_lambert_fragment:By,lights_lambert_pars_fragment:Fy,lights_pars_begin:Oy,lights_toon_fragment:zy,lights_toon_pars_fragment:Hy,lights_phong_fragment:Vy,lights_phong_pars_fragment:Gy,lights_physical_fragment:$y,lights_physical_pars_fragment:Wy,lights_fragment_begin:qy,lights_fragment_maps:Xy,lights_fragment_end:Yy,logdepthbuf_fragment:Ky,logdepthbuf_pars_fragment:Zy,logdepthbuf_pars_vertex:jy,logdepthbuf_vertex:Jy,map_fragment:Qy,map_pars_fragment:ex,map_particle_fragment:tx,map_particle_pars_fragment:nx,metalnessmap_fragment:ix,metalnessmap_pars_fragment:sx,morphinstance_vertex:rx,morphcolor_vertex:ox,morphnormal_vertex:ax,morphtarget_pars_vertex:cx,morphtarget_vertex:lx,normal_fragment_begin:ux,normal_fragment_maps:hx,normal_pars_fragment:dx,normal_pars_vertex:fx,normal_vertex:px,normalmap_pars_fragment:mx,clearcoat_normal_fragment_begin:gx,clearcoat_normal_fragment_maps:yx,clearcoat_pars_fragment:xx,iridescence_pars_fragment:vx,opaque_fragment:_x,packing:bx,premultiplied_alpha_fragment:Sx,project_vertex:Mx,dithering_fragment:wx,dithering_pars_fragment:Tx,roughnessmap_fragment:Ax,roughnessmap_pars_fragment:Ex,shadowmap_pars_fragment:Cx,shadowmap_pars_vertex:Rx,shadowmap_vertex:Ix,shadowmask_pars_fragment:Px,skinbase_vertex:Lx,skinning_pars_vertex:Dx,skinning_vertex:Nx,skinnormal_vertex:Ux,specularmap_fragment:Bx,specularmap_pars_fragment:Fx,tonemapping_fragment:Ox,tonemapping_pars_fragment:kx,transmission_fragment:zx,transmission_pars_fragment:Hx,uv_pars_fragment:Vx,uv_pars_vertex:Gx,uv_vertex:$x,worldpos_vertex:Wx,background_vert:qx,background_frag:Xx,backgroundCube_vert:Yx,backgroundCube_frag:Kx,cube_vert:Zx,cube_frag:jx,depth_vert:Jx,depth_frag:Qx,distanceRGBA_vert:ev,distanceRGBA_frag:tv,equirect_vert:nv,equirect_frag:iv,linedashed_vert:sv,linedashed_frag:rv,meshbasic_vert:ov,meshbasic_frag:av,meshlambert_vert:cv,meshlambert_frag:lv,meshmatcap_vert:uv,meshmatcap_frag:hv,meshnormal_vert:dv,meshnormal_frag:fv,meshphong_vert:pv,meshphong_frag:mv,meshphysical_vert:gv,meshphysical_frag:yv,meshtoon_vert:xv,meshtoon_frag:vv,points_vert:_v,points_frag:bv,shadow_vert:Sv,shadow_frag:Mv,sprite_vert:wv,sprite_frag:Tv},ve={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},_i={basic:{uniforms:sn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:sn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ke(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:sn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:sn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:sn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new ke(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:sn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:sn([ve.points,ve.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:sn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:sn([ve.common,ve.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:sn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:sn([ve.sprite,ve.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:sn([ve.common,ve.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:sn([ve.lights,ve.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};_i.physical={uniforms:sn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var xl={r:0,b:0,g:0},qs=new On,Av=new Xe;function Ev(n,e,t,i,s,r,o){let a=new ke(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?t:e).get(b)),b}function y(w){let b=!1,x=g(w);x===null?p(a,l):x&&x.isColor&&(p(x,1),b=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,b){let x=g(b);x&&(x.isCubeTexture||x.mapping===ea)?(u===void 0&&(u=new je(new pi(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Ws(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),qs.copy(b.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Av.makeRotationFromEuler(qs)),u.material.toneMapped=st.getTransfer(x.colorSpace)!==lt,(h!==x||d!==x.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=x,d=x.version,f=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new je(new zi(2,2),new Qn({name:"BackgroundMaterial",uniforms:Ws(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=st.getTransfer(x.colorSpace)!==lt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,b){w.getRGB(xl,eh(n)),i.buffers.color.setClear(xl.r,xl.g,xl.b,b,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:y,addToRenderList:m,dispose:_}}function Cv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(v,I,U,E,L){let N=!1,B=h(E,U,I);r!==B&&(r=B,c(r.object)),N=f(v,E,U,L),N&&g(v,E,U,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,b(v,I,U,E),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function h(v,I,U){let E=U.wireframe===!0,L=i[v.id];L===void 0&&(L={},i[v.id]=L);let N=L[I.id];N===void 0&&(N={},L[I.id]=N);let B=N[E];return B===void 0&&(B=d(l()),N[E]=B),B}function d(v){let I=[],U=[],E=[];for(let L=0;L<t;L++)I[L]=0,U[L]=0,E[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:E,object:v,attributes:{},index:null}}function f(v,I,U,E){let L=r.attributes,N=I.attributes,B=0,$=U.getAttributes();for(let k in $)if($[k].location>=0){let ie=L[k],ue=N[k];if(ue===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(ue=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(ue=v.instanceColor)),ie===void 0||ie.attribute!==ue||ue&&ie.data!==ue.data)return!0;B++}return r.attributesNum!==B||r.index!==E}function g(v,I,U,E){let L={},N=I.attributes,B=0,$=U.getAttributes();for(let k in $)if($[k].location>=0){let ie=N[k];ie===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor));let ue={};ue.attribute=ie,ie&&ie.data&&(ue.data=ie.data),L[k]=ue,B++}r.attributes=L,r.attributesNum=B,r.index=E}function y(){let v=r.newAttributes;for(let I=0,U=v.length;I<U;I++)v[I]=0}function m(v){p(v,0)}function p(v,I){let U=r.newAttributes,E=r.enabledAttributes,L=r.attributeDivisors;U[v]=1,E[v]===0&&(n.enableVertexAttribArray(v),E[v]=1),L[v]!==I&&(n.vertexAttribDivisor(v,I),L[v]=I)}function _(){let v=r.newAttributes,I=r.enabledAttributes;for(let U=0,E=I.length;U<E;U++)I[U]!==v[U]&&(n.disableVertexAttribArray(U),I[U]=0)}function w(v,I,U,E,L,N,B){B===!0?n.vertexAttribIPointer(v,I,U,L,N):n.vertexAttribPointer(v,I,U,E,L,N)}function b(v,I,U,E){y();let L=E.attributes,N=U.getAttributes(),B=I.defaultAttributeValues;for(let $ in N){let k=N[$];if(k.location>=0){let j=L[$];if(j===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(j=v.instanceColor)),j!==void 0){let ie=j.normalized,ue=j.itemSize,Re=e.get(j);if(Re===void 0)continue;let Fe=Re.buffer,pe=Re.type,Ae=Re.bytesPerElement,X=pe===n.INT||pe===n.UNSIGNED_INT||j.gpuType===Bc;if(j.isInterleavedBufferAttribute){let Q=j.data,he=Q.stride,Le=j.offset;if(Q.isInstancedInterleavedBuffer){for(let fe=0;fe<k.locationSize;fe++)p(k.location+fe,Q.meshPerAttribute);v.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let fe=0;fe<k.locationSize;fe++)m(k.location+fe);n.bindBuffer(n.ARRAY_BUFFER,Fe);for(let fe=0;fe<k.locationSize;fe++)w(k.location+fe,ue/k.locationSize,pe,ie,he*Ae,(Le+ue/k.locationSize*fe)*Ae,X)}else{if(j.isInstancedBufferAttribute){for(let Q=0;Q<k.locationSize;Q++)p(k.location+Q,j.meshPerAttribute);v.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Q=0;Q<k.locationSize;Q++)m(k.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Fe);for(let Q=0;Q<k.locationSize;Q++)w(k.location+Q,ue/k.locationSize,pe,ie,ue*Ae,ue/k.locationSize*Q*Ae,X)}}else if(B!==void 0){let ie=B[$];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(k.location,ie);break;case 3:n.vertexAttrib3fv(k.location,ie);break;case 4:n.vertexAttrib4fv(k.location,ie);break;default:n.vertexAttrib1fv(k.location,ie)}}}}_()}function x(){R();for(let v in i){let I=i[v];for(let U in I){let E=I[U];for(let L in E)u(E[L].object),delete E[L];delete I[U]}delete i[v]}}function M(v){if(i[v.id]===void 0)return;let I=i[v.id];for(let U in I){let E=I[U];for(let L in E)u(E[L].object),delete E[L];delete I[U]}delete i[v.id]}function A(v){for(let I in i){let U=i[I];if(U[v.id]===void 0)continue;let E=U[v.id];for(let L in E)u(E[L].object),delete E[L];delete U[v.id]}}function R(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:x,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function Rv(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,i,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y]*d[y];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Iv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Cn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===Hr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ti&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==kn&&!R)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=g>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,vertexTextures:x,maxSamples:M}}function Pv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ui,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let _=r?0:i,w=_*4,b=p.clippingState||null;l.value=b,b=u(g,d,w,f);for(let x=0;x!==w;++x)b[x]=t[x];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,b=f;w!==y;++w,b+=4)o.copy(h[w]).applyMatrix4(_,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Lv(n){let e=new WeakMap;function t(o,a){return a===Dc?o.mapping=Vs:a===Nc&&(o.mapping=Gs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Dc||a===Nc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new dc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var qr=4,Yp=[.125,.215,.35,.446,.526,.582],Ks=20,sh=new $i,Kp=new ke,rh=null,oh=0,ah=0,ch=!1,Ys=(1+Math.sqrt(5))/2,Wr=1/Ys,Zp=[new F(-Ys,Wr,0),new F(Ys,Wr,0),new F(-Wr,0,Ys),new F(Wr,0,Ys),new F(0,Ys,-Wr),new F(0,Ys,Wr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Dv=new F,gs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Dv}=r;rh=this._renderer.getRenderTarget(),oh=this._renderer.getActiveCubeFace(),ah=this._renderer.getActiveMipmapLevel(),ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rh,oh,ah),this._renderer.xr.enabled=ch,e.scissorTest=!1,vl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===Gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rh=this._renderer.getRenderTarget(),oh=this._renderer.getActiveCubeFace(),ah=this._renderer.getActiveMipmapLevel(),ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:an,minFilter:an,generateMipmaps:!1,type:Hr,format:Cn,colorSpace:qt,depthBuffer:!1},s=jp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nv(r)),this._blurMaterial=Uv(r,e,t)}return s}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,sh)}_sceneToCubeUV(e,t,i,s,r){let l=new Lt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Kp),h.toneMapping=Yi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let y=new tn({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),m=new je(new pi,y),p=!1,_=e.background;_?_.isColor&&(y.color.copy(_),e.background=null,p=!0):(y.color.copy(Kp),p=!0);for(let w=0;w<6;w++){let b=w%3;b===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[w],r.y,r.z)):b===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[w]));let x=this._cubeSize;vl(s,b*x,w>2?x:0,x,x),h.setRenderTarget(s),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Vs||e.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;vl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,sh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zp[(s-r-1)%Zp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new je(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ks-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):Ks;m>Ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ks}`);let p=[],_=0;for(let A=0;A<Ks;++A){let R=A/y,S=Math.exp(-R*R/2);p.push(S),A===0?_+=S:A<m&&(_+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-i;let b=this._sizeLods[s],x=3*b*(s>w-qr?s-w+qr:0),M=4*(this._cubeSize-b);vl(t,x,M,3*b,2*b),l.setRenderTarget(t),l.render(h,sh)}};function Nv(n){let e=[],t=[],i=[],s=n,r=n-qr+1+Yp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-qr?l=Yp[o-n+qr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,y=3,m=2,p=1,_=new Float32Array(y*g*f),w=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let M=0;M<f;M++){let A=M%3*2/3-1,R=M>2?0:-1,S=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];_.set(S,y*g*M),w.set(d,m*g*M);let v=[M,M,M,M,M,M];b.set(v,p*g*M)}let x=new nn;x.setAttribute("position",new Nt(_,y)),x.setAttribute("uv",new Nt(w,m)),x.setAttribute("faceIndex",new Nt(b,p)),e.push(x),s>qr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function jp(n,e,t){let i=new fi(n,e,t);return i.texture.mapping=ea,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Uv(n,e,t){let i=new Float32Array(Ks),s=new F(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xh(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Jp(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xh(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Qp(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function xh(){return`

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
	`}function Bv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Dc||l===Nc,u=l===Vs||l===Gs;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new gs(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new gs(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Fv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Cr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ov(n,e,t,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,g=h.attributes.position,y=0;if(f!==null){let _=f.array;y=f.version;for(let w=0,b=_.length;w<b;w+=3){let x=_[w+0],M=_[w+1],A=_[w+2];d.push(x,M,M,A,A,x)}}else if(g!==void 0){let _=g.array;y=g.version;for(let w=0,b=_.length/3-1;w<b;w+=3){let x=w+0,M=w+1,A=w+2;d.push(x,M,M,A,A,x)}}else return;let m=new(Qu(d)?Ro:Co)(d,1);m.version=y;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function kv(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),t.update(f,i,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function h(d,f,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,y,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*y[_];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function zv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Hv(n,e,t){let i=new WeakMap,s=new ot;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let S=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let b=a.attributes.position.count*w,x=1;b>e.maxTextureSize&&(x=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*x*4*h),A=new Eo(M,b,x,h);A.type=kn,A.needsUpdate=!0;let R=w*4;for(let v=0;v<h;v++){let I=m[v],U=p[v],E=_[v],L=b*x*4*v;for(let N=0;N<I.count;N++){let B=N*R;f===!0&&(s.fromBufferAttribute(I,N),M[L+B+0]=s.x,M[L+B+1]=s.y,M[L+B+2]=s.z,M[L+B+3]=0),g===!0&&(s.fromBufferAttribute(U,N),M[L+B+4]=s.x,M[L+B+5]=s.y,M[L+B+6]=s.z,M[L+B+7]=0),y===!0&&(s.fromBufferAttribute(E,N),M[L+B+8]=s.x,M[L+B+9]=s.y,M[L+B+10]=s.z,M[L+B+11]=E.itemSize===4?s.w:1)}}d={count:h,texture:A,size:new Ze(b,x)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Vv(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var xm=new Ot,em=new zo(1,1),vm=new Eo,_m=new uc,bm=new Po,tm=[],nm=[],im=new Float32Array(16),sm=new Float32Array(9),rm=new Float32Array(4);function Kr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=tm[s];if(r===void 0&&(r=new Float32Array(s),tm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bl(n,e){let t=nm[e];t===void 0&&(t=new Int32Array(e),nm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Gv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function Wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function Xv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;rm.set(i),n.uniformMatrix2fv(this.addr,!1,rm),zt(t,i)}}function Yv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;sm.set(i),n.uniformMatrix3fv(this.addr,!1,sm),zt(t,i)}}function Kv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;im.set(i),n.uniformMatrix4fv(this.addr,!1,im),zt(t,i)}}function Zv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function Jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function Qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function e_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function t_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function n_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function i_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function s_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(em.compareFunction=Ku,r=em):r=xm,t.setTexture2D(e||r,s)}function r_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_m,s)}function o_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||bm,s)}function a_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||vm,s)}function c_(n){switch(n){case 5126:return Gv;case 35664:return $v;case 35665:return Wv;case 35666:return qv;case 35674:return Xv;case 35675:return Yv;case 35676:return Kv;case 5124:case 35670:return Zv;case 35667:case 35671:return jv;case 35668:case 35672:return Jv;case 35669:case 35673:return Qv;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return a_}}function l_(n,e){n.uniform1fv(this.addr,e)}function u_(n,e){let t=Kr(e,this.size,2);n.uniform2fv(this.addr,t)}function h_(n,e){let t=Kr(e,this.size,3);n.uniform3fv(this.addr,t)}function d_(n,e){let t=Kr(e,this.size,4);n.uniform4fv(this.addr,t)}function f_(n,e){let t=Kr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function p_(n,e){let t=Kr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function m_(n,e){let t=Kr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function g_(n,e){n.uniform1iv(this.addr,e)}function y_(n,e){n.uniform2iv(this.addr,e)}function x_(n,e){n.uniform3iv(this.addr,e)}function v_(n,e){n.uniform4iv(this.addr,e)}function __(n,e){n.uniform1uiv(this.addr,e)}function b_(n,e){n.uniform2uiv(this.addr,e)}function S_(n,e){n.uniform3uiv(this.addr,e)}function M_(n,e){n.uniform4uiv(this.addr,e)}function w_(n,e,t){let i=this.cache,s=e.length,r=bl(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||xm,r[o])}function T_(n,e,t){let i=this.cache,s=e.length,r=bl(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_m,r[o])}function A_(n,e,t){let i=this.cache,s=e.length,r=bl(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||bm,r[o])}function E_(n,e,t){let i=this.cache,s=e.length,r=bl(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||vm,r[o])}function C_(n){switch(n){case 5126:return l_;case 35664:return u_;case 35665:return h_;case 35666:return d_;case 35674:return f_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return y_;case 35668:case 35672:return x_;case 35669:case 35673:return v_;case 5125:return __;case 36294:return b_;case 36295:return S_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return E_}}var uh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=c_(t.type)}},hh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C_(t.type)}},dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},lh=/(\w+)(\])?(\[|\.)?/g;function om(n,e){n.seq.push(e),n.map[e.id]=e}function R_(n,e,t){let i=n.name,s=i.length;for(lh.lastIndex=0;;){let r=lh.exec(i),o=lh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){om(t,c===void 0?new uh(a,n,e):new hh(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new dh(a),om(t,h)),t=h}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);R_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function am(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var I_=37297,P_=0;function L_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var cm=new Ye;function D_(n){st._getMatrix(cm,st.workingColorSpace,n);let e=`mat3( ${cm.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case To:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function lm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+L_(n.getShaderSource(e),a)}else return r}function N_(n,e){let t=D_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function U_(n,e){let t;switch(e){case Mp:t="Linear";break;case wp:t="Reinhard";break;case Tp:t="Cineon";break;case Ap:t="ACESFilmic";break;case Cp:t="AgX";break;case Rp:t="Neutral";break;case Ep:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _l=new F;function B_(){st.getLuminanceCoefficients(_l);let n=_l.x.toFixed(4),e=_l.y.toFixed(4),t=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function O_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function k_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function oa(n){return n!==""}function um(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(n){return n.replace(z_,V_)}var H_=new Map;function V_(n,e){let t=Je[e];if(t===void 0){let i=H_.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return fh(t)}var G_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dm(n){return n.replace(G_,$_)}function $_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function W_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===wc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function q_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Vs:case Gs:e="ENVMAP_TYPE_CUBE";break;case ea:e="ENVMAP_TYPE_CUBE_UV";break}return e}function X_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Gs:e="ENVMAP_MODE_REFRACTION";break}return e}function Y_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Lc:e="ENVMAP_BLENDING_MULTIPLY";break;case bp:e="ENVMAP_BLENDING_MIX";break;case Sp:e="ENVMAP_BLENDING_ADD";break}return e}function K_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Z_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=W_(t),c=q_(t),u=X_(t),h=Y_(t),d=K_(t),f=F_(t),g=O_(r),y=s.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(oa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(oa).join(`
`),p.length>0&&(p+=`
`)):(m=[fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),p=[fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?Je.tonemapping_pars_fragment:"",t.toneMapping!==Yi?U_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,N_("linearToOutputTexel",t.outputColorSpace),B_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),o=fh(o),o=um(o,t),o=hm(o,t),a=fh(a),a=um(a,t),a=hm(a,t),o=dm(o),a=dm(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=_+m+o,b=_+p+a,x=am(s,s.VERTEX_SHADER,w),M=am(s,s.FRAGMENT_SHADER,b);s.attachShader(y,x),s.attachShader(y,M),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(I){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(y)||"",E=s.getShaderInfoLog(x)||"",L=s.getShaderInfoLog(M)||"",N=U.trim(),B=E.trim(),$=L.trim(),k=!0,j=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,x,M);else{let ie=lm(s,x,"vertex"),ue=lm(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+ie+`
`+ue)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||$==="")&&(j=!1);j&&(I.diagnostics={runnable:k,programLog:N,vertexShader:{log:B,prefix:m},fragmentShader:{log:$,prefix:p}})}s.deleteShader(x),s.deleteShader(M),R=new Xr(s,y),S=k_(s,y)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,I_)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=P_++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=x,this.fragmentShader=M,this}var j_=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new mh(e),t.set(e,i)),i}},mh=class{constructor(e){this.id=j_++,this.code=e,this.usedTimes=0}};function J_(n,e,t,i,s,r,o){let a=new Ir,l=new ph,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,I,U,E){let L=U.fog,N=E.geometry,B=S.isMeshStandardMaterial?U.environment:null,$=(S.isMeshStandardMaterial?t:e).get(S.envMap||B),k=$&&$.mapping===ea?$.image.height:null,j=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ie=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ue=ie!==void 0?ie.length:0,Re=0;N.morphAttributes.position!==void 0&&(Re=1),N.morphAttributes.normal!==void 0&&(Re=2),N.morphAttributes.color!==void 0&&(Re=3);let Fe,pe,Ae,X;if(j){let at=_i[j];Fe=at.vertexShader,pe=at.fragmentShader}else Fe=S.vertexShader,pe=S.fragmentShader,l.update(S),Ae=l.getVertexShaderID(S),X=l.getFragmentShaderID(S);let Q=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),Le=E.isInstancedMesh===!0,fe=E.isBatchedMesh===!0,W=!!S.map,ee=!!S.matcap,D=!!$,se=!!S.aoMap,Se=!!S.lightMap,Te=!!S.bumpMap,_e=!!S.normalMap,We=!!S.displacementMap,q=!!S.emissiveMap,de=!!S.metalnessMap,Ge=!!S.roughnessMap,Qe=S.anisotropy>0,P=S.clearcoat>0,T=S.dispersion>0,z=S.iridescence>0,K=S.sheen>0,te=S.transmission>0,J=Qe&&!!S.anisotropyMap,Ie=P&&!!S.clearcoatMap,re=P&&!!S.clearcoatNormalMap,Ee=P&&!!S.clearcoatRoughnessMap,Ue=z&&!!S.iridescenceMap,oe=z&&!!S.iridescenceThicknessMap,me=K&&!!S.sheenColorMap,Ve=K&&!!S.sheenRoughnessMap,Be=!!S.specularMap,be=!!S.specularColorMap,Ke=!!S.specularIntensityMap,O=te&&!!S.transmissionMap,le=te&&!!S.thicknessMap,ye=!!S.gradientMap,Pe=!!S.alphaMap,ae=S.alphaTest>0,ne=!!S.alphaHash,Ne=!!S.extensions,qe=Yi;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(qe=n.toneMapping);let mt={shaderID:j,shaderType:S.type,shaderName:S.name,vertexShader:Fe,fragmentShader:pe,defines:S.defines,customVertexShaderID:Ae,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:fe,batchingColor:fe&&E._colorsTexture!==null,instancing:Le,instancingColor:Le&&E.instanceColor!==null,instancingMorph:Le&&E.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:qt,alphaToCoverage:!!S.alphaToCoverage,map:W,matcap:ee,envMap:D,envMapMode:D&&$.mapping,envMapCubeUVHeight:k,aoMap:se,lightMap:Se,bumpMap:Te,normalMap:_e,displacementMap:d&&We,emissiveMap:q,normalMapObjectSpace:_e&&S.normalMapType===Np,normalMapTangentSpace:_e&&S.normalMapType===yl,metalnessMap:de,roughnessMap:Ge,anisotropy:Qe,anisotropyMap:J,clearcoat:P,clearcoatMap:Ie,clearcoatNormalMap:re,clearcoatRoughnessMap:Ee,dispersion:T,iridescence:z,iridescenceMap:Ue,iridescenceThicknessMap:oe,sheen:K,sheenColorMap:me,sheenRoughnessMap:Ve,specularMap:Be,specularColorMap:be,specularIntensityMap:Ke,transmission:te,transmissionMap:O,thicknessMap:le,gradientMap:ye,opaque:S.transparent===!1&&S.blending===Ls&&S.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ae,alphaHash:ne,combine:S.combine,mapUv:W&&y(S.map.channel),aoMapUv:se&&y(S.aoMap.channel),lightMapUv:Se&&y(S.lightMap.channel),bumpMapUv:Te&&y(S.bumpMap.channel),normalMapUv:_e&&y(S.normalMap.channel),displacementMapUv:We&&y(S.displacementMap.channel),emissiveMapUv:q&&y(S.emissiveMap.channel),metalnessMapUv:de&&y(S.metalnessMap.channel),roughnessMapUv:Ge&&y(S.roughnessMap.channel),anisotropyMapUv:J&&y(S.anisotropyMap.channel),clearcoatMapUv:Ie&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:re&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:me&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&y(S.sheenRoughnessMap.channel),specularMapUv:Be&&y(S.specularMap.channel),specularColorMapUv:be&&y(S.specularColorMap.channel),specularIntensityMapUv:Ke&&y(S.specularIntensityMap.channel),transmissionMapUv:O&&y(S.transmissionMap.channel),thicknessMapUv:le&&y(S.thicknessMap.channel),alphaMapUv:Pe&&y(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(_e||Qe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!N.attributes.uv&&(W||Pe),fog:!!L,useFog:S.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:he,skinning:E.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Re,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:W&&S.map.isVideoTexture===!0&&st.getTransfer(S.map.colorSpace)===lt,decodeVideoTextureEmissive:q&&S.emissiveMap.isVideoTexture===!0&&st.getTransfer(S.emissiveMap.colorSpace)===lt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===vn,flipSided:S.side===Xt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ne&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&S.extensions.multiDraw===!0||fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt}function p(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)v.push(I),v.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(_(v,S),w(v,S),v.push(n.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function _(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function w(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function b(S){let v=g[S.type],I;if(v){let U=_i[v];I=Wp.clone(U.uniforms)}else I=S.uniforms;return I}function x(S,v){let I;for(let U=0,E=u.length;U<E;U++){let L=u[U];if(L.cacheKey===v){I=L,++I.usedTimes;break}}return I===void 0&&(I=new Z_(n,v,S,r),u.push(I)),I}function M(S){if(--S.usedTimes===0){let v=u.indexOf(S);u[v]=u[u.length-1],u.pop(),S.destroy()}}function A(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:x,releaseProgram:M,releaseShaderCache:A,programs:u,dispose:R}}function Q_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function eb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function pm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,d,f,g,y,m){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:y,group:m},n[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=y,p.group=m),e++,p}function a(h,d,f,g,y,m){let p=o(h,d,f,g,y,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,g,y,m){let p=o(h,d,f,g,y,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||eb),i.length>1&&i.sort(d||pm),s.length>1&&s.sort(d||pm)}function u(){for(let h=e,d=n.length;h<d;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function tb(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new mm,n.set(i,[o])):s>=r.length?(o=new mm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function nb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new ke};break;case"SpotLight":t={position:new F,direction:new F,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function ib(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var sb=0;function rb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ob(n){let e=new nb,t=ib(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new Xe,o=new Xe;function a(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,_=0,w=0,b=0,x=0,M=0,A=0;c.sort(rb);for(let S=0,v=c.length;S<v;S++){let I=c[S],U=I.color,E=I.intensity,L=I.distance,N=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=U.r*E,h+=U.g*E,d+=U.b*E;else if(I.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(I.sh.coefficients[B],E);A++}else if(I.isDirectionalLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,k=t.get(I);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=N,i.directionalShadowMatrix[f]=I.shadow.matrix,_++}i.directional[f]=B,f++}else if(I.isSpotLight){let B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(U).multiplyScalar(E),B.distance=L,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,i.spot[y]=B;let $=I.shadow;if(I.map&&(i.spotLightMap[x]=I.map,x++,$.updateMatrices(I),I.castShadow&&M++),i.spotLightMatrix[y]=$.matrix,I.castShadow){let k=t.get(I);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,i.spotShadow[y]=k,i.spotShadowMap[y]=N,b++}y++}else if(I.isRectAreaLight){let B=e.get(I);B.color.copy(U).multiplyScalar(E),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=B,m++}else if(I.isPointLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let $=I.shadow,k=t.get(I);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,k.shadowCameraNear=$.camera.near,k.shadowCameraFar=$.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=I.shadow.matrix,w++}i.point[g]=B,g++}else if(I.isHemisphereLight){let B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(E),B.groundColor.copy(I.groundColor).multiplyScalar(E),i.hemi[p]=B,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==w||R.numSpotShadows!==b||R.numSpotMaps!==x||R.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=b+x-M,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=A,R.directionalLength=f,R.pointLength=g,R.spotLength=y,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=w,R.numSpotShadows=b,R.numSpotMaps=x,R.numLightProbes=A,i.version=sb++)}function l(c,u){let h=0,d=0,f=0,g=0,y=0,m=u.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let w=c[p];if(w.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),h++}else if(w.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let b=i.hemi[y];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:i}}function gm(n){let e=new ob(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ab(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new gm(n),e.set(s,[a])):r>=o.length?(a=new gm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lb=`uniform sampler2D shadow_pass;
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
}`;function ub(n,e,t){let i=new Ur,s=new Ze,r=new Ze,o=new ot,a=new mc({depthPacking:Dp}),l=new gc,c={},u=t.maxTextureSize,h={[Jn]:Xt,[Xt]:Jn,[vn]:vn},d=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:cb,fragmentShader:lb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new je(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bu;let p=this.type;this.render=function(M,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let S=n.getRenderTarget(),v=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Xi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let E=p!==vi&&this.type===vi,L=p===vi&&this.type!==vi;for(let N=0,B=M.length;N<B;N++){let $=M[N],k=$.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();if(s.multiply(j),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,k.mapSize.y=r.y)),k.map===null||E===!0||L===!0){let ue=this.type!==vi?{minFilter:Wt,magFilter:Wt}:{};k.map!==null&&k.map.dispose(),k.map=new fi(s.x,s.y,ue),k.map.texture.name=$.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let ie=k.getViewportCount();for(let ue=0;ue<ie;ue++){let Re=k.getViewport(ue);o.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),U.viewport(o),k.updateMatrices($,ue),i=k.getFrustum(),b(A,R,k.camera,$,this.type)}k.isPointLightShadow!==!0&&this.type===vi&&_(k,R),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,v,I)};function _(M,A){let R=e.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new fi(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(A,null,R,d,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(A,null,R,f,y,null)}function w(M,A,R,S){let v=null,I=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)v=I;else if(v=R.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let U=v.uuid,E=A.uuid,L=c[U];L===void 0&&(L={},c[U]=L);let N=L[E];N===void 0&&(N=v.clone(),L[E]=N,A.addEventListener("dispose",x)),v=N}if(v.visible=A.visible,v.wireframe=A.wireframe,S===vi?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:h[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let U=n.properties.get(v);U.light=R}return v}function b(M,A,R,S,v){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&v===vi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let E=e.update(M),L=M.material;if(Array.isArray(L)){let N=E.groups;for(let B=0,$=N.length;B<$;B++){let k=N[B],j=L[k.materialIndex];if(j&&j.visible){let ie=w(M,j,S,v);M.onBeforeShadow(n,M,A,R,E,ie,k),n.renderBufferDirect(R,null,E,ie,M,k),M.onAfterShadow(n,M,A,R,E,ie,k)}}}else if(L.visible){let N=w(M,L,S,v);M.onBeforeShadow(n,M,A,R,E,N,null),n.renderBufferDirect(R,null,E,N,M,null),M.onAfterShadow(n,M,A,R,E,N,null)}}let U=M.children;for(let E=0,L=U.length;E<L;E++)b(U[E],A,R,S,v)}function x(M){M.target.removeEventListener("dispose",x);for(let R in c){let S=c[R],v=M.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var hb={[Tc]:Ac,[Ec]:Ic,[Cc]:Pc,[Ds]:Rc,[Ac]:Tc,[Ic]:Ec,[Pc]:Cc,[Rc]:Ds};function db(n,e){function t(){let O=!1,le=new ot,ye=null,Pe=new ot(0,0,0,0);return{setMask:function(ae){ye!==ae&&!O&&(n.colorMask(ae,ae,ae,ae),ye=ae)},setLocked:function(ae){O=ae},setClear:function(ae,ne,Ne,qe,mt){mt===!0&&(ae*=qe,ne*=qe,Ne*=qe),le.set(ae,ne,Ne,qe),Pe.equals(le)===!1&&(n.clearColor(ae,ne,Ne,qe),Pe.copy(le))},reset:function(){O=!1,ye=null,Pe.set(-1,0,0,0)}}}function i(){let O=!1,le=!1,ye=null,Pe=null,ae=null;return{setReversed:function(ne){if(le!==ne){let Ne=e.get("EXT_clip_control");ne?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),le=ne;let qe=ae;ae=null,this.setClear(qe)}},getReversed:function(){return le},setTest:function(ne){ne?Q(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(ne){ye!==ne&&!O&&(n.depthMask(ne),ye=ne)},setFunc:function(ne){if(le&&(ne=hb[ne]),Pe!==ne){switch(ne){case Tc:n.depthFunc(n.NEVER);break;case Ac:n.depthFunc(n.ALWAYS);break;case Ec:n.depthFunc(n.LESS);break;case Ds:n.depthFunc(n.LEQUAL);break;case Cc:n.depthFunc(n.EQUAL);break;case Rc:n.depthFunc(n.GEQUAL);break;case Ic:n.depthFunc(n.GREATER);break;case Pc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pe=ne}},setLocked:function(ne){O=ne},setClear:function(ne){ae!==ne&&(le&&(ne=1-ne),n.clearDepth(ne),ae=ne)},reset:function(){O=!1,ye=null,Pe=null,ae=null,le=!1}}}function s(){let O=!1,le=null,ye=null,Pe=null,ae=null,ne=null,Ne=null,qe=null,mt=null;return{setTest:function(at){O||(at?Q(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(at){le!==at&&!O&&(n.stencilMask(at),le=at)},setFunc:function(at,Ai,ri){(ye!==at||Pe!==Ai||ae!==ri)&&(n.stencilFunc(at,Ai,ri),ye=at,Pe=Ai,ae=ri)},setOp:function(at,Ai,ri){(ne!==at||Ne!==Ai||qe!==ri)&&(n.stencilOp(at,Ai,ri),ne=at,Ne=Ai,qe=ri)},setLocked:function(at){O=at},setClear:function(at){mt!==at&&(n.clearStencil(at),mt=at)},reset:function(){O=!1,le=null,ye=null,Pe=null,ae=null,ne=null,Ne=null,qe=null,mt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,y=!1,m=null,p=null,_=null,w=null,b=null,x=null,M=null,A=new ke(0,0,0),R=0,S=!1,v=null,I=null,U=null,E=null,L=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=$>=1):k.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=$>=2);let j=null,ie={},ue=n.getParameter(n.SCISSOR_BOX),Re=n.getParameter(n.VIEWPORT),Fe=new ot().fromArray(ue),pe=new ot().fromArray(Re);function Ae(O,le,ye,Pe){let ae=new Uint8Array(4),ne=n.createTexture();n.bindTexture(O,ne),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<ye;Ne++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Pe,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(le+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ne}let X={};X[n.TEXTURE_2D]=Ae(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=Ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=Ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=Ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(Ds),Te(!1),_e(Uu),Q(n.CULL_FACE),se(Xi);function Q(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function he(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function Le(O,le){return h[O]!==le?(n.bindFramebuffer(O,le),h[O]=le,O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=le),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=le),!0):!1}function fe(O,le){let ye=f,Pe=!1;if(O){ye=d.get(le),ye===void 0&&(ye=[],d.set(le,ye));let ae=O.textures;if(ye.length!==ae.length||ye[0]!==n.COLOR_ATTACHMENT0){for(let ne=0,Ne=ae.length;ne<Ne;ne++)ye[ne]=n.COLOR_ATTACHMENT0+ne;ye.length=ae.length,Pe=!0}}else ye[0]!==n.BACK&&(ye[0]=n.BACK,Pe=!0);Pe&&n.drawBuffers(ye)}function W(O){return g!==O?(n.useProgram(O),g=O,!0):!1}let ee={[hs]:n.FUNC_ADD,[sp]:n.FUNC_SUBTRACT,[rp]:n.FUNC_REVERSE_SUBTRACT};ee[op]=n.MIN,ee[ap]=n.MAX;let D={[cp]:n.ZERO,[lp]:n.ONE,[up]:n.SRC_COLOR,[rc]:n.SRC_ALPHA,[gp]:n.SRC_ALPHA_SATURATE,[pp]:n.DST_COLOR,[dp]:n.DST_ALPHA,[hp]:n.ONE_MINUS_SRC_COLOR,[oc]:n.ONE_MINUS_SRC_ALPHA,[mp]:n.ONE_MINUS_DST_COLOR,[fp]:n.ONE_MINUS_DST_ALPHA,[yp]:n.CONSTANT_COLOR,[xp]:n.ONE_MINUS_CONSTANT_COLOR,[vp]:n.CONSTANT_ALPHA,[_p]:n.ONE_MINUS_CONSTANT_ALPHA};function se(O,le,ye,Pe,ae,ne,Ne,qe,mt,at){if(O===Xi){y===!0&&(he(n.BLEND),y=!1);return}if(y===!1&&(Q(n.BLEND),y=!0),O!==ip){if(O!==m||at!==S){if((p!==hs||b!==hs)&&(n.blendEquation(n.FUNC_ADD),p=hs,b=hs),at)switch(O){case Ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fu:n.blendFunc(n.ONE,n.ONE);break;case Ou:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ku:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ou:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ku:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,w=null,x=null,M=null,A.set(0,0,0),R=0,m=O,S=at}return}ae=ae||le,ne=ne||ye,Ne=Ne||Pe,(le!==p||ae!==b)&&(n.blendEquationSeparate(ee[le],ee[ae]),p=le,b=ae),(ye!==_||Pe!==w||ne!==x||Ne!==M)&&(n.blendFuncSeparate(D[ye],D[Pe],D[ne],D[Ne]),_=ye,w=Pe,x=ne,M=Ne),(qe.equals(A)===!1||mt!==R)&&(n.blendColor(qe.r,qe.g,qe.b,mt),A.copy(qe),R=mt),m=O,S=!1}function Se(O,le){O.side===vn?he(n.CULL_FACE):Q(n.CULL_FACE);let ye=O.side===Xt;le&&(ye=!ye),Te(ye),O.blending===Ls&&O.transparent===!1?se(Xi):se(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Pe=O.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),q(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function Te(O){v!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),v=O)}function _e(O){O!==tp?(Q(n.CULL_FACE),O!==I&&(O===Uu?n.cullFace(n.BACK):O===np?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),I=O}function We(O){O!==U&&(B&&n.lineWidth(O),U=O)}function q(O,le,ye){O?(Q(n.POLYGON_OFFSET_FILL),(E!==le||L!==ye)&&(n.polygonOffset(le,ye),E=le,L=ye)):he(n.POLYGON_OFFSET_FILL)}function de(O){O?Q(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function Ge(O){O===void 0&&(O=n.TEXTURE0+N-1),j!==O&&(n.activeTexture(O),j=O)}function Qe(O,le,ye){ye===void 0&&(j===null?ye=n.TEXTURE0+N-1:ye=j);let Pe=ie[ye];Pe===void 0&&(Pe={type:void 0,texture:void 0},ie[ye]=Pe),(Pe.type!==O||Pe.texture!==le)&&(j!==ye&&(n.activeTexture(ye),j=ye),n.bindTexture(O,le||X[O]),Pe.type=O,Pe.texture=le)}function P(){let O=ie[j];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function re(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ue(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(O){Fe.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Fe.copy(O))}function Ve(O){pe.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),pe.copy(O))}function Be(O,le){let ye=c.get(le);ye===void 0&&(ye=new WeakMap,c.set(le,ye));let Pe=ye.get(O);Pe===void 0&&(Pe=n.getUniformBlockIndex(le,O.name),ye.set(O,Pe))}function be(O,le){let Pe=c.get(le).get(O);l.get(le)!==Pe&&(n.uniformBlockBinding(le,Pe,O.__bindingPointIndex),l.set(le,Pe))}function Ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},j=null,ie={},h={},d=new WeakMap,f=[],g=null,y=!1,m=null,p=null,_=null,w=null,b=null,x=null,M=null,A=new ke(0,0,0),R=0,S=!1,v=null,I=null,U=null,E=null,L=null,Fe.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:he,bindFramebuffer:Le,drawBuffers:fe,useProgram:W,setBlending:se,setMaterial:Se,setFlipSided:Te,setCullFace:_e,setLineWidth:We,setPolygonOffset:q,setScissorTest:de,activeTexture:Ge,bindTexture:Qe,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:z,texImage2D:Ue,texImage3D:oe,updateUBOMapping:Be,uniformBlockBinding:be,texStorage2D:re,texStorage3D:Ee,texSubImage2D:K,texSubImage3D:te,compressedTexSubImage2D:J,compressedTexSubImage3D:Ie,scissor:me,viewport:Ve,reset:Ke}}function fb(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return f?new OffscreenCanvas(P,T):Er("canvas")}function y(P,T,z){let K=1,te=Qe(P);if((te.width>z||te.height>z)&&(K=z/Math.max(te.width,te.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let J=Math.floor(K*te.width),Ie=Math.floor(K*te.height);h===void 0&&(h=g(J,Ie));let re=T?g(J,Ie):h;return re.width=J,re.height=Ie,re.getContext("2d").drawImage(P,0,0,J,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+J+"x"+Ie+")."),re}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,T,z,K,te=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=T;if(T===n.RED&&(z===n.FLOAT&&(J=n.R32F),z===n.HALF_FLOAT&&(J=n.R16F),z===n.UNSIGNED_BYTE&&(J=n.R8)),T===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.R8UI),z===n.UNSIGNED_SHORT&&(J=n.R16UI),z===n.UNSIGNED_INT&&(J=n.R32UI),z===n.BYTE&&(J=n.R8I),z===n.SHORT&&(J=n.R16I),z===n.INT&&(J=n.R32I)),T===n.RG&&(z===n.FLOAT&&(J=n.RG32F),z===n.HALF_FLOAT&&(J=n.RG16F),z===n.UNSIGNED_BYTE&&(J=n.RG8)),T===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RG8UI),z===n.UNSIGNED_SHORT&&(J=n.RG16UI),z===n.UNSIGNED_INT&&(J=n.RG32UI),z===n.BYTE&&(J=n.RG8I),z===n.SHORT&&(J=n.RG16I),z===n.INT&&(J=n.RG32I)),T===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RGB8UI),z===n.UNSIGNED_SHORT&&(J=n.RGB16UI),z===n.UNSIGNED_INT&&(J=n.RGB32UI),z===n.BYTE&&(J=n.RGB8I),z===n.SHORT&&(J=n.RGB16I),z===n.INT&&(J=n.RGB32I)),T===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),z===n.UNSIGNED_INT&&(J=n.RGBA32UI),z===n.BYTE&&(J=n.RGBA8I),z===n.SHORT&&(J=n.RGBA16I),z===n.INT&&(J=n.RGBA32I)),T===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),T===n.RGBA){let Ie=te?To:st.getTransfer(K);z===n.FLOAT&&(J=n.RGBA32F),z===n.HALF_FLOAT&&(J=n.RGBA16F),z===n.UNSIGNED_BYTE&&(J=Ie===lt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function b(P,T){let z;return P?T===null||T===ms||T===Vr?z=n.DEPTH24_STENCIL8:T===kn?z=n.DEPTH32F_STENCIL8:T===zr&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ms||T===Vr?z=n.DEPTH_COMPONENT24:T===kn?z=n.DEPTH_COMPONENT32F:T===zr&&(z=n.DEPTH_COMPONENT16),z}function x(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Wt&&P.minFilter!==an?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function M(P){let T=P.target;T.removeEventListener("dispose",M),R(T),T.isVideoTexture&&u.delete(T)}function A(P){let T=P.target;T.removeEventListener("dispose",A),v(T)}function R(P){let T=i.get(P);if(T.__webglInit===void 0)return;let z=P.source,K=d.get(z);if(K){let te=K[T.__cacheKey];te.usedTimes--,te.usedTimes===0&&S(P),Object.keys(K).length===0&&d.delete(z)}i.remove(P)}function S(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let z=P.source,K=d.get(z);delete K[T.__cacheKey],o.memory.textures--}function v(P){let T=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let te=0;te<T.__webglFramebuffer[K].length;te++)n.deleteFramebuffer(T.__webglFramebuffer[K][te]);else n.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)n.deleteFramebuffer(T.__webglFramebuffer[K]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let z=P.textures;for(let K=0,te=z.length;K<te;K++){let J=i.get(z[K]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(z[K])}i.remove(P)}let I=0;function U(){I=0}function E(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function L(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function N(P,T){let z=i.get(P);if(P.isVideoTexture&&de(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&z.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,P,T);return}}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+T)}function B(P,T){let z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){X(z,P,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+T)}function $(P,T){let z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){X(z,P,T);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+T)}function k(P,T){let z=i.get(P);if(P.version>0&&z.__version!==P.version){Q(z,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+T)}let j={[ds]:n.REPEAT,[hi]:n.CLAMP_TO_EDGE,[Tr]:n.MIRRORED_REPEAT},ie={[Wt]:n.NEAREST,[Uc]:n.NEAREST_MIPMAP_NEAREST,[$s]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[kr]:n.LINEAR_MIPMAP_NEAREST,[ei]:n.LINEAR_MIPMAP_LINEAR},ue={[Up]:n.NEVER,[Hp]:n.ALWAYS,[Bp]:n.LESS,[Ku]:n.LEQUAL,[Fp]:n.EQUAL,[zp]:n.GEQUAL,[Op]:n.GREATER,[kp]:n.NOTEQUAL};function Re(P,T){if(T.type===kn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===an||T.magFilter===kr||T.magFilter===$s||T.magFilter===ei||T.minFilter===an||T.minFilter===kr||T.minFilter===$s||T.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,j[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,j[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,j[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ie[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ie[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ue[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Wt||T.minFilter!==$s&&T.minFilter!==ei||T.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Fe(P,T){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",M));let K=T.source,te=d.get(K);te===void 0&&(te={},d.set(K,te));let J=L(T);if(J!==P.__cacheKey){te[J]===void 0&&(te[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),te[J].usedTimes++;let Ie=te[P.__cacheKey];Ie!==void 0&&(te[P.__cacheKey].usedTimes--,Ie.usedTimes===0&&S(T)),P.__cacheKey=J,P.__webglTexture=te[J].texture}return z}function pe(P,T,z){return Math.floor(Math.floor(P/z)/T)}function Ae(P,T,z,K){let J=P.updateRanges;if(J.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,z,K,T.data);else{J.sort((oe,me)=>oe.start-me.start);let Ie=0;for(let oe=1;oe<J.length;oe++){let me=J[Ie],Ve=J[oe],Be=me.start+me.count,be=pe(Ve.start,T.width,4),Ke=pe(me.start,T.width,4);Ve.start<=Be+1&&be===Ke&&pe(Ve.start+Ve.count-1,T.width,4)===be?me.count=Math.max(me.count,Ve.start+Ve.count-me.start):(++Ie,J[Ie]=Ve)}J.length=Ie+1;let re=n.getParameter(n.UNPACK_ROW_LENGTH),Ee=n.getParameter(n.UNPACK_SKIP_PIXELS),Ue=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let oe=0,me=J.length;oe<me;oe++){let Ve=J[oe],Be=Math.floor(Ve.start/4),be=Math.ceil(Ve.count/4),Ke=Be%T.width,O=Math.floor(Be/T.width),le=be,ye=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,Ke,O,le,ye,z,K,T.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,re),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ue)}}function X(P,T,z){let K=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=n.TEXTURE_3D);let te=Fe(P,T),J=T.source;t.bindTexture(K,P.__webglTexture,n.TEXTURE0+z);let Ie=i.get(J);if(J.version!==Ie.__version||te===!0){t.activeTexture(n.TEXTURE0+z);let re=st.getPrimaries(st.workingColorSpace),Ee=T.colorSpace===Ki?null:st.getPrimaries(T.colorSpace),Ue=T.colorSpace===Ki||re===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let oe=y(T.image,!1,s.maxTextureSize);oe=Ge(T,oe);let me=r.convert(T.format,T.colorSpace),Ve=r.convert(T.type),Be=w(T.internalFormat,me,Ve,T.colorSpace,T.isVideoTexture);Re(K,T);let be,Ke=T.mipmaps,O=T.isVideoTexture!==!0,le=Ie.__version===void 0||te===!0,ye=J.dataReady,Pe=x(T,oe);if(T.isDepthTexture)Be=b(T.format===Gr,T.type),le&&(O?t.texStorage2D(n.TEXTURE_2D,1,Be,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Be,oe.width,oe.height,0,me,Ve,null));else if(T.isDataTexture)if(Ke.length>0){O&&le&&t.texStorage2D(n.TEXTURE_2D,Pe,Be,Ke[0].width,Ke[0].height);for(let ae=0,ne=Ke.length;ae<ne;ae++)be=Ke[ae],O?ye&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,be.width,be.height,me,Ve,be.data):t.texImage2D(n.TEXTURE_2D,ae,Be,be.width,be.height,0,me,Ve,be.data);T.generateMipmaps=!1}else O?(le&&t.texStorage2D(n.TEXTURE_2D,Pe,Be,oe.width,oe.height),ye&&Ae(T,oe,me,Ve)):t.texImage2D(n.TEXTURE_2D,0,Be,oe.width,oe.height,0,me,Ve,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){O&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,Be,Ke[0].width,Ke[0].height,oe.depth);for(let ae=0,ne=Ke.length;ae<ne;ae++)if(be=Ke[ae],T.format!==Cn)if(me!==null)if(O){if(ye)if(T.layerUpdates.size>0){let Ne=ih(be.width,be.height,T.format,T.type);for(let qe of T.layerUpdates){let mt=be.data.subarray(qe*Ne/be.data.BYTES_PER_ELEMENT,(qe+1)*Ne/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,qe,be.width,be.height,1,me,mt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,be.width,be.height,oe.depth,me,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Be,be.width,be.height,oe.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,be.width,be.height,oe.depth,me,Ve,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Be,be.width,be.height,oe.depth,0,me,Ve,be.data)}else{O&&le&&t.texStorage2D(n.TEXTURE_2D,Pe,Be,Ke[0].width,Ke[0].height);for(let ae=0,ne=Ke.length;ae<ne;ae++)be=Ke[ae],T.format!==Cn?me!==null?O?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,be.width,be.height,me,be.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Be,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ye&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,be.width,be.height,me,Ve,be.data):t.texImage2D(n.TEXTURE_2D,ae,Be,be.width,be.height,0,me,Ve,be.data)}else if(T.isDataArrayTexture)if(O){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,Be,oe.width,oe.height,oe.depth),ye)if(T.layerUpdates.size>0){let ae=ih(oe.width,oe.height,T.format,T.type);for(let ne of T.layerUpdates){let Ne=oe.data.subarray(ne*ae/oe.data.BYTES_PER_ELEMENT,(ne+1)*ae/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,oe.width,oe.height,1,me,Ve,Ne)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,me,Ve,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,oe.width,oe.height,oe.depth,0,me,Ve,oe.data);else if(T.isData3DTexture)O?(le&&t.texStorage3D(n.TEXTURE_3D,Pe,Be,oe.width,oe.height,oe.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,me,Ve,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Be,oe.width,oe.height,oe.depth,0,me,Ve,oe.data);else if(T.isFramebufferTexture){if(le)if(O)t.texStorage2D(n.TEXTURE_2D,Pe,Be,oe.width,oe.height);else{let ae=oe.width,ne=oe.height;for(let Ne=0;Ne<Pe;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,Be,ae,ne,0,me,Ve,null),ae>>=1,ne>>=1}}else if(Ke.length>0){if(O&&le){let ae=Qe(Ke[0]);t.texStorage2D(n.TEXTURE_2D,Pe,Be,ae.width,ae.height)}for(let ae=0,ne=Ke.length;ae<ne;ae++)be=Ke[ae],O?ye&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,me,Ve,be):t.texImage2D(n.TEXTURE_2D,ae,Be,me,Ve,be);T.generateMipmaps=!1}else if(O){if(le){let ae=Qe(oe);t.texStorage2D(n.TEXTURE_2D,Pe,Be,ae.width,ae.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Ve,oe)}else t.texImage2D(n.TEXTURE_2D,0,Be,me,Ve,oe);m(T)&&p(K),Ie.__version=J.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Q(P,T,z){if(T.image.length!==6)return;let K=Fe(P,T),te=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+z);let J=i.get(te);if(te.version!==J.__version||K===!0){t.activeTexture(n.TEXTURE0+z);let Ie=st.getPrimaries(st.workingColorSpace),re=T.colorSpace===Ki?null:st.getPrimaries(T.colorSpace),Ee=T.colorSpace===Ki||Ie===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Ue=T.isCompressedTexture||T.image[0].isCompressedTexture,oe=T.image[0]&&T.image[0].isDataTexture,me=[];for(let ne=0;ne<6;ne++)!Ue&&!oe?me[ne]=y(T.image[ne],!0,s.maxCubemapSize):me[ne]=oe?T.image[ne].image:T.image[ne],me[ne]=Ge(T,me[ne]);let Ve=me[0],Be=r.convert(T.format,T.colorSpace),be=r.convert(T.type),Ke=w(T.internalFormat,Be,be,T.colorSpace),O=T.isVideoTexture!==!0,le=J.__version===void 0||K===!0,ye=te.dataReady,Pe=x(T,Ve);Re(n.TEXTURE_CUBE_MAP,T);let ae;if(Ue){O&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,Ke,Ve.width,Ve.height);for(let ne=0;ne<6;ne++){ae=me[ne].mipmaps;for(let Ne=0;Ne<ae.length;Ne++){let qe=ae[Ne];T.format!==Cn?Be!==null?O?ye&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne,0,0,qe.width,qe.height,Be,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne,Ke,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne,0,0,qe.width,qe.height,Be,be,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne,Ke,qe.width,qe.height,0,Be,be,qe.data)}}}else{if(ae=T.mipmaps,O&&le){ae.length>0&&Pe++;let ne=Qe(me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,Ke,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(oe){O?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,me[ne].width,me[ne].height,Be,be,me[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ke,me[ne].width,me[ne].height,0,Be,be,me[ne].data);for(let Ne=0;Ne<ae.length;Ne++){let mt=ae[Ne].image[ne].image;O?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne+1,0,0,mt.width,mt.height,Be,be,mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne+1,Ke,mt.width,mt.height,0,Be,be,mt.data)}}else{O?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Be,be,me[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ke,Be,be,me[ne]);for(let Ne=0;Ne<ae.length;Ne++){let qe=ae[Ne];O?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne+1,0,0,Be,be,qe.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne+1,Ke,Be,be,qe.image[ne])}}}m(T)&&p(n.TEXTURE_CUBE_MAP),J.__version=te.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function he(P,T,z,K,te,J){let Ie=r.convert(z.format,z.colorSpace),re=r.convert(z.type),Ee=w(z.internalFormat,Ie,re,z.colorSpace),Ue=i.get(T),oe=i.get(z);if(oe.__renderTarget=T,!Ue.__hasExternalTextures){let me=Math.max(1,T.width>>J),Ve=Math.max(1,T.height>>J);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,J,Ee,me,Ve,T.depth,0,Ie,re,null):t.texImage2D(te,J,Ee,me,Ve,0,Ie,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),q(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,te,oe.__webglTexture,0,We(T)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,te,oe.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(P,T,z){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let K=T.depthTexture,te=K&&K.isDepthTexture?K.type:null,J=b(T.stencilBuffer,te),Ie=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=We(T);q(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,J,T.width,T.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,re,J,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,J,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,P)}else{let K=T.textures;for(let te=0;te<K.length;te++){let J=K[te],Ie=r.convert(J.format,J.colorSpace),re=r.convert(J.type),Ee=w(J.internalFormat,Ie,re,J.colorSpace),Ue=We(T);z&&q(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,Ee,T.width,T.height):q(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue,Ee,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(T.depthTexture);K.__renderTarget=T,(!K.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),N(T.depthTexture,0);let te=K.__webglTexture,J=We(T);if(T.depthTexture.format===Ar)q(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(T.depthTexture.format===Gr)q(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function W(P){let T=i.get(P),z=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){let te=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",te)};K.addEventListener("dispose",te),T.__depthDisposeCallback=te}T.__boundDepthTexture=K}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let K=P.texture.mipmaps;K&&K.length>0?fe(T.__webglFramebuffer[0],P):fe(T.__webglFramebuffer,P)}else if(z){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=n.createRenderbuffer(),Le(T.__webglDepthbuffer[K],P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,J)}}else{let K=P.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Le(T.__webglDepthbuffer,P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,J)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(P,T,z){let K=i.get(P);T!==void 0&&he(K.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&W(P)}function D(P){let T=P.texture,z=i.get(P),K=i.get(T);P.addEventListener("dispose",A);let te=P.textures,J=P.isWebGLCubeRenderTarget===!0,Ie=te.length>1;if(Ie||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=T.version,o.memory.textures++),J){z.__webglFramebuffer=[];for(let re=0;re<6;re++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[re]=[];for(let Ee=0;Ee<T.mipmaps.length;Ee++)z.__webglFramebuffer[re][Ee]=n.createFramebuffer()}else z.__webglFramebuffer[re]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let re=0;re<T.mipmaps.length;re++)z.__webglFramebuffer[re]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let re=0,Ee=te.length;re<Ee;re++){let Ue=i.get(te[re]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&q(P)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let re=0;re<te.length;re++){let Ee=te[re];z.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[re]);let Ue=r.convert(Ee.format,Ee.colorSpace),oe=r.convert(Ee.type),me=w(Ee.internalFormat,Ue,oe,Ee.colorSpace,P.isXRRenderTarget===!0),Ve=We(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,me,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,z.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Le(z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Re(n.TEXTURE_CUBE_MAP,T);for(let re=0;re<6;re++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ee=0;Ee<T.mipmaps.length;Ee++)he(z.__webglFramebuffer[re][Ee],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee);else he(z.__webglFramebuffer[re],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let re=0,Ee=te.length;re<Ee;re++){let Ue=te[re],oe=i.get(Ue),me=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(me=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,oe.__webglTexture),Re(me,Ue),he(z.__webglFramebuffer,P,Ue,n.COLOR_ATTACHMENT0+re,me,0),m(Ue)&&p(me)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,K.__webglTexture),Re(re,T),T.mipmaps&&T.mipmaps.length>0)for(let Ee=0;Ee<T.mipmaps.length;Ee++)he(z.__webglFramebuffer[Ee],P,T,n.COLOR_ATTACHMENT0,re,Ee);else he(z.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,re,0);m(T)&&p(re),t.unbindTexture()}P.depthBuffer&&W(P)}function se(P){let T=P.textures;for(let z=0,K=T.length;z<K;z++){let te=T[z];if(m(te)){let J=_(P),Ie=i.get(te).__webglTexture;t.bindTexture(J,Ie),p(J),t.unbindTexture()}}}let Se=[],Te=[];function _e(P){if(P.samples>0){if(q(P)===!1){let T=P.textures,z=P.width,K=P.height,te=n.COLOR_BUFFER_BIT,J=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(P),re=T.length>1;if(re)for(let Ue=0;Ue<T.length;Ue++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let Ee=P.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ue=0;Ue<T.length;Ue++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ue]);let oe=i.get(T[Ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,z,K,0,0,z,K,te,n.NEAREST),l===!0&&(Se.length=0,Te.length=0,Se.push(n.COLOR_ATTACHMENT0+Ue),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Se.push(J),Te.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Te)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let Ue=0;Ue<T.length;Ue++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ue]);let oe=i.get(T[Ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function We(P){return Math.min(s.maxSamples,P.samples)}function q(P){let T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function de(P){let T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function Ge(P,T){let z=P.colorSpace,K=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==qt&&z!==Ki&&(st.getTransfer(z)===lt?(K!==Cn||te!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}function Qe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=U,this.setTexture2D=N,this.setTexture2DArray=B,this.setTexture3D=$,this.setTextureCube=k,this.rebindTextures=ee,this.setupRenderTarget=D,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=he,this.useMultisampledRTT=q}function pb(n,e){function t(i,s=Ki){let r,o=st.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===Fc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$u)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hu)return n.BYTE;if(i===Vu)return n.SHORT;if(i===zr)return n.UNSIGNED_SHORT;if(i===Bc)return n.INT;if(i===ms)return n.UNSIGNED_INT;if(i===kn)return n.FLOAT;if(i===Hr)return n.HALF_FLOAT;if(i===Wu)return n.ALPHA;if(i===qu)return n.RGB;if(i===Cn)return n.RGBA;if(i===Ar)return n.DEPTH_COMPONENT;if(i===Gr)return n.DEPTH_STENCIL;if(i===kc)return n.RED;if(i===zc)return n.RED_INTEGER;if(i===Xu)return n.RG;if(i===Hc)return n.RG_INTEGER;if(i===Vc)return n.RGBA_INTEGER;if(i===ta||i===na||i===ia||i===sa)if(o===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gc||i===$c||i===Wc||i===qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xc||i===Yc||i===Kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xc||i===Yc)return o===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zc||i===jc||i===Jc||i===Qc||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===cl||i===ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===el)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===il)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ol)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===al)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ll)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ul||i===hl||i===dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ul)return o===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fl||i===pl||i===ml||i===gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gb=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ho(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qn({vertexShader:mb,fragmentShader:gb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends Oi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new gh,p={},_=t.getContextAttributes(),w=null,b=null,x=[],M=[],A=new Ze,R=null,S=new Lt;S.viewport=new ot;let v=new Lt;v.viewport=new ot;let I=[S,v],U=new Mc,E=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=x[X];return Q===void 0&&(Q=new Pr,x[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=x[X];return Q===void 0&&(Q=new Pr,x[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=x[X];return Q===void 0&&(Q=new Pr,x[X]=Q),Q.getHandSpace()};function N(X){let Q=M.indexOf(X.inputSource);if(Q===-1)return;let he=x[Q];he!==void 0&&(he.update(X.inputSource,X.frame,c||o),he.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",$);for(let X=0;X<x.length;X++){let Q=M[X];Q!==null&&(M[X]=null,x[X].disconnect(Q))}E=null,L=null,m.reset();for(let X in p)delete p[X];e.setRenderTarget(w),f=null,d=null,h=null,s=null,b=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",B),s.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Le=null,fe=null;_.depth&&(fe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=_.stencil?Gr:Ar,Le=_.stencil?Vr:ms);let W={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(W),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new fi(d.textureWidth,d.textureHeight,{format:Cn,type:ti,depthTexture:new zo(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let he={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new fi(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ae.setContext(s),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(X){for(let Q=0;Q<X.removed.length;Q++){let he=X.removed[Q],Le=M.indexOf(he);Le>=0&&(M[Le]=null,x[Le].disconnect(he))}for(let Q=0;Q<X.added.length;Q++){let he=X.added[Q],Le=M.indexOf(he);if(Le===-1){for(let W=0;W<x.length;W++)if(W>=M.length){M.push(he),Le=W;break}else if(M[W]===null){M[W]=he,Le=W;break}if(Le===-1)break}let fe=x[Le];fe&&fe.connect(he)}}let k=new F,j=new F;function ie(X,Q,he){k.setFromMatrixPosition(Q.matrixWorld),j.setFromMatrixPosition(he.matrixWorld);let Le=k.distanceTo(j),fe=Q.projectionMatrix.elements,W=he.projectionMatrix.elements,ee=fe[14]/(fe[10]-1),D=fe[14]/(fe[10]+1),se=(fe[9]+1)/fe[5],Se=(fe[9]-1)/fe[5],Te=(fe[8]-1)/fe[0],_e=(W[8]+1)/W[0],We=ee*Te,q=ee*_e,de=Le/(-Te+_e),Ge=de*-Te;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ge),X.translateZ(de),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),fe[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Qe=ee+de,P=D+de,T=We-Ge,z=q+(Le-Ge),K=se*D/P*Qe,te=Se*D/P*Qe;X.projectionMatrix.makePerspective(T,z,K,te,Qe,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ue(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,he=X.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(he=m.depthFar)),U.near=v.near=S.near=Q,U.far=v.far=S.far=he,(E!==U.near||L!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),E=U.near,L=U.far),U.layers.mask=X.layers.mask|6,S.layers.mask=U.layers.mask&3,v.layers.mask=U.layers.mask&5;let Le=X.parent,fe=U.cameras;ue(U,Le);for(let W=0;W<fe.length;W++)ue(fe[W],Le);fe.length===2?ie(U,S,v):U.projectionMatrix.copy(S.projectionMatrix),Re(X,U,Le)};function Re(X,Q,he){he===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(he.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Bs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(X){return p[X]};let Fe=null;function pe(X,Q){if(u=Q.getViewerPose(c||o),g=Q,u!==null){let he=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Le=!1;he.length!==U.cameras.length&&(U.cameras.length=0,Le=!0);for(let D=0;D<he.length;D++){let se=he[D],Se=null;if(f!==null)Se=f.getViewport(se);else{let _e=h.getViewSubImage(d,se);Se=_e.viewport,D===0&&(e.setRenderTargetTextures(b,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(b))}let Te=I[D];Te===void 0&&(Te=new Lt,Te.layers.enable(D),Te.viewport=new ot,I[D]=Te),Te.matrix.fromArray(se.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(se.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Se.x,Se.y,Se.width,Se.height),D===0&&(U.matrix.copy(Te.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Le===!0&&U.cameras.push(Te)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let D=h.getDepthInformation(he[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(fe&&fe.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let D=0;D<he.length;D++){let se=he[D].camera;if(se){let Se=p[se];Se||(Se=new Ho,p[se]=Se);let Te=h.getCameraImage(se);Se.sourceTexture=Te}}}}for(let he=0;he<x.length;he++){let Le=M[he],fe=x[he];Le!==null&&fe!==void 0&&fe.update(Le,Q,c||o)}Fe&&Fe(X,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Ae=new ym;Ae.setAnimationLoop(pe),this.setAnimationLoop=function(X){Fe=X},this.dispose=function(){}}},Xs=new On,yb=new Xe;function xb(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,eh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,w,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),w=_.envMap,b=_.envMapRotation;w&&(m.envMap.value=w,Xs.copy(b),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),m.envMapRotation.value.setFromMatrix4(yb.makeRotationFromEuler(Xs)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vb(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,w){let b=w.program;i.uniformBlockBinding(_,b)}function c(_,w){let b=s[_.id];b===void 0&&(g(_),b=u(_),s[_.id]=b,_.addEventListener("dispose",m));let x=w.program;i.updateUBOMapping(_,x);let M=e.render.frame;r[_.id]!==M&&(d(_),r[_.id]=M)}function u(_){let w=h();_.__bindingPointIndex=w;let b=n.createBuffer(),x=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,x,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,b),b}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let w=s[_.id],b=_.uniforms,x=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let M=0,A=b.length;M<A;M++){let R=Array.isArray(b[M])?b[M]:[b[M]];for(let S=0,v=R.length;S<v;S++){let I=R[S];if(f(I,M,S,x)===!0){let U=I.__offset,E=Array.isArray(I.value)?I.value:[I.value],L=0;for(let N=0;N<E.length;N++){let B=E[N],$=y(B);typeof B=="number"||typeof B=="boolean"?(I.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,U+L,I.__data)):B.isMatrix3?(I.__data[0]=B.elements[0],I.__data[1]=B.elements[1],I.__data[2]=B.elements[2],I.__data[3]=0,I.__data[4]=B.elements[3],I.__data[5]=B.elements[4],I.__data[6]=B.elements[5],I.__data[7]=0,I.__data[8]=B.elements[6],I.__data[9]=B.elements[7],I.__data[10]=B.elements[8],I.__data[11]=0):(B.toArray(I.__data,L),L+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,w,b,x){let M=_.value,A=w+"_"+b;if(x[A]===void 0)return typeof M=="number"||typeof M=="boolean"?x[A]=M:x[A]=M.clone(),!0;{let R=x[A];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return x[A]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function g(_){let w=_.uniforms,b=0,x=16;for(let A=0,R=w.length;A<R;A++){let S=Array.isArray(w[A])?w[A]:[w[A]];for(let v=0,I=S.length;v<I;v++){let U=S[v],E=Array.isArray(U.value)?U.value:[U.value];for(let L=0,N=E.length;L<N;L++){let B=E[L],$=y(B),k=b%x,j=k%$.boundary,ie=k+j;b+=j,ie!==0&&x-ie<$.storage&&(b+=x-ie),U.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=b,b+=$.storage}}}let M=b%x;return M>0&&(b+=x-M),_.__size=b,_.__cache={},this}function y(_){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),w}function m(_){let w=_.target;w.removeEventListener("dispose",m);let b=o.indexOf(w.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Yr=class{constructor(e={}){let{canvas:t=Vp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,_=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,x=!1;this._outputColorSpace=Et;let M=0,A=0,R=null,S=-1,v=null,I=new ot,U=new ot,E=null,L=new ke(0),N=0,B=t.width,$=t.height,k=1,j=null,ie=null,ue=new ot(0,0,B,$),Re=new ot(0,0,B,$),Fe=!1,pe=new Ur,Ae=!1,X=!1,Q=new Xe,he=new F,Le=new ot,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function ee(){return R===null?k:1}let D=i;function se(C,H){return t.getContext(C,H)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",ae,!1),D===null){let H="webgl2";if(D=se(H,C),D===null)throw se(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Se,Te,_e,We,q,de,Ge,Qe,P,T,z,K,te,J,Ie,re,Ee,Ue,oe,me,Ve,Be,be,Ke;function O(){Se=new Fv(D),Se.init(),Be=new pb(D,Se),Te=new Iv(D,Se,e,Be),_e=new db(D,Se),Te.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),We=new zv(D),q=new Q_,de=new fb(D,Se,_e,q,Te,Be,We),Ge=new Lv(b),Qe=new Bv(b),P=new q0(D),be=new Cv(D,P),T=new Ov(D,P,We,be),z=new Vv(D,T,P,We),oe=new Hv(D,Te,de),re=new Pv(q),K=new J_(b,Ge,Qe,Se,Te,be,re),te=new xb(b,q),J=new tb,Ie=new ab(Se),Ue=new Ev(b,Ge,Qe,_e,z,f,l),Ee=new ub(b,z,Te),Ke=new vb(D,We,Te,_e),me=new Rv(D,Se,We),Ve=new kv(D,Se,We),We.programs=K.programs,b.capabilities=Te,b.extensions=Se,b.properties=q,b.renderLists=J,b.shadowMap=Ee,b.state=_e,b.info=We}O();let le=new yh(b,D);this.xr=le,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=Se.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Se.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(B,$,!1))},this.getSize=function(C){return C.set(B,$)},this.setSize=function(C,H,Y=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,$=H,t.width=Math.floor(C*k),t.height=Math.floor(H*k),Y===!0&&(t.style.width=C+"px",t.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(B*k,$*k).floor()},this.setDrawingBufferSize=function(C,H,Y){B=C,$=H,k=Y,t.width=Math.floor(C*Y),t.height=Math.floor(H*Y),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(ue)},this.setViewport=function(C,H,Y,Z){C.isVector4?ue.set(C.x,C.y,C.z,C.w):ue.set(C,H,Y,Z),_e.viewport(I.copy(ue).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(Re)},this.setScissor=function(C,H,Y,Z){C.isVector4?Re.set(C.x,C.y,C.z,C.w):Re.set(C,H,Y,Z),_e.scissor(U.copy(Re).multiplyScalar(k).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(C){_e.setScissorTest(Fe=C)},this.setOpaqueSort=function(C){j=C},this.setTransparentSort=function(C){ie=C},this.getClearColor=function(C){return C.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,Y=!0){let Z=0;if(C){let G=!1;if(R!==null){let ce=R.texture.format;G=ce===Vc||ce===Hc||ce===zc}if(G){let ce=R.texture.type,Me=ce===ti||ce===ms||ce===zr||ce===Vr||ce===Fc||ce===Oc,De=Ue.getClearColor(),Ce=Ue.getClearAlpha(),He=De.r,$e=De.g,Oe=De.b;Me?(g[0]=He,g[1]=$e,g[2]=Oe,g[3]=Ce,D.clearBufferuiv(D.COLOR,0,g)):(y[0]=He,y[1]=$e,y[2]=Oe,y[3]=Ce,D.clearBufferiv(D.COLOR,0,y))}else Z|=D.COLOR_BUFFER_BIT}H&&(Z|=D.DEPTH_BUFFER_BIT),Y&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Ue.dispose(),J.dispose(),Ie.dispose(),q.dispose(),Ge.dispose(),Qe.dispose(),z.dispose(),be.dispose(),Ke.dispose(),K.dispose(),le.dispose(),le.removeEventListener("sessionstart",ri),le.removeEventListener("sessionend",gd),bs.stop()};function ye(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let C=We.autoReset,H=Ee.enabled,Y=Ee.autoUpdate,Z=Ee.needsUpdate,G=Ee.type;O(),We.autoReset=C,Ee.enabled=H,Ee.autoUpdate=Y,Ee.needsUpdate=Z,Ee.type=G}function ae(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ne(C){let H=C.target;H.removeEventListener("dispose",ne),Ne(H)}function Ne(C){qe(C),q.remove(C)}function qe(C){let H=q.get(C).programs;H!==void 0&&(H.forEach(function(Y){K.releaseProgram(Y)}),C.isShaderMaterial&&K.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,Y,Z,G,ce){H===null&&(H=fe);let Me=G.isMesh&&G.matrixWorld.determinant()<0,De=ug(C,H,Y,Z,G);_e.setMaterial(Z,Me);let Ce=Y.index,He=1;if(Z.wireframe===!0){if(Ce=T.getWireframeAttribute(Y),Ce===void 0)return;He=2}let $e=Y.drawRange,Oe=Y.attributes.position,it=$e.start*He,ut=($e.start+$e.count)*He;ce!==null&&(it=Math.max(it,ce.start*He),ut=Math.min(ut,(ce.start+ce.count)*He)),Ce!==null?(it=Math.max(it,0),ut=Math.min(ut,Ce.count)):Oe!=null&&(it=Math.max(it,0),ut=Math.min(ut,Oe.count));let Tt=ut-it;if(Tt<0||Tt===1/0)return;be.setup(G,Z,De,Y,Ce);let xt,ft=me;if(Ce!==null&&(xt=P.get(Ce),ft=Ve,ft.setIndex(xt)),G.isMesh)Z.wireframe===!0?(_e.setLineWidth(Z.wireframeLinewidth*ee()),ft.setMode(D.LINES)):ft.setMode(D.TRIANGLES);else if(G.isLine){let ze=Z.linewidth;ze===void 0&&(ze=1),_e.setLineWidth(ze*ee()),G.isLineSegments?ft.setMode(D.LINES):G.isLineLoop?ft.setMode(D.LINE_LOOP):ft.setMode(D.LINE_STRIP)}else G.isPoints?ft.setMode(D.POINTS):G.isSprite&&ft.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Se.get("WEBGL_multi_draw"))ft.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ze=G._multiDrawStarts,St=G._multiDrawCounts,rt=G._multiDrawCount,Mn=Ce?P.get(Ce).bytesPerElement:1,js=q.get(Z).currentProgram.getUniforms();for(let wn=0;wn<rt;wn++)js.setValue(D,"_gl_DrawID",wn),ft.render(ze[wn]/Mn,St[wn])}else if(G.isInstancedMesh)ft.renderInstances(it,Tt,G.count);else if(Y.isInstancedBufferGeometry){let ze=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,St=Math.min(Y.instanceCount,ze);ft.renderInstances(it,Tt,St)}else ft.render(it,Tt)};function mt(C,H,Y){C.transparent===!0&&C.side===vn&&C.forceSinglePass===!1?(C.side=Xt,C.needsUpdate=!0,va(C,H,Y),C.side=Jn,C.needsUpdate=!0,va(C,H,Y),C.side=vn):va(C,H,Y)}this.compile=function(C,H,Y=null){Y===null&&(Y=C),p=Ie.get(Y),p.init(H),w.push(p),Y.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),C!==Y&&C.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let Z=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ce=G.material;if(ce)if(Array.isArray(ce))for(let Me=0;Me<ce.length;Me++){let De=ce[Me];mt(De,Y,G),Z.add(De)}else mt(ce,Y,G),Z.add(ce)}),p=w.pop(),Z},this.compileAsync=function(C,H,Y=null){let Z=this.compile(C,H,Y);return new Promise(G=>{function ce(){if(Z.forEach(function(Me){q.get(Me).currentProgram.isReady()&&Z.delete(Me)}),Z.size===0){G(C);return}setTimeout(ce,10)}Se.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let at=null;function Ai(C){at&&at(C)}function ri(){bs.stop()}function gd(){bs.start()}let bs=new ym;bs.setAnimationLoop(Ai),typeof self<"u"&&bs.setContext(self),this.setAnimationLoop=function(C){at=C,le.setAnimationLoop(C),C===null?bs.stop():bs.start()},le.addEventListener("sessionstart",ri),le.addEventListener("sessionend",gd),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(H),H=le.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,H,R),p=Ie.get(C,w.length),p.init(H),w.push(p),Q.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),pe.setFromProjectionMatrix(Q,Zn,H.reversedDepth),X=this.localClippingEnabled,Ae=re.init(this.clippingPlanes,X),m=J.get(C,_.length),m.init(),_.push(m),le.enabled===!0&&le.isPresenting===!0){let ce=b.xr.getDepthSensingMesh();ce!==null&&Dl(ce,H,-1/0,b.sortObjects)}Dl(C,H,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(j,ie),W=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,W&&Ue.addToRenderList(m,C),this.info.render.frame++,Ae===!0&&re.beginShadows();let Y=p.state.shadowsArray;Ee.render(Y,C,H),Ae===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,G=m.transmissive;if(p.setupLights(),H.isArrayCamera){let ce=H.cameras;if(G.length>0)for(let Me=0,De=ce.length;Me<De;Me++){let Ce=ce[Me];xd(Z,G,C,Ce)}W&&Ue.render(C);for(let Me=0,De=ce.length;Me<De;Me++){let Ce=ce[Me];yd(m,C,Ce,Ce.viewport)}}else G.length>0&&xd(Z,G,C,H),W&&Ue.render(C),yd(m,C,H);R!==null&&A===0&&(de.updateMultisampleRenderTarget(R),de.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(b,C,H),be.resetDefaultState(),S=-1,v=null,w.pop(),w.length>0?(p=w[w.length-1],Ae===!0&&re.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Dl(C,H,Y,Z){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)Y=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||pe.intersectsSprite(C)){Z&&Le.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Q);let Me=z.update(C),De=C.material;De.visible&&m.push(C,Me,De,Y,Le.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||pe.intersectsObject(C))){let Me=z.update(C),De=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Le.copy(C.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Le.copy(Me.boundingSphere.center)),Le.applyMatrix4(C.matrixWorld).applyMatrix4(Q)),Array.isArray(De)){let Ce=Me.groups;for(let He=0,$e=Ce.length;He<$e;He++){let Oe=Ce[He],it=De[Oe.materialIndex];it&&it.visible&&m.push(C,Me,it,Y,Le.z,Oe)}}else De.visible&&m.push(C,Me,De,Y,Le.z,null)}}let ce=C.children;for(let Me=0,De=ce.length;Me<De;Me++)Dl(ce[Me],H,Y,Z)}function yd(C,H,Y,Z){let G=C.opaque,ce=C.transmissive,Me=C.transparent;p.setupLightsView(Y),Ae===!0&&re.setGlobalState(b.clippingPlanes,Y),Z&&_e.viewport(I.copy(Z)),G.length>0&&xa(G,H,Y),ce.length>0&&xa(ce,H,Y),Me.length>0&&xa(Me,H,Y),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function xd(C,H,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new fi(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float")?Hr:ti,minFilter:ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let ce=p.state.transmissionRenderTarget[Z.id],Me=Z.viewport||I;ce.setSize(Me.z*b.transmissionResolutionScale,Me.w*b.transmissionResolutionScale);let De=b.getRenderTarget(),Ce=b.getActiveCubeFace(),He=b.getActiveMipmapLevel();b.setRenderTarget(ce),b.getClearColor(L),N=b.getClearAlpha(),N<1&&b.setClearColor(16777215,.5),b.clear(),W&&Ue.render(Y);let $e=b.toneMapping;b.toneMapping=Yi;let Oe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),Ae===!0&&re.setGlobalState(b.clippingPlanes,Z),xa(C,Y,Z),de.updateMultisampleRenderTarget(ce),de.updateRenderTargetMipmap(ce),Se.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let ut=0,Tt=H.length;ut<Tt;ut++){let xt=H[ut],ft=xt.object,ze=xt.geometry,St=xt.material,rt=xt.group;if(St.side===vn&&ft.layers.test(Z.layers)){let Mn=St.side;St.side=Xt,St.needsUpdate=!0,vd(ft,Y,Z,ze,St,rt),St.side=Mn,St.needsUpdate=!0,it=!0}}it===!0&&(de.updateMultisampleRenderTarget(ce),de.updateRenderTargetMipmap(ce))}b.setRenderTarget(De,Ce,He),b.setClearColor(L,N),Oe!==void 0&&(Z.viewport=Oe),b.toneMapping=$e}function xa(C,H,Y){let Z=H.isScene===!0?H.overrideMaterial:null;for(let G=0,ce=C.length;G<ce;G++){let Me=C[G],De=Me.object,Ce=Me.geometry,He=Me.group,$e=Me.material;$e.allowOverride===!0&&Z!==null&&($e=Z),De.layers.test(Y.layers)&&vd(De,H,Y,Ce,$e,He)}}function vd(C,H,Y,Z,G,ce){C.onBeforeRender(b,H,Y,Z,G,ce),C.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(b,H,Y,Z,C,ce),G.transparent===!0&&G.side===vn&&G.forceSinglePass===!1?(G.side=Xt,G.needsUpdate=!0,b.renderBufferDirect(Y,H,Z,G,C,ce),G.side=Jn,G.needsUpdate=!0,b.renderBufferDirect(Y,H,Z,G,C,ce),G.side=vn):b.renderBufferDirect(Y,H,Z,G,C,ce),C.onAfterRender(b,H,Y,Z,G,ce)}function va(C,H,Y){H.isScene!==!0&&(H=fe);let Z=q.get(C),G=p.state.lights,ce=p.state.shadowsArray,Me=G.state.version,De=K.getParameters(C,G.state,ce,H,Y),Ce=K.getProgramCacheKey(De),He=Z.programs;Z.environment=C.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(C.isMeshStandardMaterial?Qe:Ge).get(C.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,He===void 0&&(C.addEventListener("dispose",ne),He=new Map,Z.programs=He);let $e=He.get(Ce);if($e!==void 0){if(Z.currentProgram===$e&&Z.lightsStateVersion===Me)return bd(C,De),$e}else De.uniforms=K.getUniforms(C),C.onBeforeCompile(De,b),$e=K.acquireProgram(De,Ce),He.set(Ce,$e),Z.uniforms=De.uniforms;let Oe=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Oe.clippingPlanes=re.uniform),bd(C,De),Z.needsLights=dg(C),Z.lightsStateVersion=Me,Z.needsLights&&(Oe.ambientLightColor.value=G.state.ambient,Oe.lightProbe.value=G.state.probe,Oe.directionalLights.value=G.state.directional,Oe.directionalLightShadows.value=G.state.directionalShadow,Oe.spotLights.value=G.state.spot,Oe.spotLightShadows.value=G.state.spotShadow,Oe.rectAreaLights.value=G.state.rectArea,Oe.ltc_1.value=G.state.rectAreaLTC1,Oe.ltc_2.value=G.state.rectAreaLTC2,Oe.pointLights.value=G.state.point,Oe.pointLightShadows.value=G.state.pointShadow,Oe.hemisphereLights.value=G.state.hemi,Oe.directionalShadowMap.value=G.state.directionalShadowMap,Oe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Oe.spotShadowMap.value=G.state.spotShadowMap,Oe.spotLightMatrix.value=G.state.spotLightMatrix,Oe.spotLightMap.value=G.state.spotLightMap,Oe.pointShadowMap.value=G.state.pointShadowMap,Oe.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=$e,Z.uniformsList=null,$e}function _d(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=Xr.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function bd(C,H){let Y=q.get(C);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function ug(C,H,Y,Z,G){H.isScene!==!0&&(H=fe),de.resetTextureUnits();let ce=H.fog,Me=Z.isMeshStandardMaterial?H.environment:null,De=R===null?b.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:qt,Ce=(Z.isMeshStandardMaterial?Qe:Ge).get(Z.envMap||Me),He=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,$e=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Oe=!!Y.morphAttributes.position,it=!!Y.morphAttributes.normal,ut=!!Y.morphAttributes.color,Tt=Yi;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Tt=b.toneMapping);let xt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ft=xt!==void 0?xt.length:0,ze=q.get(Z),St=p.state.lights;if(Ae===!0&&(X===!0||C!==v)){let rn=C===v&&Z.id===S;re.setState(Z,C,rn)}let rt=!1;Z.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==St.state.version||ze.outputColorSpace!==De||G.isBatchedMesh&&ze.batching===!1||!G.isBatchedMesh&&ze.batching===!0||G.isBatchedMesh&&ze.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ze.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ze.instancing===!1||!G.isInstancedMesh&&ze.instancing===!0||G.isSkinnedMesh&&ze.skinning===!1||!G.isSkinnedMesh&&ze.skinning===!0||G.isInstancedMesh&&ze.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ze.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ze.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ze.instancingMorph===!1&&G.morphTexture!==null||ze.envMap!==Ce||Z.fog===!0&&ze.fog!==ce||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==re.numPlanes||ze.numIntersection!==re.numIntersection)||ze.vertexAlphas!==He||ze.vertexTangents!==$e||ze.morphTargets!==Oe||ze.morphNormals!==it||ze.morphColors!==ut||ze.toneMapping!==Tt||ze.morphTargetsCount!==ft)&&(rt=!0):(rt=!0,ze.__version=Z.version);let Mn=ze.currentProgram;rt===!0&&(Mn=va(Z,H,G));let js=!1,wn=!1,ro=!1,Mt=Mn.getUniforms(),Dn=ze.uniforms;if(_e.useProgram(Mn.program)&&(js=!0,wn=!0,ro=!0),Z.id!==S&&(S=Z.id,wn=!0),js||v!==C){_e.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Mt.setValue(D,"projectionMatrix",C.projectionMatrix),Mt.setValue(D,"viewMatrix",C.matrixWorldInverse);let dn=Mt.map.cameraPosition;dn!==void 0&&dn.setValue(D,he.setFromMatrixPosition(C.matrixWorld)),Te.logarithmicDepthBuffer&&Mt.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Mt.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),v!==C&&(v=C,wn=!0,ro=!0)}if(G.isSkinnedMesh){Mt.setOptional(D,G,"bindMatrix"),Mt.setOptional(D,G,"bindMatrixInverse");let rn=G.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Mt.setValue(D,"boneTexture",rn.boneTexture,de))}G.isBatchedMesh&&(Mt.setOptional(D,G,"batchingTexture"),Mt.setValue(D,"batchingTexture",G._matricesTexture,de),Mt.setOptional(D,G,"batchingIdTexture"),Mt.setValue(D,"batchingIdTexture",G._indirectTexture,de),Mt.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&Mt.setValue(D,"batchingColorTexture",G._colorsTexture,de));let Nn=Y.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&oe.update(G,Y,Mn),(wn||ze.receiveShadow!==G.receiveShadow)&&(ze.receiveShadow=G.receiveShadow,Mt.setValue(D,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Dn.envMap.value=Ce,Dn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(Dn.envMapIntensity.value=H.environmentIntensity),wn&&(Mt.setValue(D,"toneMappingExposure",b.toneMappingExposure),ze.needsLights&&hg(Dn,ro),ce&&Z.fog===!0&&te.refreshFogUniforms(Dn,ce),te.refreshMaterialUniforms(Dn,Z,k,$,p.state.transmissionRenderTarget[C.id]),Xr.upload(D,_d(ze),Dn,de)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Xr.upload(D,_d(ze),Dn,de),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Mt.setValue(D,"center",G.center),Mt.setValue(D,"modelViewMatrix",G.modelViewMatrix),Mt.setValue(D,"normalMatrix",G.normalMatrix),Mt.setValue(D,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let rn=Z.uniformsGroups;for(let dn=0,Nl=rn.length;dn<Nl;dn++){let Ss=rn[dn];Ke.update(Ss,Mn),Ke.bind(Ss,Mn)}}return Mn}function hg(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function dg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,H,Y){let Z=q.get(C);Z.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),q.get(C.texture).__webglTexture=H,q.get(C.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let Y=q.get(C);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0};let fg=D.createFramebuffer();this.setRenderTarget=function(C,H=0,Y=0){R=C,M=H,A=Y;let Z=!0,G=null,ce=!1,Me=!1;if(C){let Ce=q.get(C);if(Ce.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(D.FRAMEBUFFER,null),Z=!1;else if(Ce.__webglFramebuffer===void 0)de.setupRenderTarget(C);else if(Ce.__hasExternalTextures)de.rebindTextures(C,q.get(C.texture).__webglTexture,q.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Oe=C.depthTexture;if(Ce.__boundDepthTexture!==Oe){if(Oe!==null&&q.has(Oe)&&(C.width!==Oe.image.width||C.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(C)}}let He=C.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Me=!0);let $e=q.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[H])?G=$e[H][Y]:G=$e[H],ce=!0):C.samples>0&&de.useMultisampledRTT(C)===!1?G=q.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?G=$e[Y]:G=$e,I.copy(C.viewport),U.copy(C.scissor),E=C.scissorTest}else I.copy(ue).multiplyScalar(k).floor(),U.copy(Re).multiplyScalar(k).floor(),E=Fe;if(Y!==0&&(G=fg),_e.bindFramebuffer(D.FRAMEBUFFER,G)&&Z&&_e.drawBuffers(C,G),_e.viewport(I),_e.scissor(U),_e.setScissorTest(E),ce){let Ce=q.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ce.__webglTexture,Y)}else if(Me){let Ce=H;for(let He=0;He<C.textures.length;He++){let $e=q.get(C.textures[He]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+He,$e.__webglTexture,Y,Ce)}}else if(C!==null&&Y!==0){let Ce=q.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ce.__webglTexture,Y)}S=-1},this.readRenderTargetPixels=function(C,H,Y,Z,G,ce,Me,De=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=q.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Me!==void 0&&(Ce=Ce[Me]),Ce){_e.bindFramebuffer(D.FRAMEBUFFER,Ce);try{let He=C.textures[De],$e=He.format,Oe=He.type;if(!Te.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-Z&&Y>=0&&Y<=C.height-G&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+De),D.readPixels(H,Y,Z,G,Be.convert($e),Be.convert(Oe),ce))}finally{let He=R!==null?q.get(R).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(C,H,Y,Z,G,ce,Me,De=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=q.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Me!==void 0&&(Ce=Ce[Me]),Ce)if(H>=0&&H<=C.width-Z&&Y>=0&&Y<=C.height-G){_e.bindFramebuffer(D.FRAMEBUFFER,Ce);let He=C.textures[De],$e=He.format,Oe=He.type;if(!Te.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,it),D.bufferData(D.PIXEL_PACK_BUFFER,ce.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+De),D.readPixels(H,Y,Z,G,Be.convert($e),Be.convert(Oe),0);let ut=R!==null?q.get(R).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,ut);let Tt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Gp(D,Tt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,it),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ce),D.deleteBuffer(it),D.deleteSync(Tt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,Y=0){let Z=Math.pow(2,-Y),G=Math.floor(C.image.width*Z),ce=Math.floor(C.image.height*Z),Me=H!==null?H.x:0,De=H!==null?H.y:0;de.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,Me,De,G,ce),_e.unbindTexture()};let pg=D.createFramebuffer(),mg=D.createFramebuffer();this.copyTextureToTexture=function(C,H,Y=null,Z=null,G=0,ce=null){ce===null&&(G!==0?(Cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=G,G=0):ce=0);let Me,De,Ce,He,$e,Oe,it,ut,Tt,xt=C.isCompressedTexture?C.mipmaps[ce]:C.image;if(Y!==null)Me=Y.max.x-Y.min.x,De=Y.max.y-Y.min.y,Ce=Y.isBox3?Y.max.z-Y.min.z:1,He=Y.min.x,$e=Y.min.y,Oe=Y.isBox3?Y.min.z:0;else{let Nn=Math.pow(2,-G);Me=Math.floor(xt.width*Nn),De=Math.floor(xt.height*Nn),C.isDataArrayTexture?Ce=xt.depth:C.isData3DTexture?Ce=Math.floor(xt.depth*Nn):Ce=1,He=0,$e=0,Oe=0}Z!==null?(it=Z.x,ut=Z.y,Tt=Z.z):(it=0,ut=0,Tt=0);let ft=Be.convert(H.format),ze=Be.convert(H.type),St;H.isData3DTexture?(de.setTexture3D(H,0),St=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(de.setTexture2DArray(H,0),St=D.TEXTURE_2D_ARRAY):(de.setTexture2D(H,0),St=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);let rt=D.getParameter(D.UNPACK_ROW_LENGTH),Mn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),js=D.getParameter(D.UNPACK_SKIP_PIXELS),wn=D.getParameter(D.UNPACK_SKIP_ROWS),ro=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,He),D.pixelStorei(D.UNPACK_SKIP_ROWS,$e),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Oe);let Mt=C.isDataArrayTexture||C.isData3DTexture,Dn=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let Nn=q.get(C),rn=q.get(H),dn=q.get(Nn.__renderTarget),Nl=q.get(rn.__renderTarget);_e.bindFramebuffer(D.READ_FRAMEBUFFER,dn.__webglFramebuffer),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,Nl.__webglFramebuffer);for(let Ss=0;Ss<Ce;Ss++)Mt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,q.get(C).__webglTexture,G,Oe+Ss),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,q.get(H).__webglTexture,ce,Tt+Ss)),D.blitFramebuffer(He,$e,Me,De,it,ut,Me,De,D.DEPTH_BUFFER_BIT,D.NEAREST);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||C.isRenderTargetTexture||q.has(C)){let Nn=q.get(C),rn=q.get(H);_e.bindFramebuffer(D.READ_FRAMEBUFFER,pg),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,mg);for(let dn=0;dn<Ce;dn++)Mt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nn.__webglTexture,G,Oe+dn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Nn.__webglTexture,G),Dn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,rn.__webglTexture,ce,Tt+dn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,rn.__webglTexture,ce),G!==0?D.blitFramebuffer(He,$e,Me,De,it,ut,Me,De,D.COLOR_BUFFER_BIT,D.NEAREST):Dn?D.copyTexSubImage3D(St,ce,it,ut,Tt+dn,He,$e,Me,De):D.copyTexSubImage2D(St,ce,it,ut,He,$e,Me,De);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Dn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(St,ce,it,ut,Tt,Me,De,Ce,ft,ze,xt.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(St,ce,it,ut,Tt,Me,De,Ce,ft,xt.data):D.texSubImage3D(St,ce,it,ut,Tt,Me,De,Ce,ft,ze,xt):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ce,it,ut,Me,De,ft,ze,xt.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ce,it,ut,xt.width,xt.height,ft,xt.data):D.texSubImage2D(D.TEXTURE_2D,ce,it,ut,Me,De,ft,ze,xt);D.pixelStorei(D.UNPACK_ROW_LENGTH,rt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Mn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,js),D.pixelStorei(D.UNPACK_SKIP_ROWS,wn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ro),ce===0&&H.generateMipmaps&&D.generateMipmap(St),_e.unbindTexture()},this.initRenderTarget=function(C){q.get(C).__webglFramebuffer===void 0&&de.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?de.setTextureCube(C,0):C.isData3DTexture?de.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?de.setTexture2DArray(C,0):de.setTexture2D(C,0),_e.unbindTexture()},this.resetState=function(){M=0,A=0,R=null,_e.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var aa=new F;function zn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;aa.copy(e),aa[i]=0,aa.normalize();let c=.5*o/(o+a),u=1-aa.angleTo(n)/l;return Math.sign(aa[t])===1?u*c:a/(o+a)+c+c*(1-u)}var _n=class n extends pi{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,u=new F(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,y=new F,m=.5/o;for(let p=0,_=0;p<h.length;p+=3,_+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:y.set(1,0,0),f[_+0]=zn(y,c,"z","y",r,i),f[_+1]=1-zn(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),f[_+0]=1-zn(y,c,"z","y",r,i),f[_+1]=1-zn(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),f[_+0]=1-zn(y,c,"x","z",r,e),f[_+1]=zn(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),f[_+0]=1-zn(y,c,"x","z",r,e),f[_+1]=1-zn(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),f[_+0]=1-zn(y,c,"x","y",r,e),f[_+1]=1-zn(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),f[_+0]=zn(y,c,"x","y",r,e),f[_+1]=1-zn(y,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var jr=class extends ki{constructor(){super();let e=new pi;e.deleteAttribute("uv");let t=new Rt({side:Xt}),i=new Rt,s=new Hs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new je(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Fs(e,i,6),a=new yt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new je(e,Zr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new je(e,Zr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new je(e,Zr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new je(e,Zr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new je(e,Zr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new je(e,Zr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Zr(n){return new Wo({color:0,emissive:16777215,emissiveIntensity:n})}function vh(n,e){if(e===Yu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===$r||e===ra){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===$r)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Sl=class extends xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ah(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new zh(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=qi.extractUrlBase(e);o=qi.resolveURL(c,this.path)}else o=qi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Or(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Em){try{o[tt.KHR_BINARY_GLTF]=new Hh(e)}catch(h){s&&s(h);return}r=JSON.parse(o[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Yh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case tt.KHR_MATERIALS_UNLIT:o[h]=new wh;break;case tt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Vh(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:o[h]=new Gh;break;case tt.KHR_MESH_QUANTIZATION:o[h]=new $h;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function _b(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Mh=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ke(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],qt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Wi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Hs(u),c.distance=h;break;case"spot":c=new Zo(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),bi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},wh=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(e,t,i){let s=[];e.color=new ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],qt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Et))}return Promise.all(s)}},Th=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Ah=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ze(a,a)}return Promise.all(r)}},Eh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Ch=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Rh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],qt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Et)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Ih=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Ph=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(a[0],a[1],a[2],qt),Promise.all(r)}},Lh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Dh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(a[0],a[1],a[2],qt),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Et)),Promise.all(r)}},Nh=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Uh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Bh=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Fh=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Oh=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},kh=class{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},zh=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Hn.TRIANGLES&&c.mode!==Hn.TRIANGLE_STRIP&&c.mode!==Hn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let y=new Xe,m=new F,p=new cn,_=new F(1,1,1),w=new Fs(g.geometry,g.material,d);for(let b=0;b<d;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,b),l.SCALE&&_.fromBufferAttribute(l.SCALE,b),w.setMatrixAt(b,y.compose(m,p,_));for(let b in l)if(b==="_COLOR_0"){let x=l[b];w.instanceColor=new ps(x.array,x.itemSize,x.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,l[b]);yt.prototype.copy.call(w,g),this.parser.assignFinalMaterial(w),f.push(w)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Em="glTF",ca=12,Mm={JSON:1313821514,BIN:5130562},Hh=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ca),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Em)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ca,r=new DataView(e,ca),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Mm.JSON){let c=new Uint8Array(e,ca+o,a);this.content=i.decode(c)}else if(l===Mm.BIN){let c=ca+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Vh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=qh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=qh[u]||u.toLowerCase();if(o[u]!==void 0){let d=i.accessors[e.attributes[u]],f=Jr[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let y=f.attributes[g],m=l[g];m!==void 0&&(y.normalized=m)}h(f)},a,c,qt,d)})})}},Gh=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},$h=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},Ml=class extends Hi{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(i-t)/u,d=h*h,f=d*h,g=e*c,y=g-c,m=-2*f+3*d,p=f-d,_=1-m,w=p-d+h;for(let b=0;b!==a;b++){let x=o[y+b+a],M=o[y+b+l]*u,A=o[g+b+a],R=o[g+b]*u;r[b]=_*x+w*M+m*A+p*R}return r}},bb=new cn,Wh=class extends Ml{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return bb.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Jr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wm={9728:Wt,9729:an,9984:Uc,9985:kr,9986:$s,9987:ei},Tm={33071:hi,33648:Tr,10497:ds},_h={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ys={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Sb={CUBICSPLINE:void 0,LINEAR:Us,STEP:Ns},bh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Mb(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),n.DefaultMaterial}function Zs(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function bi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function wb(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function Tb(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ab(n){let e,t=n.extensions&&n.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Sh(t.attributes):e=n.indices+":"+Sh(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Sh(n.targets[i]);return e}function Sh(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Xh(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Eb(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Cb=new Xe,Yh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _b,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new ks(this.options.manager):this.textureLoader=new jo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Or(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return Zs(r,a,s),bi(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(qi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=_h[s.type],a=Jr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Nt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=_h[s.type],c=Jr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,m;if(f&&f!==h){let p=Math.floor(d/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,w=t.cache.get(_);w||(y=new c(a,p*f,s.count*f/u),w=new Lr(y,f/u),t.cache.add(_,w)),m=new Dr(w,l,d%f/u,g)}else a===null?y=new c(s.count*l):y=new c(a,d,s.count*l),m=new Nt(y,l,g);if(s.sparse!==void 0){let p=_h.SCALAR,_=Jr[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,x=new _(o[1],w,s.sparse.count*p),M=new c(o[2],b,s.sparse.count*l);a!==null&&(m=new Nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,R=x.length;A<R;A++){let S=x[A];if(m.setX(S,M[A*l]),l>=2&&m.setY(S,M[A*l+1]),l>=3&&m.setZ(S,M[A*l+2]),l>=4&&m.setW(S,M[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=wm[d.magFilter]||an,u.minFilter=wm[d.minFilter]||ei,u.wrapS=Tm[d.wrapS]||ds,u.wrapT=Tm[d.wrapT]||ds,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Wt&&u.minFilter!==an,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(y){let m=new Ot(y);m.needsUpdate=!0,d(m)}),t.load(qi.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),bi(h,o),h.userData.mimeType=o.mimeType||Eb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Fr,ln.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Br,ln.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Rt}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let h=s[tt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new ke(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],qt),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Et)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=vn);let u=r.alphaMode||bh.OPAQUE;if(u===bh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===bh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==tn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ze(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==tn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==tn){let h=r.emissiveFactor;a.emissive=new ke().setRGB(h[0],h[1],h[2],qt)}return r.emissiveTexture!==void 0&&o!==tn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Et)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),bi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Zs(s,h,r),h})}createUniqueName(e){let t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Am(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Ab(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Am(new nn,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?Mb(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let y=u[f],m=o[f],p,_=c[f];if(m.mode===Hn.TRIANGLES||m.mode===Hn.TRIANGLE_STRIP||m.mode===Hn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Do(y,_):new je(y,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Hn.TRIANGLE_STRIP?p.geometry=vh(p.geometry,ra):m.mode===Hn.TRIANGLE_FAN&&(p.geometry=vh(p.geometry,$r));else if(m.mode===Hn.LINES)p=new Bo(y,_);else if(m.mode===Hn.LINE_STRIP)p=new Os(y,_);else if(m.mode===Hn.LINE_LOOP)p=new Fo(y,_);else if(m.mode===Hn.POINTS)p=new Oo(y,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Tb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),bi(p,r),m.extensions&&Zs(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Zs(s,h[0],r),h[0];let d=new Dt;r.extensions&&Zs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Lt(Ju.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new $i(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),bi(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Xe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Uo(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],y=f.target,m=y.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",_)),c.push(g),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],y=h[3],m=h[4],p=[];for(let w=0,b=d.length;w<b;w++){let x=d[w],M=f[w],A=g[w],R=y[w],S=m[w];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let v=i._createAnimationTracks(x,M,A,R,S);if(v)for(let I=0;I<v.length;I++)p.push(v[I])}let _=new Xo(r,void 0,p);return bi(_,s),_})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Cb)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Nr:c.length>1?u=new Dt:c.length===1?u=c[0]:u=new yt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),bi(u,r),r.extensions&&Zs(i,u,r),r.matrix!==void 0){let h=new Xe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Dt;i.name&&(r.name=s.createUniqueName(i.name)),bi(r,i),i.extensions&&Zs(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof ln||d instanceof Ot)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];ys[r.path]===ys.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ys[r.path]){case ys.weights:c=mi;break;case ys.rotation:c=gi;break;case ys.translation:case ys.scale:c=yi;break;default:switch(i.itemSize){case 1:c=mi;break;case 2:case 3:default:c=yi;break}break}let u=s.interpolation!==void 0?Sb[s.interpolation]:Us,h=this._getArrayFromAccessor(i);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+ys[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Xh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof gi?Wh:Ml;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Rb(n,e,t){let i=e.attributes,s=new en;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),a.normalized){let u=Xh(Jr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new F,l=new F;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let y=Xh(Jr[d.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new gn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Am(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=qh[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return st.workingColorSpace!==qt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),bi(n,e),Rb(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?wb(n,e.targets,t):n})}var Qr,Zi,ni,Rn=2433844,ii=12042193,eo=16774635,Cm=16745368,wl=5726939,la=15313753;function Rm(n){n&&(Array.isArray(n)?n.forEach(e=>e?.dispose()):n.dispose())}function Ib(n){n.traverse(e=>{e.geometry?.dispose(),Rm(e.material)})}function Im(n){let e=new Dt,t=(d=0,f=0,g=0,y=e)=>{let m=new Dt;return m.position.set(d,f,g),y.add(m),m};function i(d,f,g,y,m,p=e,_=.15){let w=new je(d,new Rt({color:f,roughness:.32,metalness:_}));return p.add(w),w.position.set(g,y,m),w}let s=(d,f,g,y,m,p=0,_=0,w=0,b,x)=>i(new _n(d,f,g,5,y),m,p,_,w,b,x),r=(d,f,g,y=0,m=0,p=0,_,w)=>i(new Vo(d,d,f,64),g,y,m,p,_,w),o=(...d)=>{let f=r(...d);return f.rotation.x=Math.PI/2,f},a=(d,f,g,y,m,p,_,w=Math.PI*2)=>i(new $o(d,f,20,80,w),g,y,m,p,_);if(n===0){a(1,.119,Rn,0,.2,0,e,Math.PI),a(1,.117,ii,0,.27,0,e,Math.PI);for(let d of[-1,1]){r(.079,.68,ii,d,.01,0);let f=t(d,-.56,0);f.rotation.z=d*.23,s(.42,1.3,1.04,.205,ii,0,0,0,f,.62),s(.38,1.22,1,.18,Rn,-d*.31,0,0,f),s(.12,.81,.62,.06,1118234,-d*.5,0,0,f),r(.09,.1,Rn,0,.65,.23,f)}}else if(n===1)s(2.85,1.66,1.2,.31,15895176,0,-.31),s(2.9,.34,1.24,.14,16759725,0,.23),s(.92,.35,.64,.09,eo,0,.01,.61),r(.45,.58,16761524,0,.62),r(.49,.12,la,0,.88,0,e,.8),s(1.19,.67,.95,.2,6501438,0,1.27);else if(n===2)s(3.1,1.94,1.25,.25,Rn),s(3.13,.47,1.28,.12,ii,0,.72,0,e,.7),s(1,.45,.96,.08,ii,0,1),r(.22,.22,Rn,-1,1.04),r(.15,.13,16738629,1,1),o(.76,.64,1578791,.13,-.05,.84),o(.72,.11,ii,.13,-.05,1.13),o(.69,.17,Rn,.13,-.05,1.23),o(.53,.05,591896,.13,-.05,1.33),o(.39,.04,2503531,.13,-.05,1.37,e,.75),o(.11,.02,7503045,-.01,.08,1.4),s(.49,.23,.08,.04,eo,.99,.72,.65);else if(n===3){s(2.96,1.26,.91,.42,eo,0,.18);for(let d of[-1,1])s(.87,1.78,.92,.4,eo,d*1.13,-.17).rotation.z=d*.36,o(.23,.22,Rn,d*.47,-.18,.49),o(.18,.06,4342356,d*.47,-.18,.61);s(.6,.17,.14,.05,Rn,-.99,.35,.49),s(.17,.59,.14,.05,Rn,-.99,.35,.49),[Cm,wl,la,4243091].forEach((d,f)=>o(.115,.15,d,.97+.22*Math.cos(f*1.57),.35+.22*Math.sin(f*1.57),.49)),s(.75,.43,.1,.05,Rn,0,.52,.45)}else if(n===4)s(1.28,3.4,.51,.24,16090428),s(1.95,2.11,.8,.45,ii,0,0,.21,e,.65),s(1.8,1.96,.39,.19,1315361,0,0,.49),a(.65,.066,Cm,0,0,.7,e,5.3),a(.46,.067,12710212,0,0,.7,e,4.6),a(.27,.069,6348287,0,0,.7,e,3.6),r(.18,.19,ii,1,.35,.19).rotation.z=1.57;else if(n===5)for(let d of[-1,1]){let f=t(d*.42,d*.29,0);f.rotation.z=-.61,a(.55,.125,d<0?la:ii,0,.73,0,f),s(.31,1.47,.21,.08,d<0?la:ii,0,-.49,0,f,.68);for(let g=0;g<3;g++)s(.31,.19,.21,.03,d<0?la:ii,.14,-.61-g*.26,0,f)}else if(n===6){s(2,2.48,1.2,.54,5470565),a(.34,.084,Rn,0,1.19,0,e,3.14),s(1.68,1.09,.69,.27,8296833,0,-.54,.51),s(1.43,.06,.1,.03,Rn,0,-.28,.85),s(.5,.34,.1,.03,13404242,0,.61,.6);for(let d of[-1,1])s(.32,2.1,.61,.15,Rn,d*.57,.01,-.6)}else r(.93,1.94,eo,0,-.25),r(.72,.45,eo,0,.73),r(.88,.58,wl,0,1.06),r(.94,1.21,11652863,0,-.25),s(.76,.26,.12,.04,wl,0,-.25,.94),s(.26,.76,.12,.04,wl,0,-.25,.94);e.rotation.set(.18,[-.65,-.39,-.46,.38,-.5,.35,-.48,-.37][n]||-.4,[-.16,.12,.09,-.17,-.21,.1,.09,-.18][n]||0);let l=new en().setFromObject(e,!0),c=l.getSize(new F),u=Math.max(c.x,c.y)||1,h=new Dt;return h.add(e),e.position.sub(l.getCenter(new F)),h.scale.setScalar(3.48/u),h}function Pm(n){return Im(n)}var Pb=new F(0,1,0),Lb=new F(1,0,0);function Kh(n,e){if(!Qr){Qr=new Yr({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),Qr.setSize(600,600,!1),Zi=new ki;let l=new gs(Qr),c=new jr;Zi.environment=l.fromScene(c).texture,Zi.environmentIntensity=.85,l.dispose(),c.dispose(),ni=new $i(-2,2,2,-2,.1,40),ni.position.z=10;let u=new Wi(16774637,1.7);u.position.set(-4,6,5),Zi.add(u)}for(;Zi.children.length>1;){let l=Zi.children[1];Ib(l),Zi.remove(l)}let t=e||Im(n);Zi.add(t),ni.zoom=1,ni.updateProjectionMatrix();let i=()=>Qr.render(Zi,ni),s=(l,c)=>{let u=new cn().setFromAxisAngle(Pb,l),h=new cn().setFromAxisAngle(Lb,c);t.quaternion.premultiply(u).premultiply(h).normalize(),i()},r=(l=0,c=0)=>{t.rotation.set(c,l,0),i()},o=l=>(ni.zoom=Math.max(.55,Math.min(2.5,ni.zoom*l)),ni.updateProjectionMatrix(),i(),ni.zoom),a=()=>{t.quaternion.identity(),ni.zoom=1,ni.updateProjectionMatrix(),i()};return i(),{canvas:Qr.domElement,draw:r,rotate:s,zoom:o,reset:a}}async function Lm(n){let{scene:e}=await new Sl().parseAsync(n,""),t=new en().setFromObject(e),i=t.getSize(new F),s=Math.max(i.x,i.y,i.z);if(!Number.isFinite(s)||s<=0)throw Error("\u6A21\u578B\u51E0\u4F55\u5C3A\u5BF8\u5F02\u5E38");e.position.sub(t.getCenter(new F)),e.traverse(o=>{o.isMesh&&(o.geometry.computeVertexNormals(),Rm(o.material),o.material=new Rt({vertexColors:!0,roughness:1,color:12829635,envMapIntensity:.55,metalness:0,side:vn}))});let r=new Dt;return r.add(e),r.scale.setScalar(3.36/s),Kh(0,r)}function Zh(){return typeof window<"u"&&"DeviceOrientationEvent"in window}async function Dm(){if(!Zh())return"unsupported";if(typeof DeviceOrientationEvent.requestPermission=="function")try{return await DeviceOrientationEvent.requestPermission()}catch{return"denied"}return"granted"}function Nm(n,e){let t=null,i=null,s=r=>{if(e?.matches||typeof r.beta!="number"||typeof r.gamma!="number")return;t===null&&(t=r.beta,i=r.gamma);let o=Math.max(-25,Math.min(25,r.beta-t)),l=.5+Math.max(-25,Math.min(25,r.gamma-i))/50,c=.5+o/50,u=12;n.style.setProperty("--x",`${(l*100).toFixed(1)}%`),n.style.setProperty("--y",`${(c*100).toFixed(1)}%`),n.style.setProperty("--rx",`${((.5-c)*u).toFixed(2)}deg`),n.style.setProperty("--ry",`${((l-.5)*u).toFixed(2)}deg`),n.style.setProperty("--angle",`${(110+l*35).toFixed(1)}deg`)};return window.addEventListener("deviceorientation",s),()=>{window.removeEventListener("deviceorientation",s);for(let r of["rx","ry","x","y","angle"])n.style.removeProperty("--"+r)}}var Um={prism:{bg1:"#cabffc",bg2:"#b7d8ff",bg3:"#ffffff",ink:"#23233a",line:"rgba(255,255,255,0.62)"},ice:{bg1:"#fafcff",bg2:"#a4d8fc",bg3:"#bbc5ef",ink:"#1d2b44",line:"rgba(255,255,255,0.72)"},rose:{bg1:"#ffedde",bg2:"#f9afc0",bg3:"#ffdec5",ink:"#3b1f2b",line:"rgba(255,255,255,0.65)"},gold:{bg1:"#15151d",bg2:"#39343a",bg3:"#17161b",ink:"#fff0c9",line:"rgba(244,193,116,0.5)"}};function Bm(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}function Db(n){return new Promise((e,t)=>{let i=new Image;i.crossOrigin="anonymous",i.onload=()=>e(i),i.onerror=t,i.src=n})}async function Nb(n,{artSource:e,dueThreshold:t=30}={}){let r=document.createElement("canvas");r.width=900,r.height=1320;let o=r.getContext("2d"),a=n.finish||"prism",l={...Um[a]||Um.prism};if(a==="prism"&&Ei[n.k]){let[j,ie]=Ei[n.k].split(" ");l.bg1=`#${j}`,l.bg2=`#${ie}`}let c=o.createLinearGradient(0,0,900,1320);c.addColorStop(0,a==="gold"?"#0d0c14":"#eceaf8"),c.addColorStop(1,a==="gold"?"#1e1b2c":"#f7f4fb"),o.fillStyle=c,o.fillRect(0,0,900,1320);let u=64,h=900-u*2,d=1320-u*2-48,f=o.createLinearGradient(u,u,u+h,u+d);a==="gold"?(f.addColorStop(0,"#ffd698"),f.addColorStop(.5,"#996324"),f.addColorStop(1,"#fff0ac")):(f.addColorStop(0,"#ffffff"),f.addColorStop(.3,"#b7bfef"),f.addColorStop(.6,"#fbcde6"),f.addColorStop(1,"#9ae6ec")),o.save(),o.shadowColor="rgba(20, 16, 48, 0.22)",o.shadowBlur=42,o.shadowOffsetY=18,Bm(o,u,u,h,d,46),o.fillStyle=f,o.fill(),o.restore();let g=12,y=u+g,m=u+g,p=h-g*2,_=d-g*2;o.save(),Bm(o,y,m,p,_,38),o.clip();let w=o.createLinearGradient(y,m,y+p,m+_);w.addColorStop(0,l.bg1),w.addColorStop(.62,l.bg2),w.addColorStop(1,l.bg3),o.fillStyle=w,o.fillRect(y,m,p,_);let b=o.createLinearGradient(y,m,y+p,m+_);b.addColorStop(.15,"rgba(255,255,255,0)"),b.addColorStop(.38,"rgba(255,248,187,0.34)"),b.addColorStop(.52,"rgba(162,255,255,0.28)"),b.addColorStop(.68,"rgba(255,186,226,0.24)"),b.addColorStop(.85,"rgba(255,255,255,0)"),o.fillStyle=b,o.fillRect(y,m,p,_);let x=900/2,M=m+470;o.strokeStyle=l.line,o.lineWidth=2;for(let j of[240,265,295])o.beginPath(),o.arc(x,M,j,0,Math.PI*2),o.stroke();o.fillStyle=l.ink,o.globalAlpha=.84,o.font="600 28px monospace",o.fillText(`\u2726 #${String(n.id).padStart(4,"0")}`,y+44,m+66),o.font="700 32px Arial, sans-serif";let A="mythings",R=o.measureText(A).width;o.fillText(A,y+p-44-R,m+66),o.globalAlpha=1;let S={x:y+74,y:m+130,w:p-148,h:660};try{let j=null;if(e instanceof HTMLCanvasElement?j=e:typeof e=="string"&&e&&(j=await Db(e)),j){let ie=j.naturalWidth||j.width||1,ue=j.naturalHeight||j.height||1,Re=Math.min(S.w/ie,S.h/ue),Fe=ie*Re,pe=ue*Re;o.save(),o.shadowColor="rgba(24, 16, 62, 0.26)",o.shadowBlur=24,o.shadowOffsetY=16,o.drawImage(j,S.x+(S.w-Fe)/2,S.y+(S.h-pe)/2,Fe,pe),o.restore()}}catch{}o.fillStyle="rgba(255,255,255,0.9)",o.font="40px Arial",o.fillText("\u2726",y+62,m+240),o.font="28px Arial",o.fillText("\u2726",y+p-92,m+640),o.fillStyle=l.ink,o.font='700 46px "Microsoft YaHei", system-ui, sans-serif';let v=String(n.name||"").slice(0,18);o.fillText(v,y+44,m+_-196),o.globalAlpha=.82,o.font='500 28px "Microsoft YaHei", system-ui, sans-serif',o.fillText(`\u{1F4CD} ${String(n.loc||"").slice(0,26)}`,y+44,m+_-142);let I=ts(n,t),U=wt(n,t),E=[`${I.badge} ${I.label}`,U.date?`${U.source==="pao"?"\u5F00\u5C01\u5230\u671F":"\u5230\u671F"} ${U.date} (${Zt(U.date)})`:""].filter(Boolean).join("  \xB7  ");o.font='500 23px "Microsoft YaHei", system-ui, sans-serif',o.fillText(E,y+44,m+_-96),o.globalAlpha=1,o.strokeStyle=l.line,o.lineWidth=2,o.beginPath(),o.moveTo(y+44,m+_-68),o.lineTo(y+p-44,m+_-68),o.stroke();let L=Math.max(0,tr.indexOf(a));o.fillStyle=l.ink,o.globalAlpha=.86,o.font='600 24px "Microsoft YaHei", system-ui, sans-serif',o.fillText(n.cat||"\u5176\u4ED6",y+44,m+_-28);let N=`\u2727  ${nr[L]}  \u2727`,B=o.measureText(N).width;o.fillText(N,y+p-44-B,m+_-28),o.restore(),o.fillStyle=a==="gold"?"rgba(255,240,201,0.55)":"rgba(60,58,86,0.55)",o.font='500 22px system-ui, "Microsoft YaHei", sans-serif';let $="mythings \xB7 \u6211\u7684\u5B9E\u4F53\u7269\u54C1 3D \u95EA\u5361\u6536\u85CF\u518C",k=o.measureText($).width;return o.fillText($,(900-k)/2,1286),new Promise((j,ie)=>{r.toBlob(ue=>ue?j(ue):ie(Error("\u6D77\u62A5\u5BFC\u51FA\u5931\u8D25")),"image/png")})}async function Fm(n,e){let t=await Nb(n,e),i=`${ir(n.name,`card-${n.id}`)}-poster.png`,s=new File([t],i,{type:"image/png"});if(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches&&typeof navigator<"u"&&navigator.canShare&&navigator.canShare({files:[s]}))try{return await navigator.share({title:n.name,text:`${n.name} \xB7 mythings \u6536\u85CF\u5361`,files:[s]}),"shared"}catch{}let o=document.createElement("a");return o.href=URL.createObjectURL(t),o.download=i,o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),3e4),"downloaded"}var ji=null;function jh(n){let[e,t]=(Ei[n.k]||Ei[0]).split(" ");return`--c:#${e};--d:#${t}`}function Si(n,e=!1){if(n.hasPhoto){if(n.useCut&&n.hasCut){let i=Wn("cut",n.id);if(i)return i}if(!e){let i=Wn("thumb",n.id);if(i)return i}let t=Wn("photo",n.id);if(t)return t}return`${n.k??0}.png`}function Tl(n,{preferFull:e=!1,dueThreshold:t=30}={}){let i=n.hasPhoto?n.useCut&&n.hasCut?"photo cut":"photo":"",s=n.status||"normal",r=wt(n,t),o=s!=="used"&&s!=="archived"&&r.date&&Vt(r.date)<=r.threshold,a=ai(s),l=s!=="normal"?`<span class="statusPill status-${s}">${a.badge} ${s==="lent"&&n.lentTo?`\u501F\u7ED9 ${V(n.lentTo)}`:a.label}</span>`:"",c=o?r.source==="pao"?`\u5F00\u5C01\xB7${Zt(r.date)}`:Zt(r.date):"";return`<div class="art"><img alt="" class="${i}" src="${Si(n,e)}">${l}${o?`<span class="badge">${c}</span>`:""}</div>`}function Jh(n,e,t=!1){n.onpointermove=i=>{if(e.matches||!t&&i.pointerType==="touch")return;let s=n.getBoundingClientRect(),r=Math.max(0,Math.min(1,(i.clientX-s.left)/s.width)),o=Math.max(0,Math.min(1,(i.clientY-s.top)/s.height)),a=t?9:14;for(let[l,c]of Object.entries({x:r*100+"%",y:o*100+"%",rx:(.5-o)*a+"deg",ry:(r-.5)*a+"deg",angle:110+r*35+"deg"}))n.style.setProperty("--"+l,c)},n.onpointerleave=n.onpointercancel=()=>{for(let i of["rx","ry","x","y","angle"])n.style.removeProperty("--"+i)},n.onpointerup=i=>{i.pointerType==="touch"&&n.onpointerleave()}}function Om(n,e){let{modal:t,state:i,motion:s,openModal:r,toast:o,onEdit:a,onBind:l,onRemove:c,onMarkOpened:u,onFind:h,onAdjustQty:d}=e,f=String(n.id).padStart(4,"0"),g=i.notes.filter(pe=>pe.link===n.id),y=`<div class="serial"><b>\u2726</b> #${f}</div>`,m=Math.max(0,tr.indexOf(n.finish||"prism")),p=ts(n,i.dueThreshold||30),_=p.exp,w=ai(n.status||"normal"),b=`${p.badge} ${p.label}`;if(n.status==="lent"){let pe=[n.lentTo?`\u501F\u7ED9 ${n.lentTo}`:"\u5DF2\u501F\u51FA"];n.returnBy&&pe.push(`\u9884\u8BA1 ${n.returnBy} \u5F52\u8FD8`),b=`${w.badge} ${pe.join(" \xB7 ")}`}let x=[["\u72B6\u6001",b],["\u5B58\u653E\u4F4D\u7F6E",n.loc],["\u5206\u7C7B",n.cat],["\u8D2D\u4E70\u65E5\u671F",n.buy||"\u672A\u586B\u5199"],["\u5305\u88C5\u5230\u671F",n.end?`${n.end} \xB7 ${Zt(n.end)}`:"\u672A\u8BBE\u7F6E"]];if(n.opened||n.paoMonths>0){let pe=n.opened?`\u5DF2\u5F00\u5C01\uFF08${n.openedAt||"\u672A\u586B\u65E5\u671F"}${n.paoMonths?` \xB7 ${n.paoMonths}\u4E2A\u6708 \u2192 ${_.paoEnd}`:""}\uFF09`:`\u672A\u5F00\u5C01${n.paoMonths?`\uFF08\u5F00\u5C01\u540E\u53EF\u7528 ${n.paoMonths} \u4E2A\u6708\uFF09`:""}`;x.push(["\u5F00\u5C01\u7BA1\u7406",pe])}if(_.date&&x.push(["\u751F\u6548\u5230\u671F",`${_.date}\uFF08${_.source==="pao"?"\u6309\u5F00\u5C01\u671F\u8F83\u65E9":"\u6309\u5305\u88C5\u671F"} \xB7 \u63D0\u9192\u65E5 ${_.remindDate}\uFF09`]),n.qty!=null&&(Number(n.qty)!==1||n.minQty>0||n.unit)){let pe=n.minQty>0&&Number(n.qty)<=n.minQty?`\uFF08\u26A0\uFE0F \u4F4E\u4E8E\u8865\u8D27\u7EBF ${n.minQty}\uFF09`:n.minQty>0?`\uFF08\u8865\u8D27\u7EBF ${n.minQty}\uFF09`:"";x.push(["\u5E93\u5B58\u6570\u91CF",`${n.qty}${n.unit||""}${pe}`])}n.price!==""&&n.price!=null&&x.push(["\u8D2D\u5165\u4EF7\u683C",`\xA5${n.price}`]),(n.owner||n.shared===!1)&&x.push(["\u5F52\u5C5E\u4E0E\u5171\u4EAB",`${n.owner||"\u6211"} \xB7 ${n.shared===!1?"\u{1F512} \u4EC5\u4E2A\u4EBA\u79C1\u5BC6":"\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5BB6\u5EAD\u5171\u4EAB"}`]),n.memo&&x.push(["\u5907\u6CE8",n.memo]);let M=Array.isArray(n.locHistory)?[...n.locHistory].reverse():[];r("\u6536\u85CF\u5361",`
    <div class="tilt ${n.finish||"prism"}" style="${jh(n)}">
      <div class="turn">
        <section class="side front" aria-label="\u5361\u7247\u6B63\u9762">
          <div class="face">
            <div class="row between">${y}<span class="stamp">mythings</span></div>
            ${Tl(n,{preferFull:!0,dueThreshold:i.dueThreshold})}
            <div class="caption"><h2>${V(n.name)}</h2><span class="loc">${$t(6)}${V(n.loc)}</span></div>
            <div class="row between edition"><span>${V(n.cat)}</span><span>\u2727\u3000${nr[m]}\u3000\u2727</span></div>
          </div>
        </section>
        <section class="side back" aria-label="\u5361\u7247\u80CC\u9762" inert>
          <div class="face">
            <div class="row between">${y}<span class="stamp">mythings</span></div>
            <div class="records">
              <h2>${V(n.name)}</h2>
              ${d?`<div class="cardQtyBar">
                      <span>\u5E93\u5B58\uFF1A<b>${n.qty??1}${V(n.unit||"")}</b></span>
                      <div class="row" style="margin:0">
                        <button type="button" id="cardQtyMinus" class="qtyMini">\uFF0D1</button>
                        <button type="button" id="cardQtyPlus" class="qtyMini">\uFF0B1</button>
                      </div>
                    </div>`:""}
              ${x.map(([pe,Ae])=>`<div class="field"><span>${pe}</span><b>${V(Ae)}</b></div>`).join("")}
              ${n.hasExtra?'<div class="extraWrap"><img id="extraPreview" alt="\u9644\u4EF6\u7167\u7247"></div>':""}
              ${M.length?`<details class="locHistoryBox">
                      <summary>\u4F4D\u7F6E\u53D8\u66F4\u5386\u53F2 \xB7 ${M.length}</summary>
                      <ul class="historyList">
                        ${M.map(pe=>`<li><span>${V(pe.from)} \u2192 <b>${V(pe.to)}</b></span><small>${V((pe.at||"").slice(0,16).replace("T"," "))}</small></li>`).join("")}
                      </ul>
                    </details>`:""}
              <h4>\u5173\u8054\u5907\u5FD8 \xB7 ${g.length}</h4>
              ${g.map(pe=>`<button class="task" data-note="${pe.id}">${pe.done?"\u2713":"\u25CB"} ${V(pe.text)}</button>`).join("")}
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
    <div class="hint">${n.hasPhoto?"\u7167\u7247\u5361 \xB7 \u70B9\u51FB\u7167\u7247\u7FFB\u9762":"\u62D6\u52A8\u65CB\u8F6C\u6A21\u578B \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u8F7B\u70B9\u7FFB\u9762"}</div>
    <div class="viewerButtons">
      <button id="flip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3 13a9 9 0 0 1 16-7l2 3m0-6v6h-6M21 11a9 9 0 0 1-16 7l-2-3m0 6v-6h6"/></svg><span>\u7FFB\u9762\u67E5\u770B\u8BE6\u60C5</span></button>
      ${h?'<button type="button" id="findItemBtn" class="viewerPill" title="\u8FDB\u5165\u7269\u54C1\u5BFB\u627E\u5F15\u5BFC\u6A21\u5F0F">\u{1F9ED} \u5BFB\u627E</button>':""}
      <button type="button" id="sharePoster" class="viewerPill" title="\u751F\u6210\u5E76\u5206\u4EAB\u9AD8\u6E05\u6536\u85CF\u5361\u6D77\u62A5">\u5206\u4EAB\u6D77\u62A5</button>
      ${Zh()?'<button type="button" id="gyroToggle" class="viewerPill" aria-pressed="false" title="\u7528\u624B\u673A\u503E\u659C\u611F\u5E94\u9A71\u52A8\u956D\u5C04\u53CD\u5149">\u{1F9ED} \u9640\u87BA\u4EEA</button>':""}
      <div id="viewTools" hidden>
        <button type="button" id="zoomOut" aria-label="\u7F29\u5C0F" title="\u7F29\u5C0F">\uFF0D</button>
        <button type="button" id="zoomIn" aria-label="\u653E\u5927" title="\u653E\u5927">\uFF0B</button>
        <button type="button" id="resetView" title="\u91CD\u7F6E\u89C6\u89D2">\u91CD\u7F6E</button>
      </div>
      ${n.hasPhoto?'<div id="modelBar"><button id="build3d" disabled>\u751F\u6210 3D</button><button id="cancel3d" hidden>\u53D6\u6D88</button><button id="download3d" hidden>\u4E0B\u8F7D GLB</button></div>':""}
    </div>`),t.classList.add("viewer");let A=t.querySelector(".tilt"),R=t.querySelector(".front"),S=t.querySelector(".back"),v=t.querySelector(".hint"),I=t.querySelector("#viewTools");Jh(A,s,!0);let U=null,E=t.onclose;t.onclose=()=>{U?.(),U=null,E?.()};let L=t.querySelector("#gyroToggle");L&&(L.onclick=async()=>{if(U){U(),U=null,L.setAttribute("aria-pressed","false"),L.textContent="\u{1F9ED} \u9640\u87BA\u4EEA";return}if(await Dm()!=="granted"){o("\u672A\u83B7\u5F97\u8BBE\u5907\u9640\u87BA\u4EEA\u6743\u9650");return}U=Nm(A,s),L.setAttribute("aria-pressed","true"),L.textContent="\u{1F9ED} \u611F\u5E94\u4E2D",o("\u503E\u659C\u624B\u673A\u5373\u53EF\u4F53\u9A8C\u956D\u5C04\u5149\u6548")});let N=t.querySelector("#sharePoster");N.onclick=async()=>{N.disabled=!0,N.textContent="\u751F\u6210\u4E2D\u2026";try{let Ae=t.querySelector(".front .art canvas")||Si(n,!0),X=await Fm(n,{artSource:Ae,dueThreshold:i.dueThreshold||30});o(X==="shared"?"\u6D77\u62A5\u5DF2\u8C03\u7528\u7CFB\u7EDF\u5206\u4EAB":"\u9AD8\u6E05\u6536\u85CF\u5361\u6D77\u62A5\u5DF2\u4E0B\u8F7D")}catch(pe){o("\u6D77\u62A5\u751F\u6210\u5931\u8D25\uFF1A"+(pe?.message||""))}finally{N.disabled=!1,N.textContent="\u5206\u4EAB\u6D77\u62A5"}},n.hasExtra&&li("extra",n.id).then(pe=>{let Ae=t.querySelector("#extraPreview");Ae&&pe&&(Ae.src=pe)}),t.querySelector("#edit").onclick=()=>a(n);let B=t.querySelector("#cardQtyMinus"),$=t.querySelector("#cardQtyPlus");B&&d&&(B.onclick=()=>d(n.id,-1,!0)),$&&d&&($.onclick=()=>d(n.id,1,!0));let k=t.querySelector("#findItemBtn");k&&h&&(k.onclick=()=>h(n));let j=t.querySelector("#markOpened");j&&(j.onclick=()=>u(n)),t.querySelector("#bind").onclick=()=>l(n),t.querySelector("#remove").onclick=()=>c(n);let ie=!1;function ue(){lr("light");let pe=A.classList.toggle("reversed");R.inert=pe,S.inert=!pe,t.querySelector("#flip span").textContent=pe?"\u7FFB\u56DE\u6B63\u9762":"\u7FFB\u9762\u67E5\u770B\u8BE6\u60C5",v.style.visibility=pe?"hidden":"visible"}t.querySelector("#flip").onclick=ue,R.addEventListener("pointerdown",()=>ie=!1,!0),R.onclick=()=>{ie||ue()};function Re(pe){let{canvas:Ae,rotate:X,zoom:Q,reset:he}=pe,Le=t.querySelector(".art img");Le&&Le.replaceWith(Ae),Ae.tabIndex=0,Ae.setAttribute("aria-label",`${n.name} 3D \u89C6\u56FE\uFF0C\u53EF\u62D6\u52A8\u6216\u4F7F\u7528\u65B9\u5411\u952E\u65CB\u8F6C`);let fe=new Map,W=null,ee=0;Ae.onpointerdown=se=>{if(Ae.setPointerCapture(se.pointerId),fe.set(se.pointerId,{x:se.clientX,y:se.clientY}),fe.size===1)W={x:se.clientX,y:se.clientY,startX:se.clientX,startY:se.clientY};else if(fe.size===2){ie=!0;let[Se,Te]=[...fe.values()];ee=Math.hypot(Te.x-Se.x,Te.y-Se.y)}},Ae.onpointermove=se=>{if(!fe.has(se.pointerId))return;if(fe.set(se.pointerId,{x:se.clientX,y:se.clientY}),fe.size===2){let[Te,_e]=[...fe.values()],We=Math.hypot(_e.x-Te.x,_e.y-Te.y);ee>0&&We>0&&Q(We/ee),ee=We;return}if(!W)return;if(Math.hypot(se.clientX-W.startX,se.clientY-W.startY)>5&&(ie=!0),ie){let Te=se.clientX-W.x,_e=se.clientY-W.y;X(Te*.015,_e*.015),W.x=se.clientX,W.y=se.clientY}};let D=se=>{fe.delete(se.pointerId),fe.size<2&&(ee=0),fe.size===0&&(W=null)};Ae.onpointerup=D,Ae.onpointercancel=D,Ae.onwheel=se=>{se.preventDefault(),Q(se.deltaY<0?1.12:.89)},Ae.onkeydown=se=>{se.key==="ArrowLeft"?(se.preventDefault(),X(-.18,0)):se.key==="ArrowRight"?(se.preventDefault(),X(.18,0)):se.key==="ArrowUp"?(se.preventDefault(),X(0,-.18)):se.key==="ArrowDown"?(se.preventDefault(),X(0,.18)):se.key==="+"||se.key==="="?(se.preventDefault(),Q(1.15)):se.key==="-"?(se.preventDefault(),Q(.87)):se.key==="0"&&(se.preventDefault(),he())},I.hidden=!1,t.querySelector("#zoomIn").onclick=()=>Q(1.18),t.querySelector("#zoomOut").onclick=()=>Q(.84),t.querySelector("#resetView").onclick=()=>he()}function Fe(){let pe=t.querySelector("#modelBar"),Ae=t.querySelector("#build3d"),X=t.querySelector("#cancel3d"),Q=t.querySelector("#download3d"),he=null,Le=!1,fe=()=>t.open&&pe.isConnected;function W(se){v.textContent=se,Ae.disabled=!1,Ae.textContent=he?Le?"\u67E5\u770B\u7167\u7247":"\u67E5\u770B 3D":"\u751F\u6210 3D",X.hidden=!0,Q.hidden=!he}async function ee(){if(fe())try{let se=await Lm(he);if(!fe())return;Re(se),Le=!0,W("\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u80CC\u9762\u7531 AI \u63A8\u6D4B")}catch{W("\u5F53\u524D\u8BBE\u5907\u65E0\u6CD5\u9884\u89C8\uFF0C\u53EF\u4E0B\u8F7D\u6A21\u578B")}}async function D(se){Ae.disabled=!0,Ae.textContent="\u751F\u6210\u4E2D\u2026",X.hidden=!1,v.textContent=se.stageText||"\u6B63\u5728\u672C\u673A\u5EFA\u6A21\uFF0C\u53EF\u5173\u95ED\u5361\u7247\uFF0C\u4FDD\u6301\u9875\u9762\u6253\u5F00",se.onStage=Se=>{fe()&&(v.textContent=Se)};try{he=await se.job,await ee(),fe()||o("3D \u6A21\u578B\u5DF2\u4FDD\u5B58\uFF0C\u91CD\u65B0\u6253\u5F00\u5361\u7247\u5373\u53EF\u67E5\u770B")}catch(Se){let Te=Se instanceof TypeError||Se.message==="\u542F\u52A8\u670D\u52A1"?"\u8BF7\u53CC\u51FB\u9879\u76EE\u4E2D\u7684\u300C\u542F\u52A8mythings.cmd\u300D\u540E\u91CD\u8BD5":Se.message;fe()?W(Te):o(Te)}}X.onclick=async()=>{!ji||ji.id!==n.id||(X.disabled=!0,v.textContent="\u6B63\u5728\u53D6\u6D88\u5EFA\u6A21\u2026",ji.controller?.abort(),await ef().catch(()=>{}),X.disabled=!1)},Ae.onclick=()=>{if(Le){t.querySelector(".art").outerHTML=Tl(n,{preferFull:!0,dueThreshold:i.dueThreshold}),I.hidden=!0,Le=!1,W("\u7167\u7247\u5361 \xB7 \u70B9\u51FB\u7167\u7247\u7FFB\u9762");return}if(he)return ee();if(ji){W("\u8BF7\u7B49\u5F85\u4E0A\u4E00\u4EF6\u7269\u54C1\u751F\u6210\u5B8C\u6210");return}let se=new AbortController,Se={id:n.id,controller:se,stageText:"",onStage:null};Se.job=nf(n,{signal:se.signal,onProgress:(Te,_e)=>{let We=Qd(Te,_e);Se.stageText=We,Se.onStage?.(We)}}).finally(()=>{ji===Se&&(ji=null)}),ji=Se,D(Se)},Q.onclick=()=>{let se=document.createElement("a");se.href=URL.createObjectURL(new Blob([he],{type:"model/gltf-binary"})),se.download=ir(n.name,`item-${n.id}`)+".glb",se.click(),setTimeout(()=>URL.revokeObjectURL(se.href),3e4)},ji?.id===n.id?D(ji):Wd(n.id).then(se=>{fe()&&(se?(he=se,ee()):W(n.hasCut?"\u4F7F\u7528\u62A0\u56FE\u5728\u672C\u673A\u5EFA\u6A21 \xB7 \u80CC\u9762\u7531 AI \u63A8\u6D4B":"\u5EFA\u8BAE\u4F7F\u7528\u80CC\u666F\u5E72\u51C0\u7684\u5355\u4EF6\u7269\u54C1\u7167\u7247"))}).catch(()=>W("\u65E0\u6CD5\u8BFB\u53D6\u6A21\u578B\u7F13\u5B58"))}if(n.hasPhoto)Fe();else try{Re(Kh(n.k))}catch{v.textContent="\u9759\u6001\u9884\u89C8 \xB7 \u8F7B\u70B9\u7FFB\u9762"}}function Ub(n,e=[]){let t=new Map(e.map(a=>[a.id,a])),i=[],s=n.spaceId?t.get(n.spaceId):null;if(!s&&n.loc){let a=n.loc.replace(/\s*·\s*/g," \xB7 ").trim();s=e.find(l=>vt(e,l.id)===a)||null}if(s){let a=s,l=new Set;for(;a&&!l.has(a.id);)l.add(a.id),i.unshift({id:a.id,name:a.name,icon:a.icon||"\u{1F4E6}"}),a=a.parentId?t.get(a.parentId):null}else if(n.loc)for(let a of String(n.loc).split(/[·/\\>-]+/).map(l=>l.trim()).filter(Boolean))i.push({id:"",name:a,icon:"\u{1F4CD}"});let r=null,o=null;for(let a=i.length-1;a>=0;a--){let l=t.get(i[a].id);if(!l||!l.hasPhoto)continue;r=l;let c=l.pins||[];o=c.find(u=>Number(u.itemId)===Number(n.id))||(a+1<i.length?c.find(u=>u.childSpaceId===i[a+1].id):null)||null;break}return{steps:[{id:"",name:"\u6211\u7684\u5BB6",icon:"\u{1F3E0}"},...i],photoSpace:r,highlightPin:o}}function km(n,e){let{modal:t,getState:i,openModal:s,onCommitMutate:r,onOpenDetail:o,toast:a}=e,c=i().spaces||[],u=Ub(n,c),h=ai(n.status||"normal");s("\u{1F9ED} \u7269\u54C1\u5BFB\u627E\u6A21\u5F0F",`<div class="finderPanel">
      <div class="finderHeader">
        <img src="${Si(n)}" alt="">
        <div>
          <h3>${V(n.name)}</h3>
          <small>${h.badge} ${h.label}${n.status==="lent"&&n.lentTo?` \xB7 \u501F\u7ED9 ${V(n.lentTo)}`:""}</small>
        </div>
      </div>

      <div class="finderSteps">
        <h4>\u{1F4CD} \u6700\u540E\u5B58\u653E\u8DEF\u5F84</h4>
        ${u.steps.map((y,m)=>`<div class="finderStep ${m===u.steps.length-1?"target":""}">
                <span>${V(y.icon)}</span><b>${V(y.name)}</b>
              </div>${m<u.steps.length-1?'<div class="finderArrow">\u2193</div>':""}`).join("")}
      </div>

      ${u.photoSpace?`<div class="finderPhotoBox">
              <h4>\u{1F4F7} ${V(u.photoSpace.name)} \u5B9E\u666F\u4F4D\u7F6E</h4>
              <div class="spaceStage">
                <img id="finderSpaceImg" alt="${V(u.photoSpace.name)} \u5B9E\u666F\u56FE">
                ${u.highlightPin?`<div class="pinMarker finderPulse" style="left:${u.highlightPin.x*100}%;top:${u.highlightPin.y*100}%">
                        <span class="pinDot"><span class="pinPulse"></span><span>${V(u.highlightPin.label||n.name)}</span></span>
                      </div>`:""}
              </div>
            </div>`:'<p class="scanHelp">\u63D0\u793A\uFF1A\u5728\u300C\u7A7A\u95F4\u300D\u9875\u4E3A\u623F\u95F4\u6216\u67DC\u5B50\u4E0A\u4F20\u5B9E\u666F\u7167\u7247\u5E76\u6807\u6CE8\u4F4D\u7F6E\u540E\uFF0C\u6B64\u5904\u5C06\u76F4\u63A5\u9AD8\u4EAE\u5B9E\u666F\u4F4D\u7F6E\u3002</p>'}

      <div id="finderMoveBox" class="settingGroup" hidden style="margin-top:12px">
        <label>\u9009\u62E9\u65B0\u7A7A\u95F4\uFF08\u9009\u586B\uFF09
          <select id="finderNewSpace">
            <option value="">\u4E0D\u7ED1\u5B9A\u7A7A\u95F4\u6811</option>
            ${c.map(y=>`<option value="${V(y.id)}" ${y.id===n.spaceId?"selected":""}>${V(y.icon)} ${V(vt(c,y.id))}</option>`).join("")}
          </select>
        </label>
        <label>\u65B0\u5B58\u653E\u4F4D\u7F6E<input id="finderNewLoc" maxlength="100" value="${V(n.loc)}"></label>
        <button type="button" class="primary wide" id="finderSaveMove">\u4FDD\u5B58\u65B0\u4F4D\u7F6E\u5E76\u8BB0\u5F55\u5386\u53F2</button>
      </div>

      <div class="row wrapRow" style="margin-top:14px">
        <button type="button" class="primary" id="finderFoundBtn" style="flex:1">\u627E\u5230\u4E86 \u2713</button>
        <button type="button" class="soft" id="finderMoveBtn">\u5DF2\u79FB\u52A8\u4F4D\u7F6E</button>
        <button type="button" class="soft" id="finderOpenCard">\u6253\u5F00\u95EA\u5361</button>
      </div>
    </div>`),u.photoSpace&&li("space-photo",u.photoSpace.id).then(y=>{let m=t.querySelector("#finderSpaceImg");m&&y&&(m.src=y)}),t.querySelector("#finderFoundBtn").onclick=async()=>{lr("medium"),n.status==="lost"||n.status==="lent"?await r(y=>({...y,items:y.items.map(m=>m.id===n.id?{...m,status:"normal",lentTo:"",returnBy:"",updatedAt:new Date().toISOString()}:m)}),`\u2713 \u592A\u597D\u4E86\uFF01\u300C${n.name}\u300D\u5DF2\u6062\u590D\u4E3A\u6B63\u5E38\u72B6\u6001`):(t.close(),a(`\u2713 \u5DF2\u627E\u5230\u300C${n.name}\u300D\uFF08${n.loc}\uFF09`))};let d=t.querySelector("#finderMoveBox"),f=t.querySelector("#finderNewSpace"),g=t.querySelector("#finderNewLoc");f.onchange=()=>{if(f.value){let y=vt(c,f.value);y&&(g.value=y)}},t.querySelector("#finderMoveBtn").onclick=()=>{d.hidden=!d.hidden,d.hidden||g.focus()},t.querySelector("#finderSaveMove").onclick=async()=>{let y=g.value.trim();if(!y)return;let m=f.value||"",p=new Date().toISOString();await r(_=>({..._,items:_.items.map(w=>{if(w.id!==n.id)return w;let b=w.loc!==y?[...w.locHistory||[],{from:w.loc,to:y,at:p}].slice(-30):w.locHistory||[];return{...w,loc:y,spaceId:m,locHistory:b,updatedAt:p}})}),`\u5DF2\u66F4\u65B0\u300C${n.name}\u300D\u7684\u4F4D\u7F6E\u81F3 ${y}`)},t.querySelector("#finderOpenCard").onclick=()=>o(n)}function Al(n){let e=[],t=[],i=[];for(let s of n.items||[]){if(s.status==="archived")continue;let r=Number(s.qty??1),o=Number(s.minQty||0);r<=0||s.status==="used"?e.push(s):o>0&&r<=o?t.push(s):o>0&&i.push(s)}return{outOfStock:e,lowStock:t,healthy:i,needCount:e.length+t.length}}function Bb(n){let e=["\u{1F6D2} mythings \u8865\u8D27\u8D2D\u7269\u6E05\u5355"];if(n.outOfStock.length){e.push(`
\u3010\u5DF2\u7528\u5B8C \xB7 \u9700\u8D2D\u4E70\u3011`);for(let t of n.outOfStock){let i=Math.max(1,Number(t.minQty||1));e.push(`- [ ] ${t.name}\uFF08\u5EFA\u8BAE\u8865\u8DB3 ${i}${t.unit||"\u4EF6"} \xB7 \u539F\u4F4D\u4E8E ${t.loc}\uFF09`)}}if(n.lowStock.length){e.push(`
\u3010\u5E93\u5B58\u504F\u4F4E \xB7 \u5EFA\u8BAE\u8865\u8D27\u3011`);for(let t of n.lowStock)e.push(`- [ ] ${t.name}\uFF08\u5F53\u524D\u4EC5\u5269 ${t.qty}${t.unit||"\u4EF6"}\uFF0C\u8B66\u6212\u7EBF ${t.minQty}${t.unit||"\u4EF6"}\uFF09`)}return e.length===1&&e.push("\u5F53\u524D\u6240\u6709\u5DF2\u76D1\u63A7\u6D88\u8017\u54C1\u5E93\u5B58\u5145\u8DB3\uFF01"),e.join(`
`)}function zm(n){let{modal:e,getState:t,openModal:i,onAdjustQty:s,onRestockItem:r,onOpenItem:o,toast:a}=n,l=()=>{let c=t(),u=Al(c),h=(d,f,g)=>`
      <div class="entry compact restockRow ${g}">
        <button type="button" data-restock-show="${d.id}">
          <img src="${Si(d)}" alt="">
          <span>${V(d.name)}<small>${V(d.loc)} \xB7 ${f}</small></span>
        </button>
        <div class="qtyStepper">
          <button type="button" class="soft slim" data-qty-step="${d.id}" data-delta="-1" aria-label="\u51CF\u5C11 1">\uFF0D</button>
          <b>${d.qty}${V(d.unit||"")}</b>
          <button type="button" class="soft slim" data-qty-step="${d.id}" data-delta="1" aria-label="\u589E\u52A0 1">\uFF0B</button>
          ${g!=="ok"?`<button type="button" class="primary slim" data-refill="${d.id}">\u8865\u8DB3</button>`:""}
        </div>
      </div>`;i("\u{1F6D2} \u7269\u54C1\u6D88\u8017\u4E0E\u8865\u8D27\u6E05\u5355",`<div class="settings">
        <div class="row between wrapRow" style="margin:0">
          <span class="scanHelp" style="margin:0">\u5DF2\u7528\u5B8C <b>${u.outOfStock.length}</b> \xB7 \u5EFA\u8BAE\u8865\u8D27 <b>${u.lowStock.length}</b> \xB7 \u6B63\u5E38\u76D1\u63A7 ${u.healthy.length}</span>
          <button type="button" class="primary slim" id="copyShoppingList">\u{1F4CB} \u590D\u5236\u8D2D\u7269\u6E05\u5355</button>
        </div>

        ${u.outOfStock.length?`<div class="reminderGroup expired"><h3>\u{1F534} \u5DF2\u7528\u5B8C\uFF08${u.outOfStock.length}\uFF09</h3>${u.outOfStock.map(d=>h(d,"\u5DF2\u7528\u5B8C","out")).join("")}</div>`:""}
        ${u.lowStock.length?`<div class="reminderGroup urgent"><h3>\u{1F7E0} \u5EFA\u8BAE\u8865\u8D27\uFF08${u.lowStock.length}\uFF09</h3>${u.lowStock.map(d=>h(d,`\u4F4E\u4E8E\u8B66\u6212\u7EBF ${d.minQty}${d.unit||""}`,"low")).join("")}</div>`:""}
        ${u.healthy.length?`<div class="reminderGroup"><h3>\u{1F7E2} \u5E93\u5B58\u6B63\u5E38\uFF08${u.healthy.length}\uFF09</h3>${u.healthy.map(d=>h(d,`\u8B66\u6212\u7EBF ${d.minQty}${d.unit||""}`,"ok")).join("")}</div>`:""}
        ${!u.outOfStock.length&&!u.lowStock.length&&!u.healthy.length?'<p class="hint">\u5728\u7F16\u8F91\u7269\u54C1\u7684\u300C\u66F4\u591A\u4FE1\u606F\u300D\u4E2D\u8BBE\u7F6E\u300C\u6700\u4F4E\u8865\u8D27\u5E93\u5B58\u300D\uFF08\u5982\u62BD\u7EB8\u8BBE\u4E3A 2\uFF09\uFF0C\u5373\u53EF\u81EA\u52A8\u8DDF\u8E2A\u6D88\u8017\u5E76\u751F\u6210\u8D2D\u7269\u6E05\u5355\u3002</p>':""}
      </div>`),e.querySelector("#copyShoppingList").onclick=async()=>{let d=Bb(u);try{await navigator.clipboard.writeText(d),a("\u8D2D\u7269\u6E05\u5355\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F")}catch{a("\u8D2D\u7269\u6E05\u5355\u5DF2\u751F\u6210\uFF08\u6D4F\u89C8\u5668\u526A\u8D34\u677F\u53D7\u9650\uFF09")}},e.querySelectorAll("[data-restock-show]").forEach(d=>{d.onclick=()=>o(Number(d.dataset.restockShow))}),e.querySelectorAll("[data-qty-step]").forEach(d=>{d.onclick=async()=>{await s(Number(d.dataset.qtyStep),Number(d.dataset.delta)),l()}}),e.querySelectorAll("[data-refill]").forEach(d=>{d.onclick=async()=>{await r(Number(d.dataset.refill)),l()}})};l()}var Hm=[{key:"private",label:"\u{1F512} \u4EC5\u81EA\u5DF1\u53EF\u89C1"},{key:"family",label:"\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5BB6\u5EAD\u5171\u4EAB"},{key:"member",label:"\u{1F464} \u6307\u5B9A\u6210\u5458\u53EF\u89C1"}];function Qh(n,{targetMember:e=""}={}){let t=n.items||[],i=n.notes||[],s=t.filter(c=>c.shared!==!1),r=t.length-s.length,o=new Set(s.map(c=>c.id)),a=i.filter(c=>{let u=c.visibility||"private";return!(u==="private"||u==="member"&&e&&c.visibleTo&&c.visibleTo!==e||c.link&&!o.has(c.link))}),l=i.length-a.length;return{sharedItems:s,sharedNotes:a,excludedPrivateItems:r,excludedPrivateNotes:l}}async function Vm(n,{sharedBy:e="",targetMember:t=""}={}){let i=n.family?.name||"\u6211\u7684\u5BB6",s=e||n.family?.activeMember||"\u6211",{sharedItems:r,sharedNotes:o}=Qh(n,{targetMember:t}),a={};for(let l of r){let c={};if(l.hasPhoto){let u=await At(we("photo",l.id));u instanceof Blob&&(c.photo=await ns(u))}if(l.hasCut){let u=await At(we("cut",l.id));u instanceof Blob&&(c.cut=await ns(u))}Object.keys(c).length&&(a[String(l.id)]=c)}return{format:"mythings-family-share",version:1,exportedAt:new Date().toISOString(),familyName:i,sharedBy:s,targetMember:t||"",members:n.family?.members||["\u6211","\u5BB6\u4EBA"],spaces:n.spaces||[],categories:n.categories||[],items:r,notes:o,media:a}}function Gm(n){if(!n||typeof n!="object"||n.format!=="mythings-family-share")throw Error("\u4E0D\u662F\u6709\u6548\u7684 mythings \u5BB6\u5EAD\u5171\u4EAB\u5305");if(n.version!==1)throw Error(`\u4E0D\u652F\u6301\u7684\u5BB6\u5EAD\u5171\u4EAB\u5305\u7248\u672C\uFF1A${n.version}`);if(!Array.isArray(n.items))throw Error("\u5BB6\u5EAD\u5171\u4EAB\u5305\u7F3A\u5C11\u7269\u54C1\u5217\u8868");for(let[e,t]of n.items.entries())if(!t||typeof t!="object"||!t.name||typeof t.loc!="string")throw Error(`\u5BB6\u5EAD\u5171\u4EAB\u5305\u7B2C ${e+1} \u4EF6\u7269\u54C1\u6570\u636E\u4E0D\u5B8C\u6574`);return n}function Fb(n,e){let t=Gm(e),i=Math.max(Number(n.next)||1,...(n.items||[]).map(y=>Number(y.id)||0),0)+1,s=[...n.items||[]],r=new Map(s.map((y,m)=>[y.uid||`legacy-${y.id}`,m])),o=new Map,a=[],l=0,c=0;for(let y of t.items){let m=y.uid||`family-${t.sharedBy}-${y.id}`,p=r.get(m),_=y.owner||t.sharedBy||"\u5BB6\u4EBA";if(p!==void 0){let w=s[p];if(w.shared===!1)continue;let b=Date.parse(y.updatedAt||"")||0,x=Date.parse(w.updatedAt||"")||0;o.set(y.id,w.id),b>=x&&(s[p]={...y,id:w.id,uid:m,owner:_,shared:!0,demo:!1},a.push({remoteId:y.id,targetId:w.id}),c++)}else{let w=i++;s.unshift({...y,id:w,uid:m,owner:_,shared:!0,demo:!1}),r.clear(),s.forEach((b,x)=>r.set(b.uid||`legacy-${b.id}`,x)),o.set(y.id,w),a.push({remoteId:y.id,targetId:w}),l++}}let u=new Map((n.spaces||[]).map(y=>[y.id,y]));for(let y of t.spaces||[])y?.id&&!u.has(y.id)&&u.set(y.id,y);let h=new Set((n.notes||[]).map(y=>y.uid||`note-${y.id}`)),d=[...n.notes||[]],f=Date.now();for(let y of t.notes||[]){let m=y.uid||`fnote-${y.id}`;h.has(m)||(h.add(m),d.unshift({...y,id:f++,uid:m,visibility:y.visibility==="member"?"member":"family",link:y.link&&o.has(y.link)?o.get(y.link):0}))}let g=[...new Set([...n.family?.members||["\u6211","\u5BB6\u4EBA"],...t.members||[],t.sharedBy].filter(Boolean))];return{state:{...n,version:3,next:i,categories:[...new Set([...n.categories||[],...t.categories||[]])],spaces:[...u.values()],family:{name:n.family?.name||t.familyName||"\u6211\u7684\u5BB6",activeMember:n.family?.activeMember||"\u6211",members:g},items:s,notes:d},mediaJobs:a,stats:{added:l,updated:c,sharedBy:t.sharedBy||"\u5BB6\u4EBA"}}}async function $m(n,e){let t=JSON.parse(e),i=Gm(t),{state:s,mediaJobs:r,stats:o}=Fb(n,i),a=[];for(let{remoteId:d,targetId:f}of r){let g=i.media?.[String(d)];if(g){if(g.photo){let y=Bt(g.photo);if(y){a.push([we("photo",f),y]);let m=await pn(y).catch(()=>null);m&&a.push([we("thumb",f),m])}}if(g.cut){let y=Bt(g.cut);y&&a.push([we("cut",f),y])}}}let l=Ft({...s,rev:(n.rev||1)+1}),u=(await It()).transaction("data","readwrite"),h=u.objectStore("data");for(let[d,f]of a)h.put(f,d);return h.put(l,1),await new Promise((d,f)=>{u.oncomplete=d,u.onabort=()=>f(u.error||Error("\u5BFC\u5165\u5BB6\u5EAD\u5171\u4EAB\u5305\u5931\u8D25")),u.onerror=()=>f(u.error||Error("\u5BFC\u5165\u5BB6\u5EAD\u5171\u4EAB\u5305\u5931\u8D25"))}),await Bn(l.items,l.spaces),$n(l.rev),{state:l,stats:o}}function Wm(){return`mythings-family-${ht()}.json`}var qm="mythings-notified-v1";function xs(){return cr()?!!window.Capacitor?.Plugins?.LocalNotifications:typeof Notification<"u"&&location.protocol!=="file:"}function ed(){return cr()?"native":xs()?Notification.permission:"unsupported"}async function td(){return cr()?(await window.Capacitor?.Plugins?.LocalNotifications?.requestPermissions?.())?.display==="granted"?"granted":"denied":xs()?Notification.permission==="granted"?"granted":Notification.requestPermission():"unsupported"}async function to(n){if(cr())return gf(n);let e=nd(n);return{mode:ar(),dispatched:e}}function Ob(){try{let n=JSON.parse(localStorage.getItem(qm)||"{}");return n.day!==ht()?new Set:new Set(Array.isArray(n.ids)?n.ids:[])}catch{return new Set}}function kb(n){try{localStorage.setItem(qm,JSON.stringify({day:ht(),ids:[...n]}))}catch{}}function El(){return!xs()||Notification.permission!=="granted"?!1:(new Notification("mythings \u63D0\u9192\u6D4B\u8BD5",{body:"\u684C\u9762\u63D0\u9192\u5DF2\u5F00\u542F\uFF01\u9875\u9762\u8FD0\u884C\u65F6\u5C06\u81EA\u52A8\u63A8\u9001\u7269\u54C1\u5230\u671F\u4E0E\u5907\u5FD8\u63D0\u9192\u3002"}),!0)}function nd(n){if(!n?.notificationsEnabled||!xs()||Notification.permission!=="granted")return 0;let e=Ob(),t=new Date,i=0;for(let s of n.items||[]){let r=s.status||"normal";if(r==="used"||r==="archived")continue;let o=wt(s,n.dueThreshold||30);if(!o.date)continue;let a=Vt(o.date);if(a>o.threshold)continue;let l=`item:${s.id}:${o.date}`;if(e.has(l))continue;e.add(l);let c=s.cat==="\u836F\u54C1"?"\u{1F48A}":s.cat==="\u7F8E\u5986"?"\u{1F9F4}":"\u23F3",u=a<0?`${c} \u7269\u54C1\u5DF2\u8FC7\u671F`:`${c} \u7269\u54C1\u5373\u5C06\u8FC7\u671F`,h=o.source==="pao"?"\u5F00\u5C01\u4F7F\u7528\u671F":"\u6709\u6548\u671F";new Notification(u,{body:`${s.name}\uFF08${h}\uFF09${Zt(o.date)}
\u5B58\u653E\u4F4D\u7F6E\uFF1A${s.loc}`}),i++}for(let s of n.notes||[]){if(s.done||!s.when)continue;let r=Date.parse(s.when);if(!Number.isFinite(r)||r>t.getTime())continue;let o=`note:${s.id}:${s.when}`;if(e.has(o))continue;e.add(o);let a=(n.items||[]).find(l=>l.id===s.link);new Notification("\u{1F4DD} mythings \u5907\u5FD8\u63D0\u9192",{body:a?`${s.text}
\u5173\u8054\u7269\u54C1\uFF1A${a.name}\uFF08${a.loc}\uFF09`:s.text}),i++}return i>0&&kb(e),i}function zb(n){let{modal:e,getState:t,openModal:i,toast:s}=n,r=t(),o=r.family?.members||["\u6211","\u5BB6\u4EBA"],a=l=>{let c=Qh(r,{targetMember:l});i("\u786E\u8BA4\u5BFC\u51FA\u5BB6\u5EAD\u5171\u4EAB\u5305",`<div class="settings">
        <section class="settingGroup">
          <h3>\u9690\u79C1\u4FDD\u62A4\u6838\u5BF9</h3>
          <label>\u63A5\u6536\u6210\u5458\u7B5B\u9009\uFF08\u9009\u586B\uFF09
            <select id="shareTargetMember">
              <option value="">\u5168\u90E8\u5BB6\u5EAD\u6210\u5458</option>
              ${o.map(u=>`<option value="${V(u)}" ${l===u?"selected":""}>\u53D1\u9001\u7ED9\uFF1A${V(u)}</option>`).join("")}
            </select>
          </label>
          <div class="field"><span>\u5C06\u5171\u4EAB\u7684\u7269\u54C1</span><b>${c.sharedItems.length} \u4EF6\uFF08\u5DF2\u81EA\u52A8\u6392\u9664 ${c.excludedPrivateItems} \u4EF6\u79C1\u5BC6\u7269\u54C1\uFF09</b></div>
          <div class="field"><span>\u5C06\u5171\u4EAB\u7684\u5907\u5FD8</span><b>${c.sharedNotes.length} \u6761\uFF08\u5DF2\u81EA\u52A8\u6392\u9664 ${c.excludedPrivateNotes} \u6761\u79C1\u4EBA\u5907\u5FD8\uFF09</b></div>
          ${c.sharedItems.length?`<p class="scanHelp" style="margin-top:8px">\u5171\u4EAB\u7269\u54C1\u9884\u89C8\uFF1A${V(c.sharedItems.slice(0,6).map(u=>u.name).join("\u3001"))}${c.sharedItems.length>6?" \u7B49":""}</p>`:""}
          ${c.sharedNotes.length?`<p class="scanHelp">\u5171\u4EAB\u5907\u5FD8\u9884\u89C8\uFF1A${V(c.sharedNotes.slice(0,5).map(u=>u.text).join("\u3001"))}${c.sharedNotes.length>5?" \u7B49":""}</p>`:'<p class="scanHelp">\u672C\u6B21\u4E0D\u5305\u542B\u4EFB\u4F55\u79C1\u4EBA\u5907\u5FD8\uFF08\u4EC5\u6807\u6CE8\u4E3A\u300C\u5BB6\u5EAD\u5171\u4EAB\u300D\u6216\u300C\u6307\u5B9A\u6210\u5458\u53EF\u89C1\u300D\u7684\u5907\u5FD8\u624D\u4F1A\u88AB\u5BFC\u51FA\uFF09\u3002</p>'}
        </section>
        <div class="row wrapRow">
          <button type="button" class="soft" id="backToSettings">\u8FD4\u56DE</button>
          <button type="button" class="primary" id="confirmFamilyExport">\u786E\u8BA4\u5BFC\u51FA\u5BB6\u5EAD\u5171\u4EAB\u5305</button>
        </div>
      </div>`),e.querySelector("#shareTargetMember").onchange=u=>a(u.target.value),e.querySelector("#backToSettings").onclick=()=>ua(n),e.querySelector("#confirmFamilyExport").onclick=async()=>{let u=e.querySelector("#confirmFamilyExport");u.disabled=!0,u.textContent="\u6253\u5305\u4E2D\u2026";try{let h=await Vm(t(),{targetMember:l});Ts(new Blob([JSON.stringify(h)],{type:"application/json"}),Wm()),s(`\u5DF2\u5BFC\u51FA\u5BB6\u5EAD\u5171\u4EAB\u5305\uFF08${h.items.length} \u4EF6\u7269\u54C1\u3001${h.notes.length} \u6761\u5171\u4EAB\u5907\u5FD8\uFF09`),ua(n)}catch(h){s("\u5BFC\u51FA\u5931\u8D25\uFF1A"+h.message),u.disabled=!1,u.textContent="\u786E\u8BA4\u5BFC\u51FA\u5BB6\u5EAD\u5171\u4EAB\u5305"}}};a("")}function Hb(n,e,t){let{modal:i,getState:s,openModal:r,toast:o,onStateReplaced:a}=t,l=n.summary,c=n.exportedAt?new Date(n.exportedAt).toLocaleString("zh-CN"):"\u672A\u77E5\u65F6\u95F4";r(e==="replace"?"\u786E\u8BA4\u8986\u76D6\u6062\u590D":"\u786E\u8BA4\u5408\u5E76\u5BFC\u5165",`<div class="settings">
      <div class="settingGroup">
        <h3>\u5907\u4EFD\u6587\u4EF6\u6821\u9A8C\u901A\u8FC7 \u2713</h3>
        <div class="field"><span>\u5907\u4EFD\u7248\u672C</span><b>v${n.version}</b></div>
        <div class="field"><span>\u5BFC\u51FA\u65F6\u95F4</span><b>${V(c)}</b></div>
        <div class="field"><span>\u7269\u54C1 / \u5907\u5FD8 / \u7A7A\u95F4</span><b>${l.itemCount} \u4EF6 \xB7 ${l.noteCount} \u6761 \xB7 ${l.spaceCount} \u4E2A</b></div>
        <div class="field"><span>\u56FE\u7247 / 3D \u6A21\u578B</span><b>${l.imageCount} \u4EFD \xB7 ${l.meshCount} \u4E2A</b></div>
        ${l.sampleNames.length?`<p class="scanHelp" style="margin-top:10px">\u793A\u4F8B\u7269\u54C1\uFF1A${V(l.sampleNames.join("\u3001"))}${l.itemCount>5?" \u7B49":""}</p>`:""}
      </div>
      <p class="scanHelp">${e==="replace"?"\u26A0\uFE0F \u8986\u76D6\u6062\u590D\u5C06\u66FF\u6362\u5F53\u524D\u6570\u636E\u3002\u7CFB\u7EDF\u4F1A\u5148\u81EA\u52A8\u4FDD\u5B58\u4E00\u4EFD\u56DE\u6EDA\u5FEB\u7167\uFF0C\u5982\u53D1\u73B0\u8BEF\u64CD\u4F5C\u53EF\u5728\u300C\u6570\u636E\u4E0E\u8BBE\u7F6E\u300D\u4E2D\u4E00\u952E\u56DE\u6EDA\u3002":"\u5408\u5E76\u5BFC\u5165\u4F1A\u628A\u5907\u4EFD\u4E2D\u7684\u7269\u54C1\u3001\u7A7A\u95F4\u4E0E\u5907\u5FD8\u8FFD\u52A0\u5230\u5F53\u524D\u6536\u85CF\u4E2D\uFF0C\u4E0D\u4F1A\u5220\u9664\u73B0\u6709\u5185\u5BB9\u3002"}</p>
      <div class="row wrapRow">
        <button type="button" class="soft" id="cancelImport">\u53D6\u6D88</button>
        <button type="button" class="${e==="replace"?"primary dangerBg":"primary"}" id="confirmImport">${e==="replace"?"\u786E\u8BA4\u8986\u76D6\u6062\u590D":"\u786E\u8BA4\u5408\u5E76\u5BFC\u5165"}</button>
      </div>
    </div>`),i.querySelector("#cancelImport").onclick=()=>ua(t),i.querySelector("#confirmImport").onclick=async()=>{let u=i.querySelector("#confirmImport");u.disabled=!0,u.textContent="\u5BFC\u5165\u4E2D\u2026";try{let h=await lf(s(),n,e);a(h.state,`\u5DF2${e==="replace"?"\u6062\u590D":"\u5BFC\u5165"} ${h.importedItems} \u4EF6\u7269\u54C1\u548C ${h.importedNotes} \u6761\u5907\u5FD8`)}catch(h){o("\u5BFC\u5165\u5931\u8D25\uFF1A"+h.message),u.disabled=!1,u.textContent=e==="replace"?"\u786E\u8BA4\u8986\u76D6\u6062\u590D":"\u786E\u8BA4\u5408\u5E76\u5BFC\u5165"}}}function ua(n){let{modal:e,getState:t,openModal:i,toast:s,onStateReplaced:r,onMutate:o}=n,a=t(),l=location.protocol==="file:",c=a.album||{title:"\u6211\u7684\u6536\u85CF",subtitle:"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361",cover:"aurora"},u={...is,...a.aiConfig||{}},h={...Pa,...a.syncConfig||{}},d=a.family||{name:"\u6211\u7684\u5BB6",activeMember:"\u6211",members:["\u6211","\u5BB6\u4EBA"]},f=a.items.filter(E=>E.shared!==!1).length,g=a.items.length-f;i("\u6570\u636E\u4E0E\u8BBE\u7F6E",`<div class="settings">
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
              ${Ta.map(E=>`<option value="${E.key}" ${c.cover===E.key?"selected":""}>${E.label}</option>`).join("")}
            </select>
          </label>
        </div>
        <div class="row wrapRow">
          <label>\u6536\u85CF\u518C\u6807\u9898<input id="albumTitleInput" maxlength="24" value="${V(c.title)}"></label>
          <label>\u526F\u6807\u9898<input id="albumSubInput" maxlength="50" value="${V(c.subtitle)}"></label>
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
          <input type="checkbox" id="toggleNotify" ${a.notificationsEnabled?"checked":""} ${xs()?"":"disabled"}>
          \u5F00\u542F\u6D4F\u89C8\u5668\u684C\u9762\u63D0\u9192\u901A\u77E5\uFF08\u5E94\u7528\u6253\u5F00\u671F\u95F4\u81EA\u52A8\u63A8\u9001\u4E34\u671F\u4E0E\u5230\u671F\u5907\u5FD8\uFF09
        </label>
        <p class="scanHelp" id="notifyStatus">${xs()?ed()==="denied"?"\u6D4F\u89C8\u5668\u5DF2\u62D2\u7EDD\u901A\u77E5\u6743\u9650\uFF0C\u8BF7\u5728\u5730\u5740\u680F\u5DE6\u4FA7\u7AD9\u70B9\u8BBE\u7F6E\u4E2D\u624B\u52A8\u5141\u8BB8\u3002":a.notificationsEnabled&&ed()==="granted"?"\u684C\u9762\u63D0\u9192\u5DF2\u5F00\u542F \u2713\uFF08\u5173\u95ED\u6D4F\u89C8\u5668\u540E\u6682\u4E0D\u63A8\u9001\uFF0C\u79FB\u52A8\u7AEF\u79BB\u7EBF\u63A8\u9001\u5C06\u5728\u72EC\u7ACB App \u7248\u63D0\u4F9B\uFF09":"\u5F00\u542F\u540E\u53EF\u5728\u9875\u9762\u8FD0\u884C\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5\u3002":"\u5F53\u524D\u4EE5 file:// \u6253\u5F00\uFF0C\u6D4F\u89C8\u5668\u9650\u5236\u901A\u77E5 API\uFF1B\u901A\u8FC7\u300C\u542F\u52A8mythings.cmd\u300D\u6253\u5F00 127.0.0.1 \u540E\u5373\u53EF\u5F00\u542F\u3002"}</p>
        ${xs()?'<div class="row wrapRow"><button type="button" class="soft slim" id="testNotify">\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5</button></div>':""}
        <details id="schedulePreview" style="margin-top:8px">
          <summary style="cursor:pointer;font-size:13px;color:var(--muted)">\u67E5\u770B\u5373\u5C06\u89E6\u53D1\u7684\u63D0\u9192\u8BA1\u5212\u961F\u5217</summary>
          <div id="scheduleList" class="scanHelp" style="margin-top:6px"></div>
        </details>
      </section>

      <section class="settingGroup">
        <h3>\u{1F4F1} \u79FB\u52A8\u7AEF\u5B89\u88C5\u4E0E\u72EC\u7ACB App\uFF08PWA / Capacitor\uFF09</h3>
        <p class="scanHelp">\u5F53\u524D\u8FD0\u884C\u73AF\u5883\uFF1A<b>${V(ar().toUpperCase())}</b>\u3002\u5728\u624B\u673A\u6D4F\u89C8\u5668\u4E2D\u53EF\u5C06 mythings \u5B89\u88C5\u5230\u4E3B\u5C4F\u5E55\u79BB\u7EBF\u4F7F\u7528\uFF1B\u539F\u751F Android/iOS \u5B89\u88C5\u5305\u652F\u6301\u79BB\u7EBF\u7CFB\u7EDF\u7EA7\u672C\u5730\u901A\u77E5\uFF08\u8BE6\u89C1 MOBILE.md\uFF09\u3002</p>
        <div class="row wrapRow">
          <button type="button" class="primary slim" id="installPwaBtn" ${df()?"":"hidden"}>\u{1F4F2} \u5B89\u88C5\u5230\u4E3B\u5C4F\u5E55 / \u684C\u9762</button>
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
          <input id="syncUrl" type="url" placeholder="http://127.0.0.1:47831/sync/snapshot" value="${V(h.url)}">
        </label>
        <div id="webdavFields" class="row wrapRow" ${h.mode==="webdav"?"":"hidden"}>
          <label>\u8D26\u53F7<input id="syncUser" value="${V(h.username)}"></label>
          <label>\u5E94\u7528\u5BC6\u7801<input id="syncPass" type="password" value="${V(h.password)}"></label>
        </div>
        <div id="tokenField" ${h.mode==="webdav"?"hidden":""}>
          <label>\u8BBF\u95EE\u4EE4\u724C Token\uFF08\u5C40\u57DF\u7F51\u7559\u7A7A\u81EA\u52A8\u8BFB\u53D6\u672C\u673A\u5BC6\u94A5\uFF09
            <input id="syncToken" type="password" placeholder="\u9009\u586B Bearer Token" value="${V(h.token)}">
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
          <label>\u5BB6\u5EAD\u540D\u79F0<input id="familyNameInput" maxlength="24" value="${V(d.name)}"></label>
          <label>\u5F53\u524D\u9ED8\u8BA4\u5F52\u5C5E\u6210\u5458
            <select id="activeMemberSelect">
              ${d.members.map(E=>`<option value="${V(E)}" ${d.activeMember===E?"selected":""}>${V(E)}</option>`).join("")}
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
            <input id="aiEndpoint" type="url" placeholder="https://api.openai.com/v1/chat/completions" value="${V(u.endpoint)}">
          </label>
          <div class="row wrapRow">
            <label>\u89C6\u89C9\u6A21\u578B\u540D
              <input id="aiModel" placeholder="gpt-4o-mini" value="${V(u.model)}">
            </label>
            <label>API Key\uFF08\u4EC5\u5B58\u672C\u673A\u6D4F\u89C8\u5668\uFF0C\u4E0D\u968F\u5907\u4EFD\u5BFC\u51FA\uFF09
              <input id="aiKey" type="password" placeholder="sk-..." value="${V(u.apiKey)}">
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
    </div>`);let y=()=>{let E=t(),L=e.querySelector("#catList");L&&(L.innerHTML=E.categories.map(N=>`<span class="tag">${V(N)}${N!=="\u5176\u4ED6"?`<button type="button" class="tagDel" data-del-cat="${V(N)}" aria-label="\u5220\u9664\u5206\u7C7B ${V(N)}">\xD7</button>`:""}</span>`).join(""),L.querySelectorAll("[data-del-cat]").forEach(N=>{N.onclick=async()=>{let B=N.dataset.delCat;await o($=>{let k=$.categories.filter(j=>j!==B);return k.length||k.push(...Kt),{...$,categories:k,items:$.items.map(j=>j.cat===B?{...j,cat:"\u5176\u4ED6"}:j)}},`\u5DF2\u5220\u9664\u5206\u7C7B\u300C${B}\u300D`,{keepModal:!0}),y()}}))};y(),e.querySelector("#addCatBtn").onclick=async()=>{let E=e.querySelector("#newCatInput"),L=E.value.trim();if(L){if(t().categories.includes(L)){s("\u8BE5\u5206\u7C7B\u5DF2\u5B58\u5728");return}await o(N=>({...N,categories:[...new Set([...N.categories,L])]}),`\u5DF2\u6DFB\u52A0\u5206\u7C7B\u300C${L}\u300D`,{keepModal:!0}),E.value="",y()}},e.querySelector("#saveDueDays").onclick=async()=>{let E=Math.min(365,Math.max(1,Math.round(Number(e.querySelector("#dueDays").value)||30)));await o(L=>({...L,dueThreshold:E}),`\u5DF2\u8BBE\u7F6E\u63D0\u524D ${E} \u5929\u63D0\u9192`,{keepModal:!0})};let m=e.querySelector("#toggleNotify");m&&(m.onchange=async()=>{let E=m.checked;if(E&&await td()!=="granted"){m.checked=!1,s("\u672A\u83B7\u5F97\u6D4F\u89C8\u5668\u901A\u77E5\u6743\u9650");return}await o(L=>({...L,notificationsEnabled:E}),E?"\u5DF2\u5F00\u542F\u63D0\u9192\u901A\u77E5\u5E76\u66F4\u65B0\u8BA1\u5212\u961F\u5217":"\u5DF2\u5173\u95ED\u63D0\u9192\u901A\u77E5",{keepModal:!0}),to(t())});let p=e.querySelector("#scheduleList");if(p){let E=po(t()),L=E.filter($=>$.scheduleState==="scheduled"),N=E.filter($=>$.scheduleState==="deferred"),B=`<p style="margin-bottom:6px">\u5171 ${E.length} \u6761\u63D0\u9192 \xB7 \u5DF2\u6392\u7A0B <b>${L.length}</b> \u6761${N.length?` \xB7 \u8D85\u7CFB\u7EDF 60 \u6761\u4E0A\u9650\u987A\u5EF6 <b>${N.length}</b> \u6761`:""}</p>`;p.innerHTML=E.length?B+E.slice(0,10).map($=>{let k=$.scheduleState==="scheduled"?"\u2713 \u5DF2\u6392\u7A0B":$.scheduleState==="deferred"?"\u23F3 \u987A\u5EF6":"\u5DF2\u8FC7\u70B9";return`<div class="field" style="padding:6px 0"><span>${V($.title)} <small>[${k}]</small></span><b>${V($.at.replace("T"," "))}</b></div>`}).join(""):"\u6682\u65E0\u5F85\u89E6\u53D1\u7684\u63D0\u9192\u8BA1\u5212\u3002"}let _=e.querySelector("#installPwaBtn");_&&(_.onclick=async()=>{await ff()==="accepted"&&(_.hidden=!0,s("\u5DF2\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55"))});let w=e.querySelector("#testNotify");w&&(w.onclick=async()=>{if(await td()!=="granted"){s("\u8BF7\u5148\u5141\u8BB8\u6D4F\u89C8\u5668\u901A\u77E5\u6743\u9650");return}El(),s("\u5DF2\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5")}),e.querySelector("#exportBackup").onclick=async()=>{let E=e.querySelector("#exportBackup");E.disabled=!0,E.textContent="\u6253\u5305\u4E2D\u2026";try{let L=e.querySelector("#includeMeshes").checked,N=await rr(t(),{includeMeshes:L}),B=new Blob([JSON.stringify(N)],{type:"application/json"});Ts(B,Da()),s("\u5907\u4EFD\u6587\u4EF6\u5DF2\u5BFC\u51FA")}catch(L){s("\u5BFC\u51FA\u5931\u8D25\uFF1A"+L.message)}finally{E.disabled=!1,E.textContent="\u5BFC\u51FA\u5907\u4EFD (.json)"}};let b=E=>{let L=document.createElement("input");L.type="file",L.accept=".json,application/json",L.onchange=async()=>{if(L.files?.length)try{let N=await L.files[0].text(),B=cf(N);Hb(B,E,n)}catch(N){s("\u5907\u4EFD\u6821\u9A8C\u5931\u8D25\uFF1A"+N.message)}},L.click()};e.querySelector("#importMerge").onclick=()=>b("merge"),e.querySelector("#importReplace").onclick=()=>b("replace"),jd().then(E=>{let L=e.querySelector("#rollbackRow"),N=e.querySelector("#rollbackBtn");if(!E||!L||!N)return;let B=new Date(E.savedAt).toLocaleString("zh-CN");N.textContent=`\u21A9 \u56DE\u6EDA\u81F3\u8986\u76D6\u524D\u81EA\u52A8\u5907\u4EFD\uFF08${B} \xB7 ${E.itemCount} \u4EF6\u7269\u54C1\uFF09`,L.hidden=!1,N.onclick=async()=>{N.disabled=!0;try{let $=await Jd();r($,"\u5DF2\u56DE\u6EDA\u81F3\u8986\u76D6\u524D\u7684\u81EA\u52A8\u5907\u4EFD")}catch($){s("\u56DE\u6EDA\u5931\u8D25\uFF1A"+$.message),N.disabled=!1}}}).catch(()=>{}),e.querySelector("#exportIcs").onclick=()=>{let E=La(t());Ts(new Blob([E],{type:"text/calendar;charset=utf-8"}),`mythings-reminders-${ht()}.ics`),s("\u65E5\u5386\u6587\u4EF6\u5DF2\u5BFC\u51FA")},e.querySelector("#saveAppearance").onclick=async()=>{let E=e.querySelector("#themeSelect").value,L=e.querySelector("#albumCoverSelect").value,N=e.querySelector("#albumTitleInput").value.trim()||"\u6211\u7684\u6536\u85CF",B=e.querySelector("#albumSubInput").value.trim()||"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361";await o($=>({...$,theme:E,album:{title:N,subtitle:B,cover:L}}),"\u5916\u89C2\u4E0E\u6536\u85CF\u518C\u5C01\u9762\u5DF2\u66F4\u65B0",{keepModal:!0})};let x=e.querySelector("#syncModeSelect"),M=e.querySelector("#webdavFields"),A=e.querySelector("#tokenField");x.onchange=()=>{M.hidden=x.value!=="webdav",A.hidden=x.value==="webdav"};let R=()=>({mode:x.value,url:e.querySelector("#syncUrl").value.trim(),username:e.querySelector("#syncUser").value.trim(),password:e.querySelector("#syncPass").value,token:e.querySelector("#syncToken").value.trim(),includeMeshes:e.querySelector("#syncIncludeMeshes").checked,lastSyncAt:t().syncConfig?.lastSyncAt||""});e.querySelector("#saveSyncConfig").onclick=async()=>{let E=R();await o(L=>({...L,syncConfig:E}),"\u540C\u6B65\u914D\u7F6E\u5DF2\u4FDD\u5B58",{keepModal:!0})},e.querySelector("#runSyncNow").onclick=async()=>{let E=e.querySelector("#runSyncNow"),L=R();E.disabled=!0,E.textContent="\u540C\u6B65\u4E2D\u2026";try{let N=await of(t(),L,{includeMeshes:L.includeMeshes}),B=N.stats,$=B.conflicts?`\uFF08\u68C0\u6D4B\u5230 ${B.conflicts} \u5904\u5E76\u53D1\u7F16\u8F91\u5DF2\u6309\u6700\u65B0\u65F6\u95F4\u81EA\u52A8\u5408\u5E76\uFF09`:"";r(N.state,N.createdRemote?"\u9996\u6B21\u540C\u6B65\u5B8C\u6210\uFF0C\u5DF2\u4E0A\u4F20\u672C\u673A\u5FEB\u7167":`\u540C\u6B65\u5B8C\u6210\uFF1A\u7269\u54C1 +${B.addedItems}/\u66F4\u65B0${B.updatedItems}/\u5220${B.deletedItems} \xB7 \u7A7A\u95F4\u66F4\u65B0${B.updatedSpaces}${$}`)}catch(N){s("\u540C\u6B65\u5931\u8D25\uFF1A"+N.message),E.disabled=!1,E.textContent="\u{1F504} \u7ACB\u5373\u53CC\u5411\u540C\u6B65"}};let S=()=>{let E=t().family||{name:"\u6211\u7684\u5BB6",activeMember:"\u6211",members:["\u6211","\u5BB6\u4EBA"]},L=e.querySelector("#memberList"),N=e.querySelector("#activeMemberSelect");L&&(L.innerHTML=E.members.map(B=>`<span class="tag">${V(B)}${E.members.length>1?`<button type="button" class="tagDel" data-del-member="${V(B)}" aria-label="\u79FB\u9664\u6210\u5458 ${V(B)}">\xD7</button>`:""}</span>`).join(""),L.querySelectorAll("[data-del-member]").forEach(B=>{B.onclick=async()=>{let $=B.dataset.delMember;await o(k=>{let j=k.family.members.filter(ie=>ie!==$);return{...k,family:{...k.family,members:j.length?j:["\u6211"],activeMember:k.family.activeMember===$?j[0]||"\u6211":k.family.activeMember}}},`\u5DF2\u79FB\u9664\u6210\u5458\u300C${$}\u300D`,{keepModal:!0}),S()}})),N&&(N.innerHTML=E.members.map(B=>`<option value="${V(B)}" ${E.activeMember===B?"selected":""}>${V(B)}</option>`).join(""))};S(),e.querySelector("#familyNameInput").onchange=async E=>{let L=E.target.value.trim()||"\u6211\u7684\u5BB6";await o(N=>({...N,family:{...N.family,name:L}}),"\u5BB6\u5EAD\u540D\u79F0\u5DF2\u66F4\u65B0",{keepModal:!0})},e.querySelector("#activeMemberSelect").onchange=async E=>{let L=E.target.value;await o(N=>({...N,family:{...N.family,activeMember:L}}),"",{keepModal:!0})},e.querySelector("#addMemberBtn").onclick=async()=>{let E=e.querySelector("#newMemberInput"),L=E.value.trim();L&&(await o(N=>({...N,family:{...N.family,members:[...new Set([...N.family.members,L])]}}),`\u5DF2\u6DFB\u52A0\u6210\u5458\u300C${L}\u300D`,{keepModal:!0}),E.value="",S())},e.querySelector("#exportFamilyShare").onclick=()=>{zb(n)},e.querySelector("#importFamilyShare").onclick=()=>{let E=document.createElement("input");E.type="file",E.accept=".json,application/json",E.onchange=async()=>{if(E.files?.length)try{let L=await E.files[0].text(),N=await $m(t(),L);r(N.state,`\u5DF2\u5408\u5E76\u6765\u81EA\u300C${N.stats.sharedBy}\u300D\u7684\u5171\u4EAB\uFF1A\u65B0\u589E ${N.stats.added} \u4EF6\u3001\u66F4\u65B0 ${N.stats.updated} \u4EF6`)}catch(L){s("\u5BB6\u5EAD\u5171\u4EAB\u5305\u5BFC\u5165\u5931\u8D25\uFF1A"+L.message)}},E.click()};let v=e.querySelector("#aiModeSelect"),I=e.querySelector("#cloudAiFields");v.onchange=()=>{I.hidden=v.value!=="cloud"},e.querySelector("#saveAiConfig").onclick=async()=>{let E=v.value==="cloud"?"cloud":"local",L=e.querySelector("#aiEndpoint").value.trim()||is.endpoint,N=e.querySelector("#aiModel").value.trim()||is.model,B=e.querySelector("#aiKey").value.trim();if(E==="cloud"&&!B){s("\u4E91\u7AEF\u6A21\u5F0F\u9700\u8981\u586B\u5199 API Key");return}await o($=>({...$,aiConfig:{mode:E,endpoint:L,model:N,apiKey:B}}),E==="cloud"?"\u5DF2\u5207\u6362\u81F3\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\u6A21\u5F0F":"\u5DF2\u5207\u6362\u81F3\u672C\u5730\u79BB\u7EBF\u8BC6\u522B\u6A21\u5F0F",{keepModal:!0})};let U=()=>{Xd().then(E=>{let L=e.querySelector("#storageInfo");L&&(L.textContent=`\u5171 ${t().items.length} \u4EF6\u7269\u54C1 \xB7 \u56FE\u7247\u7F13\u5B58 ${E.photoCount} \u4EFD (${Ol(E.photoBytes)}) \xB7 3D \u6A21\u578B ${E.meshCount} \u4E2A (${Ol(E.meshBytes)})`);let N=Aa(t(),E),B=e.querySelector("#achieveSummary"),$=e.querySelector("#achieveGrid");B&&(B.textContent=`\u5DF2\u89E3\u9501 ${N.unlockedCount} / ${N.totalCount}`),$&&($.innerHTML=N.list.map(k=>`<div class="achieveCard ${k.unlocked?"unlocked":"locked"}">
                <span class="achieveIcon">${k.icon}</span>
                <div><b>${V(k.title)}</b><small>${V(k.desc)} \xB7 ${V(k.progress)}</small></div>
              </div>`).join(""))}).catch(()=>{})};U(),e.querySelector("#clearMeshes").onclick=async()=>{let E=await Yd();s(E?`\u5DF2\u6E05\u7406 ${E} \u4E2A 3D \u6A21\u578B\u7F13\u5B58`:"\u5F53\u524D\u6CA1\u6709 3D \u6A21\u578B\u7F13\u5B58"),U()},$l().then(E=>{let L=e.querySelector("#serviceInfo"),N=e.querySelector("#stopLocal3d");L&&(E.ok?(L.textContent=`\u672C\u5730 3D \u670D\u52A1\u8FD0\u884C\u4E2D\uFF08PID ${E.pid}\uFF0C\u72B6\u6001\uFF1A${E.busy?"\u5EFA\u6A21\u4E2D":"\u7A7A\u95F2"}\uFF09`,N.hidden=!1,N.onclick=async()=>{try{await tf(),L.textContent="\u672C\u5730 3D \u670D\u52A1\u5DF2\u5B89\u5168\u5173\u95ED",N.hidden=!0,s("\u672C\u5730 3D \u670D\u52A1\u5DF2\u5173\u95ED")}catch{s("\u5173\u95ED\u670D\u52A1\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6743\u9650\u6216\u4F7F\u7528\u505C\u6B62\u811A\u672C")}}):L.textContent="\u672C\u5730 3D \u670D\u52A1\u672A\u542F\u52A8\uFF08\u53CC\u51FB\u300C\u542F\u52A8mythings.cmd\u300D\u5373\u53EF\u542F\u7528\uFF09")})}var ha=new Uint8Array(512),sd=new Uint8Array(256);{let n=1;for(let e=0;e<255;e++)ha[e]=n,sd[n]=e,n<<=1,n&256&&(n^=285);for(let e=255;e<512;e++)ha[e]=ha[e-255]}function Xm(n,e){return n===0||e===0?0:ha[sd[n]+sd[e]]}function Vb(n){let e=[1];for(let t=0;t<n;t++){let i=new Array(e.length+1).fill(0),s=ha[t];for(let r=0;r<e.length;r++)i[r]^=e[r],i[r+1]^=Xm(e[r],s);e=i}return e}function Gb(n,e){let t=Vb(e),i=new Uint8Array(n.length+e);i.set(n,0);for(let s=0;s<n.length;s++){let r=i[s];if(r!==0)for(let o=1;o<t.length;o++)i[s+o]^=Xm(t[o],r)}return i.slice(n.length)}var id=[null,{size:21,totalData:16,blocks:1,ecPerBlock:10,align:[]},{size:25,totalData:28,blocks:1,ecPerBlock:16,align:[6,18]},{size:29,totalData:44,blocks:1,ecPerBlock:26,align:[6,22]},{size:33,totalData:64,blocks:2,ecPerBlock:18,align:[6,26]},{size:37,totalData:86,blocks:2,ecPerBlock:24,align:[6,30]},{size:41,totalData:108,blocks:4,ecPerBlock:16,align:[6,34]}],$b=[21522,20773,24188,23371,17913,16590,20375,19104];function Wb(n){let e=new TextEncoder().encode(String(n)),t=0;for(let A=1;A<id.length;A++)if(e.length+2<=id[A].totalData){t=A;break}if(!t)throw Error("\u4E8C\u7EF4\u7801\u5185\u5BB9\u8FC7\u957F\uFF08\u4E0A\u9650 106 \u5B57\u8282\uFF09");let i=id[t],s=[],r=(A,R)=>{for(let S=R-1;S>=0;S--)s.push(A>>>S&1)};r(4,4),r(e.length,8);for(let A of e)r(A,8);let o=i.totalData*8;for(r(0,Math.min(4,o-s.length));s.length%8!==0;)s.push(0);let a=[236,17],l=0;for(;s.length<o;)r(a[l++%2],8);let c=new Uint8Array(i.totalData);for(let A=0;A<i.totalData;A++){let R=0;for(let S=0;S<8;S++)R=R<<1|s[A*8+S];c[A]=R}let u=i.totalData/i.blocks,h=[],d=[];for(let A=0;A<i.blocks;A++){let R=c.slice(A*u,(A+1)*u);h.push(R),d.push(Gb(R,i.ecPerBlock))}let f=[];for(let A=0;A<u;A++)for(let R=0;R<i.blocks;R++)f.push(h[R][A]);for(let A=0;A<i.ecPerBlock;A++)for(let R=0;R<i.blocks;R++)f.push(d[R][A]);let g=i.size,y=Array.from({length:g},()=>new Uint8Array(g)),m=Array.from({length:g},()=>new Uint8Array(g)),p=(A,R,S)=>{A<0||R<0||A>=g||R>=g||(y[A][R]=S?1:0,m[A][R]=1)},_=(A,R)=>{for(let S=-1;S<=7;S++)for(let v=-1;v<=7;v++){let I=A+S,U=R+v;if(I<0||U<0||I>=g||U>=g)continue;let L=S>=0&&S<=6&&v>=0&&v<=6&&(S===0||S===6||v===0||v===6||S>=2&&S<=4&&v>=2&&v<=4);p(I,U,L)}};_(0,0),_(0,g-7),_(g-7,0);for(let A=8;A<g-8;A++)p(6,A,A%2===0),p(A,6,A%2===0);for(let A of i.align)for(let R of i.align)if(!m[A][R])for(let S=-2;S<=2;S++)for(let v=-2;v<=2;v++){let I=Math.max(Math.abs(S),Math.abs(v))!==1;p(A+S,R+v,I)}for(let A=0;A<=8;A++)A!==6&&(p(8,A,!1),p(A,8,!1));for(let A=0;A<8;A++)p(8,g-1-A,!1),p(g-1-A,8,!1);p(g-8,8,!0);let w=0,b=f.length*8;for(let A=g-1;A>=1;A-=2){A===6&&(A=5);let R=(g-1-A&2)===0;for(let S=0;S<g;S++){let v=R?g-1-S:S;for(let I=0;I<2;I++){let U=A-I;if(m[v][U])continue;let E=!1;w<b&&(E=(f[w>>>3]>>>7-(w&7)&1)===1,w++),y[v][U]=E?1:0}}}let x=0;for(let A=0;A<g;A++)for(let R=0;R<g;R++)!m[A][R]&&(A+R)%2===0&&(y[A][R]^=1);let M=$b[x];for(let A=0;A<=5;A++)p(8,A,(M>>>14-A&1)===1);p(8,7,(M>>>8&1)===1),p(8,8,(M>>>7&1)===1),p(7,8,(M>>>6&1)===1);for(let A=9;A<15;A++)p(14-A,8,(M>>>14-A&1)===1);for(let A=0;A<8;A++)p(8,g-1-A,(M>>>A&1)===1);for(let A=0;A<7;A++)p(g-7+A,8,(M>>>14-A&1)===1);return{size:g,version:t,matrix:y}}function Ym(n){return`mythings:space:${n}`}function qb(n){let e=String(n||"").trim();if(!e)return"";let t=e.match(/^mythings:space:([A-Za-z0-9_-]+)$/i);if(t)return t[1];try{let s=new URL(e).searchParams.get("space");if(s)return s}catch{}return e}function Km(n,e,{cellSize:t=10,quiet:i=4,fg:s="#1e1c33",bg:r="#ffffff"}={}){let{size:o,matrix:a}=Wb(e),l=(o+i*2)*t;n.width=l,n.height=l;let c=n.getContext("2d");c.fillStyle=r,c.fillRect(0,0,l,l),c.fillStyle=s;for(let u=0;u<o;u++)for(let h=0;h<o;h++)a[u][h]&&c.fillRect((h+i)*t,(u+i)*t,t,t);return n}async function Xb(n,{pathLabel:e,itemCount:t,boxNumber:i}){let o=document.createElement("canvas");o.width=640,o.height=860;let a=o.getContext("2d");a.fillStyle="#ffffff",a.fillRect(0,0,640,860),a.strokeStyle="#d3d5e5",a.lineWidth=4,a.beginPath(),a.roundRect(24,24,592,812,34),a.stroke(),a.fillStyle="#7052ea",a.beginPath(),a.roundRect(48,48,544,86,20),a.fill(),a.fillStyle="#ffffff",a.font="700 34px Arial, sans-serif",a.textAlign="center",a.fillText("\u2726  MYTHINGS  \u2726",640/2,103);let l=document.createElement("canvas");Km(l,Ym(n.id),{cellSize:11,quiet:3});let c=390;return a.drawImage(l,(640-c)/2,168,c,c),a.fillStyle="#1f1e33",a.font='700 38px "Microsoft YaHei", system-ui, sans-serif',a.fillText(`${n.icon||"\u{1F4E6}"} ${n.name}`.slice(0,16),640/2,624),a.fillStyle="#62647c",a.font='500 24px "Microsoft YaHei", system-ui, sans-serif',a.fillText(String(e||n.name).slice(0,26),640/2,672),a.fillStyle="#7052ea",a.font="700 28px monospace",a.fillText(`BOX #${String(i).padStart(4,"0")}`,640/2,728),a.fillStyle="#7a7c94",a.font='500 22px "Microsoft YaHei", system-ui, sans-serif',a.fillText(`\u5171 ${t} \u4EF6\u7269\u54C1 \xB7 \u626B\u7801\u5728 mythings \u5E94\u7528\u5185\u67E5\u770B\u660E\u7EC6`,640/2,778),new Promise((u,h)=>{o.toBlob(d=>d?u(d):h(Error("\u8D34\u7EB8\u751F\u6210\u5931\u8D25")),"image/png")})}function Zm(n,{pathLabel:e,itemCount:t,boxNumber:i,modal:s,openModal:r,toast:o}){let a=Ym(n.id);r("\u{1F3F7}\uFE0F \u6536\u7EB3\u7BB1\u4E8C\u7EF4\u7801\u8D34\u7EB8",`<div class="qrStickerModal">
      <div class="qrStickerCard">
        <div class="qrHeader">\u2726 MYTHINGS \u2726</div>
        <canvas id="spaceQrCanvas" class="qrCanvas"></canvas>
        <h3>${V(n.icon||"\u{1F4E6}")} ${V(n.name)}</h3>
        <div class="qrPath">${V(e)}</div>
        <div class="qrCodeNum">BOX #${String(i).padStart(4,"0")} \xB7 \u5171 ${t} \u4EF6\u7269\u54C1</div>
        <p class="scanHelp" style="margin:6px 0 0">\u4E8C\u7EF4\u7801\u4EC5\u5305\u542B\u7A7A\u95F4\u6807\u8BC6\uFF08<code>${V(a)}</code>\uFF09\uFF0C\u4E0D\u5305\u542B\u4EFB\u4F55\u7269\u54C1\u9690\u79C1\u660E\u7EC6\u3002</p>
      </div>
      <div class="row wrapRow" style="margin-top:14px">
        <button type="button" class="primary" id="downloadSticker" style="flex:1">\u4E0B\u8F7D\u53EF\u6253\u5370\u8D34\u7EB8 PNG</button>
        <button type="button" class="soft" id="printSticker">\u6253\u5370\u6807\u7B7E</button>
      </div>
    </div>`),Km(s.querySelector("#spaceQrCanvas"),a,{cellSize:7,quiet:3}),s.querySelector("#downloadSticker").onclick=async()=>{try{let l=await Xb(n,{pathLabel:e,itemCount:t,boxNumber:i}),c=document.createElement("a");c.href=URL.createObjectURL(l),c.download=`${ir(n.name,"box")}-qr-sticker.png`,c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),3e4),o("\u6536\u7EB3\u7BB1\u4E8C\u7EF4\u7801\u8D34\u7EB8\u5DF2\u4E0B\u8F7D")}catch(l){o("\u8D34\u7EB8\u5BFC\u51FA\u5931\u8D25\uFF1A"+l.message)}},s.querySelector("#printSticker").onclick=()=>window.print()}function jm({modal:n,openModal:e,spaces:t,onFoundSpace:i,toast:s}){let r=typeof window<"u"&&"BarcodeDetector"in window;e("\u{1F4F7} \u626B\u7801\u627E\u7BB1",`<div class="settings">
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
    </div>`);let o=a=>{let l=qb(a),c=t.find(u=>u.id===l)||t.find(u=>u.name===l||u.name.includes(l));if(!c){s(`\u672A\u627E\u5230\u5339\u914D\u7684\u7A7A\u95F4\uFF1A${l}`);return}n.close(),i(c.id),s(`\u5DF2\u6253\u5F00\u6536\u7EB3\u7A7A\u95F4\u300C${c.name}\u300D`)};n.querySelector("#manualBoxForm").onsubmit=a=>{a.preventDefault();let l=a.target.code.value.trim();l&&o(l)},n.querySelector("#scanQrImageBtn").onclick=()=>{let a=document.createElement("input");a.type="file",a.accept="image/*",a.onchange=async()=>{if(a.files?.length){if(!r){s("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u56FE\u7247\u4E8C\u7EF4\u7801\u89E3\u7801\uFF0C\u8BF7\u624B\u52A8\u8F93\u5165\u7A7A\u95F4\u540D\u79F0\u6216\u7F16\u53F7");return}try{let l=new window.BarcodeDetector({formats:["qr_code"]}),c=await createImageBitmap(a.files[0]),u=await l.detect(c);if(c.close(),!u.length){s("\u672A\u5728\u56FE\u7247\u4E2D\u8BC6\u522B\u5230\u4E8C\u7EF4\u7801\uFF0C\u8BF7\u62CD\u6E05\u540E\u91CD\u8BD5");return}o(u[0].rawValue)}catch{s("\u4E8C\u7EF4\u7801\u8BC6\u522B\u5931\u8D25\uFF0C\u8BF7\u5C1D\u8BD5\u624B\u52A8\u8F93\u5165")}}},a.click()}}var Cl={warm:{label:"\u6696\u6728\u65E5\u5149",bg:15920614,floor:14468260,wall:16249836,rug:15327992,shelf:16775923,shelfTrim:12754548,ambient:16774891,keyLight:16773855},cyber:{label:"\u8D5B\u535A\u6697\u591C",bg:987163,floor:1711150,wall:1382184,rug:2498887,shelf:2303292,shelfTrim:8085247,ambient:10063103,keyLight:13624575},minimal:{label:"\u6781\u7B80\u753B\u5ECA",bg:15988218,floor:15132912,wall:16777215,rug:15659256,shelf:16777215,shelfTrim:12107220,ambient:16777215,keyLight:16317439}},Jm=[14208767,16766433,12905471,16770237,13103065,15259135];function Yb(n){let e=n.spaces||[],t=n.items||[],i=e.filter(d=>!d.parentId),s=[],r=new Set;for(let d of i){let f=t.filter(g=>r.has(g.id)?!1:ci(g,e,d.id));f.forEach(g=>r.add(g.id)),s.push({id:d.id,name:d.name,icon:d.icon||"\u{1F3E0}",items:f})}let o=t.filter(d=>!r.has(d.id));(o.length||!s.length)&&s.push({id:"",name:"\u5176\u4ED6\u6536\u85CF",icon:"\u2726",items:o});let a=Math.min(3,Math.max(1,Math.ceil(Math.sqrt(s.length)))),l=Math.ceil(s.length/a),c=4.6,u=4.2;return{zones:s.map((d,f)=>{let g=f%a,y=Math.floor(f/a),m=(g-(a-1)/2)*c,p=(y-(l-1)/2)*u,_=d.items.slice(0,8).map((w,b)=>{let x=b<4?0:1,M=b%4,A=Math.min(4,x===0?d.items.length:d.items.length-4),R=(M-(A-1)/2)*.78;return{item:w,localX:R,localY:x===0?1.02:2.02,localZ:.08}});return{...d,x:m,z:p,colorIndex:f%Jm.length,itemSlots:_}}),floorWidth:Math.max(11,a*c+4.5),floorDepth:Math.max(9.5,l*u+4.5)}}function Kb(n,e,t){let i=document.createElement("canvas");i.width=512,i.height=128;let s=i.getContext("2d");s.fillStyle=t?"rgba(26, 27, 46, 0.92)":"rgba(255, 255, 255, 0.94)",s.beginPath(),s.roundRect(12,12,488,104,28),s.fill(),s.strokeStyle=t?"rgba(138, 114, 255, 0.7)":"rgba(112, 82, 234, 0.35)",s.lineWidth=4,s.stroke(),s.fillStyle=t?"#f1f0ff":"#23233a",s.font='700 38px "Microsoft YaHei", system-ui, sans-serif',s.textAlign="center",s.fillText(n.slice(0,14),256,62),s.fillStyle=t?"#b5b2d9":"#6c6e85",s.font='500 24px "Microsoft YaHei", system-ui, sans-serif',s.fillText(e,256,98);let r=new ko(i);return r.colorSpace=Et,r}function Zb(n,e){let t=new Dt,[i]=(Ei[n.k]||Ei[0]).split(" "),s=n.finish==="gold"?15317092:parseInt(i,16),r=new je(new _n(.56,.06,.24,3,.02),new Rt({color:3157574,roughness:.4,metalness:.3}));r.position.y=.03,t.add(r);let o=new je(new _n(.52,.68,.05,3,.02),new Rt({color:s,roughness:.25,metalness:.45}));o.position.y=.39,t.add(o);let a=(n.useCut&&n.hasCut?Wn("cut",n.id):"")||Wn("thumb",n.id)||Wn("photo",n.id);if(a){let l=new ks().load(a);l.colorSpace=Et,e.push(l);let c=new je(new zi(.44,.56),new tn({map:l,transparent:!0}));c.position.set(0,.39,.028),t.add(c)}return t}function jb(n){let t={expired:16726876,expiring:16752430,lent:16765255,lost:16736929}[n];return t?new je(new Go(.055,12,12),new tn({color:t})):null}function Jb(n,e){n.traverse(t=>{t.geometry?.dispose(),Array.isArray(t.material)?t.material.forEach(i=>{i?.map?.dispose(),i?.dispose()}):t.material&&(t.material.map?.dispose(),t.material.dispose())}),e.forEach(t=>t?.dispose())}function Qm(n,e,t={}){let{styleKey:i="warm",onSelectItem:s,onSelectSpace:r,onHoverText:o}=t,a=Cl[i]||Cl.warm,l=i==="cyber",c=Yb(e),u;try{u=new Yr({antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(q){throw Error("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 WebGL 3D \u623F\u95F4\u9884\u89C8\uFF1A"+(q?.message||""))}u.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let h=n.getBoundingClientRect(),d=Math.max(300,Math.round(h.width||640)),f=Math.max(360,Math.round(h.height||460));u.setSize(d,f,!1),u.shadowMap.enabled=!0,u.shadowMap.type=wc,u.domElement.className="roomCanvas",u.domElement.tabIndex=0,u.domElement.setAttribute("aria-label","3D \u865A\u62DF\u6536\u85CF\u623F\u95F4\uFF0C\u53EF\u62D6\u62FD\u65CB\u8F6C\u3001\u6EDA\u8F6E\u7F29\u653E\u3001\u70B9\u51FB\u5C55\u54C1\u6253\u5F00\u95EA\u5361"),n.replaceChildren(u.domElement);let g=new ki;g.background=new ke(a.bg),g.fog=new Lo(a.bg,18,42);let y=new gs(u),m=new jr,p=y.fromScene(m).texture;g.environment=p,g.environmentIntensity=l?.55:.72,y.dispose(),m.dispose();let _=new Lt(42,d/f,.1,80),w=new Yo(a.ambient,a.floor,l?.8:1.05);g.add(w);let b=new Wi(a.keyLight,l?1.25:1.45);b.position.set(7,13,8),b.castShadow=!0,b.shadow.mapSize.set(1024,1024),b.shadow.camera.near=2,b.shadow.camera.far=36;let x=Math.max(c.floorWidth,c.floorDepth)*.7;b.shadow.camera.left=-x,b.shadow.camera.right=x,b.shadow.camera.top=x,b.shadow.camera.bottom=-x,g.add(b);let M=[p],A=[],R=[],S=new je(new _n(c.floorWidth,.28,c.floorDepth,3,.08),new Rt({color:a.floor,roughness:.78,metalness:.04}));S.position.y=-.14,S.receiveShadow=!0,g.add(S);let v=new Rt({color:a.wall,roughness:.9,metalness:.02}),I=new je(new _n(c.floorWidth,4.4,.2,2,.04),v);I.position.set(0,2.06,-c.floorDepth/2-.05),I.receiveShadow=!0,g.add(I);let U=new je(new _n(.2,4.4,c.floorDepth,2,.04),v);U.position.set(-c.floorWidth/2-.05,2.06,0),U.receiveShadow=!0,g.add(U);let E=new je(new zi(3.2,1.9),new tn({color:l?2897515:16775662}));E.position.set(0,2.55,-c.floorDepth/2+.08),g.add(E);for(let q of c.zones){let de=new Dt;de.position.set(q.x,0,q.z);let Ge=l?a.rug:Jm[q.colorIndex],Qe=new je(new _n(3.75,.04,2.25,3,.015),new Rt({color:Ge,roughness:.92,metalness:.02}));Qe.position.y=.02,Qe.receiveShadow=!0,Qe.userData={hitType:"space",zone:q},de.add(Qe),A.push(Qe);let P=new Rt({color:a.shelf,roughness:.45,metalness:.08}),T=new Rt({color:a.shelfTrim,roughness:.35,metalness:.25}),z=new je(new _n(3.35,.92,1.05,4,.08),P);z.position.y=.48,z.castShadow=!0,z.receiveShadow=!0,z.userData={hitType:"space",zone:q},de.add(z),A.push(z);for(let Ie of[-1.58,1.58]){let re=new je(new _n(.14,1.15,.92,3,.03),T);re.position.set(Ie,1.48,0),re.castShadow=!0,de.add(re)}let K=new je(new _n(3.32,.1,.96,3,.03),T);K.position.y=1.98,K.castShadow=!0,K.receiveShadow=!0,de.add(K);let te=Kb(`${q.icon} ${q.name}`,`${q.items.length} \u4EF6\u7269\u54C1`,l);M.push(te);let J=new je(new zi(2.1,.52),new tn({map:te,transparent:!0}));J.position.set(0,2.75,.2),J.userData={hitType:"space",zone:q},de.add(J),A.push(J);for(let Ie of q.itemSlots){let re=Ie.item,Ee;if(re.hasPhoto)Ee=Zb(re,M);else{let me=Pm(re.k??0);me.scale.multiplyScalar(.185),me.position.y=.34,Ee=new Dt,Ee.add(me)}Ee.position.set(Ie.localX,Ie.localY,Ie.localZ),Ee.traverse(me=>{me.isMesh&&(me.castShadow=!0,me.userData={hitType:"item",item:re,zone:q},A.push(me))});let Ue=ts(re,e.dueThreshold||30),oe=jb(Ue.key);oe&&(oe.position.set(.24,.62,.14),Ee.add(oe)),de.add(Ee),R.push({obj:Ee,baseY:Ie.localY,phase:(re.id||1)*.9})}g.add(de)}let L=new F(0,1.1,0),N=new F(0,1.1,0),B=.56,$=.52,k=Math.max(10.5,Math.max(c.floorWidth,c.floorDepth)*.95),j=k,ie=()=>{L.lerp(N,.12),k+=(j-k)*.14;let q=Math.cos($);_.position.set(L.x+k*q*Math.sin(B),L.y+k*Math.sin($),L.z+k*q*Math.cos(B)),_.lookAt(L)},ue=new Qo,Re=new Ze,Fe=new Map,pe=null,Ae=0,X=!1,Q=(q,de)=>{let Ge=u.domElement.getBoundingClientRect();Re.x=(q-Ge.left)/Ge.width*2-1,Re.y=-((de-Ge.top)/Ge.height)*2+1,ue.setFromCamera(Re,_);let Qe=ue.intersectObjects(A,!1);return Qe.length?Qe[0].object.userData:null},he=u.domElement;he.onpointerdown=q=>{if(he.setPointerCapture(q.pointerId),Fe.set(q.pointerId,{x:q.clientX,y:q.clientY}),Fe.size===1)X=!1,pe={x:q.clientX,y:q.clientY,startX:q.clientX,startY:q.clientY};else if(Fe.size===2){X=!0;let[de,Ge]=[...Fe.values()];Ae=Math.hypot(Ge.x-de.x,Ge.y-de.y)}},he.onpointermove=q=>{if(Fe.has(q.pointerId)){if(Fe.set(q.pointerId,{x:q.clientX,y:q.clientY}),Fe.size===2){let[Ge,Qe]=[...Fe.values()],P=Math.hypot(Qe.x-Ge.x,Qe.y-Ge.y);Ae>0&&P>0&&(j=Math.max(4.5,Math.min(26,j*(Ae/P)))),Ae=P;return}pe&&(Math.hypot(q.clientX-pe.startX,q.clientY-pe.startY)>5&&(X=!0),X&&(B-=(q.clientX-pe.x)*.0085,$=Math.max(.18,Math.min(1.28,$+(q.clientY-pe.y)*.0075)),pe.x=q.clientX,pe.y=q.clientY));return}let de=Q(q.clientX,q.clientY);he.style.cursor=de?"pointer":"grab",o&&(de?.hitType==="item"?o(`\u2726 ${de.item.name} \xB7 ${de.item.loc}\uFF08\u70B9\u51FB\u6253\u5F00 3D \u95EA\u5361\uFF09`):de?.hitType==="space"?o(`${de.zone.icon} ${de.zone.name} \xB7 ${de.zone.items.length} \u4EF6\u7269\u54C1\uFF08\u70B9\u51FB\u805A\u7126\u5C55\u67DC\uFF09`):o(""))};let Le=q=>{let de=!X&&Fe.size===1;if(Fe.delete(q.pointerId),Fe.size<2&&(Ae=0),Fe.size===0&&(pe=null),de){let Ge=Q(q.clientX,q.clientY);Ge?.hitType==="item"?s?.(Ge.item):Ge?.hitType==="space"&&(N.set(Ge.zone.x,1.35,Ge.zone.z),j=6.2,r?.(Ge.zone))}};he.onpointerup=Le,he.onpointercancel=Le,he.onwheel=q=>{q.preventDefault(),j=Math.max(4.5,Math.min(26,j*(q.deltaY>0?1.1:.91)))},he.onkeydown=q=>{q.key==="ArrowLeft"||q.key==="a"||q.key==="A"?(q.preventDefault(),B-=.14):q.key==="ArrowRight"||q.key==="d"||q.key==="D"?(q.preventDefault(),B+=.14):q.key==="ArrowUp"||q.key==="w"||q.key==="W"?(q.preventDefault(),j=Math.max(4.5,j-.6)):q.key==="ArrowDown"||q.key==="s"||q.key==="S"?(q.preventDefault(),j=Math.min(26,j+.6)):q.key==="0"&&(q.preventDefault(),fe())};let fe=()=>{N.set(0,1.1,0),B=.56,$=.52,j=Math.max(10.5,Math.max(c.floorWidth,c.floorDepth)*.95)},W=q=>{j=Math.max(4.5,Math.min(26,j/q))},ee=q=>{let de=c.zones.find(Ge=>Ge.id===q);de&&(N.set(de.x,1.35,de.z),j=6.2,r?.(de))},D=typeof ResizeObserver<"u"?new ResizeObserver(()=>{let q=n.getBoundingClientRect();!q.width||!q.height||(_.aspect=q.width/q.height,_.updateProjectionMatrix(),u.setSize(Math.round(q.width),Math.round(q.height),!1))}):null;D?.observe(n);let se=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Se=0,Te=!1,_e=new Jo,We=()=>{if(Te)return;let q=_e.getElapsedTime();if(!se)for(let de of R)de.obj.position.y=de.baseY+Math.sin(q*1.4+de.phase)*.028;ie(),u.render(g,_),Se=requestAnimationFrame(We)};return We(),{resetView:fe,zoom:W,focusZone:ee,zones:c.zones,destroy(){Te=!0,cancelAnimationFrame(Se),D?.disconnect(),Jb(g,M),u.dispose(),he.remove()}}}var bn="",In=!1,Ji="tree",da="auto",Qi=null;function rd(n){Ji=n==="room3d"?"room3d":"tree"}function od(){Qi&&(Qi.destroy(),Qi=null)}function ad(n){bn=n||"",In=!1}function eg(n,e,t=null,i=0){let s=n.filter(o=>(o.parentId||null)===t),r="";for(let o of s){let a=e.filter(c=>ci(c,n,o.id)).length,l=bn===o.id;r+=`<button type="button" class="spaceNode ${l?"on":""}" data-space="${V(o.id)}" style="--depth:${i}">
      <span class="spaceIcon">${V(o.icon||"\u{1F4E6}")}</span>
      <span class="spaceName">${V(o.name)}</span>
      ${o.hasPhoto?'<span class="spaceTag" title="\u6709\u5B9E\u666F\u56FE">\u{1F4F7}</span>':""}
      <small class="spaceCount">${a}</small>
    </button>`,r+=eg(n,e,o.id,i+1)}return r}function no(n,{editSpace:e=null,defaultParentId:t=null}={}){let{modal:i,getState:s,openModal:r,onMutate:o}=n,l=s().spaces||[],c=e?Ma(l,e.id):new Set,u=l.filter(f=>!c.has(f.id)),h=e?e.parentId||"":t||"",d=e?.icon||(h?"\u{1F5C4}\uFE0F":"\u{1F6CF}\uFE0F");r(e?"\u7F16\u8F91\u7A7A\u95F4":"\u65B0\u5EFA\u7A7A\u95F4",`<form id="spaceForm">
      <label>\u7A7A\u95F4\u540D\u79F0<input name="name" required maxlength="30" placeholder="\u4F8B\u5982 \u5367\u5BA4\u3001\u5E8A\u5934\u67DC\u3001\u7B2C\u4E00\u5C42\u62BD\u5C49" value="${V(e?.name||"")}"></label>
      <label>\u4E0A\u7EA7\u7A7A\u95F4
        <select name="parentId">
          <option value="">\u{1F3E0} \u6211\u7684\u5BB6\uFF08\u9876\u5C42\u623F\u95F4\uFF09</option>
          ${u.map(f=>`<option value="${V(f.id)}" ${f.id===h?"selected":""}>${V(vt(l,f.id))}</option>`).join("")}
        </select>
      </label>
      <fieldset>
        <legend>\u7A7A\u95F4\u56FE\u6807</legend>
        <div class="iconPicker">
          ${Ad.map(f=>`<label><input type="radio" name="icon" value="${f}" ${d===f?"checked":""}><span>${f}</span></label>`).join("")}
        </div>
      </fieldset>
      <button class="primary wide" type="submit">${e?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u7A7A\u95F4"}</button>
    </form>`),i.querySelector("#spaceForm").onsubmit=async f=>{f.preventDefault();let g=new FormData(f.target),y=String(g.get("name")||"").trim(),m=String(g.get("parentId")||"")||null,p=String(g.get("icon")||"\u{1F4E6}");if(!y)return;let _=new Date().toISOString();if(e)await o(w=>({...w,spaces:w.spaces.map(b=>b.id===e.id?{...b,name:y,parentId:m,icon:p,updatedAt:_}:b)}),"\u7A7A\u95F4\u5DF2\u66F4\u65B0");else{let w=`sp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`;bn=w,await o(b=>({...b,spaces:[...b.spaces,{id:w,name:y,icon:p,parentId:m,hasPhoto:!1,updatedAt:_,pins:[]}]}),`\u5DF2\u521B\u5EFA\u7A7A\u95F4\u300C${y}\u300D`)}}}function Qb(n,e,t,i){let{modal:s,getState:r,openModal:o,onMutate:a}=i,l=r(),c=l.spaces.filter(d=>d.parentId===n.id),u=l.items.filter(d=>ci(d,l.spaces,n.id));o("\u5728\u5B9E\u666F\u56FE\u4E0A\u6DFB\u52A0\u4F4D\u7F6E\u6807\u6CE8",`<form id="pinForm">
      <label>\u6807\u6CE8\u540D\u79F0<input name="label" required maxlength="30" placeholder="\u4F8B\u5982 \u7B2C\u4E00\u5C42\u62BD\u5C49 / \u76F8\u673A"></label>
      <label>\u70B9\u51FB\u540E\u8DF3\u8F6C\u5230\u5B50\u7A7A\u95F4\uFF08\u53EF\u9009\uFF09
        <select name="childSpaceId">
          <option value="">\u4E0D\u5173\u8054\u5B50\u7A7A\u95F4</option>
          ${c.map(d=>`<option value="${V(d.id)}">${V(d.icon)} ${V(d.name)}</option>`).join("")}
        </select>
      </label>
      <label>\u6216\u76F4\u63A5\u6253\u5F00\u7269\u54C1\u95EA\u5361\uFF08\u53EF\u9009\uFF09
        <select name="itemId">
          <option value="0">\u4E0D\u5173\u8054\u5177\u4F53\u7269\u54C1</option>
          ${u.map(d=>`<option value="${d.id}">${V(d.name)} \xB7 ${V(d.loc)}</option>`).join("")}
        </select>
      </label>
      <button class="primary wide" type="submit">\u4FDD\u5B58\u6807\u6CE8\u70B9</button>
    </form>`);let h=s.querySelector("#pinForm");h.childSpaceId.onchange=()=>{if(h.childSpaceId.value&&!h.label.value.trim()){let d=c.find(f=>f.id===h.childSpaceId.value);d&&(h.label.value=d.name)}},h.itemId.onchange=()=>{if(Number(h.itemId.value)&&!h.label.value.trim()){let d=u.find(f=>f.id===Number(h.itemId.value));d&&(h.label.value=d.name)}},h.onsubmit=async d=>{d.preventDefault();let f=h.label.value.trim();if(!f)return;let g=h.childSpaceId.value||"",y=Number(h.itemId.value)||0,m={id:`pin-${Date.now().toString(36)}`,x:Number(e.toFixed(4)),y:Number(t.toFixed(4)),label:f,childSpaceId:g,itemId:y},p=new Date().toISOString();await a(_=>({..._,spaces:_.spaces.map(w=>w.id===n.id?{...w,updatedAt:p,pins:[...w.pins||[],m]}:w)}),"\u5DF2\u6DFB\u52A0\u5B9E\u666F\u6807\u6CE8\u70B9")}}function Mi(n,e){od();let{getState:t,cardHtml:i,bindAllCards:s,onAddItemInSpace:r,onOpenItem:o,onMutate:a,toast:l}=e,c=t(),u=c.spaces||[],h=`
    <div class="spaceModeBar">
      <div class="viewSwitch" role="group" aria-label="\u7A7A\u95F4\u89C6\u56FE\u6A21\u5F0F">
        <button type="button" class="${Ji==="tree"?"on":""}" data-space-mode="tree">\u{1F4CB} \u7A7A\u95F4\u6811\u4E0E\u5B9E\u666F</button>
        <button type="button" class="${Ji==="room3d"?"on":""}" data-space-mode="room3d">\u{1F9CA} 3D \u865A\u62DF\u623F\u95F4</button>
      </div>
      <button type="button" class="soft slim" id="scanBoxQrBtn">\u{1F4F7} \u626B\u7801\u627E\u7BB1</button>
      ${Ji==="room3d"?`<div class="row wrapRow" style="margin:0">
              <select id="roomStyleSelect" aria-label="\u623F\u95F4\u5149\u7167\u98CE\u683C" style="width:auto;padding:7px 10px;font-size:13px">
                <option value="auto" ${da==="auto"?"selected":""}>\u81EA\u52A8\u98CE\u683C</option>
                ${Object.entries(Cl).map(([x,M])=>`<option value="${x}" ${da===x?"selected":""}>${M.label}</option>`).join("")}
              </select>
              <button type="button" class="soft slim" id="roomZoomOut">\uFF0D</button>
              <button type="button" class="soft slim" id="roomZoomIn">\uFF0B</button>
              <button type="button" class="soft slim" id="roomReset">\u91CD\u7F6E\u4FEF\u77B0</button>
            </div>`:""}
    </div>`;if(Ji==="room3d"){let x=da==="auto"?document.documentElement.dataset.theme==="dark"?"cyber":"warm":da;n.innerHTML=`
      ${h}
      <div class="roomShell">
        <div id="roomCanvasHost" class="roomCanvasHost"></div>
        <div id="roomHud" class="roomHud">\u62D6\u52A8\u65CB\u8F6C 3D \u623F\u95F4 \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u51FB\u5C55\u54C1\u6253\u5F00 3D \u95EA\u5361 \xB7 \u70B9\u51FB\u5C55\u67DC\u805A\u7126\u7A7A\u95F4</div>
        <div id="roomFocusBar" class="roomFocusBar" hidden></div>
      </div>
      <div class="subSpaceChips" id="roomJumpBar" style="margin-top:12px"></div>`,n.querySelectorAll("[data-space-mode]").forEach(v=>{v.onclick=()=>{Ji=v.dataset.spaceMode,Mi(n,e)}}),n.querySelector("#roomStyleSelect").onchange=v=>{da=v.target.value,Mi(n,e)};let M=n.querySelector("#roomCanvasHost"),A=n.querySelector("#roomHud"),R=n.querySelector("#roomFocusBar"),S=n.querySelector("#roomJumpBar");try{Qi=Qm(M,c,{styleKey:x,onHoverText:v=>{A.textContent=v||"\u62D6\u52A8\u65CB\u8F6C 3D \u623F\u95F4 \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u51FB\u5C55\u54C1\u6253\u5F00 3D \u95EA\u5361 \xB7 \u70B9\u51FB\u5C55\u67DC\u805A\u7126\u7A7A\u95F4"},onSelectItem:v=>o(v.id),onSelectSpace:v=>{R.hidden=!1,R.innerHTML=`
            <span><b>${V(v.icon)} ${V(v.name)}</b> \xB7 ${v.items.length} \u4EF6\u7269\u54C1</span>
            <div class="row" style="margin:0">
              ${v.id?`<button type="button" class="soft slim" id="focusEnter2d">\u8FDB\u5165\u5E73\u9762\u7BA1\u7406</button>
                     <button type="button" class="primary slim" id="focusAddItem">+ \u5728\u6B64\u6DFB\u52A0</button>`:""}
            </div>`;let I=R.querySelector("#focusEnter2d");I&&(I.onclick=()=>{bn=v.id,Ji="tree",Mi(n,e)});let U=R.querySelector("#focusAddItem");U&&(U.onclick=()=>r(v.id,vt(u,v.id)))}}),n.querySelector("#roomZoomIn").onclick=()=>Qi?.zoom(1.18),n.querySelector("#roomZoomOut").onclick=()=>Qi?.zoom(.84),n.querySelector("#roomReset").onclick=()=>{R.hidden=!0,Qi?.resetView()},S.innerHTML=Qi.zones.map(v=>`<button type="button" class="spaceChip" data-focus-zone="${V(v.id)}"><span>${V(v.icon)}</span><b>${V(v.name)}</b><small>${v.items.length} \u4EF6</small></button>`).join(""),S.querySelectorAll("[data-focus-zone]").forEach(v=>{v.onclick=()=>Qi?.focusZone(v.dataset.focusZone)})}catch(v){M.innerHTML=`<p class="hint" style="padding:48px 16px">${V(v?.message||"\u5F53\u524D\u8BBE\u5907\u65E0\u6CD5\u6E32\u67D3 3D \u623F\u95F4\uFF0C\u8BF7\u5207\u6362\u81F3\u300C\u7A7A\u95F4\u6811\u4E0E\u5B9E\u666F\u300D\u89C6\u56FE\u3002")}</p>`}return}bn&&!u.some(x=>x.id===bn)&&(bn="");let d=bn?u.find(x=>x.id===bn):null,f=u.filter(x=>(x.parentId||null)===(d?d.id:null)),g=d?c.items.filter(x=>ci(x,u,d.id)):c.items,y=d?`<div class="spaceCrumb">
        <button type="button" data-space="">\u{1F3E0} \u6211\u7684\u5BB6</button>
        ${(()=>{let x=[],M=d,A=new Map(u.map(S=>[S.id,S])),R=new Set;for(;M&&!R.has(M.id);)R.add(M.id),x.unshift(M),M=M.parentId?A.get(M.parentId):null;return x.map((S,v)=>`<span>\u203A</span><button type="button" class="${v===x.length-1?"current":""}" data-space="${V(S.id)}">${V(S.icon)} ${V(S.name)}</button>`).join("")})()}
      </div>`:'<div class="spaceCrumb"><span class="current">\u{1F3E0} \u6211\u7684\u5BB6 \xB7 \u5168\u90E8\u7A7A\u95F4</span></div>',m=d?.hasPhoto?Wn("space-photo",d.id):"",p=d?`<div class="spacePhotoCard">
        <div class="row between wrapRow">
          <h3>\u5B9E\u666F\u7167\u7247\u4E0E\u4F4D\u7F6E\u6807\u6CE8</h3>
          <div class="row wrapRow" style="margin:0">
            <button type="button" class="soft slim" id="uploadSpacePhoto">${d.hasPhoto?"\u66F4\u6362\u5B9E\u666F\u56FE":"\u4E0A\u4F20\u5B9E\u666F\u56FE"}</button>
            ${d.hasPhoto?`<button type="button" class="soft slim ${In?"on":""}" id="togglePinMode">${In?"\u9000\u51FA\u6807\u6CE8\u6A21\u5F0F":"\u70B9\u51FB\u56FE\u7247\u6807\u6CE8"}</button>
                  <button type="button" class="soft slim danger" id="removeSpacePhoto">\u79FB\u9664\u7167\u7247</button>`:""}
          </div>
        </div>
        ${d.hasPhoto?`<p class="scanHelp">${In?"\u{1F4CD} \u6807\u6CE8\u6A21\u5F0F\u5DF2\u5F00\u542F\uFF1A\u76F4\u63A5\u70B9\u51FB\u7167\u7247\u4E0A\u7684\u62BD\u5C49\u3001\u9694\u5C42\u6216\u7269\u54C1\u533A\u57DF\u5373\u53EF\u6DFB\u52A0\u6807\u6CE8\u70B9\u3002":"\u70B9\u51FB\u7167\u7247\u4E0A\u7684\u6807\u6CE8\u70B9\u53EF\u76F4\u63A5\u8FDB\u5165\u5B50\u7A7A\u95F4\u6216\u6253\u5F00\u5BF9\u5E94\u7269\u54C1\u95EA\u5361\u3002"}</p>
              <div class="spaceStage ${In?"pinning":""}" id="spaceStage">
                <img id="spacePhotoImg" src="${m}" alt="${V(d.name)} \u5B9E\u666F\u7167\u7247">
                ${(d.pins||[]).map(x=>`<div class="pinMarker" style="left:${x.x*100}%;top:${x.y*100}%">
                      <button type="button" class="pinDot" data-pin-id="${V(x.id)}" data-pin-space="${V(x.childSpaceId||"")}" data-pin-item="${x.itemId||0}">
                        <span class="pinPulse"></span>
                        <span class="pinLabel">${V(x.label)}</span>
                      </button>
                      ${In?`<button type="button" class="pinDel" data-del-pin="${V(x.id)}" aria-label="\u5220\u9664\u6807\u6CE8">\xD7</button>`:""}
                    </div>`).join("")}
              </div>`:'<p class="scanHelp">\u4E3A\u623F\u95F4\u3001\u8863\u67DC\u6216\u62BD\u5C49\u62CD\u4E00\u5F20\u5B9E\u666F\u7167\u7247\uFF0C\u5373\u53EF\u5728\u7167\u7247\u4E0A\u76F4\u63A5\u6253\u70B9\u6807\u6CE8\u6BCF\u4E2A\u62BD\u5C49\u548C\u7269\u54C1\u7684\u4F4D\u7F6E\u3002</p>'}
      </div>`:"";n.innerHTML=`
    ${h}
    <div class="spacesLayout">
      <aside class="spaceTreePanel">
        <div class="row between">
          <h3>\u{1F3E0} \u7A7A\u95F4\u7ED3\u6784</h3>
          <button type="button" class="soft slim" id="addRootSpace">+ \u623F\u95F4</button>
        </div>
        <div class="spaceTree">
          <button type="button" class="spaceNode ${bn?"":"on"}" data-space="" style="--depth:0">
            <span class="spaceIcon">\u{1F3E0}</span>
            <span class="spaceName">\u5168\u90E8\u7A7A\u95F4</span>
            <small class="spaceCount">${c.items.length}</small>
          </button>
          ${eg(u,c.items)}
        </div>
      </aside>
      <div class="spaceDetailPanel">
        <div class="spaceHeader">
          ${y}
          <div class="row wrapRow" style="margin:0">
            ${d?`<button type="button" class="soft slim" id="genSpaceQr">\u{1F3F7}\uFE0F \u7BB1\u8D34\u4E8C\u7EF4\u7801</button>
                   <button type="button" class="soft slim" id="addChildSpace">+ \u5B50\u7A7A\u95F4</button>
                   <button type="button" class="soft slim" id="editSpaceBtn">\u7F16\u8F91</button>
                   <button type="button" class="soft slim danger" id="delSpaceBtn">\u5220\u9664</button>
                   <button type="button" class="primary slim" id="addItemHere">${$t(3)}\u5728\u6B64\u6DFB\u52A0\u7269\u54C1</button>`:`<button type="button" class="primary slim" id="addTopSpace">${$t(3)}\u65B0\u5EFA\u623F\u95F4</button>`}
          </div>
        </div>

        ${p}

        ${f.length?`<div class="subSpaces">
                <h4>${d?"\u4E0B\u7EA7\u533A\u57DF":"\u623F\u95F4\u5217\u8868"}\uFF08${f.length}\uFF09</h4>
                <div class="subSpaceChips">
                  ${f.map(x=>{let M=c.items.filter(A=>ci(A,u,x.id)).length;return`<button type="button" class="spaceChip" data-space="${V(x.id)}">
                        <span>${V(x.icon)}</span>
                        <b>${V(x.name)}</b>
                        <small>${M} \u4EF6</small>
                      </button>`}).join("")}
                </div>
              </div>`:""}

        <div class="spaceItemsBlock">
          <h4>${d?`\u300C${V(d.name)}\u300D\u5185\u7684\u7269\u54C1`:"\u5168\u90E8\u7269\u54C1"}\uFF08${g.length}\uFF09</h4>
          ${g.length?`<div class="grid">${g.map(i).join("")}</div>`:'<p class="hint">\u8FD9\u4E2A\u7A7A\u95F4\u8FD8\u6CA1\u6709\u6536\u5F55\u7269\u54C1\uFF0C\u70B9\u4E0A\u65B9\u300C\u5728\u6B64\u6DFB\u52A0\u7269\u54C1\u300D\u5373\u53EF\u5FEB\u901F\u5F55\u5165\u3002</p>'}
        </div>
      </div>
    </div>`,s(),d?.hasPhoto&&!m&&li("space-photo",d.id).then(x=>{let M=n.querySelector("#spacePhotoImg");M&&x&&(M.src=x)}),n.querySelectorAll("[data-space-mode]").forEach(x=>{x.onclick=()=>{Ji=x.dataset.spaceMode,Mi(n,e)}});let _=n.querySelector("#scanBoxQrBtn");_&&(_.onclick=()=>jm({modal:e.modal,openModal:e.openModal,spaces:u,toast:l,onFoundSpace:x=>{bn=x,Ji="tree",Mi(n,e)}})),n.querySelectorAll("[data-space]").forEach(x=>{x.onclick=()=>{bn=x.dataset.space||"",In=!1,Mi(n,e)}});let w=n.querySelector("#addRootSpace");w&&(w.onclick=()=>no(e,{defaultParentId:null}));let b=n.querySelector("#addTopSpace");if(b&&(b.onclick=()=>no(e,{defaultParentId:null})),d){let x=n.querySelector("#genSpaceQr");x&&(x.onclick=()=>{let S=u.findIndex(v=>v.id===d.id)+1;Zm(d,{pathLabel:vt(u,d.id),itemCount:g.length,boxNumber:S,modal:e.modal,openModal:e.openModal,toast:l})}),n.querySelector("#addChildSpace").onclick=()=>no(e,{defaultParentId:d.id}),n.querySelector("#editSpaceBtn").onclick=()=>no(e,{editSpace:d}),n.querySelector("#delSpaceBtn").onclick=async()=>{let S=Ma(u,d.id);confirm(`\u786E\u8BA4\u5220\u9664\u7A7A\u95F4\u300C${d.name}\u300D${S.size>1?`\u53CA\u5176 ${S.size-1} \u4E2A\u5B50\u7A7A\u95F4`:""}\uFF1F\u5176\u4E2D\u7684\u7269\u54C1\u4E0D\u4F1A\u88AB\u5220\u9664\u3002`)&&(bn=d.parentId||"",In=!1,await a(v=>({...v,spaces:v.spaces.filter(I=>!S.has(I.id)),items:v.items.map(I=>S.has(I.spaceId)?{...I,spaceId:""}:I)}),`\u5DF2\u5220\u9664\u7A7A\u95F4\u300C${d.name}\u300D`))},n.querySelector("#addItemHere").onclick=()=>r(d.id,vt(u,d.id)),n.querySelector("#uploadSpacePhoto").onclick=()=>{let S=document.createElement("input");S.type="file",S.accept="image/*",S.onchange=async()=>{if(S.files?.length)try{let v=await createImageBitmap(S.files[0]),I=document.createElement("canvas"),U=Math.min(1,1600/Math.max(v.width,v.height));I.width=Math.max(1,Math.round(v.width*U)),I.height=Math.max(1,Math.round(v.height*U)),I.getContext("2d").drawImage(v,0,0,I.width,I.height),v.close();let E=await Gn(I,"image/webp",.88),L=new Date().toISOString();await a(N=>({...N,spaces:N.spaces.map(B=>B.id===d.id?{...B,hasPhoto:!0,updatedAt:L}:B)}),"\u5DF2\u4E0A\u4F20\u7A7A\u95F4\u5B9E\u666F\u7167\u7247",{spaceMediaChange:{spaceId:d.id,photo:E}})}catch{l("\u65E0\u6CD5\u8BFB\u53D6\u56FE\u7247\uFF0C\u8BF7\u6362\u7528 JPG \u6216 PNG")}},S.click()};let M=n.querySelector("#togglePinMode");M&&(M.onclick=()=>{In=!In,Mi(n,e)});let A=n.querySelector("#removeSpacePhoto");A&&(A.onclick=async()=>{In=!1;let S=new Date().toISOString();await a(v=>({...v,spaces:v.spaces.map(I=>I.id===d.id?{...I,hasPhoto:!1,updatedAt:S,pins:[]}:I)}),"\u5DF2\u79FB\u9664\u7A7A\u95F4\u7167\u7247",{spaceMediaChange:{spaceId:d.id,photo:null}})});let R=n.querySelector("#spaceStage");R&&(R.onclick=S=>{if(!In||S.target.closest(".pinMarker"))return;let I=R.querySelector("#spacePhotoImg").getBoundingClientRect();if(!I.width||!I.height)return;let U=Math.max(.03,Math.min(.97,(S.clientX-I.left)/I.width)),E=Math.max(.03,Math.min(.97,(S.clientY-I.top)/I.height));Qb(d,U,E,e)},R.querySelectorAll(".pinDot").forEach(S=>{S.onclick=v=>{if(v.stopPropagation(),In)return;let I=S.dataset.pinSpace,U=Number(S.dataset.pinItem);I?(bn=I,Mi(n,e)):U?o(U):l(`\u4F4D\u7F6E\u6807\u6CE8\uFF1A${S.querySelector(".pinLabel")?.textContent||""}`)}}),R.querySelectorAll("[data-del-pin]").forEach(S=>{S.onclick=async v=>{v.stopPropagation();let I=S.dataset.delPin,U=new Date().toISOString();await a(E=>({...E,spaces:E.spaces.map(L=>L.id===d.id?{...L,updatedAt:U,pins:(L.pins||[]).filter(N=>N.id!==I)}:L)}),"\u5DF2\u5220\u9664\u6807\u6CE8\u70B9")}}))}}var xe=n=>document.querySelector(n),dt=xe("dialog"),ng=xe("main"),fa=xe("#toast"),hd=matchMedia("(prefers-reduced-motion: reduce)"),eS=matchMedia("(pointer: coarse)"),ig=matchMedia("(prefers-color-scheme: dark)"),tS=[{id:"home",label:"\u9996\u9875",iconIndex:9},{id:"0",label:"\u6536\u85CF\u518C",iconIndex:0},{id:"spaces",label:"\u7A7A\u95F4",iconIndex:10},{id:"1",label:"\u5230\u671F\u63D0\u9192",iconIndex:1},{id:"2",label:"\u5907\u5FD8\u5F55",iconIndex:2}],ge=null,nt="home",Sn="\u5168\u90E8",hn="\u5168\u90E8\u72B6\u6001",si="\u5168\u90E8\u8303\u56F4",un="\u5168\u90E8\u4F4D\u7F6E",_s=!1,Ti="recent",vs="grid",wi=0,Ht="",pa="",Rl=!1,Pn=!1,sg=!1,_t=new Set,cd=null,Il=null,ma=null;function Ut(n,e=null){if(clearTimeout(cd),Il=e,fa.replaceChildren(),!n)return;let t=document.createElement("span");if(t.textContent=n,fa.append(t),e){let i=document.createElement("button");i.type="button",i.className="undoBtn",i.textContent="\u64A4\u9500",i.onclick=async()=>{let s=Il;Il=null,clearTimeout(cd),fa.replaceChildren(),s&&await s()},fa.append(i)}cd=setTimeout(()=>{Il=null,fa.replaceChildren()},e?6500:2800)}function es(n){return ge.items.find(e=>e.id===Number(n))}function dd(){let n=ge.items.map(t=>t.loc.trim()).filter(Boolean),e=(ge.spaces||[]).map(t=>vt(ge.spaces,t.id)).filter(Boolean);return[...new Set([...n,...e])].sort((t,i)=>t.localeCompare(i,"zh-CN"))}function Vn(n,e){dt.onclose=null,dt.classList.remove("viewer"),dt.innerHTML=`<div class="row between"><h2>${V(n)}</h2><button aria-label="\u5173\u95ED" id="close">${$t(7)}</button></div>${e}`,xe("#close").onclick=()=>dt.close(),dt.showModal(),dt.scrollTop=0}dt.addEventListener("click",n=>{n.target===dt&&dt.close()});async function bt(n,e="",t={}){let{added:i=!1,mediaChanges:s=null,spaceMediaChange:r=null,keepModal:o=!1,undoAction:a=null}=t;try{return ge=await Vd(n,{mediaChanges:s,spaceMediaChange:r}),!o&&dt.open&&dt.close(),Ln(),i&&nS(),e&&Ut(e,a),to(ge),ge}catch(l){return Ut("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u7A7A\u95F4\uFF1A"+(l?.message||"")),null}}function nS(){let n=xe(".card");n&&(n.getBoundingClientRect().top<0&&window.scrollTo(0,0),!hd.matches&&(n.classList.add("arrive"),n.addEventListener("animationend",e=>{e.animationName==="arrive"&&n.classList.remove("arrive")})))}function Pl(n,e){if(!e)return!0;let t=ge.notes.filter(i=>i.link===n.id).map(i=>i.text).join(" ");return[n.name,n.loc,n.cat,n.memo||"",n.lentTo||"",t].join(" ").toLowerCase().includes(e)}function rg(n){let e=Sn==="\u5168\u90E8"||n.cat===Sn||Sn==="\u7279\u522B\u6536\u85CF"&&n.fav,t=un==="\u5168\u90E8\u4F4D\u7F6E"||n.loc===un;if(!e||!t)return!1;if(hn!=="\u5168\u90E8\u72B6\u6001"){let i=ts(n,ge.dueThreshold||30);if(hn==="expiring"||hn==="expired"){if(i.key!==hn)return!1}else if((n.status||"normal")!==hn)return!1}return si==="shared"&&n.shared===!1||si==="private"&&n.shared!==!1||si.startsWith("owner:")&&(n.owner||"\u6211")!==si.slice(6)?!1:Pl(n,Ht.trim().toLowerCase())}function iS(n){let e=[...n];return Ti==="due"?e.sort((t,i)=>Vt(wt(t,ge.dueThreshold).date)-Vt(wt(i,ge.dueThreshold).date)):Ti==="name"?e.sort((t,i)=>t.name.localeCompare(i.name,"zh-CN")):Ti==="loc"?e.sort((t,i)=>t.loc.localeCompare(i.loc,"zh-CN")||t.name.localeCompare(i.name,"zh-CN")):Ti==="cat"&&e.sort((t,i)=>t.cat.localeCompare(i.cat,"zh-CN")||t.name.localeCompare(i.name,"zh-CN")),e}function og(){let n=ge?.theme||"auto",e=n==="auto"?ig.matches?"dark":"light":n;document.documentElement.dataset.theme=e;let t=xe("#themeBtn");t&&(t.textContent=e==="dark"?"\u2600\uFE0F":"\u{1F319}",t.title=e==="dark"?"\u5207\u6362\u6D45\u8272\u6A21\u5F0F":"\u5207\u6362\u6DF1\u8272\u6A21\u5F0F")}ig.addEventListener("change",()=>og());function io(n){let e=_t.has(n.id),t=Pn&&nt===0;return`<article class="card ${n.finish||"prism"} ${t&&e?"picked":""}" style="${jh(n)}">
    <div class="face">
      <button class="open" data-show="${n.id}">
        <div class="serial"><b>\u2726</b> #${String(n.id).padStart(4,"0")}</div>
        ${Tl(n,{preferFull:!1,dueThreshold:ge.dueThreshold})}
        <div class="name">${V(n.name)}</div>
        <span class="loc">${$t(6)}${V(n.loc)}</span>
      </button>
      ${t?`<button class="pickBox ${e?"checked":""}" aria-label="\u9009\u62E9\u7269\u54C1" aria-pressed="${e}" data-pick="${n.id}">${e?"\u2713":""}</button>`:`<button class="fav ${n.fav?"liked":""}" aria-label="\u7279\u522B\u6536\u85CF" aria-pressed="${!!n.fav}" data-fav="${n.id}">${$t(5)}</button>`}
    </div>
  </article>`}function fd(){document.querySelectorAll(".card").forEach(n=>Jh(n,hd))}function sS(){if(sg)return"";let n=location.protocol==="file:",e=ge.items.some(t=>!t.demo);return n&&e?`<div class="migrationBanner">
      <span>\u5F53\u524D\u4EE5\u672C\u5730\u6587\u4EF6 (file://) \u6253\u5F00\u3002\u82E5\u6539\u7528\u300C\u542F\u52A8mythings.cmd\u300D(127.0.0.1)\uFF0C\u9700\u5148\u5BFC\u51FA\u8FC1\u79FB\u5305\u518D\u5BFC\u5165\u3002</span>
      <div class="row" style="margin:0">
        <button type="button" class="soft slim" id="quickExportMigrate">\u4E00\u952E\u5BFC\u51FA\u8FC1\u79FB\u5305</button>
        <button type="button" class="soft slim" id="dismissBanner">\u77E5\u9053\u4E86</button>
      </div>
    </div>`:!n&&!e&&ge.notes.length===0?`<div class="migrationBanner">
      <span>\u6B22\u8FCE\u4F7F\u7528\u672C\u5730\u670D\u52A1\u5165\u53E3\uFF01\u5982\u679C\u4F60\u4E4B\u524D\u76F4\u63A5\u6253\u5F00\u8FC7 index.html \u5E76\u5F55\u5165\u8FC7\u7269\u54C1\uFF0C\u53EF\u4ECE\u65E7\u9875\u9762\u5BFC\u51FA\u540E\u5728\u6B64\u5BFC\u5165\u3002</span>
      <div class="row" style="margin:0">
        <button type="button" class="soft slim" id="openSettingsFromBanner">\u524D\u5F80\u5BFC\u5165\u8FC1\u79FB\u5305</button>
        <button type="button" class="soft slim" id="dismissBanner">\u77E5\u9053\u4E86</button>
      </div>
    </div>`:""}function ag(n,e){n&&(n.onclick=()=>{if(ma){ma(),ma=null,n.classList.remove("listening");return}if(!Ud()){Ut("\u5F53\u524D\u6D4F\u89C8\u5668\u6682\u4E0D\u652F\u6301\u8BED\u97F3\u641C\u7D22\uFF0C\u5EFA\u8BAE\u4F7F\u7528 Edge / Chrome");return}n.classList.add("listening"),Ut("\u6B63\u5728\u8046\u542C\uFF0C\u8BF7\u8BF4\u51FA\u4F60\u60F3\u627E\u7684\u7269\u54C1\u6216\u95EE\u9898\u2026"),ma=Bd({onInterim:t=>e(t,!1),onResult:t=>e(t,!0),onError:t=>Ut(t),onEnd:()=>{ma=null,n.classList.remove("listening")}})})}function ga(n){let e=ge.notes.filter(p=>!p.done).sort((p,_)=>(p.when||"z").localeCompare(_.when||"z")),t=ge.items.filter(p=>p.status==="lent"||p.status==="lost"),i=n.length+e.length+t.length,s=Ht.trim(),r=s.toLowerCase(),o=s?(()=>{let _=zl(s)?Hl(s,ge):null,w=_?_.items:ge.items.filter(x=>Pl(x,r)),b=_?_.notes:[];return`<div class="homeBlock">
          ${_?`<div class="nlAnswerCard">
                  <div class="nlHead">
                    <span>\u2728 \u667A\u80FD\u67E5\u7269\u56DE\u7B54</span>
                    <div class="row" style="margin:0">
                      ${w[0]?'<button type="button" class="primary slim" id="nlFindFirst">\u{1F9ED} \u7ACB\u5373\u5BFB\u627E</button>':""}
                      <button type="button" class="soft slim" id="clearHomeQuery">\u6E05\u9664</button>
                    </div>
                  </div>
                  <p class="nlText">${V(_.answer)}</p>
                </div>`:`<div class="row between">
                  <h3>\u{1F50D} \u641C\u7D22\u7ED3\u679C\uFF08${w.length}\uFF09</h3>
                  <div class="row" style="margin:0">
                    ${w[0]?'<button type="button" class="primary slim" id="nlFindFirst">\u{1F9ED} \u5BFB\u627E\u9996\u4E2A\u7ED3\u679C</button>':""}
                    <button type="button" class="soft slim" id="goGallerySearch">\u5728\u6536\u85CF\u518C\u4E2D\u7B5B\u9009 \u2192</button>
                  </div>
                </div>`}
          ${w.length?`<div class="grid">${w.map(io).join("")}</div>`:b.length||_?"":'<p class="hint">\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u7269\u54C1\uFF0C\u8BD5\u8BD5\u6362\u4E2A\u5173\u952E\u8BCD\u3002</p>'}
          ${b.length?`<div style="margin-top:12px">${b.map(x=>`<div class="entry compact">
                      <button data-note="${x.id}">
                        <span class="${x.done?"done":""}">\u25CB ${V(x.text)}<small>${x.when?V(x.when.replace("T"," ")):"\u65E0\u8BA1\u5212\u65F6\u95F4"}</small></span>
                      </button>
                      <button class="soft slim" data-toggle="${x.id}">${x.done?"\u64A4\u9500":"\u5B8C\u6210"}</button>
                    </div>`).join("")}</div>`:""}
        </div>`})():"",a=ge.items.slice(0,4),l=(ge.spaces||[]).filter(p=>!p.parentId).slice(0,6);xe("section").innerHTML=`
    <div class="homeHero">
      <div class="homeHeroTop">
        <div>
          <h2>${Rd()} \u{1F44B}</h2>
          <p class="heroSub">${i?`\u4ECA\u5929\u6709 <b>${i}</b> \u4EF6\u4E8B\u60C5\u9700\u8981\u5173\u6CE8`:"\u4E00\u5207\u4E95\u4E95\u6709\u6761\uFF0C\u4ECA\u5929\u6CA1\u6709\u7D27\u6025\u63D0\u9192"}</p>
        </div>
        <div class="search homeSearch">
          ${$t(4)}
          <input type="search" id="homeSearchInput" placeholder="\u641C\u7269\u54C1\uFF0C\u6216\u76F4\u63A5\u95EE\uFF1A\u8033\u673A\u5728\u54EA\uFF1F\u54EA\u4E9B\u5316\u5986\u54C1\u4E0B\u4E2A\u6708\u8FC7\u671F\uFF1F" value="${V(Ht)}">
          <button type="button" class="voiceBtn" id="homeVoiceBtn" aria-label="\u8BED\u97F3\u641C\u7D22" title="\u8BED\u97F3\u641C\u7D22">\u{1F399}\uFE0F</button>
        </div>
      </div>
      ${s?"":`<div class="quickActionRow">
              <button type="button" class="primary slim" id="homeQuickAdd">\u26A1 5 \u79D2\u5FEB\u901F\u8BB0\u5F55</button>
              <button type="button" class="soft slim" id="homeBatchCapture">\u{1F4F7} \u8FDE\u7EED\u62CD\u7167\u6279\u91CF\u5165\u5E93</button>
              <button type="button" class="soft slim" id="homeRestockBtn">\u{1F6D2} \u8865\u8D27\u6E05\u5355${Al(ge).needCount?` (${Al(ge).needCount})`:""}</button>
            </div>
            <div class="nlPrompts">
              ${Nd.map(p=>`<button type="button" class="promptChip" data-nl-prompt="${V(p)}">${V(p)}</button>`).join("")}
            </div>`}
    </div>

    ${o}

    <div class="statGrid">
      <button type="button" class="statCard" data-page="0">
        <span class="statNum">${ge.items.length}</span>
        <span class="statLabel">\u5168\u90E8\u7269\u54C1</span>
      </button>
      <button type="button" class="statCard warn" data-page="1">
        <span class="statNum">${n.length}</span>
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
            ${a.length?`<div class="grid">${a.map(io).join("")}</div>`:'<p class="hint">\u8FD8\u6CA1\u6709\u6536\u85CF\u7269\u54C1\uFF0C\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u6DFB\u52A0\u7269\u54C1\u300D\u5236\u4F5C\u7B2C\u4E00\u5F20\u95EA\u5361\u5427\u3002</p>'}
          </div>`}

    <div class="homeColumns">
      <div class="homeBlock">
        <div class="row between">
          <h3>\u23F3 \u5373\u5C06\u8FC7\u671F</h3>
          <button type="button" class="soft slim" data-page="1">\u5168\u90E8 (${n.length})</button>
        </div>
        ${n.length?n.slice(0,4).map(({item:p,exp:_})=>`<div class="entry compact">
                    <button data-show="${p.id}">
                      <img src="${Si(p)}">
                      <span>${V(p.name)}<small>${V(p.loc)} \xB7 ${_.source==="pao"?"\u5F00\u5C01\u5230\u671F ":""}${_.date}</small></span>
                    </button>
                    <span class="danger">${Zt(_.date)}</span>
                  </div>`).join(""):'<p class="hint">\u6682\u65E0\u4E34\u671F\u6216\u8FC7\u671F\u7269\u54C1</p>'}
      </div>

      <div class="homeBlock">
        <div class="row between">
          <h3>\u{1F4DD} \u5F85\u529E\u5907\u5FD8</h3>
          <button type="button" class="soft slim" data-page="2">\u5168\u90E8 (${e.length})</button>
        </div>
        ${e.length?e.slice(0,4).map(p=>{let _=lo(p.repeat);return`<div class="entry compact">
                    <button data-note="${p.id}">
                      <span>\u25CB ${V(p.text)}${_.key!=="none"?`<em class="repeatBadge">\u{1F501} ${_.label}</em>`:""}<small>${p.when?V(p.when.replace("T"," ")):"\u65E0\u8BA1\u5212\u65F6\u95F4"}</small></span>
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
                    <b>${V(p.name)}</b>
                    <small>${p.status==="lent"?p.lentTo?`\u501F\u7ED9 ${V(p.lentTo)}`:"\u5DF2\u501F\u51FA":"\u627E\u4E0D\u5230"}</small>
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
        ${l.map(p=>`<button type="button" class="spaceChip" data-jump-space="${V(p.id)}">
              <span>${V(p.icon)}</span>
              <b>${V(p.name)}</b>
            </button>`).join("")}
      </div>
    </div>`,fd();let c=xe("#homeSearchInput");c.oninput=p=>{Ht=p.target.value,ga(n);let _=xe("#homeSearchInput");_&&(_.focus(),_.setSelectionRange(Ht.length,Ht.length))},ag(xe("#homeVoiceBtn"),p=>{Ht=p,ga(n)});let u=xe("#clearHomeQuery");u&&(u.onclick=()=>{Ht="",ga(n)});let h=xe("#nlFindFirst");h&&(h.onclick=()=>{let p=zl(s)?Hl(s,ge):null,_=p?p.items[0]:ge.items.find(w=>Pl(w,r));_&&cg(_)});let d=xe("#homeQuickAdd");d&&(d.onclick=()=>cS());let f=xe("#homeBatchCapture");f&&(f.onclick=()=>lS());let g=xe("#homeRestockBtn");g&&(g.onclick=()=>hS()),document.querySelectorAll("[data-nl-prompt]").forEach(p=>{p.onclick=()=>{Ht=p.dataset.nlPrompt,ga(n)}});let y=xe("#goGallerySearch");y&&(y.onclick=()=>{nt=0,Ln()}),document.querySelectorAll("[data-jump-space]").forEach(p=>{p.onclick=()=>{rd("tree"),ad(p.dataset.jumpSpace),nt="spaces",Ln()}});let m=xe("#enterRoom3dHome");m&&(m.onclick=()=>{rd("room3d"),nt="spaces",Ln()})}function Yt(){let n=ge.categories||Kt;Sn!=="\u5168\u90E8"&&Sn!=="\u7279\u522B\u6536\u85CF"&&!n.includes(Sn)&&(Sn="\u5168\u90E8");let e=dd();un!=="\u5168\u90E8\u4F4D\u7F6E"&&!e.includes(un)&&(un="\u5168\u90E8\u4F4D\u7F6E");let t=iS(ge.items.filter(rg)),i=_s?`<div class="locMenu" role="menu">
        <button type="button" class="${un==="\u5168\u90E8\u4F4D\u7F6E"?"on":""}" data-loc="\u5168\u90E8\u4F4D\u7F6E">\u5168\u90E8\u4F4D\u7F6E</button>
        ${e.map(h=>`<button type="button" class="${un===h?"on":""}" data-loc="${V(h)}">${V(h)}</button>`).join("")}
      </div>`:"",s=`
    <div class="filters">
      ${["\u5168\u90E8",...n,"\u7279\u522B\u6536\u85CF"].map(h=>`<button class="${Sn===h?"on":""}" data-filter="${V(h)}">${h==="\u7279\u522B\u6536\u85CF"?$t(5):""}${V(h)}</button>`).join("")}
    </div>
    <div class="subbar">
      <div class="locWrap">
        <button type="button" class="soft slim ${un!=="\u5168\u90E8\u4F4D\u7F6E"?"on":""}" id="locFilterBtn" aria-expanded="${_s}">${$t(6)}<span>${V(un)}</span></button>
        ${i}
      </div>
      <select id="statusSelect" aria-label="\u6309\u72B6\u6001\u7B5B\u9009">
        <option value="\u5168\u90E8\u72B6\u6001" ${hn==="\u5168\u90E8\u72B6\u6001"?"selected":""}>\u5168\u90E8\u72B6\u6001</option>
        ${Ms.map(h=>`<option value="${h.key}" ${hn===h.key?"selected":""}>${h.badge} ${h.label}</option>`).join("")}
        <option value="expiring" ${hn==="expiring"?"selected":""}>\u{1F7E0} \u5373\u5C06\u8FC7\u671F</option>
        <option value="expired" ${hn==="expired"?"selected":""}>\u{1F534} \u5DF2\u8FC7\u671F</option>
      </select>
      <select id="scopeSelect" aria-label="\u6309\u6210\u5458\u6216\u5171\u4EAB\u8303\u56F4\u7B5B\u9009">
        <option value="\u5168\u90E8\u8303\u56F4" ${si==="\u5168\u90E8\u8303\u56F4"?"selected":""}>\u5168\u90E8\u6210\u5458</option>
        <option value="shared" ${si==="shared"?"selected":""}>\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u4EC5\u5BB6\u5EAD\u5171\u4EAB</option>
        <option value="private" ${si==="private"?"selected":""}>\u{1F512} \u4EC5\u4E2A\u4EBA\u79C1\u5BC6</option>
        ${(ge.family?.members||["\u6211","\u5BB6\u4EBA"]).map(h=>`<option value="owner:${V(h)}" ${si===`owner:${h}`?"selected":""}>\u6210\u5458\uFF1A${V(h)}</option>`).join("")}
      </select>
      <select id="sortSelect" aria-label="\u6392\u5E8F\u65B9\u5F0F">
        <option value="recent" ${Ti==="recent"?"selected":""}>\u9ED8\u8BA4\u6392\u5E8F</option>
        <option value="due" ${Ti==="due"?"selected":""}>\u5230\u671F\u65F6\u95F4\u4F18\u5148</option>
        <option value="name" ${Ti==="name"?"selected":""}>\u6309\u540D\u79F0\u6392\u5E8F</option>
        <option value="loc" ${Ti==="loc"?"selected":""}>\u6309\u4F4D\u7F6E\u5206\u7EC4</option>
        <option value="cat" ${Ti==="cat"?"selected":""}>\u6309\u5206\u7C7B\u6392\u5E8F</option>
      </select>
      <div class="viewSwitch" role="group" aria-label="\u5207\u6362\u6D4F\u89C8\u6A21\u5F0F">
        <button type="button" class="${vs==="grid"?"on":""}" data-view="grid">\u7F51\u683C</button>
        <button type="button" class="${vs==="deck"?"on":""}" data-view="deck">\u5361\u5806</button>
        <button type="button" class="${vs==="timeline"?"on":""}" data-view="timeline">\u65F6\u95F4\u8F74</button>
      </div>
      <button type="button" class="soft slim ${Pn?"on":""}" id="toggleBatch">${Pn?"\u5B8C\u6210\u6279\u91CF":"\u6279\u91CF\u7BA1\u7406"}</button>
    </div>
    ${Pn?`<div class="batchBar">
            <span>\u5DF2\u9009 ${_t.size} \u9879</span>
            <button type="button" class="soft slim" id="batchAll">${_t.size===t.length&&t.length?"\u53D6\u6D88\u5168\u9009":"\u5168\u9009\u5F53\u524D"}</button>
            <button type="button" class="soft slim" id="batchMove" ${_t.size?"":"disabled"}>\u6279\u91CF\u6539\u4F4D\u7F6E</button>
            <button type="button" class="soft slim" id="batchCat" ${_t.size?"":"disabled"}>\u6279\u91CF\u6539\u5206\u7C7B</button>
            <button type="button" class="soft slim danger" id="batchDel" ${_t.size?"":"disabled"}>\u6279\u91CF\u5220\u9664</button>
          </div>`:""}`,r=ge.album||{title:"\u6211\u7684\u6536\u85CF",subtitle:"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361",cover:"aurora"},o=Id(r.cover),a=Aa(ge),l=`
    <div class="albumBanner" style="background:${o.grad}">
      <div>
        <div class="albumTitle">${V(r.title)}</div>
        <div class="albumSub">${V(r.subtitle)}</div>
      </div>
      <button type="button" class="albumPill" id="openAlbumSettings">\u{1F3C6} \u6210\u5C31 ${a.unlockedCount}/${a.totalCount} \xB7 \u81EA\u5B9A\u4E49\u5C01\u9762</button>
    </div>`,c="";if(!t.length)c='<p class="hint">\u8FD9\u91CC\u8FD8\u6CA1\u6709\u7269\u54C1\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u5206\u7C7B\u6216\u6DFB\u52A0\u4E00\u4EF6\u3002</p>';else if(vs==="deck")wi>=t.length&&(wi=0),wi<0&&(wi=t.length-1),c=`
      <div class="deckView">
        <div class="deckStage" id="deckStage">
          ${[0,1,2].map(d=>({item:t[(wi+d)%t.length],offset:d})).filter((d,f,g)=>g.findIndex(y=>y.item.id===d.item.id)===f).reverse().map(({item:d,offset:f})=>`<div class="deckSlot offset-${f}">${io(d)}</div>`).join("")}
        </div>
        <div class="deckControls">
          <button type="button" class="soft slim" id="deckPrev">\u2190 \u4E0A\u4E00\u5F20</button>
          <span class="deckCounter">${wi+1} / ${t.length}</span>
          <button type="button" class="soft slim" id="deckNext">\u4E0B\u4E00\u5F20 \u2192</button>
        </div>
      </div>`;else if(vs==="timeline"){let h=new Map;for(let f of t){let g=f.buy?f.buy.slice(0,7):"\u672A\u6807\u6CE8\u8D2D\u5165\u65E5\u671F";h.has(g)||h.set(g,[]),h.get(g).push(f)}c=`<div class="timelineList">
      ${[...h.keys()].sort((f,g)=>f==="\u672A\u6807\u6CE8\u8D2D\u5165\u65E5\u671F"?1:g==="\u672A\u6807\u6CE8\u8D2D\u5165\u65E5\u671F"?-1:g.localeCompare(f)).map(f=>`<div class="timelineGroup">
            <div class="timelineDate"><span>\u2726</span><b>${V(f)}</b><small>${h.get(f).length} \u4EF6</small></div>
            <div class="grid">${h.get(f).map(io).join("")}</div>
          </div>`).join("")}
    </div>`}else c='<div class="grid">'+t.map(io).join("")+"</div>";xe("section").innerHTML=l+s+c;let u=xe("#openAlbumSettings");if(u&&(u.onclick=()=>Ll()),document.querySelectorAll(".viewSwitch [data-view]").forEach(h=>{h.onclick=()=>{vs=h.dataset.view,vs!=="grid"&&(Pn=!1,_t.clear()),Yt()}}),vs==="deck"&&t.length){let h=()=>{wi=(wi+1)%t.length,Yt()},d=()=>{wi=(wi-1+t.length)%t.length,Yt()};xe("#deckNext").onclick=h,xe("#deckPrev").onclick=d;let f=xe("#deckStage"),g=null;f.onpointerdown=y=>{g=y.clientX},f.onpointerup=y=>{if(g===null)return;let m=y.clientX-g;g=null,m<-45?h():m>45&&d()}}xe("#locFilterBtn").onclick=h=>{h.stopPropagation(),_s=!_s,Yt()},document.querySelectorAll(".locMenu [data-loc]").forEach(h=>{h.onclick=d=>{d.stopPropagation(),un=h.dataset.loc,_s=!1,Yt()}}),xe("#statusSelect").onchange=h=>{hn=h.target.value,Yt()},xe("#scopeSelect").onchange=h=>{si=h.target.value,Yt()},xe("#sortSelect").onchange=h=>{Ti=h.target.value,Yt()},xe("#toggleBatch").onclick=()=>{Pn=!Pn,_t.clear(),Yt()},Pn&&(xe("#batchAll").onclick=()=>{_t.size===t.length&&t.length?_t.clear():t.forEach(h=>_t.add(h.id)),Yt()},xe("#batchMove").onclick=()=>rS(),xe("#batchCat").onclick=()=>oS(),xe("#batchDel").onclick=()=>pd(h=>_t.has(h.id),{skipConfirm:!1})),fd()}function rS(){let n=dd(),e=new Set(_t);Vn(`\u6279\u91CF\u4FEE\u6539\u4F4D\u7F6E\uFF08${e.size} \u4EF6\uFF09`,`<form id="batchForm">
      <label>\u65B0\u7684\u5B58\u653E\u4F4D\u7F6E
        <input name="loc" list="batchLocList" required maxlength="100" placeholder="\u4F8B\u5982 \u4E66\u623F\u7B2C\u4E8C\u5C42\u62BD\u5C49">
        <datalist id="batchLocList">${n.map(t=>`<option value="${V(t)}">`).join("")}</datalist>
      </label>
      <button class="primary wide" type="submit">\u786E\u8BA4\u4FEE\u6539</button>
    </form>`),xe("#batchForm").onsubmit=async t=>{t.preventDefault();let i=t.target.loc.value.trim();if(!i)return;let s=new Date().toISOString();Pn=!1,_t.clear(),await bt(r=>({...r,items:r.items.map(o=>{if(!e.has(o.id))return o;let a=o.loc!==i?[...o.locHistory||[],{from:o.loc,to:i,at:s}].slice(-30):o.locHistory||[];return{...o,loc:i,locHistory:a}})}),`\u5DF2\u66F4\u65B0 ${e.size} \u4EF6\u7269\u54C1\u7684\u4F4D\u7F6E`)}}function oS(){let n=new Set(_t);Vn(`\u6279\u91CF\u4FEE\u6539\u5206\u7C7B\uFF08${n.size} \u4EF6\uFF09`,`<form id="batchForm">
      <label>\u76EE\u6807\u5206\u7C7B
        <select name="cat">${ge.categories.map(e=>`<option>${V(e)}</option>`).join("")}</select>
      </label>
      <button class="primary wide" type="submit">\u786E\u8BA4\u4FEE\u6539</button>
    </form>`),xe("#batchForm").onsubmit=async e=>{e.preventDefault();let t=e.target.cat.value;Pn=!1,_t.clear(),await bt(i=>({...i,items:i.items.map(s=>n.has(s.id)?{...s,cat:t}:s)}),`\u5DF2\u5C06 ${n.size} \u4EF6\u7269\u54C1\u79FB\u81F3\u300C${t}\u300D`)}}function ld(){let n=pa.trim().toLowerCase(),e=[...ge.notes].filter(r=>{if(Rl&&r.done)return!1;if(!n)return!0;let o=es(r.link);return[r.text,r.when||"",o?.name||"",o?.loc||""].join(" ").toLowerCase().includes(n)}).sort((r,o)=>Number(r.done)-Number(o.done)||(r.when||"z").localeCompare(o.when||"z")),t=`
    <div class="subbar notesBar">
      <div class="search slimSearch">${$t(4)}<input id="noteSearch" type="search" placeholder="\u641C\u7D22\u5907\u5FD8\u6216\u5173\u8054\u7269\u54C1" value="${V(pa)}"></div>
      <button type="button" class="soft slim ${Rl?"on":""}" id="toggleTodoOnly">\u4EC5\u770B\u5F85\u529E</button>
      <button type="button" class="soft slim" id="exportNotesIcs">\u5BFC\u51FA .ics</button>
    </div>`,i=e.map(r=>{let o=lo(r.repeat),a=r.visibility==="family"?'<em class="visBadge">\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5171\u4EAB</em>':r.visibility==="member"?`<em class="visBadge">\u{1F464} ${V(r.visibleTo||"\u6210\u5458")}</em>`:"";return`<div class="entry">
        <button data-note="${r.id}">
          <span class="${r.done?"done":""}">${V(r.text)}${o.key!=="none"?`<em class="repeatBadge">\u{1F501} ${o.label}</em>`:""}${a}<small>${r.when?V(r.when.replace("T"," ")):""}</small></span>
        </button>
        ${es(r.link)?`<button data-show="${r.link}">${V(es(r.link).name)}</button>`:""}
        <button class="soft" data-toggle="${r.id}">${r.done?"\u64A4\u9500":"\u5B8C\u6210"}</button>
      </div>`}).join("");xe("section").innerHTML=t+(i||'<p class="hint">\u8FD8\u6CA1\u6709\u5339\u914D\u7684\u5907\u5FD8\uFF0C\u70B9\u51FB\u300C\u65B0\u5EFA\u5907\u5FD8\u300D\u8BB0\u5F55\u4E00\u4EF6\u4E8B</p>');let s=xe("#noteSearch");s.oninput=r=>{pa=r.target.value,ld();let o=xe("#noteSearch");o&&(o.focus(),o.setSelectionRange(pa.length,pa.length))},xe("#toggleTodoOnly").onclick=()=>{Rl=!Rl,ld()},xe("#exportNotesIcs").onclick=()=>{let r=La(ge);Ts(new Blob([r],{type:"text/calendar;charset=utf-8"}),`mythings-reminders-${ht()}.ics`),Ut("\u65E5\u5386\u6587\u4EF6\u5DF2\u5BFC\u51FA")}}function aS(n){let e=n.filter(y=>y.diff<0),t=n.filter(y=>y.diff>=0&&y.diff<=7),i=n.filter(y=>y.diff>7),s=ge.items.filter(y=>y.status==="lent"&&y.returnBy).map(y=>({item:y,diff:Vt(y.returnBy)})).sort((y,m)=>y.diff-m.diff),r=(y,m,p)=>p.length?`<div class="reminderGroup ${m}">
          <h3>${y}\uFF08${p.length}\uFF09</h3>
          ${p.map(({item:_,exp:w})=>`<div class="entry">
                <button data-show="${_.id}">
                  <img src="${Si(_)}">
                  <span>${V(_.name)}<small>${V(_.loc)} \xB7 ${w.source==="pao"?`\u5F00\u5C01\u5230\u671F ${w.date} (${_.paoMonths}M)`:`\u5305\u88C5\u5230\u671F ${w.date}`}</small></span>
                </button>
                <span class="danger">${Zt(w.date)}</span>
                <button type="button" class="soft slim" data-mark-used="${_.id}" title="\u6807\u8BB0\u4E3A\u5DF2\u7528\u5B8C\u5E76\u79FB\u51FA\u8FC7\u671F\u63D0\u9192">\u5DF2\u7528\u5B8C</button>
              </div>`).join("")}
        </div>`:"",o=s.length?`<div class="reminderGroup lent">
        <h3>\u{1F7E1} \u501F\u51FA\u5F52\u8FD8\u8DDF\u8E2A\uFF08${s.length}\uFF09</h3>
        ${s.map(({item:y})=>`<div class="entry">
              <button data-show="${y.id}">
                <img src="${Si(y)}">
                <span>${V(y.name)}<small>\u501F\u7ED9 ${V(y.lentTo||"\u672A\u586B\u5199")} \xB7 \u9884\u8BA1 ${y.returnBy} \u5F52\u8FD8</small></span>
              </button>
              <span class="danger">${Zt(y.returnBy)}</span>
              <button type="button" class="soft slim" data-mark-returned="${y.id}">\u5DF2\u5F52\u8FD8</button>
            </div>`).join("")}
      </div>`:"",a=po(ge),l=a.filter(y=>y.scheduleState==="scheduled"),c=a.filter(y=>y.scheduleState==="deferred"),h=`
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
        ${a.length?a.slice(0,12).map(y=>{let m=y.scheduleState==="scheduled"?"\u2713 \u5DF2\u6392\u7A0B":y.scheduleState==="deferred"?"\u23F3 \u987A\u5EF6":"\u5DF2\u8FC7\u70B9";return`<div class="field" style="padding:7px 0"><span>${V(y.title)} \xB7 ${V(y.body.split(`
`)[0].slice(0,32))} <small>[${m}]</small></span><b>${V(y.at.replace("T"," "))}</b></div>`}).join(""):'<p class="hint">\u5F53\u524D\u6CA1\u6709\u5F85\u89E6\u53D1\u7684\u63D0\u9192\u8BA1\u5212</p>'}
      </div>
    </details>`+r("\u{1F534} \u5DF2\u8FC7\u671F","expired",e)+r("\u{1F7E0} 7 \u5929\u5185\u7D27\u6025\u5904\u7406","urgent",t)+r("\u{1F7E1} \u5373\u5C06\u5230\u671F","upcoming",i)+o;xe("section").innerHTML=h||'<p class="hint">\u6682\u65E0\u4E34\u671F\u3001\u8FC7\u671F\u6216\u5F85\u5F52\u8FD8\u7269\u54C1</p>';let d=xe("#resyncNotifyBtn");d&&(d.onclick=async()=>{let y=await to(ge);Ut(`\u63D0\u9192\u961F\u5217\u5DF2\u5237\u65B0\uFF08\u5DF2\u6392\u7A0B ${y?.scheduled??l.length} \u6761\uFF09`)});let f=xe("#centerTestNotify");f&&(f.onclick=()=>{El()?Ut("\u5DF2\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5"):Ut("\u8BF7\u5728\u300C\u6570\u636E\u4E0E\u8BBE\u7F6E\u300D\u4E2D\u5148\u5F00\u542F\u901A\u77E5\u6743\u9650\uFF08\u9700 127.0.0.1 \u6216\u539F\u751F App\uFF09")});let g=xe("#openNotifySettings");g&&(g.onclick=()=>Ll())}function Ln(){nt!=="spaces"&&od(),og();let{items:n,notes:e}=ge,t=ge.dueThreshold||30,i=n.map(c=>{let u=c.status||"normal";if(u==="used"||u==="archived")return null;let h=wt(c,t);if(!h.date)return null;let d=Vt(h.date);return d>h.threshold?null:{item:c,exp:h,diff:d}}).filter(Boolean).sort((c,u)=>c.diff-u.diff);xe("nav").innerHTML=tS.map(c=>{let u=String(nt)===c.id,h=c.id==="1"&&i.length?`<small>${i.length}</small>`:"";return`<button class="${u?"on":""}" data-page="${c.id}">${$t(c.iconIndex)}<span>${c.label}</span>${h}</button>`}).join("");let s=nt===2?"\u65B0\u5EFA\u5907\u5FD8":nt==="spaces"?"\u65B0\u5EFA\u7A7A\u95F4":"\u6DFB\u52A0\u7269\u54C1";xe("#add").innerHTML=$t(3)+s;let r=nt==="home"?"":nt===0?`<h1>\u6211\u7684\u6536\u85CF<small>${n.length} \u4EF6\u7269\u54C1</small></h1>`:nt==="spaces"?`<h1>\u7A7A\u95F4\u7BA1\u7406<small>${(ge.spaces||[]).length} \u4E2A\u7A7A\u95F4</small></h1>`:nt===1?`<h1>\u5230\u671F\u63D0\u9192<small>${t} \u5929\u5185\u53CA\u5DF2\u8FC7\u671F</small></h1>`:`<h1>\u5907\u5FD8\u5F55<small>${e.filter(c=>!c.done).length} \u9879\u5F85\u529E</small></h1>`;ng.innerHTML=`
    ${sS()}
    ${r?`<div class="title">
            ${r}
            ${nt===0?`<div class="search">${$t(4)}<input type="search" placeholder="\u641C\u7D22\u7269\u54C1\u3001\u4F4D\u7F6E\u3001\u5206\u7C7B\u6216\u5907\u6CE8" value="${V(Ht)}"><button type="button" class="voiceBtn" id="galleryVoiceBtn" aria-label="\u8BED\u97F3\u641C\u7D22" title="\u8BED\u97F3\u641C\u7D22">\u{1F399}\uFE0F</button></div>`:""}
          </div>`:""}
    ${nt===1||nt===2?'<p class="hint">\u63D0\u9192\u4EC5\u5728\u5E94\u7528\u5185\u663E\u793A\uFF0C\u53EF\u5728\u300C\u6570\u636E\u4E0E\u8BBE\u7F6E\u300D\u4E2D\u5BFC\u51FA .ics \u65E5\u5386</p>':""}
    <section></section>
    <footer>
      <span>\u672C\u5730\u79BB\u7EBF\u5B58\u50A8</span>
      <button type="button" id="openSettings">${$t(8)}\u6570\u636E\u4E0E\u8BBE\u7F6E</button>
      ${n.some(c=>c.demo)?'<button type="button" id="clear">\u6E05\u9664\u793A\u4F8B\u7269\u54C1</button>':""}
    </footer>`;let o=xe("#dismissBanner");o&&(o.onclick=()=>{sg=!0,Ln()});let a=xe("#quickExportMigrate");a&&(a.onclick=async()=>{let c=await rr(ge,{includeMeshes:!1});Ts(new Blob([JSON.stringify(c)],{type:"application/json"}),Da()),Ut("\u8FC1\u79FB\u5907\u4EFD\u5305\u5DF2\u5BFC\u51FA\uFF0C\u53EF\u5728 127.0.0.1 \u9875\u9762\u5BFC\u5165")});let l=xe("#openSettingsFromBanner");l&&(l.onclick=()=>Ll()),nt==="home"?ga(i):nt===0?(xe(".search input").oninput=c=>{Ht=c.target.value,Yt()},ag(xe("#galleryVoiceBtn"),c=>{Ht=c;let u=xe(".search input");u&&(u.value=c),Yt()}),Yt()):nt==="spaces"?Mi(xe("section"),{modal:dt,getState:()=>ge,openModal:Vn,cardHtml:io,bindAllCards:fd,toast:Ut,onMutate:bt,onOpenItem:c=>so(es(c)),onAddItemInSpace:(c,u)=>ya({spaceId:c,loc:u})}):nt===1?aS(i):ld()}async function pd(n,{skipConfirm:e=!1}={}){let t=ge.items.filter(n);if(!t.length||!e&&!confirm(`\u786E\u8BA4\u5220\u9664\u8FD9 ${t.length} \u4EF6\u7269\u54C1\uFF1F\u5173\u8054\u5907\u5FD8\u4F1A\u4FDD\u7559\uFF0C\u5220\u9664\u540E\u53EF\u7ACB\u5373\u64A4\u9500\u3002`))return;let i=new Map;for(let o of t)i.set(o.id,await Gd(o.id));let s=new Set(t.map(o=>o.id)),r=new Map;for(let o of ge.notes)s.has(o.link)&&r.set(o.id,o.link);Pn=!1,_t.clear(),await bt(o=>({...o,items:o.items.filter(a=>!s.has(a.id)),notes:o.notes.map(a=>s.has(a.link)?{...a,link:0}:a)}),`\u5DF2\u5220\u9664 ${t.length} \u4EF6\u7269\u54C1`,{undoAction:async()=>{ge=await $d(t,r,i),Ln(),Ut("\u5DF2\u6062\u590D\u5220\u9664\u7684\u7269\u54C1")}})}function cS(){uf({modal:dt,getState:()=>ge,openModal:Vn,toast:Ut,onCommitMutate:async(n,e,t)=>(nt=0,Sn="\u5168\u90E8",hn="\u5168\u90E8\u72B6\u6001",si="\u5168\u90E8\u8303\u56F4",un="\u5168\u90E8\u4F4D\u7F6E",Ht="",bt(n,e,t)),onSwitchFullEdit:n=>ya(n)})}function lS(){hf({modal:dt,getState:()=>ge,openModal:Vn,toast:Ut,onStateUpdated:(n,e)=>{ge=n,nt=0,Sn="\u5168\u90E8",hn="\u5168\u90E8\u72B6\u6001",si="\u5168\u90E8\u8303\u56F4",un="\u5168\u90E8\u4F4D\u7F6E",Ht="",Ln(),Ut(e)}})}function cg(n){n&&km(n,{modal:dt,getState:()=>ge,openModal:Vn,toast:Ut,onCommitMutate:bt,onOpenDetail:e=>so(es(e.id)||e)})}async function lg(n,e,t=!1){let i=new Date().toISOString(),s=await bt(r=>({...r,items:r.items.map(o=>{if(o.id!==n)return o;let a=Math.max(0,Math.round(Number(o.qty??1))+e),l=a===0?"used":o.status==="used"&&a>0?"normal":o.status||"normal";return{...o,qty:a,status:l,updatedAt:i}})}),"",{keepModal:!0});if(t&&s){let r=s.items.find(o=>o.id===n);r&&(so(r),dt.querySelector("#flip")?.click())}}async function uS(n){let e=new Date().toISOString();await bt(t=>({...t,items:t.items.map(i=>{if(i.id!==n)return i;let s=Math.max(Number(i.minQty||1)+1,Number(i.qty||0)+1);return{...i,qty:s,status:i.status==="used"?"normal":i.status||"normal",updatedAt:e}})}),"\u5DF2\u8865\u8DB3\u5E93\u5B58",{keepModal:!0})}function hS(){zm({modal:dt,getState:()=>ge,openModal:Vn,toast:Ut,onAdjustQty:(n,e)=>lg(n,e,!1),onRestockItem:n=>uS(n),onOpenItem:n=>so(es(n))})}function so(n){n&&Om(n,{modal:dt,state:ge,motion:hd,openModal:Vn,toast:Ut,onEdit:e=>ya(e),onFind:e=>cg(e),onAdjustQty:(e,t,i)=>lg(e,t,i),onBind:e=>ud({link:e.id}),onRemove:e=>pd(t=>t.id===e.id,{skipConfirm:!0}),onMarkOpened:async e=>{let t=ht(),i=e.paoMonths>0?e.paoMonths:e.cat==="\u7F8E\u5986"?12:6,r=(await bt(o=>({...o,items:o.items.map(a=>a.id===e.id?{...a,opened:!0,openedAt:t,paoMonths:i}:a)}),`\u5DF2\u6807\u8BB0\u4ECA\u65E5\u5F00\u5C01\uFF08\u5F00\u5C01\u671F ${i} \u4E2A\u6708\uFF09`))?.items?.find(o=>o.id===e.id);r&&so(r)}})}async function ya(n={}){let e=n.k??0,t=n.id&&n.hasPhoto?await li("photo",n.id):"",i=n.id&&n.hasCut?await li("cut",n.id):"",s=n.id&&n.hasExtra?await li("extra",n.id):"",r=null,o=null,a=null,l=null,c=!1,u=!1,h=!1,d=!!(i&&n.useCut),f=null,g=0,y=!1,m=ge.categories||Kt,p=n.cat&&m.includes(n.cat)?n.cat:m[0],_=dd(),w=ge.spaces||[],b=n.status||"normal",x=eS.matches;Vn(n.id?"\u7F16\u8F91\u7269\u54C1":"\u6DFB\u52A0\u7269\u54C1",`<form>
      <div class="icons">
        ${Bl.map((W,ee)=>`<button type="button" title="${W}"><img src="${ee}.png" alt="${W}"></button>`).join("")}
      </div>
      <input type="file" accept="image/*" hidden>
      <div class="row capture">
        ${x?'<button type="button" class="primary" id="snap">\u62CD\u7167\u8BC6\u522B</button>':""}
        <button type="button" class="${x?"soft":"primary"}" id="pick">\u9009\u62E9\u7167\u7247</button>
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
          ${tr.map((W,ee)=>`<label class="${W}"><input type="radio" name="finish" value="${W}" ${(n.finish||"prism")===W?"checked":""}><span>${nr[ee]}</span></label>`).join("")}
        </div>
      </fieldset>
      <label>\u7269\u54C1\u540D\u79F0<input name="item" required maxlength="60" placeholder="\u4F8B\u5982 \u65C5\u884C\u76F8\u673A" value="${V(n.name)}"></label>
      <label>\u5173\u8054\u7A7A\u95F4\uFF08\u9009\u586B\uFF09
        <select name="spaceId">
          <option value="">\u4E0D\u7ED1\u5B9A\u7A7A\u95F4\u6811</option>
          ${w.map(W=>`<option value="${V(W.id)}" ${n.spaceId===W.id?"selected":""}>${V(W.icon)} ${V(vt(w,W.id))}</option>`).join("")}
        </select>
      </label>
      <label>\u5B58\u653E\u4F4D\u7F6E
        <input name="loc" list="locSuggestions" required maxlength="100" placeholder="\u4F8B\u5982 \u4E66\u623F\u7B2C\u4E8C\u5C42\u62BD\u5C49" value="${V(n.loc)}">
        <datalist id="locSuggestions">${_.map(W=>`<option value="${V(W)}">`).join("")}</datalist>
      </label>
      <div class="row">
        <label>\u5206\u7C7B
          <select name="cat">${m.map(W=>`<option ${p===W?"selected":""}>${V(W)}</option>`).join("")}</select>
        </label>
        <label>\u7269\u54C1\u72B6\u6001
          <select name="status">
            ${Ms.map(W=>`<option value="${W.key}" ${b===W.key?"selected":""}>${W.badge} ${W.label}</option>`).join("")}
          </select>
        </label>
      </div>
      <div id="lentFields" class="row" ${b==="lent"?"":"hidden"}>
        <label>\u501F\u7ED9\u8C01<input name="lentTo" maxlength="40" placeholder="\u4F8B\u5982 \u5C0F\u660E" value="${V(n.lentTo||"")}"></label>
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
              ${Ed.map(W=>`<option value="${W.value}" ${Number(n.paoMonths||0)===W.value?"selected":""}>${W.label}</option>`).join("")}
            </select>
          </label>
        </div>
        <label>\u5355\u54C1\u63D0\u524D\u63D0\u9192\u5929\u6570\uFF08\u7559\u7A7A\u5219\u8DDF\u968F\u5168\u5C40 ${ge.dueThreshold||30} \u5929\uFF09
          <input type="number" name="remindDays" min="1" max="365" placeholder="\u4F8B\u5982 \u98DF\u54C1\u586B 7\u3001\u836F\u54C1\u586B 60" value="${n.remindDays||""}">
        </label>
        <p id="paoPreview" class="scanHelp" style="margin-top:6px"></p>
      </details>
      <details id="moreFields" ${n.qty>1||n.minQty>0||n.unit||n.price||n.memo||n.hasExtra||n.shared===!1?"open":""}>
        <summary>\u66F4\u591A\u4FE1\u606F\uFF08\u6570\u91CF/\u8865\u8D27\u7EBF\u3001\u4EF7\u683C\u3001\u5F52\u5C5E\u6210\u5458\u3001\u5907\u6CE8\u3001\u9644\u56FE\uFF09</summary>
        <div class="row">
          <label>\u6570\u91CF<input type="number" name="qty" min="0" max="9999" value="${n.qty??1}"></label>
          <label>\u5355\u4F4D<input name="unit" maxlength="10" placeholder="\u5305/\u74F6/\u652F" value="${V(n.unit||"")}"></label>
          <label>\u6700\u4F4E\u8865\u8D27\u7EBF<input type="number" name="minQty" min="0" max="9999" placeholder="0=\u4E0D\u76D1\u63A7" value="${n.minQty||""}"></label>
        </div>
        <label>\u4EF7\u683C\uFF08\u5143\uFF09<input type="number" name="price" min="0" step="0.01" placeholder="\u9009\u586B" value="${V(n.price??"")}"></label>
        <div class="row">
          <label>\u5F52\u5C5E\u6210\u5458
            <select name="owner">
              ${(ge.family?.members||["\u6211","\u5BB6\u4EBA"]).map(W=>`<option value="${V(W)}" ${(n.owner||ge.family?.activeMember||"\u6211")===W?"selected":""}>${V(W)}</option>`).join("")}
            </select>
          </label>
          <label>\u5171\u4EAB\u8303\u56F4
            <select name="shared">
              <option value="1" ${n.shared!==!1?"selected":""}>\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5BB6\u5EAD\u5171\u4EAB</option>
              <option value="0" ${n.shared===!1?"selected":""}>\u{1F512} \u4EC5\u4E2A\u4EBA\u79C1\u5BC6</option>
            </select>
          </label>
        </div>
        <label>\u5907\u6CE8<textarea name="memo" rows="2" maxlength="300" placeholder="\u578B\u53F7\u3001\u5E8F\u5217\u53F7\u3001\u4F7F\u7528\u8BF4\u660E\u7B49">${V(n.memo||"")}</textarea></label>
        <div class="row extraRow">
          <button type="button" class="soft slim" id="pickExtra">${s?"\u66F4\u6362\u9644\u56FE/\u51ED\u8BC1":"\u6DFB\u52A0\u9644\u56FE/\u51ED\u8BC1"}</button>
          <button type="button" class="soft slim danger" id="clearExtra" ${s?"":"hidden"}>\u79FB\u9664\u9644\u56FE</button>
          <img id="extraThumb" class="extraThumb" alt="" ${s?`src="${s}"`:"hidden"}>
        </div>
      </details>
      <p id="formError" class="formError" hidden></p>
      <button class="primary wide" type="submit">\u4FDD\u5B58\u5361\u7247</button>
    </form>`);let M=xe("form"),A=xe("[type=file]"),R=[...document.querySelectorAll(".icons button")],S=new Set(n.id?["item","loc","cat","buy","end"]:n.loc?["loc"]:[]),v=new Set,I=xe("#pick"),U=xe("#photoTools"),E=xe("#status"),L=xe("#choices"),N=xe("#preview"),B=M.querySelector("[type=submit]"),$=xe("#dates"),k=xe("#formError"),j=xe("#lentFields"),ie=[],ue=W=>{let ee=URL.createObjectURL(W);return ie.push(ee),ee};function Re(W){k.textContent=W,k.hidden=!W}function Fe(){$.querySelector("summary").textContent=M.buy.value||M.end.value||M.opened.checked?"\u8D2D\u4E70\u3001\u5230\u671F\u4E0E\u5F00\u5C01\u671F\u9650\uFF08\u9009\u586B\uFF09":"\u6DFB\u52A0\u8D2D\u4E70\u3001\u5230\u671F\u6216\u5F00\u5C01\u671F\u9650\uFF08\u9009\u586B\uFF09";let W=xe("#paoPreview");if(W){let ee=wt({end:M.end.value,opened:M.opened.checked,openedAt:M.openedAt.value,paoMonths:Number(M.paoMonths.value)||0,remindDays:Number(M.remindDays.value)||0},ge.dueThreshold||30);ee.date?W.textContent=`\u751F\u6548\u5230\u671F\u65E5\uFF1A${ee.date}\uFF08${ee.source==="pao"?"\u6309\u5F00\u5C01\u671F\u9650\u8F83\u65E9":"\u6309\u5305\u88C5\u5230\u671F"}\uFF09\xB7 \u63D0\u9192\u65E5\uFF1A${ee.remindDate}`:W.textContent=""}}M.opened.onchange=()=>{let W=xe("#paoFields");W.hidden=!M.opened.checked&&!Number(M.paoMonths.value),M.opened.checked&&!M.openedAt.value&&(M.openedAt.value=ht()),M.opened.checked&&!Number(M.paoMonths.value)&&(M.paoMonths.value="12"),Fe()},M.openedAt.oninput=M.paoMonths.onchange=M.remindDays.oninput=Fe,M.spaceId.onchange=()=>{if(M.spaceId.value){let W=vt(w,M.spaceId.value);W&&(M.loc.value=W,S.add("loc"),v.delete("loc"),M.loc.classList.remove("autofilled"))}},M.status.onchange=()=>{j.hidden=M.status.value!=="lent"};for(let W of["item","loc","cat","buy","end"]){let ee=M.elements.namedItem(W);ee.oninput=ee.onchange=()=>{S.add(W),v.delete(W),ee.classList.remove("autofilled"),Re(""),Fe()}}function pe(W,ee){if(!ee||S.has(W))return;let D=M.elements.namedItem(W);W==="cat"&&!m.includes(ee)||(D.value=ee,v.add(W),D.classList.add("autofilled"),(W==="buy"||W==="end")&&($.open=!0,Fe()))}function Ae(){for(let W of v){let ee=M.elements.namedItem(W);ee.value=W==="cat"?m.includes("\u5176\u4ED6")?"\u5176\u4ED6":m[0]:"",ee.classList.remove("autofilled")}v.clear(),Fe()}$.open=!!(n.buy||n.end||n.opened||n.paoMonths||n.remindDays),Fe();function X(){if(R.forEach((W,ee)=>W.classList.toggle("selected",ee===e&&!t)),U.hidden=!t,I.innerHTML=t?`<img width="32" height="32" style="object-fit:cover;border-radius:6px" src="${t}"> \u66F4\u6362\u7167\u7247`:"\u9009\u62E9\u7167\u7247",!!t){N.className=M.querySelector("[name=finish]:checked").value,N.querySelector("img").src=d&&i?i:t;for(let[W,ee]of[...U.querySelectorAll("[data-version]")].entries())ee.disabled=!!W&&!i,ee.setAttribute("aria-pressed",String(!!W===d))}}M.querySelectorAll("[name=finish]").forEach(W=>W.onchange=X),U.querySelectorAll("[data-version]").forEach((W,ee)=>{W.onclick=()=>{d=!!ee,X()}});function Q(){g++,y=!1,f?.abort(),B.disabled=!1,L.replaceChildren(),E.textContent=""}dt.onclose=()=>{Q();for(let W of ie)URL.revokeObjectURL(W);ie.length=0};function he(W){M.item.value=W.name,M.item.oninput(),S.has("cat")||pe("cat",W.category)}async function Le(W){let ee=g;y=!0,f=new AbortController;let D=f.signal,se=ge.aiConfig?.mode==="cloud"&&!!ge.aiConfig?.apiKey;E.textContent=se?"\u6B63\u5728\u672C\u5730\u62A0\u56FE\u5E76\u8C03\u7528\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\u2026\uFF08\u53EF\u5148\u76F4\u63A5\u4FDD\u5B58\uFF09":"\u6B63\u5728\u672C\u673A\u8BC6\u522B\u7269\u54C1\u3001\u4F4D\u7F6E\u548C\u6807\u7B7E\u2026\uFF08\u53EF\u5148\u76F4\u63A5\u4FDD\u5B58\uFF09";let Se=Js(W,D),Te=Qs(W,K=>{ee===g&&(K?(o=Bt(K),i=o?ue(o):"",u=!0,d=!!i):(o=null,i="",u=!0,d=!1),X())},D),_e=se?Ea(W,ge.aiConfig,m,D):Promise.resolve(null),[We,q,de]=await Promise.allSettled([Te,Se,_e]);if(ee!==g||D.aborted)return;y=!1;let Ge=We.status==="fulfilled"?We.value?.items||[]:[],Qe=Ge[0],P=q.status==="fulfilled"?q.value||{}:{},T=de.status==="fulfilled"&&de.value?de.value:{};Ae(),pe("item",T.item||P.item||Qe?.name),pe("cat",T.cat||P.cat||Qe?.category),pe("loc",T.loc||P.loc||(We.status==="fulfilled"?We.value?.location:"")),pe("buy",T.buy||P.buy),pe("end",T.end||P.end),T.paoMonths&&!M.paoMonths.value&&(M.paoMonths.value=String(T.paoMonths),$.open=!0,xe("#paoFields").hidden=!1,Fe()),T.memo&&!M.memo.value&&(M.memo.value=T.memo);let z=[];se&&de.status==="fulfilled"&&Object.keys(T).length?z.push("\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\u5B8C\u6210"):se&&de.status==="rejected"&&z.push("\u4E91\u7AEF\u6682\u4E0D\u53EF\u7528\uFF0C\u5DF2\u56DE\u9000\u672C\u5730\u8BC6\u522B"),v.size&&z.push(`\u5DF2\u81EA\u52A8\u586B\u5199 ${v.size} \u9879\uFF0C\u8BF7\u6838\u5BF9`),M.item.value||z.push("\u8BF7\u624B\u52A8\u586B\u5199\u540D\u79F0"),M.loc.value||z.push("\u8BF7\u624B\u52A8\u586B\u5199\u5B58\u653E\u4F4D\u7F6E"),z.length||z.push("\u5DF2\u4FDD\u7559\u624B\u52A8\u586B\u5199\u7684\u5185\u5BB9"),(We.status==="rejected"||q.status==="rejected")&&z.push("\u90E8\u5206\u8BC6\u522B\u4E0D\u53EF\u7528"),E.textContent=z.join(" \xB7 "),L.replaceChildren();for(let K of Ge){if(M.item.value===K.name)continue;let te=document.createElement("button");te.type="button",te.textContent=K.name,te.onclick=()=>he(K),L.append(te)}}R.forEach((W,ee)=>{W.onclick=()=>{if(Q(),t="",i="",r=null,o=null,a=null,c=!0,u=!0,d=!1,e=ee,A.value="",Ae(),!S.has("cat")){let D=Kt[Fl[ee]];m.includes(D)&&(M.cat.value=D)}X()}}),X(),I.onclick=()=>{A.removeAttribute("capture"),A.click()};let fe=xe("#snap");fe&&(fe.onclick=()=>{A.setAttribute("capture","environment"),A.click()}),xe("#retry").onclick=async()=>{if(!t)return;Q();let W=g,ee=new Image;ee.src=t,await ee.decode(),g===W&&Le(ee)},xe("#pickExtra").onclick=()=>{let W=document.createElement("input");W.type="file",W.accept="image/*",W.onchange=async()=>{if(W.files?.length)try{let ee=await createImageBitmap(W.files[0]),D=document.createElement("canvas"),se=Math.min(1,1400/Math.max(ee.width,ee.height));D.width=Math.max(1,Math.round(ee.width*se)),D.height=Math.max(1,Math.round(ee.height*se)),D.getContext("2d").drawImage(ee,0,0,D.width,D.height),ee.close(),l=await Gn(D,"image/webp",.88),s=ue(l),h=!0;let Se=xe("#extraThumb");Se.src=s,Se.hidden=!1,xe("#clearExtra").hidden=!1,xe("#pickExtra").textContent="\u66F4\u6362\u9644\u56FE/\u51ED\u8BC1"}catch{Re("\u65E0\u6CD5\u8BFB\u53D6\u9644\u56FE\uFF0C\u8BF7\u6362\u7528 JPG \u6216 PNG\u3002")}},W.click()},xe("#clearExtra").onclick=()=>{l=null,s="",h=!0,xe("#extraThumb").hidden=!0,xe("#clearExtra").hidden=!0,xe("#pickExtra").textContent="\u6DFB\u52A0\u9644\u56FE/\u51ED\u8BC1"},A.onchange=async()=>{if(!A.files.length)return;Q();let W=g;B.disabled=!0,Re("");try{let ee=await createImageBitmap(A.files[0]);if(W!==g){ee.close();return}let D=document.createElement("canvas"),se=Math.min(1,1400/Math.max(ee.width,ee.height));if(D.width=Math.max(1,Math.round(ee.width*se)),D.height=Math.max(1,Math.round(ee.height*se)),D.getContext("2d").drawImage(ee,0,0,D.width,D.height),ee.close(),r=await Gn(D,"image/webp",.9),a=await pn(D,420,.85),W!==g)return;t=ue(r),i="",o=null,c=!0,u=!0,d=!1,Ae(),!S.has("cat")&&m.includes("\u5176\u4ED6")&&(M.cat.value="\u5176\u4ED6"),X(),Le(D)}catch{Re("\u65E0\u6CD5\u8BFB\u53D6\u7167\u7247\uFF0C\u8BF7\u6362\u7528 JPG\u3001PNG \u6216 WebP \u683C\u5F0F\u3002")}finally{W===g&&(B.disabled=!1),A.value=""}},M.onsubmit=async W=>{W.preventDefault(),Re("");let ee=Object.fromEntries(new FormData(M)),D=String(ee.item||"").trim(),se=String(ee.loc||"").trim();if(!D||!se){Re("\u8BF7\u8F93\u5165\u7269\u54C1\u540D\u79F0\u548C\u5B58\u653E\u4F4D\u7F6E");return}if(ee.buy&&ee.end&&ee.buy>ee.end){$.open=!0,Re("\u5230\u671F\u65E5\u671F\u4E0D\u80FD\u65E9\u4E8E\u8D2D\u4E70\u65E5\u671F");return}if(!n.id){let K=await ho(ge.rev);K&&(ge=K)}let Se=n.id||ge.next,Te=!!t,_e=!!i,We=!!s,q=c||u?(n.photoRev||0)+1:n.photoRev||0,de=ee.status||"normal",Ge=Array.isArray(n.locHistory)?n.locHistory:[],Qe=n.id&&n.loc&&n.loc!==se?[...Ge,{from:n.loc,to:se,at:new Date().toISOString()}].slice(-30):Ge,P={id:Se,uid:n.uid||`item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,updatedAt:new Date().toISOString(),owner:String(ee.owner||ge.family?.activeMember||"\u6211"),shared:ee.shared!=="0",k:e,name:D,loc:se,spaceId:String(ee.spaceId||""),status:de,lentTo:de==="lent"?String(ee.lentTo||"").trim():"",returnBy:de==="lent"?String(ee.returnBy||""):"",locHistory:Qe,finish:ee.finish||"prism",cat:ee.cat,buy:ee.buy||"",end:ee.end||"",opened:M.opened.checked,openedAt:M.opened.checked?ee.openedAt||ht():ee.openedAt||"",paoMonths:Math.max(0,Math.round(Number(ee.paoMonths)||0)),remindDays:Math.max(0,Math.round(Number(ee.remindDays)||0)),qty:Math.max(0,Math.round(Number(ee.qty??1))),unit:String(ee.unit||"").trim(),minQty:Math.max(0,Math.round(Number(ee.minQty)||0)),price:ee.price!==""?String(ee.price).trim():"",memo:String(ee.memo||"").trim(),fav:!!n.fav,hasPhoto:Te,hasCut:_e,hasExtra:We,useCut:_e&&d,photoRev:q,demo:!1},T={id:Se};c&&(T.photo=Te?r:null,T.thumb=Te?a:null),u&&(T.cut=_e?o:null),h&&(T.extra=We?l:null),n.id?(nt===0&&!rg(P)||nt==="home"&&Ht.trim()&&!Pl(P,Ht.trim().toLowerCase()))&&(Sn="\u5168\u90E8",hn="\u5168\u90E8\u72B6\u6001",un="\u5168\u90E8\u4F4D\u7F6E",Ht=""):(nt!=="spaces"&&(nt=0),Sn="\u5168\u90E8",hn="\u5168\u90E8\u72B6\u6001",un="\u5168\u90E8\u4F4D\u7F6E",Ht="");let z=y;Q(),await bt(K=>({...K,next:Math.max(K.next,Se+1),items:n.id?K.items.map(te=>te.id===n.id?P:te):[P,...K.items]}),n.id?z?"\u5361\u7247\u5DF2\u4FDD\u5B58\uFF08\u8BC6\u522B\u672A\u5B8C\u6210\uFF0C\u53EF\u7A0D\u540E\u91CD\u65B0\u8BC6\u522B\uFF09":"\u5361\u7247\u5DF2\u4FDD\u5B58":"\u2726  \u65B0\u5361\u5DF2\u5165\u518C",{added:!n.id,mediaChanges:T})}}function ud(n={}){let e=n.repeat||"none",t=n.visibility||"private",i=ge.family?.members||["\u6211","\u5BB6\u4EBA"];Vn(n.id?"\u7F16\u8F91\u5907\u5FD8":"\u65B0\u5EFA\u5907\u5FD8",`<form>
      <label>\u8BB0\u5F97\u505A\u4EC0\u4E48<input name="task" required maxlength="160" value="${V(n.text)}"></label>
      <div class="row">
        <label>\u8BA1\u5212\u65F6\u95F4<input type="datetime-local" name="when" value="${n.when||""}"></label>
        <label>\u91CD\u590D\u5468\u671F
          <select name="repeat">
            ${er.map(r=>`<option value="${r.key}" ${e===r.key?"selected":""}>${r.label}</option>`).join("")}
          </select>
        </label>
      </div>
      <div class="row">
        <label>\u9690\u79C1\u6743\u9650\uFF08\u5BB6\u5EAD\u5171\u4EAB\u9694\u79BB\uFF09
          <select name="visibility">
            ${Hm.map(r=>`<option value="${r.key}" ${t===r.key?"selected":""}>${r.label}</option>`).join("")}
          </select>
        </label>
        <label id="visibleToWrap" ${t==="member"?"":"hidden"}>\u6307\u5B9A\u53EF\u89C1\u6210\u5458
          <select name="visibleTo">
            ${i.map(r=>`<option value="${V(r)}" ${(n.visibleTo||i[0])===r?"selected":""}>${V(r)}</option>`).join("")}
          </select>
        </label>
      </div>
      <label>\u5173\u8054\u7269\u54C1
        <select name="link">
          <option value="0">\u4E0D\u5173\u8054</option>
          ${ge.items.map(r=>`<option value="${r.id}" ${r.id===n.link?"selected":""}>${V(r.name)} \xB7 ${V(r.loc)}</option>`).join("")}
        </select>
      </label>
      <button class="primary wide" type="submit">\u4FDD\u5B58\u5907\u5FD8</button>
    </form>
    ${n.id?'<button class="wide danger" id="del">\u5220\u9664\u5907\u5FD8</button>':""}`);let s=xe("form");s.visibility.onchange=()=>{xe("#visibleToWrap").hidden=s.visibility.value!=="member"},n.id&&(xe("#del").onclick=()=>{let r={...n};bt(o=>({...o,notes:o.notes.filter(a=>a.id!==n.id)}),"\u5DF2\u5220\u9664\u5907\u5FD8",{undoAction:()=>bt(o=>({...o,notes:o.notes.some(a=>a.id===r.id)?o.notes:[r,...o.notes]}),"\u5DF2\u6062\u590D\u5907\u5FD8")})}),xe("form").onsubmit=r=>{r.preventDefault();let o=r.target,a=o.task.value.trim();if(!a)return;let l=o.visibility?.value||"private",c={id:n.id||Date.now()+Math.floor(Math.random()*1e3),uid:n.uid||`note-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`,updatedAt:new Date().toISOString(),text:a,when:o.when.value,repeat:o.repeat.value||"none",visibility:l,visibleTo:l==="member"&&o.visibleTo?.value||"",link:Number(o.link.value),done:!!n.done};nt=2,bt(u=>({...u,notes:[c,...u.notes.filter(h=>h.id!==c.id)]}),"\u5907\u5FD8\u5DF2\u4FDD\u5B58")}}function Ll(){ua({modal:dt,getState:()=>ge,openModal:Vn,toast:Ut,onStateReplaced:(n,e)=>{ge=n,nt="home",Sn="\u5168\u90E8",hn="\u5168\u90E8\u72B6\u6001",un="\u5168\u90E8\u4F4D\u7F6E",Ht="",dt.open&&dt.close(),Ln(),Ut(e)},onMutate:bt})}async function md(){if(ge)try{let n=await ho(ge.rev);if(!n)return;ge=n,(!dt.open||dt.classList.contains("viewer"))&&Ln()}catch{}}kd(()=>md());window.addEventListener("focus",()=>md());document.addEventListener("visibilitychange",()=>{document.hidden||md()});document.addEventListener("click",n=>{_s&&!n.target.closest(".locWrap")&&(_s=!1,nt===0&&ge&&Yt());let e=n.target.closest("button");if(!e||!ge)return;let t=e.dataset;if(e.id==="add")nt===2?ud():nt==="spaces"?no({modal:dt,getState:()=>ge,openModal:Vn,onMutate:bt}):ya();else if(e.id==="clear")pd(i=>i.demo,{skipConfirm:!1});else if(e.id==="openSettings"||e.id==="settingsBtn")Ll();else if(e.id==="themeBtn"){let s=(document.documentElement.dataset.theme==="dark"?"dark":"light")==="dark"?"light":"dark";document.documentElement.dataset.theme=s,e.textContent=s==="dark"?"\u2600\uFE0F":"\u{1F319}",bt(r=>({...r,theme:s}),s==="dark"?"\u5DF2\u5207\u6362\u6DF1\u8272\u6A21\u5F0F":"\u5DF2\u5207\u6362\u6D45\u8272\u6A21\u5F0F",{keepModal:!0})}else if(t.page!==void 0)nt=t.page==="home"||t.page==="spaces"?t.page:Number(t.page),Pn=!1,_s=!1,_t.clear(),Ln();else if(t.filter!==void 0)Sn=t.filter,Yt();else if(t.pick!==void 0){let i=Number(t.pick);_t.has(i)?_t.delete(i):_t.add(i),Yt()}else if(t.show!==void 0)if(Pn&&nt===0&&!dt.open){let i=Number(t.show);_t.has(i)?_t.delete(i):_t.add(i),Yt()}else so(es(t.show));else if(t.fav!==void 0){lr("light");let i=Number(t.fav);bt(s=>({...s,items:s.items.map(r=>r.id===i?{...r,fav:!r.fav}:r)}),"",{keepModal:!0})}else if(t.markUsed!==void 0){let i=Number(t.markUsed),s=es(i)?.status||"normal";bt(r=>({...r,items:r.items.map(o=>o.id===i?{...o,status:"used"}:o)}),"\u5DF2\u6807\u8BB0\u4E3A\u300C\u5DF2\u7528\u5B8C\u300D",{keepModal:!0,undoAction:()=>bt(r=>({...r,items:r.items.map(o=>o.id===i?{...o,status:s}:o)}),"\u5DF2\u64A4\u9500\u72B6\u6001\u4FEE\u6539")})}else if(t.markReturned!==void 0){let i=Number(t.markReturned),s=es(i);bt(r=>({...r,items:r.items.map(o=>o.id===i?{...o,status:"normal",lentTo:"",returnBy:""}:o)}),"\u5DF2\u6807\u8BB0\u4E3A\u5F52\u8FD8",{keepModal:!0,undoAction:()=>s?bt(r=>({...r,items:r.items.map(o=>o.id===i?{...o,status:"lent",lentTo:s.lentTo,returnBy:s.returnBy}:o)}),"\u5DF2\u6062\u590D\u501F\u51FA\u72B6\u6001"):null})}else if(t.note!==void 0)ud(ge.notes.find(i=>i.id===Number(t.note)));else if(t.toggle!==void 0){let i=Number(t.toggle),s=ge.notes.find(r=>r.id===i);if(s&&!s.done&&s.repeat&&s.repeat!=="none"){let r=Cd(s.when,s.repeat),o=Date.now()+Math.floor(Math.random()*1e3)+1,a={...s,id:o,done:!1,when:r};bt(l=>({...l,notes:[a,...l.notes.map(c=>c.id===i?{...c,done:!0}:c)]}),`\u5DF2\u5B8C\u6210\uFF0C\u5DF2\u751F\u6210\u4E0B\u6B21\u91CD\u590D\u5907\u5FD8\uFF08${r.replace("T"," ")}\uFF09`,{keepModal:!0,undoAction:()=>bt(l=>({...l,notes:l.notes.filter(c=>c.id!==o).map(c=>c.id===i?{...c,done:!1}:c)}),"\u5DF2\u64A4\u9500\u672C\u6B21\u5B8C\u6210")})}else bt(r=>({...r,notes:r.notes.map(o=>o.id===i?{...o,done:!o.done}:o)}),"",{keepModal:!0})}});var tg=ht();setInterval(()=>{ge&&(ht()!==tg&&(tg=ht(),Ln()),nd(ge))},3e4);Hd().then(n=>{ge=n;let e=new URLSearchParams(location.search),t=e.get("page"),i=e.get("space");i?(ad(i),nt="spaces"):t==="spaces"||t==="home"?nt=t:(t==="0"||t==="1"||t==="2")&&(nt=Number(t)),Ln(),e.get("action")==="add"&&ya(),mf(),pf(()=>{dt.open?dt.close():nt!=="home"&&(nt="home",Ln())}),to(ge)}).catch(()=>{ng.textContent="\u8BF7\u5141\u8BB8\u6D4F\u89C8\u5668\u4F7F\u7528\u672C\u5730\u5B58\u50A8\u540E\u91CD\u8BD5"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

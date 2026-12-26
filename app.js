(()=>{var Zo=null,Zn=null,Tm=0;function Em(){return Zo||(Zo=new Promise((i,e)=>{if(window.textWorker){i(window.textWorker);return}let t=document.createElement("script");t.src="ai/text.js",t.onload=()=>i(window.textWorker),t.onerror=()=>{Zo=null,e(Error("OCR unavailable"))},document.head.append(t)})),Zo}function Am(i,e){return new Date(Date.UTC(i,e,0)).getUTCDate()}function Gr(i,{allowYearMonth:e=!1}={}){let t=String(i??"").trim(),n=t.match(/(?:^|[^\d])(20\d{2})[-/.年](\d{1,2})[-/.月](\d{1,2})日?(?!\d)|(?:^|[^\d])(20\d{2})(\d{2})(\d{2})(?!\d)/);if(n){let[s,r,o]=n[1]?n.slice(1,4):n.slice(4,7),a=`${s}-${r.padStart(2,"0")}-${o.padStart(2,"0")}`,l=new Date(a);return Number.isFinite(+l)&&l.toISOString().startsWith(a)?a:""}if(e){let s=t.match(/(?:^|[^\d])(20\d{2})[-/.年](\d{1,2})月?(?!\d)/);if(s){let r=Number(s[1]),o=Number(s[2]);if(o>=1&&o<=12){let a=Am(r,o);return`${r}-${String(o).padStart(2,"0")}-${String(a).padStart(2,"0")}`}}}return""}var Cm=[["\u6570\u7801",/耳机|音箱|相机|电脑|手机|平板|键盘|鼠标|充电|硬盘|路由器|手柄|手表|显示|镜头|麦克风/],["\u7F8E\u5986",/乳液|精华|口红|防晒|面霜|香水|洁面|粉饼|眼霜|面膜|护手霜|化妆/],["\u836F\u54C1",/胶囊|药片|药膏|颗粒剂?|维生素|创可贴|滴眼液|口服液|退烧|感冒/],["\u65E5\u7528",/毛巾|水杯|钥匙|背包|雨伞|收纳|牙刷|洗发|沐浴|纸巾|保温杯|水壶/]];function Rm(i){let e={},t=String(i??"").normalize("NFKC").split(/\r?\n/);for(let n of t){let s=n.trim();if(!s)continue;let r=s.replace(/\s+/g,""),o=r.match(/^(?:物品名称|产品名称|商品名称|品名|物品名|ITEM|PRODUCTNAME)[:：]?([\u4e00-\u9fffA-Za-z0-9·()\-]{2,40})$/i),a=r.match(/^(?:存放位置|收纳位置|存放地点|位置|LOCATION)[:：]?([\u4e00-\u9fffA-Za-z0-9·层号()\-]{2,50})$/i),l=r.match(/^(?:分类|类别)[:：]?(数码|美妆|日用|药品|其他)$/);if(o&&(e.item=o[1]),a&&(e.loc=a[1].replace(/抽居/g,"\u62BD\u5C49")),l&&(e.cat=l[1]),/^(?:生产日期|制造日期|出厂日期|MFG|MFD|PRO|PRODUCTIONDATE)/i.test(r))continue;let c=r.match(/(?:购买日期|购买时间|购入日期|购入时间|PURCHASEDATE|DATEOFPURCHASE)[:：.]?(.+)$/i);if(c&&!e.buy){let u=Gr(c[1],{allowYearMonth:!1});u&&(e.buy=u)}let h=r.match(/(?:到期日期|到期时间|到期日|有效期至|有效期限至|限用日期|保质期至|失效日期|EXPIRYDATE|EXPIRATIONDATE|EXPIRY|EXP|USEBY|BESTBEFORE)[:：.]?(.+)$/i);if(h&&!e.end){let u=Gr(h[1],{allowYearMonth:!0});u&&(e.end=u)}}if(e.buy&&e.end&&e.buy>e.end&&(delete e.buy,delete e.end),!e.cat&&e.item){for(let[n,s]of Cm)if(s.test(e.item)){e.cat=n;break}}return e}async function Im(i){let t=i.naturalWidth||i.width,n=i.naturalHeight||i.height,s=Math.min(1,1200/Math.max(t,n,1)),r=document.createElement("canvas");r.width=Math.max(1,Math.round(t*s)),r.height=Math.max(1,Math.round(n*s));let o=r.getContext("2d");return o.fillStyle="white",o.fillRect(0,0,r.width,r.height),o.drawImage(i,0,0,r.width,r.height),(await new Promise(l=>r.toBlob(l,"image/png"))).arrayBuffer()}function Xh(i,e,t,n){if(!Zn){let r=URL.createObjectURL(i);Zn=new Worker(r),URL.revokeObjectURL(r)}let s=++Tm;return new Promise((r,o)=>{let a=()=>{Zn?.terminate(),Zn=null},l=()=>h({}),c=setTimeout(()=>{a(),h(null,Error("OCR timeout"))},25e3);function h(d,f){clearTimeout(c),n?.removeEventListener("abort",l),Zn&&(Zn.onmessage=null,Zn.onerror=null),f?o(f):r(d)}if(n?.aborted){h({});return}n?.addEventListener("abort",l,{once:!0}),Zn.onmessage=({data:d})=>{d.id&&d.id!==s||(d.error?(a(),h(null,Error(d.error))):h(Rm(d.text)))},Zn.onerror=d=>{a(),h(null,Error(d.message||"OCR worker error"))};let u=e.slice(0);Zn.postMessage({id:s,buffer:u,psm:t},[u])})}async function qh(i,e){let[t,n]=await Promise.all([Em(),Im(i)]);if(e?.aborted)return{};let s=await Xh(t,n,"6",e);return e?.aborted||Object.keys(s).length>0?s:Xh(t,n,"11",e)}var Zh={};for(let[i,e]of Object.entries({\u6570\u7801:"481\u78C1\u5E26 482\u5F55\u97F3\u673A 485\u5149\u76D8\u673A 487\u624B\u673A 508\u952E\u76D8 527\u53F0\u5F0F\u7535\u8111 528\u7535\u8BDD 530\u7535\u5B50\u949F 531\u7535\u5B50\u624B\u8868 590\u638C\u4E0A\u7535\u8111 592\u786C\u76D8 598\u5BB6\u5EAD\u5F71\u9662 605\u97F3\u4E50\u64AD\u653E\u5668 613\u6E38\u620F\u624B\u67C4 620\u7B14\u8BB0\u672C\u7535\u8111 622\u955C\u5934\u76D6 632\u97F3\u7BB1 650\u9EA6\u514B\u98CE 662\u8C03\u5236\u89E3\u8C03\u5668 664\u663E\u793A\u5668 673\u9F20\u6807 681\u7B14\u8BB0\u672C\u7535\u8111 713\u590D\u5370\u673A 732\u76F8\u673A 742\u6253\u5370\u673A 745\u6295\u5F71\u4EEA 754\u6536\u97F3\u673A 759\u76F8\u673A 761\u9065\u63A7\u5668 782\u663E\u793A\u5668 826\u79D2\u8868 848\u5F55\u97F3\u673A 851\u7535\u89C6\u673A 872\u4E09\u811A\u67B6",\u7F8E\u5986:"551\u7C89\u997C 584\u53D1\u5939 585\u53D1\u80F6 589\u5439\u98CE\u673A 629\u53E3\u7EA2 631\u4E73\u6DB2 711\u9999\u6C34 838\u9632\u6652\u971C 903\u5047\u53D1",\u836F\u54C1:"419\u521B\u53EF\u8D34 648\u836F\u7BB1 720\u836F\u74F6",\u65E5\u7528:"398\u7B97\u76D8 401\u624B\u98CE\u7434 402\u5409\u4ED6 409\u65F6\u949F 411\u56F4\u88D9 412\u5783\u573E\u6876 414\u80CC\u5305 417\u6C14\u7403 418\u5706\u73E0\u7B14 422\u6760\u94C3 429\u68D2\u7403 430\u7BEE\u7403 433\u6CF3\u5E3D 434\u6BDB\u5DFE 438\u70E7\u676F 440\u5564\u9152\u74F6 441\u5564\u9152\u676F 443\u56F4\u5634 445\u6CF3\u8863 446\u6587\u4EF6\u5939 447\u671B\u8FDC\u955C 453\u4E66\u67DC 455\u74F6\u76D6 457\u9886\u7ED3 459\u5185\u8863 462\u626B\u5E1A 463\u6C34\u6876 464\u76AE\u5E26\u6263 470\u8721\u70DB 473\u5F00\u7F50\u5668 474\u5F00\u886B 477\u5DE5\u5177\u7BB1 478\u7EB8\u7BB1 486\u5927\u63D0\u7434 488\u94FE\u6761 492\u6536\u7EB3\u7BB1 493\u62BD\u5C49\u67DC 502\u6728\u5C50 503\u6447\u9152\u58F6 504\u9A6C\u514B\u676F 505\u5496\u5561\u673A 507\u5BC6\u7801\u9501 512\u5F00\u74F6\u5668 514\u9774\u5B50 515\u5E3D\u5B50 518\u5934\u76D4 519\u7BB1\u5B50 521\u7096\u9505 526\u4E66\u684C 529\u7EB8\u5C3F\u88E4 533\u62B9\u5E03 534\u6D17\u7897\u673A 539\u5730\u57AB 543\u54D1\u94C3 544\u7096\u9505 545\u7535\u98CE\u6247 546\u7535\u5409\u4ED6 549\u4FE1\u5C01 550\u5496\u5561\u673A 558\u957F\u7B1B 559\u6298\u53E0\u6905 563\u94A2\u7B14 567\u5E73\u5E95\u9505 572\u9AD8\u811A\u676F 574\u9AD8\u5C14\u592B\u7403 579\u94A2\u7434 587\u9524\u5B50 588\u6D17\u8863\u7BEE 591\u624B\u5E15 593\u53E3\u7434 600\u6302\u94A9 604\u6C99\u6F0F 606\u71A8\u6597 608\u725B\u4ED4\u88E4 610T\u6064 611\u62FC\u56FE 615\u62A4\u819D 618\u6C64\u52FA 619\u706F\u7F69 630\u4FBF\u978B 633\u653E\u5927\u955C 635\u6307\u5357\u9488 638\u8FDE\u88E4\u889C 643\u9762\u5177 647\u91CF\u676F 651\u5FAE\u6CE2\u7089 655\u77ED\u88D9 658\u624B\u5957 659\u6405\u62CC\u7897 671\u5C71\u5730\u8F66 672\u5E10\u7BF7 679\u9879\u94FE 695\u6302\u9501 696\u753B\u7B14 697\u7761\u8863 700\u7EB8\u5DFE 709\u7B14\u888B 710\u5377\u7B14\u5200 719\u5B58\u94B1\u7F50 721\u6795\u5934 722\u4E52\u4E53\u7403 725\u6C34\u58F6 728\u5851\u6599\u888B 735\u96E8\u8863 737\u996E\u6599\u74F6 738\u82B1\u76C6 740\u7535\u94BB 748\u624B\u63D0\u5305 750\u88AB\u5B50 752\u7403\u62CD 760\u51B0\u7BB1 767\u6A61\u76AE 768\u6A44\u6984\u7403 769\u5C3A\u5B50 770\u8FD0\u52A8\u978B 771\u4FDD\u9669\u7BB1 772\u522B\u9488 774\u51C9\u978B 778\u79E4 783\u87BA\u4E1D 784\u87BA\u4E1D\u5200 786\u7F1D\u7EAB\u673A 790\u8D2D\u7269\u7BEE 793\u6D74\u5E3D 797\u7761\u888B 804\u6D17\u624B\u6DB2\u74F6 805\u8DB3\u7403 806\u889C\u5B50 809\u6C64\u7897 811\u53D6\u6696\u5668 813\u9505\u94F2 824\u56F4\u5DFE 828\u6EE4\u7F51 831\u6C99\u53D1 834\u897F\u88C5 836\u592A\u9633\u955C 837\u592A\u9633\u955C 840\u62D6\u628A 841\u536B\u8863 842\u6CF3\u8863 846\u53F0\u706F 849\u8336\u58F6 850\u6BDB\u7ED2\u718A 852\u7F51\u7403 859\u70E4\u9762\u5305\u673A 868\u6258\u76D8 869\u98CE\u8863 879\u96E8\u4F1E 882\u5438\u5C18\u5668 883\u82B1\u74F6 889\u5C0F\u63D0\u7434 890\u6392\u7403 892\u6302\u949F 893\u94B1\u5305 897\u6D17\u8863\u673A 898\u6C34\u74F6 899\u6C34\u58F6 902\u54E8\u5B50 906\u9886\u5E26 907\u9152\u74F6 909\u7092\u9505 910\u6728\u52FA 917\u6F2B\u753B\u4E66 921\u4E66\u7C4D 923\u76D8\u5B50 968\u676F\u5B50 999\u536B\u751F\u7EB8",\u5176\u4ED6:"928\u51B0\u6DC7\u6DCB 930\u9762\u5305 937\u897F\u5170\u82B1 938\u83DC\u82B1 943\u9EC4\u74DC 945\u751C\u6912 947\u8611\u83C7 948\u82F9\u679C 949\u8349\u8393 950\u6A59\u5B50 951\u67E0\u6AAC 953\u83E0\u841D 954\u9999\u8549 957\u77F3\u69B4 963\u62AB\u8428 966\u7EA2\u9152 967\u5496\u5561 987\u7389\u7C73"}))for(let t of e.split(" "))Zh[parseInt(t,10)]={category:i,name:t.replace(/^\d+/,"")};var Yh={453:"\u4E66\u67DC",492:"\u6536\u7EB3\u7BB1",493:"\u62BD\u5C49\u67DC",495:"\u9910\u5177\u67DC",526:"\u4E66\u684C",532:"\u9910\u684C",553:"\u6587\u4EF6\u67DC",564:"\u5367\u5BA4",648:"\u836F\u7BB1",760:"\u51B0\u7BB1",831:"\u5BA2\u5385\u6C99\u53D1",885:"\u8863\u5E3D\u95F4",894:"\u8863\u67DC"},Jo=null,rn=null,Pm=0;function Lm(){return Jo||(Jo=new Promise((i,e)=>{if(window.mythingsWorker){i(window.mythingsWorker);return}let t=document.createElement("script");t.src="ai/offline.js",t.onload=()=>i(window.mythingsWorker),t.onerror=()=>{Jo=null,e(Error("\u6A21\u578B\u6587\u4EF6\u4E0D\u53EF\u7528"))},document.head.append(t)})),Jo}function $r(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d",{willReadFrequently:!0})}function jo(i,e,t){let n=$r(e),s=i.naturalWidth||i.width,r=i.naturalHeight||i.height,o=e/Math.max(s,r)*(t?1.12:1),a=t?s*o:e,l=t?r*o:e;n.fillStyle="white",n.fillRect(0,0,e,e),n.drawImage(i,(e-a)/2,(e-l)/2,a,l);let c=n.getImageData(0,0,e,e).data,h=e*e,u=new Float32Array(h*3);for(let d=0;d<3;d++){let f=[.485,.456,.406][d],g=[.229,.224,.225][d];for(let y=0;y<h;y++)u[y+d*h]=(c[y*4+d]/255-f)/g}return u}function Kh(i,e){let t=i.naturalWidth||i.width,n=i.naturalHeight||i.height,s=$r(t,n);if(s.drawImage(i,0,0),e){let d=$r(320),f=d.createImageData(320,320);for(let g=0;g<e.length;g++)f.data[g*4+3]=255*((e[g]-.08)/.84);d.putImageData(f,0,0),s.globalCompositeOperation="destination-in",s.drawImage(d.canvas,0,0,t,n)}let r=s.getImageData(0,0,t,n).data,o=t,a=n,l=0,c=0,h=0;for(let d=0;d<n;d++)for(let f=0;f<t;f++)r[(d*t+f)*4+3]>100&&(o=Math.min(o,f),a=Math.min(a,d),l=Math.max(l,f),c=Math.max(c,d),h++);if(h<t*n*.012||h>t*n*.98)return"";let u=$r(l-o+1,c-a+1);return u.drawImage(s.canvas,-o,-a),u.canvas}async function Jh(i,e,t){let n=++Pm,s=$r(32);s.drawImage(i,0,0,32,32);let r=s.getImageData(0,0,32,32).data,o=0;for(let u=3;u<r.length;u+=4)r[u]<32&&o++;let a=o>80,c=a?(()=>{let u=Kh(i);return u&&e(u.toDataURL("image/webp",.94)),u||i})():i,h=await Lm();if(!t?.aborted){if(!rn){let u=URL.createObjectURL(h);rn=new Worker(u),URL.revokeObjectURL(u)}return new Promise((u,d)=>{let f=()=>{rn?.terminate(),rn=null},g=()=>p(),y=setTimeout(()=>{f(),p(null,Error("\u5904\u7406\u8D85\u65F6"))},45e3);function p(_,v){clearTimeout(y),t?.removeEventListener("abort",g),rn&&rn._activeId===n&&(rn.onmessage=null,rn.onerror=null),v?d(v):u(_)}if(t?.aborted){p();return}t?.addEventListener("abort",g,{once:!0}),rn._activeId=n,rn.onerror=_=>{f(),p(null,Error(_.message||"Worker error"))};let m=[];rn.onmessage=({data:_})=>{if(_.id===n){if(_.error){f(),p(null,Error(_.error));return}if(_.mask){let v=Kh(i,_.mask);e(v?v.toDataURL("image/webp",.94):""),rn.postMessage({id:n,cls:jo(v||i,224,!0)});return}if(_.scene){let[v,b]=_.ranked[0],E=b>=.55&&Yh[v]!==m[0]?.name?Yh[v]:"";p({items:m,location:E});return}for(let[v,b]of _.ranked){let E=Zh[v];E&&b>=.38&&b>=_.ranked[0][1]*.6&&!m.some(x=>x.name===E.name)&&m.push({...E,score:b})}a?p({items:m}):rn.postMessage({id:n,scene:!0,cls:jo(i,224,!1)})}},rn.postMessage(a?{id:n,cls:jo(c,224,!0)}:{id:n,seg:jo(i,320,!1)})})}}var Tn=["\u6570\u7801","\u7F8E\u5986","\u65E5\u7528","\u836F\u54C1","\u5176\u4ED6"],dl=["\u5934\u6234\u5F0F\u8033\u673A","\u73AB\u7470\u9999\u6C34","\u590D\u53E4\u76F8\u673A","\u6E38\u620F\u624B\u67C4","\u8FD0\u52A8\u624B\u8868","\u5907\u7528\u94A5\u5319","\u65C5\u884C\u80CC\u5305","\u7EF4\u751F\u7D20 C"],fl=[0,1,0,0,0,2,2,3],ks=["cabffc b7d8ff","ffc7dc ffdbc4","afd7ff 9ce7e6","d1c2fc f3ccf2","ffd395 ffcbad","fae5ac f9d9d3","aae2d3 bce9bc","bdcafb ddd4ff"],zs=["prism","ice","rose","gold"],Hs=["\u8679\u5F69","\u51B0\u6676","\u73AB\u7470","\u9ED1\u91D1"],os=[{key:"normal",label:"\u6B63\u5E38",badge:"\u{1F7E2}",desc:"\u6B63\u5728\u4F7F\u7528\u6216\u5B58\u653E"},{key:"lent",label:"\u501F\u51FA",badge:"\u{1F7E1}",desc:"\u8BB0\u5F55\u501F\u7ED9\u8C01\u4E0E\u5F52\u8FD8\u65E5\u671F"},{key:"idle",label:"\u95F2\u7F6E",badge:"\u{1F535}",desc:"\u6682\u65F6\u4E0D\u7528"},{key:"used",label:"\u5DF2\u7528\u5B8C",badge:"\u26AA",desc:"\u4FDD\u7559\u5386\u53F2\u8BB0\u5F55"},{key:"archived",label:"\u5DF2\u5F52\u6863",badge:"\u{1F4E6}",desc:"\u6536\u5165\u5386\u53F2\u6536\u85CF\u518C"},{key:"lost",label:"\u627E\u4E0D\u5230",badge:"\u2753",desc:"\u6807\u8BB0\u9057\u5931\u7269\u54C1"}],jh=["\u{1F3E0}","\u{1F6CF}\uFE0F","\u{1F6CB}\uFE0F","\u{1F4DA}","\u{1F373}","\u{1F6AA}","\u{1F457}","\u{1F6C1}","\u{1F4E6}","\u{1F5C4}\uFE0F","\u{1F9F0}","\u{1F48A}"],Qh=[{value:0,label:"\u672A\u8BBE\u7F6E"},{value:3,label:"3 \u4E2A\u6708 (3M)"},{value:6,label:"6 \u4E2A\u6708 (6M)"},{value:9,label:"9 \u4E2A\u6708 (9M)"},{value:12,label:"12 \u4E2A\u6708 (12M)"},{value:18,label:"18 \u4E2A\u6708 (18M)"},{value:24,label:"24 \u4E2A\u6708 (24M)"}],Bs=[{key:"none",label:"\u4E0D\u91CD\u590D",rrule:""},{key:"daily",label:"\u6BCF\u5929",rrule:"FREQ=DAILY"},{key:"weekly",label:"\u6BCF\u5468",rrule:"FREQ=WEEKLY"},{key:"monthly",label:"\u6BCF\u6708",rrule:"FREQ=MONTHLY"},{key:"yearly",label:"\u6BCF\u5E74",rrule:"FREQ=YEARLY"}];function Wr(i){return Bs.find(e=>e.key===i)||Bs[0]}function ul(i,e){if(!i||!e||e<=0)return"";let t=String(i).match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!t)return"";let n=Number(t[1]),s=Number(t[2])-1,r=Number(t[3]),o=n*12+s+Math.round(Number(e)),a=Math.floor(o/12),l=o%12,c=new Date(Date.UTC(a,l+1,0)).getUTCDate(),h=Math.min(r,c);return`${a}-${String(l+1).padStart(2,"0")}-${String(h).padStart(2,"0")}`}function hl(i,e){if(!i)return"";let t=Date.parse(i);return Number.isFinite(t)?new Date(t+e*864e5).toISOString().slice(0,10):""}function ed(i,e,t=lt()){if(!e||e==="none")return"";let n=typeof i=="string"&&i.includes("T"),s=typeof i=="string"&&/^\d{4}-\d{2}-\d{2}/.test(i)?i.slice(0,10):t,r=n?i.slice(10):"T09:00",o=s;return e==="daily"?o=hl(s,1):e==="weekly"?o=hl(s,7):e==="monthly"?o=ul(s,1):e==="yearly"&&(o=ul(s,12)),o?o+r:""}function Dm(i,e=30){let t=Number(i?.remindDays);return Number.isFinite(t)&&t>0?Math.min(365,Math.round(t)):Math.max(1,Number(e)||30)}function bt(i,e=30){let t=i?.end||"",n=Number(i?.paoMonths)||0,s=i?.opened&&i?.openedAt&&n>0?ul(i.openedAt,n):"",r="",o="";t&&s?s<=t?(r=s,o="pao"):(r=t,o="package"):s?(r=s,o="pao"):t&&(r=t,o="package");let a=Dm(i,e),l=r?hl(r,-a):"";return{date:r,source:o,packageEnd:t,paoEnd:s,threshold:a,remindDate:l}}function Fi(i){return os.find(e=>e.key===i)||os[0]}function Vs(i,e=30,t=lt()){let n=i.status||"normal",s=bt(i,e);if(n!=="used"&&n!=="archived"&&s.date){let o=Dt(s.date,t);if(o<0)return{key:"expired",label:s.source==="pao"?"\u5F00\u5C01\u5DF2\u8FC7\u671F":"\u5DF2\u8FC7\u671F",badge:"\u{1F534}",raw:n,exp:s};if(o<=s.threshold)return{key:"expiring",label:s.source==="pao"?"\u5F00\u5C01\u4E34\u671F":"\u5373\u5C06\u8FC7\u671F",badge:"\u{1F7E0}",raw:n,exp:s}}return{...Fi(n),raw:n,exp:s}}function Oi(){return[{id:"sp-bedroom",name:"\u5367\u5BA4",icon:"\u{1F6CF}\uFE0F",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-nightstand",name:"\u5E8A\u5934\u67DC",icon:"\u{1F5C4}\uFE0F",parentId:"sp-bedroom",hasPhoto:!1,pins:[]},{id:"sp-vanity",name:"\u68B3\u5986\u53F0",icon:"\u{1F5C4}\uFE0F",parentId:"sp-bedroom",hasPhoto:!1,pins:[]},{id:"sp-living",name:"\u5BA2\u5385",icon:"\u{1F6CB}\uFE0F",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-tvstand",name:"\u7535\u89C6\u67DC",icon:"\u{1F5C4}\uFE0F",parentId:"sp-living",hasPhoto:!1,pins:[]},{id:"sp-medbox",name:"\u836F\u7BB1",icon:"\u{1F48A}",parentId:"sp-living",hasPhoto:!1,pins:[]},{id:"sp-study",name:"\u4E66\u623F",icon:"\u{1F4DA}",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-showcase",name:"\u5C55\u793A\u67DC",icon:"\u{1F5C4}\uFE0F",parentId:"sp-study",hasPhoto:!1,pins:[]},{id:"sp-entry",name:"\u7384\u5173",icon:"\u{1F6AA}",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-entry-d1",name:"\u7B2C\u4E00\u5C42\u62BD\u5C49",icon:"\u{1F4E6}",parentId:"sp-entry",hasPhoto:!1,pins:[]},{id:"sp-closet",name:"\u8863\u5E3D\u95F4",icon:"\u{1F457}",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-closet-top",name:"\u9876\u5C42",icon:"\u{1F4E6}",parentId:"sp-closet",hasPhoto:!1,pins:[]}]}function En(i,e){if(!e||!Array.isArray(i))return"";let t=new Map(i.map(o=>[o.id,o])),n=[],s=t.get(e),r=new Set;for(;s&&!r.has(s.id);)r.add(s.id),n.unshift(s.name),s=s.parentId?t.get(s.parentId):null;return n.join(" \xB7 ")}function Qo(i,e){let t=new Set([e]),n=!0;for(;n;){n=!1;for(let s of i||[])s.parentId&&t.has(s.parentId)&&!t.has(s.id)&&(t.add(s.id),n=!0)}return t}function Bi(i,e,t){if(!t)return!0;let n=Qo(e,t);if(i.spaceId&&n.has(i.spaceId))return!0;let s=En(e,t);if(!s)return!1;let r=String(i.loc||"").replace(/\s*·\s*/g," \xB7 ").trim();return r===s||r.startsWith(s+" \xB7 ")}var Nm=["M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z","M5 10a7 7 0 0 1 14 0q0 6 2 7H3q2-1 2-7M10 21h4","M9 5H5v16h14V5h-4M9 3h6v4H9zM8 13l3 3 5-5","M12 4v16M4 12h16","M18 18l4 4M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0","M12 21S2 15 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8q0 6-10 13Z","M20 10q0 5-8 12Q4 15 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0","M5 5l14 14M19 5 5 19","M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7.4-2.1a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V19a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H5a2 2 0 1 1 0-4h.2a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h.1a1.7 1.7 0 0 0 1-1.5V5a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.1a1.7 1.7 0 0 0 1.5 1H19a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.5 1Z","M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z","M3 7.5 12 3l9 4.5-9 4.5-9-4.5Zm0 4.5 9 4.5 9-4.5M3 16.5 12 21l9-4.5"];function Ot(i){return`<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${Nm[i]}"/></svg>`}function Z(i){return String(i??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function lt(i=0){let e=new Date;return e.setDate(e.getDate()+i),new Date(+e-e.getTimezoneOffset()*6e4).toISOString().slice(0,10)}function Dt(i,e=lt()){return i?Math.round((Date.parse(i)-Date.parse(e))/864e5):1/0}function Gt(i,e=lt()){let t=Dt(i,e);return Number.isFinite(t)?t<0?`\u5DF2\u8FC7\u671F ${Math.abs(t)} \u5929`:t===0?"\u4ECA\u5929\u5230\u671F":`${t} \u5929\u540E\u5230\u671F`:""}function td(i=new Date().getHours()){return i<6?"\u591C\u6DF1\u4E86":i<11?"\u65E9\u4E0A\u597D":i<14?"\u4E2D\u5348\u597D":i<18?"\u4E0B\u5348\u597D":"\u665A\u4E0A\u597D"}function ea(i,e="model"){return String(i??"").replace(/[<>:"/\\|?*\x00-\x1f]/g,"_").replace(/\s+/g," ").trim().replace(/\.+$/,"").slice(0,80)||e}function pl(i){return!i||i<1024?`${i||0} B`:i<1024*1024?`${(i/1024).toFixed(1)} KB`:`${(i/(1024*1024)).toFixed(2)} MB`}function ta(){let i=[["\u5367\u5BA4 \xB7 \u5E8A\u5934\u67DC","sp-nightstand"],["\u5367\u5BA4 \xB7 \u68B3\u5986\u53F0","sp-vanity"],["\u4E66\u623F \xB7 \u5C55\u793A\u67DC","sp-showcase"],["\u5BA2\u5385 \xB7 \u7535\u89C6\u67DC","sp-tvstand"],["\u5367\u5BA4 \xB7 \u5E8A\u5934\u67DC","sp-nightstand"],["\u7384\u5173 \xB7 \u7B2C\u4E00\u5C42\u62BD\u5C49","sp-entry-d1"],["\u8863\u5E3D\u95F4 \xB7 \u9876\u5C42","sp-closet-top"],["\u5BA2\u5385 \xB7 \u836F\u7BB1","sp-medbox"]];return{version:3,rev:1,next:9,categories:[...Tn],dueThreshold:30,spaces:Oi(),notes:[],items:dl.map((e,t)=>({id:t+1,k:t,name:e,cat:Tn[fl[t]],loc:i[t][0],spaceId:i[t][1],status:"normal",lentTo:"",returnBy:"",locHistory:[],fav:t===0||t===2,end:t===1?lt(12):t===7?lt(5):"",buy:"",opened:!1,openedAt:"",paoMonths:t===1?12:0,remindDays:0,qty:1,price:"",memo:"",finish:"prism",hasPhoto:!1,hasCut:!1,hasExtra:!1,useCut:!1,photoRev:0,demo:!0}))}}function on(i){if(!i||typeof i!="string")return null;let e=i.match(/^data:([^;]+);base64,(.+)$/);if(!e)return null;let t=atob(e[2]),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return new Blob([n],{type:e[1]})}function ki(i){return new Promise((e,t)=>{let n=new FileReader;n.onload=()=>e(String(n.result)),n.onerror=()=>t(n.error),n.readAsDataURL(i)})}async function as(i,e="image/webp",t=.9){return new Promise((n,s)=>{i.toBlob(r=>{r?n(r):s(Error("Canvas export failed"))},e,t)})}async function Jn(i,e=420,t=.85){let n;try{if(i instanceof Blob)n=await createImageBitmap(i);else if(i instanceof HTMLCanvasElement||i instanceof HTMLImageElement){let o=i.naturalWidth||i.width,a=i.naturalHeight||i.height,l=Math.min(1,e/Math.max(o,a,1)),c=document.createElement("canvas");return c.width=Math.max(1,Math.round(o*l)),c.height=Math.max(1,Math.round(a*l)),c.getContext("2d").drawImage(i,0,0,c.width,c.height),await as(c,"image/webp",t)}else return null;let s=Math.min(1,e/Math.max(n.width,n.height,1)),r=document.createElement("canvas");return r.width=Math.max(1,Math.round(n.width*s)),r.height=Math.max(1,Math.round(n.height*s)),r.getContext("2d").drawImage(n,0,0,r.width,r.height),await as(r,"image/webp",t)}finally{n?.close()}}var na=[{key:"aurora",label:"\u6781\u5149\u7D2B",grad:"linear-gradient(135deg, #6849da 0%, #8f7bff 50%, #64c2ff 100%)"},{key:"sunset",label:"\u6696\u65E5\u73AB\u7470",grad:"linear-gradient(135deg, #e86f8c 0%, #f59f7f 55%, #ffd39b 100%)"},{key:"glacier",label:"\u6DF1\u6D77\u51B0\u6676",grad:"linear-gradient(135deg, #275d8c 0%, #4d9cd6 55%, #8ce2ec 100%)"},{key:"obsidian",label:"\u9ED1\u91D1\u5178\u85CF",grad:"linear-gradient(135deg, #161621 0%, #2f2a36 55%, #8c6628 100%)"}];function nd(i){return na.find(e=>e.key===i)||na[0]}function ia(i,e={}){let t=i.items||[],n=i.spaces||[],s=i.notes||[],r=t.filter(f=>!f.demo),o=t.some(f=>f.hasPhoto),a=n.some(f=>f.hasPhoto&&(f.pins||[]).length>0),l=t.some(f=>f.opened&&f.paoMonths>0),c=t.some(f=>bt(f).date)&&s.length>0,h=(e.meshCount||0)>0,u=[{id:"first-card",icon:"\u2726",title:"\u521D\u5165\u85CF\u9986",desc:"\u62E5\u6709\u81F3\u5C11 1 \u4EF6\u6536\u85CF\u7269\u54C1",unlocked:t.length>=1,progress:`${Math.min(t.length,1)}/1`},{id:"collector-10",icon:"\u{1F48E}",title:"\u95EA\u5361\u85CF\u5BB6",desc:"\u6536\u85CF\u7269\u54C1\u8FBE\u5230 10 \u4EF6",unlocked:t.length>=10,progress:`${Math.min(t.length,10)}/10`},{id:"photo-maker",icon:"\u{1F4F8}",title:"\u5B9E\u62CD\u5236\u5361\u5E08",desc:"\u4F7F\u7528\u771F\u5B9E\u7167\u7247\u5236\u4F5C\u6536\u85CF\u5361",unlocked:o,progress:o?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210"},{id:"space-architect",icon:"\u{1F3E0}",title:"\u7A7A\u95F4\u89C4\u5212\u5E08",desc:"\u5EFA\u7ACB 5 \u4E2A\u4EE5\u4E0A\u7A7A\u95F4\u5E76\u4E0A\u4F20\u5B9E\u666F\u6807\u6CE8",unlocked:n.length>=5&&a,progress:a?"\u5DF2\u8FBE\u6210":`${n.length} \u7A7A\u95F4`},{id:"pao-keeper",icon:"\u{1F9F4}",title:"\u5F00\u5C01\u671F\u9650\u7BA1\u5BB6",desc:"\u4E3A\u7269\u54C1\u542F\u7528 PAO \u5F00\u5C01\u671F\u9650\u7BA1\u7406",unlocked:l,progress:l?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210"},{id:"time-master",icon:"\u23F0",title:"\u672A\u96E8\u7EF8\u7F2A",desc:"\u540C\u65F6\u7BA1\u7406\u5230\u671F\u7269\u54C1\u4E0E\u5907\u5FD8\u63D0\u9192",unlocked:c,progress:c?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210"},{id:"mesh-creator",icon:"\u{1F9CA}",title:"3D \u9020\u7269\u5E08",desc:"\u901A\u8FC7\u672C\u673A TripoSR \u751F\u6210 3D \u6A21\u578B",unlocked:h,progress:h?`${e.meshCount} \u4E2A`:"\u672A\u8FBE\u6210"},{id:"real-collection",icon:"\u{1F31F}",title:"\u751F\u6D3B\u56FE\u9274",desc:"\u4EB2\u624B\u5F55\u5165 5 \u4EF6\u81EA\u5DF1\u7684\u771F\u5B9E\u7269\u54C1",unlocked:r.length>=5,progress:`${Math.min(r.length,5)}/5`}],d=u.filter(f=>f.unlocked).length;return{list:u,unlockedCount:d,totalCount:u.length}}var zi={mode:"local",endpoint:"https://api.openai.com/v1/chat/completions",model:"gpt-4o-mini",apiKey:""};function id(i){return!i||typeof i!="object"?{...zi}:{mode:i.mode==="cloud"?"cloud":"local",endpoint:String(i.endpoint||zi.endpoint),model:String(i.model||zi.model),apiKey:""}}function Um(i){let e=String(i||"").trim(),t=e.match(/```(?:json)?\s*([\s\S]*?)```/i),n=t?t[1].trim():e,s=n.indexOf("{"),r=n.lastIndexOf("}");if(s<0||r<=s)throw Error("\u4E91\u7AEF\u8FD4\u56DE\u672A\u5305\u542B JSON \u5BF9\u8C61");return JSON.parse(n.slice(s,r+1))}function Fm(i){let t=i.naturalWidth||i.width||1,n=i.naturalHeight||i.height||1,s=Math.min(1,1024/Math.max(t,n)),r=document.createElement("canvas");return r.width=Math.max(1,Math.round(t*s)),r.height=Math.max(1,Math.round(n*s)),r.getContext("2d").drawImage(i,0,0,r.width,r.height),r.toDataURL("image/jpeg",.85)}function Om(i,e=[]){if(!i||typeof i!="object")return{};let t={};if(typeof i.item=="string"&&i.item.trim()&&(t.item=i.item.trim().slice(0,60)),typeof i.cat=="string"&&e.includes(i.cat.trim())&&(t.cat=i.cat.trim()),typeof i.loc=="string"&&i.loc.trim()&&(t.loc=i.loc.trim().slice(0,100)),typeof i.buy=="string"){let s=Gr(i.buy,{allowYearMonth:!1});s&&(t.buy=s)}if(typeof i.end=="string"){let s=Gr(i.end,{allowYearMonth:!0});s&&(t.end=s)}let n=Number(i.paoMonths);return Number.isFinite(n)&&n>0&&n<=60&&(t.paoMonths=Math.round(n)),typeof i.memo=="string"&&i.memo.trim()&&(t.memo=i.memo.trim().slice(0,200)),t}async function sd(i,e,t,n){if(!e||e.mode!=="cloud"||!e.endpoint||!e.apiKey)throw Error("\u4E91\u7AEF AI \u672A\u914D\u7F6E");let s=Fm(i),r=["\u4F60\u662F\u4E2A\u4EBA\u7269\u54C1\u6536\u7EB3\u52A9\u624B\u3002\u8BF7\u8BC6\u522B\u56FE\u7247\u4E2D\u7684\u7269\u54C1\u548C\u5305\u88C5\u4FE1\u606F\uFF0C\u4EC5\u8FD4\u56DE JSON \u5BF9\u8C61\uFF0C\u4E0D\u8981\u5305\u542B\u989D\u5916\u89E3\u91CA\u3002","\u5B57\u6BB5\u8BF4\u660E\uFF1A",'- item: \u7269\u54C1\u540D\u79F0\uFF08\u5C3D\u91CF\u5305\u542B\u54C1\u724C\u548C\u5177\u4F53\u578B\u53F7/\u54C1\u540D\uFF0C\u5982 "Sony WH-1000XM5 \u8033\u673A" \u6216 "\u7406\u80A4\u6CC9 B5 \u4FEE\u62A4\u971C"\uFF09',`- cat: \u5FC5\u987B\u4ECE\u4EE5\u4E0B\u5206\u7C7B\u4E2D\u9009\u4E00\u4E2A\uFF1A${t.join("\u3001")}`,"- loc: \u82E5\u56FE\u4E2D\u53EF\u89C1\u5B58\u653E\u4F4D\u7F6E\u6216\u660E\u663E\u573A\u666F\uFF08\u5982\u4E66\u684C/\u8863\u67DC/\u51B0\u7BB1/\u836F\u7BB1\uFF09\u5219\u586B\u5199\uFF0C\u5426\u5219\u7559\u7A7A\u5B57\u7B26\u4E32","- buy: \u4EC5\u5728\u660E\u786E\u6807\u6709\u8D2D\u4E70\u65E5\u671F\u65F6\u586B\u5199 YYYY-MM-DD\uFF08\u4E0D\u8981\u628A\u751F\u4EA7\u65E5\u671F\u586B\u6210\u8D2D\u4E70\u65E5\u671F\uFF09\uFF0C\u5426\u5219\u7559\u7A7A","- end: \u5305\u88C5\u5230\u671F/\u6709\u6548\u671F\u81F3\uFF08YYYY-MM-DD \u6216 YYYY-MM\uFF09\uFF0C\u672A\u770B\u5230\u7559\u7A7A","- paoMonths: \u82E5\u5305\u88C5\u4E0A\u6709 6M/12M/24M \u5F00\u5C01\u56FE\u6807\u5219\u586B\u6570\u5B57\uFF0C\u5426\u5219 0","- memo: \u7B80\u77ED\u89C4\u683C\u6216\u8865\u5145\u8BF4\u660E\uFF08\u5982\u5BB9\u91CF/\u8272\u53F7\uFF09\uFF0C\u672A\u770B\u5230\u7559\u7A7A"].join(`
`),o=n?AbortSignal.any([n,AbortSignal.timeout(25e3)]):AbortSignal.timeout(25e3),a=await fetch(e.endpoint,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e.apiKey}`},body:JSON.stringify({model:e.model||zi.model,temperature:.1,messages:[{role:"user",content:[{type:"text",text:r},{type:"image_url",image_url:{url:s}}]}]}),signal:o});if(!a.ok)throw Error(`\u4E91\u7AEF\u8BC6\u522B\u63A5\u53E3\u8FD4\u56DE HTTP ${a.status}`);let c=(await a.json())?.choices?.[0]?.message?.content||"",h=Um(c);return Om(h,t)}var Bm=[["\u7F8E\u5986",/化妆品|护肤品?|彩妆|美妆|面霜|精华|口红|防晒|香水/],["\u836F\u54C1",/药品?|吃药|保健品|维生素|药箱/],["\u6570\u7801",/数码|电子产品?|电器|充电|耳机|相机|手机|电脑/],["\u65E5\u7528",/日用品?|生活用品?|日用|厨具|清洁/]],km=/我的|家里|屋里|有没有|还有没有|还有|放在哪里|在哪里|在哪儿|在哪|放哪了?|放哪儿了?|在什么地方|什么位置|什么东西|哪些东西|哪些|有没有买|还回来了吗|还了吗|归还了吗|借给朋友的|借给别人的|借出去的?|上次|请问|帮我查一下|帮我找一下|查一下|找一下|看看|一下|一共|总共|多少|多少钱|总价|花了|过期了?|要过期|快过期|即将过期|已过期|下个月|下月|这个月|本月|本周|这周|今天|明天|未完成|待办|备忘|提醒|闲置的?|已用完的?|用完的?|已归档的?|归档的?|找不到的?|丢失的?|遗失的?|里有什么|里面有什么|有什么|的|了|吗|呢|啊|[？?！!，,。.\s]/g,ad=["\u54EA\u4E9B\u5316\u5986\u54C1\u4E0B\u4E2A\u6708\u8981\u8FC7\u671F\uFF1F","\u501F\u51FA\u53BB\u7684\u4E1C\u897F\u6709\u54EA\u4E9B\uFF1F","\u5367\u5BA4\u91CC\u6709\u4EC0\u4E48\uFF1F","\u5BB6\u91CC\u4E00\u5171\u6709\u591A\u5C11\u4E1C\u897F\uFF1F","\u4ECA\u5929\u6709\u4EC0\u4E48\u5F85\u529E\uFF1F"];function zm(i,e=[]){for(let t of e)if(t&&i.includes(t))return t;for(let[t,n]of Bm)if(n.test(i))return t;return""}function rd(i,e=[],t=""){let n=String(i||"").toLowerCase();for(let s of e)s&&(n=n.replaceAll(s.toLowerCase()," "));return t&&(n=n.replaceAll(t.toLowerCase()," ")),n=n.replace(km," ").trim(),n.split(/\s+/).map(s=>s.trim()).filter(s=>s.length>=1)}function od(i,e=0){let[t,n]=i.split("-").map(Number),s=t*12+(n-1)+e,r=Math.floor(s/12),o=s%12,a=`${r}-${String(o+1).padStart(2,"0")}-01`,l=new Date(Date.UTC(r,o+1,0)).getUTCDate(),c=`${r}-${String(o+1).padStart(2,"0")}-${String(l).padStart(2,"0")}`;return{start:a,end:c,label:`${r}\u5E74${o+1}\u6708`}}function ml(i,e,t=[]){if(!e.length)return 0;let n=t.filter(o=>o.link===i.id).map(o=>o.text).join(" "),s=[i.name,i.loc,i.cat,i.memo||"",i.lentTo||"",n].join(" ").toLowerCase(),r=0;for(let o of e)if(i.name.toLowerCase().includes(o))r+=4;else if(s.includes(o))r+=2;else{let a=0;for(let l of o)l.trim()&&s.includes(l)&&a++;o.length>=2&&a>=Math.ceil(o.length*.6)&&(r+=1)}return r}function cd(i){let e=String(i||"").trim();return e?/[？?]|在哪|放哪|有没有|还有|过期|借出|借给|还回来|找不到|闲置|用完|归档|有什么|多少|多少钱|待办|备忘/.test(e):!1}function ld(i,e,t=lt()){let n=String(i||"").trim();if(!n)return null;let s=e.items||[],r=e.notes||[],o=e.spaces||[],a=e.dueThreshold||30;if(/待办|备忘|提醒事项|记得做/.test(n)&&!/过期/.test(n)){let p=!/全部|已完成/.test(n),m=r.filter(v=>p?!v.done:!0);return{intent:"notes",answer:m.length?`\u5171\u6709 ${m.length} \u6761${p?"\u672A\u5B8C\u6210\u5F85\u529E":"\u5907\u5FD8"}\uFF1A${m.slice(0,3).map(v=>`\u300C${v.text}\u300D`).join("\u3001")}${m.length>3?" \u7B49":""}`:"\u76EE\u524D\u6CA1\u6709\u672A\u5B8C\u6210\u7684\u5F85\u529E\u5907\u5FD8\u3002",items:[],notes:m}}if(/(一共|总共).*(多少|几件)|花了多少钱|总价值|总金额/.test(n)){let p=s.reduce((v,b)=>v+(Number(b.qty)||1),0),m=s.reduce((v,b)=>{let E=Number(b.price);return Number.isFinite(E)&&E>0?v+E*(Number(b.qty)||1):v},0);return{intent:"summary",answer:`\u5F53\u524D\u5171\u6536\u5F55 ${s.length} \u79CD\u7269\u54C1\uFF08\u5408\u8BA1 ${p} \u4EF6\uFF09\uFF0C\u5206\u5E03\u4E8E ${o.length} \u4E2A\u7A7A\u95F4${m>0?`\uFF0C\u5DF2\u8BB0\u5F55\u603B\u4F30\u503C \xA5${m.toFixed(2)}`:""}\u3002`,items:s.slice(0,4),notes:[]}}let l=zm(n,e.categories||[]);if(/过期|临期|到期|保质期/.test(n)){let p=`${a} \u5929\u5185\u5373\u5C06\u8FC7\u671F\u6216\u5DF2\u8FC7\u671F`,m=(E,x)=>x<=E.threshold;if(/已过期/.test(n))p="\u5DF2\u8FC7\u671F",m=(E,x)=>x<0;else if(/下个月|下月/.test(n)){let E=od(t,1);p=`${E.label}\uFF08\u4E0B\u4E2A\u6708\uFF09\u5230\u671F`,m=x=>x.date>=E.start&&x.date<=E.end}else if(/这个月|本月/.test(n)){let E=od(t,0);p=`${E.label}\uFF08\u672C\u6708\uFF09\u5230\u671F`,m=x=>x.date>=E.start&&x.date<=E.end}else/本周|这周|7天|七天/.test(n)&&(p="7 \u5929\u5185\u5230\u671F",m=(E,x)=>x>=0&&x<=7);let _=s.filter(E=>{let x=E.status||"normal";if(x==="used"||x==="archived"||l&&E.cat!==l)return!1;let A=bt(E,a);return A.date?m(A,Dt(A.date,t)):!1}).sort((E,x)=>Dt(bt(E,a).date,t)-Dt(bt(x,a).date,t)),v=l?`\u300C${l}\u300D\u5206\u7C7B\u4E2D`:"";return{intent:"expiry",answer:_.length?`${v}\u5171\u6709 ${_.length} \u4EF6\u7269\u54C1${p}\uFF1A${_.slice(0,4).map(E=>{let x=bt(E,a);return`${E.name}\uFF08${x.date}\uFF0C${Gt(x.date,t)}\uFF09`}).join("\uFF1B")}`:`${v}\u6682\u672A\u53D1\u73B0${p}\u7684\u7269\u54C1\u3002`,items:_,notes:[]}}let c=/借出|借给|还回来|归还/.test(n)?"lent":/找不到|丢了|遗失/.test(n)?"lost":/闲置/.test(n)?"idle":/已用完|用完了/.test(n)?"used":/已归档|归档/.test(n)?"archived":"";if(c){let p=rd(n,[],l),m=s.filter(b=>(b.status||"normal")===c);if(p.length){let b=m.filter(E=>ml(E,p,r)>0);b.length&&(m=b)}let _=Fi(c);if(c==="lent"){if(m.length)return{intent:"status",answer:`\u5F53\u524D\u6709 ${m.length} \u4EF6\u501F\u51FA\u672A\u8FD8\uFF1A${m.slice(0,4).map(x=>`${x.name}\uFF08${x.lentTo?`\u501F\u7ED9 ${x.lentTo}`:"\u5DF2\u501F\u51FA"}${x.returnBy?`\uFF0C\u9884\u8BA1 ${x.returnBy} \u5F52\u8FD8`:""}\uFF09`).join("\uFF1B")}\u3002`,items:m,notes:[]};let b=p.length?s.filter(E=>ml(E,p,r)>0):[];if(b.length){let E=b[0];return{intent:"status",answer:`\u300C${E.name}\u300D\u76EE\u524D\u72B6\u6001\u4E3A\u300C${Fi(E.status||"normal").label}\u300D\uFF0C\u5B58\u653E\u5728\u300C${E.loc}\u300D\uFF08\u672A\u6807\u8BB0\u4E3A\u501F\u51FA\uFF09\u3002`,items:b,notes:[]}}return{intent:"status",answer:"\u76EE\u524D\u6CA1\u6709\u6807\u8BB0\u4E3A\u300C\u501F\u51FA\u300D\u7684\u7269\u54C1\u3002",items:[],notes:[]}}return{intent:"status",answer:m.length?`\u72B6\u6001\u4E3A\u300C${_.badge} ${_.label}\u300D\u7684\u7269\u54C1\u5171 ${m.length} \u4EF6\uFF1A${m.slice(0,4).map(b=>b.name).join("\u3001")}`:`\u76EE\u524D\u6CA1\u6709\u72B6\u6001\u4E3A\u300C${_.label}\u300D\u7684\u7269\u54C1\u3002`,items:m,notes:[]}}let h=o.filter(p=>p.name&&n.includes(p.name));if(h.length&&/有什么|放了什么|里面|物品/.test(n)){h.sort((b,E)=>En(o,E.id).length-En(o,b.id).length);let p=h[0],m=En(o,p.id),_=s.filter(b=>Bi(b,o,p.id));return{intent:"space",answer:_.length?`\u300C${m}\u300D\u5171\u6709 ${_.length} \u4EF6\u7269\u54C1\uFF1A${_.slice(0,5).map(b=>b.name).join("\u3001")}${_.length>5?" \u7B49":""}\u3002`:`\u300C${m}\u300D\u76EE\u524D\u8FD8\u6CA1\u6709\u6536\u5F55\u7269\u54C1\u3002`,items:_,notes:[]}}let u=rd(n,h.map(p=>p.name),l),f=s.map(p=>({item:p,score:ml(p,u,r)+(l&&p.cat===l?2:0)+(h.some(m=>Bi(p,o,m.id))?2:0)})).filter(p=>p.score>0).sort((p,m)=>m.score-p.score).map(p=>p.item);if(!f.length)return{intent:"lookup",answer:`\u5728\u4F60\u7684\u6536\u85CF\u4E2D\u6CA1\u6709\u627E\u5230\u4E0E\u300C${u.join(" ")||n}\u300D\u5339\u914D\u7684\u7269\u54C1\u3002`,items:[],notes:[]};if(/有没有|还有没有|还有/.test(n)){let p=f.filter(_=>_.status!=="used"&&_.status!=="lost");return{intent:"stock",answer:p.length?`\u6709\uFF01\u627E\u5230 ${p.length} \u4EF6\u53EF\u7528\u7269\u54C1\uFF1A${p.slice(0,3).map(_=>`${_.name}\uFF08\u6570\u91CF ${_.qty||1}\uFF0C\u4F4D\u4E8E\u300C${_.loc}\u300D\uFF09`).join("\uFF1B")}\u3002`:`\u627E\u5230 ${f.length} \u6761\u76F8\u5173\u8BB0\u5F55\uFF0C\u4F46\u72B6\u6001\u5747\u4E3A\u300C\u5DF2\u7528\u5B8C\u300D\u6216\u300C\u627E\u4E0D\u5230\u300D\u3002`,items:f,notes:[]}}let g=f[0];return{intent:"lookup",answer:f.length===1?`\u300C${g.name}\u300D\u5B58\u653E\u5728\u300C${g.loc}\u300D\uFF08\u72B6\u6001\uFF1A${Fi(g.status||"normal").label}\uFF09\u3002`:`\u627E\u5230 ${f.length} \u4EF6\u76F8\u5173\u7269\u54C1\uFF1A${f.slice(0,3).map(p=>`${p.name} \u2192 ${p.loc}`).join("\uFF1B")}${f.length>3?" \u7B49":""}\u3002`,items:f,notes:[]}}function ud(){return typeof window<"u"&&!!(window.SpeechRecognition||window.webkitSpeechRecognition)}function hd({onInterim:i,onResult:e,onError:t,onEnd:n}={}){let s=window.SpeechRecognition||window.webkitSpeechRecognition;if(!s)return t?.("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u8BED\u97F3\u8F93\u5165"),null;let r=new s;r.lang="zh-CN",r.interimResults=!0,r.maxAlternatives=1;let o="";r.onresult=a=>{let l="";for(let h=a.resultIndex;h<a.results.length;h++){let u=a.results[h][0]?.transcript||"";a.results[h].isFinal?o+=u:l+=u}let c=(o+l).trim();c&&i?.(c),o.trim()&&e?.(o.trim())},r.onerror=a=>{let l=a?.error||"unknown",c={"not-allowed":"\u672A\u83B7\u5F97\u9EA6\u514B\u98CE\u6743\u9650","no-speech":"\u6CA1\u6709\u68C0\u6D4B\u5230\u8BED\u97F3\u8F93\u5165",network:"\u8BED\u97F3\u8BC6\u522B\u9700\u8981\u7F51\u7EDC\u8FDE\u63A5",aborted:""},h=l in c?c[l]:`\u8BED\u97F3\u8BC6\u522B\u5931\u8D25 (${l})`;h&&t?.(h)},r.onend=()=>{n?.(o.trim())};try{r.start()}catch(a){return t?.(a?.message||"\u65E0\u6CD5\u542F\u52A8\u8BED\u97F3\u8BC6\u522B"),null}return()=>{try{r.stop()}catch{}}}var Hm="mythings-v1",pt="data",$s="rollback:last",Vm="mythings-sync-v1",sa=null,Gs=null,dd=`${Date.now()}-${Math.random().toString(36).slice(2,8)}`,An=new Map,gl=new Set,Gm=new Set(os.map(i=>i.key)),$m=new Set(Bs.map(i=>i.key));function $t(i){return new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)})}function Xr(i){return new Promise((e,t)=>{i.oncomplete=()=>e(),i.onabort=()=>t(i.error||Error("Transaction aborted")),i.onerror=()=>t(i.error||Error("Transaction failed"))})}function fd(){if(Gs||typeof BroadcastChannel>"u")return Gs;try{Gs=new BroadcastChannel(Vm),Gs.onmessage=({data:i})=>{if(!(!i||i.sender===dd))for(let e of gl)e(i)}}catch{Gs=null}return Gs}function jn(i){let e=fd();try{e?.postMessage({sender:dd,rev:i,at:Date.now()})}catch{}}function pd(i){return fd(),gl.add(i),()=>gl.delete(i)}async function Ct(){if(sa)return sa;let i=indexedDB.open(Hm,1);return i.onupgradeneeded=()=>{i.result.objectStoreNames.contains(pt)||i.result.createObjectStore(pt)},sa=await $t(i),sa}function _e(i,e){return`${i}:${e}`}function cs(i,e){return An.get(_e(i,e))||""}function fn(i,e,t){let n=_e(i,e),s=An.get(n);if(s&&URL.revokeObjectURL(s),t instanceof Blob){let r=URL.createObjectURL(t);return An.set(n,r),r}return An.delete(n),""}function Wm(i){for(let e of["photo","cut","thumb","extra"]){let t=_e(e,i),n=An.get(t);n&&(URL.revokeObjectURL(n),An.delete(t))}}function Xm(i){let e=_e("space-photo",i),t=An.get(e);t&&(URL.revokeObjectURL(t),An.delete(e))}function qm(){for(let i of An.values())URL.revokeObjectURL(i);An.clear()}async function wt(i){let t=(await Ct()).transaction(pt,"readonly");return $t(t.objectStore(pt).get(i))}async function Ym(i,e){let n=(await Ct()).transaction(pt,"readwrite");n.objectStore(pt).put(e,i),await Xr(n)}async function Qn(i,e=[]){let s=(await Ct()).transaction(pt,"readonly").objectStore(pt),r=[];for(let o of i)if(!(!o.hasPhoto&&!o.hasCut))for(let a of["thumb","cut","photo"]){if(a==="cut"&&!o.hasCut)continue;let l=_e(a,o.id);An.has(l)||r.push($t(s.get(l)).then(c=>{c instanceof Blob&&fn(a,o.id,c)}).catch(()=>{}))}for(let o of e){if(!o.hasPhoto)continue;let a=_e("space-photo",o.id);An.has(a)||r.push($t(s.get(a)).then(l=>{l instanceof Blob&&fn("space-photo",o.id,l)}).catch(()=>{}))}await Promise.all(r)}async function Hi(i,e){let t=cs(i,e);if(t)return t;let n=await wt(_e(i,e));return n instanceof Blob?fn(i,e,n):""}function Jt(i){let e=Array.isArray(i.categories)&&i.categories.length?[...new Set(i.categories.map(g=>String(g).trim()).filter(Boolean))]:[...Tn],t=Number.isFinite(Number(i.dueThreshold))&&Number(i.dueThreshold)>0?Math.min(365,Math.max(1,Math.round(Number(i.dueThreshold)))):30,n=Array.isArray(i.spaces)&&i.spaces.length?i.spaces.map(g=>({id:String(g.id),name:String(g.name||"\u672A\u547D\u540D\u7A7A\u95F4"),icon:String(g.icon||"\u{1F4E6}"),parentId:g.parentId?String(g.parentId):null,hasPhoto:!!g.hasPhoto,pins:Array.isArray(g.pins)?g.pins.map(y=>({id:String(y.id),x:Math.max(0,Math.min(1,Number(y.x)||.5)),y:Math.max(0,Math.min(1,Number(y.y)||.5)),label:String(y.label||""),childSpaceId:y.childSpaceId?String(y.childSpaceId):"",itemId:Number(y.itemId)||0})):[]})):Oi(),s=Array.isArray(i.items)?i.items.map(g=>({...g,uid:String(g.uid||`item-${g.id}`),updatedAt:String(g.updatedAt||"2026-01-01T00:00:00.000Z"),owner:String(g.owner||"\u6211"),shared:g.shared!==!1,finish:g.finish||"prism",status:Gm.has(g.status)?g.status:"normal",lentTo:String(g.lentTo||""),returnBy:String(g.returnBy||""),spaceId:g.spaceId?String(g.spaceId):"",locHistory:Array.isArray(g.locHistory)?g.locHistory.slice(-30):[],qty:Number.isFinite(Number(g.qty))&&Number(g.qty)>0?Number(g.qty):1,price:g.price??"",memo:g.memo??"",buy:g.buy||"",end:g.end||"",opened:!!g.opened,openedAt:String(g.openedAt||""),paoMonths:Math.max(0,Math.min(120,Math.round(Number(g.paoMonths)||0))),remindDays:Math.max(0,Math.min(365,Math.round(Number(g.remindDays)||0))),hasPhoto:!!(g.hasPhoto||g.photo),hasCut:!!(g.hasCut||g.cut),hasExtra:!!g.hasExtra,useCut:!!(g.useCut&&(g.hasCut||g.cut)),photoRev:Number(g.photoRev)||0})):[],r=Array.isArray(i.notes)?i.notes.map(g=>({...g,uid:String(g.uid||`note-${g.id}`),updatedAt:String(g.updatedAt||"2026-01-01T00:00:00.000Z"),repeat:$m.has(g.repeat)?g.repeat:"none"})):[],o=i.theme==="dark"||i.theme==="light"?i.theme:"auto",a={title:String(i.album?.title||"\u6211\u7684\u6536\u85CF"),subtitle:String(i.album?.subtitle||"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361"),cover:String(i.album?.cover||"aurora")},l={mode:i.aiConfig?.mode==="cloud"?"cloud":"local",endpoint:String(i.aiConfig?.endpoint||"https://api.openai.com/v1/chat/completions"),model:String(i.aiConfig?.model||"gpt-4o-mini"),apiKey:String(i.aiConfig?.apiKey||"")},c={mode:["lan","webdav","custom"].includes(i.syncConfig?.mode)?i.syncConfig.mode:"lan",url:String(i.syncConfig?.url||"http://127.0.0.1:47831/sync/snapshot"),username:String(i.syncConfig?.username||""),password:String(i.syncConfig?.password||""),token:String(i.syncConfig?.token||""),lastSyncAt:String(i.syncConfig?.lastSyncAt||"")},h=Array.isArray(i.family?.members)&&i.family.members.length?[...new Set(i.family.members.map(g=>String(g).trim()).filter(Boolean))]:["\u6211","\u5BB6\u4EBA"],u={name:String(i.family?.name||"\u6211\u7684\u5BB6"),activeMember:String(i.family?.activeMember||h[0]||"\u6211"),members:h},d={items:i.tombstones?.items&&typeof i.tombstones.items=="object"?{...i.tombstones.items}:{},notes:i.tombstones?.notes&&typeof i.tombstones.notes=="object"?{...i.tombstones.notes}:{}},f=s.reduce((g,y)=>Math.max(g,Number(y.id)||0),0);return{version:3,rev:Math.max(1,Number(i.rev)||1),next:Math.max(Number(i.next)||1,f+1),categories:e,dueThreshold:t,notificationsEnabled:!!i.notificationsEnabled,theme:o,album:a,aiConfig:l,syncConfig:c,family:u,tombstones:d,spaces:n,items:s,notes:r}}async function md(){let i=await Ct(),e=await wt(1);if(!e){let o=ta();return await Ym(1,o),o}let t=e.version!==3,n=[],s=[];for(let o of e.items||[]){let a={...o};if(typeof a.photo=="string"&&a.photo.startsWith("data:")){t=!0;let l=on(a.photo);if(l){n.push([_e("photo",a.id),l]);let c=await Jn(l).catch(()=>null);c&&n.push([_e("thumb",a.id),c]),a.hasPhoto=!0}delete a.photo}else"photo"in a&&(t=!0,delete a.photo);if(typeof a.cut=="string"&&a.cut.startsWith("data:")){t=!0;let l=on(a.cut);l&&(n.push([_e("cut",a.id),l]),a.hasCut=!0),delete a.cut}else"cut"in a&&(t=!0,delete a.cut);s.push(a)}let r=Jt({...e,items:s});if(t){let o=i.transaction(pt,"readwrite"),a=o.objectStore(pt);for(let[l,c]of n)a.put(c,l);a.put(r,1),await Xr(o);for(let[l,c]of n){let[h,u]=l.split(":");fn(h,Number(u),c)}}return await Qn(r.items,r.spaces),r}async function yl(i){let e=await wt(1);if(!e)return null;let t=Jt(e);return t.rev<=i?null:(await Qn(t.items,t.spaces),t)}async function gd(i,e={}){let{mediaChanges:t=null,spaceMediaChange:n=null}=e,s=await Ct(),r=await new Promise((o,a)=>{let l=s.transaction(pt,"readwrite"),c=l.objectStore(pt),h=null,u=[],d=[];l.oncomplete=()=>o({state:h,removedItemIds:u,removedSpaceIds:d}),l.onabort=()=>a(l.error||Error("Transaction aborted")),l.onerror=()=>a(l.error||Error("Transaction failed"));let f=c.get(1);f.onsuccess=()=>{try{let g=f.result?Jt(f.result):ta(),y=i(g),p=Jt({...y,rev:(g.rev||0)+1}),m=new Date().toISOString();for(let _ of g.items){let v=p.items.find(b=>b.id===_.id);v?(_.photoRev!==v.photoRev||_.hasPhoto!==v.hasPhoto||_.hasCut!==v.hasCut)&&c.delete(_e("mesh",_.id)):(u.push(_.id),_.uid&&(p.tombstones.items[_.uid]=m),c.delete(_e("photo",_.id)),c.delete(_e("cut",_.id)),c.delete(_e("thumb",_.id)),c.delete(_e("extra",_.id)),c.delete(_e("mesh",_.id)))}for(let _ of g.notes)!p.notes.some(v=>v.id===_.id)&&_.uid&&(p.tombstones.notes[_.uid]=m);for(let _ of g.spaces)p.spaces.some(v=>v.id===_.id)||(d.push(_.id),c.delete(_e("space-photo",_.id)));if(t&&t.id!=null){let{id:_,photo:v,cut:b,thumb:E,extra:x}=t;v===null?c.delete(_e("photo",_)):v instanceof Blob&&c.put(v,_e("photo",_)),b===null?c.delete(_e("cut",_)):b instanceof Blob&&c.put(b,_e("cut",_)),E===null?c.delete(_e("thumb",_)):E instanceof Blob&&c.put(E,_e("thumb",_)),x===null?c.delete(_e("extra",_)):x instanceof Blob&&c.put(x,_e("extra",_))}if(n&&n.spaceId){let{spaceId:_,photo:v}=n;v===null?c.delete(_e("space-photo",_)):v instanceof Blob&&c.put(v,_e("space-photo",_))}c.put(p,1),h=p}catch(g){l.abort(),a(g)}}});for(let o of r.removedItemIds)Wm(o);for(let o of r.removedSpaceIds)Xm(o);if(t&&t.id!=null){let{id:o,photo:a,cut:l,thumb:c,extra:h}=t;a!==void 0&&fn("photo",o,a),l!==void 0&&fn("cut",o,l),c!==void 0&&fn("thumb",o,c),h!==void 0&&fn("extra",o,h)}if(n&&n.spaceId){let{spaceId:o,photo:a}=n;a!==void 0&&fn("space-photo",o,a)}return await Qn(r.state.items,r.state.spaces),jn(r.state.rev),r.state}async function yd(i){let n=(await Ct()).transaction(pt,"readonly").objectStore(pt),[s,r,o,a,l]=await Promise.all([$t(n.get(_e("photo",i))),$t(n.get(_e("cut",i))),$t(n.get(_e("thumb",i))),$t(n.get(_e("extra",i))),$t(n.get(_e("mesh",i)))]);return{photo:s,cut:r,thumb:o,extra:a,mesh:l}}async function xd(i,e,t){let n=await Ct(),s=await new Promise((r,o)=>{let a=n.transaction(pt,"readwrite"),l=a.objectStore(pt),c=null;a.oncomplete=()=>r(c),a.onabort=()=>o(a.error||Error("Restore aborted")),a.onerror=()=>o(a.error||Error("Restore failed"));let h=l.get(1);h.onsuccess=()=>{let u=h.result?Jt(h.result):ta(),d=new Set(u.items.map(y=>y.id)),f=i.filter(y=>!d.has(y.id)),g=u.notes.map(y=>e.has(y.id)&&y.link===0?{...y,link:e.get(y.id)}:y);c=Jt({...u,rev:(u.rev||0)+1,items:[...f,...u.items],notes:g});for(let[y,p]of t)p.photo instanceof Blob&&l.put(p.photo,_e("photo",y)),p.cut instanceof Blob&&l.put(p.cut,_e("cut",y)),p.thumb instanceof Blob&&l.put(p.thumb,_e("thumb",y)),p.extra instanceof Blob&&l.put(p.extra,_e("extra",y)),p.mesh instanceof ArrayBuffer&&l.put(p.mesh,_e("mesh",y));l.put(c,1)}});for(let[r,o]of t)o.photo instanceof Blob&&fn("photo",r,o.photo),o.cut instanceof Blob&&fn("cut",r,o.cut),o.thumb instanceof Blob&&fn("thumb",r,o.thumb),o.extra instanceof Blob&&fn("extra",r,o.extra);return jn(s.rev),s}async function _d(i){return wt(_e("mesh",i))}async function vd(i,e){let n=(await Ct()).transaction(pt,"readwrite"),s=n.objectStore(pt),o=(await $t(s.get(1)))?.items?.find(a=>a.id===i.id);if(!o||o.photoRev!==i.photoRev||!o.hasPhoto)throw n.abort(),Error("\u7167\u7247\u5DF2\u66F4\u6362\u6216\u7269\u54C1\u5DF2\u5220\u9664");s.put(e,_e("mesh",i.id)),await Xr(n)}async function bd(){let t=(await Ct()).transaction(pt,"readonly").objectStore(pt),n=await $t(t.getAllKeys()),s=0,r=0,o=0,a=0;for(let l of n){if(typeof l!="string"||l===$s)continue;let c=await $t(t.get(l));l.startsWith("mesh:")&&c instanceof ArrayBuffer?(a++,o+=c.byteLength):c instanceof Blob&&(r++,s+=c.size)}return{photoCount:r,photoBytes:s,meshCount:a,meshBytes:o}}async function Sd(){let e=(await Ct()).transaction(pt,"readwrite"),t=e.objectStore(pt),n=await $t(t.getAllKeys()),s=0;for(let r of n)typeof r=="string"&&r.startsWith("mesh:")&&(t.delete(r),s++);return await Xr(e),s}async function Km(){let t=(await Ct()).transaction(pt,"readonly").objectStore(pt),n=await $t(t.getAllKeys()),s=[],r=null;for(let o of n){if(o===$s)continue;let a=await $t(t.get(o));o===1?r=a:typeof o=="string"&&s.push([o,a])}return{savedAt:new Date().toISOString(),state:r,media:s}}async function Md(){let i=await wt($s);return!i||!i.state?null:{savedAt:i.savedAt,itemCount:i.state.items?.length||0,noteCount:i.state.notes?.length||0}}async function xl(i,e,{saveRollback:t=!0}={}){let n=t?await Km():null,s=await Ct(),r=await wt(1),o=Math.max(Number(r?.rev)||1,Number(i.rev)||1)+1,a=Jt({...i,rev:o}),l=s.transaction(pt,"readwrite"),c=l.objectStore(pt),h=await $t(c.getAllKeys());for(let u of h)u!==$s&&c.delete(u);n&&n.state&&c.put(n,$s);for(let[u,d]of e)c.put(d,u);return c.put(a,1),await Xr(l),qm(),await Qn(a.items,a.spaces),jn(a.rev),a}async function wd(){let i=await wt($s);if(!i||!i.state)throw Error("\u6CA1\u6709\u53EF\u56DE\u6EDA\u7684\u81EA\u52A8\u5907\u4EFD");return xl(i.state,i.media||[],{saveRollback:!1})}var ra="http://127.0.0.1:47831",Zm={idle:"\u5C31\u7EEA",starting:"\u6B63\u5728\u542F\u52A8\u5EFA\u6A21\u8FDB\u7A0B\u2026",loading_model:"\u6B63\u5728\u52A0\u8F7D TripoSR \u6743\u91CD\u2026",reconstructing:"\u6B63\u5728\u8FDB\u884C\u5355\u56FE 3D \u91CD\u5EFA\u2026",extracting_mesh:"\u6B63\u5728\u63D0\u53D6\u4E09\u7EF4\u7F51\u683C\u4E0E\u5E73\u6ED1\u2026",exporting:"\u6B63\u5728\u5BFC\u51FA GLB \u6A21\u578B\u2026",cancelling:"\u6B63\u5728\u53D6\u6D88\u2026"};function Td(i,e){let t=Zm[i]||"\u6B63\u5728\u672C\u673A\u5EFA\u6A21\u2026";return e>0?`${t} (${Math.round(e)}s)`:t}function qr(){return new Promise((i,e)=>{let t=document.createElement("script");t.onload=()=>{t.remove(),window.localModelKey?i(window.localModelKey):e(Error("\u542F\u52A8\u670D\u52A1"))},t.onerror=()=>{t.remove(),e(Error("\u542F\u52A8\u670D\u52A1"))},t.src="local3d/session.js?v="+Date.now(),document.head.append(t)})}async function _l(){try{let i=await fetch(`${ra}/health`,{signal:AbortSignal.timeout(1500)});return i.ok?await i.json():{ok:!1}}catch{return{ok:!1}}}async function Ed(){let i=await qr();return(await fetch(`${ra}/cancel`,{method:"POST",headers:{"X-Mythings":i},signal:AbortSignal.timeout(5e3)})).ok}async function Ad(){let i=await qr();return(await fetch(`${ra}/shutdown`,{method:"POST",headers:{"X-Mythings":i},signal:AbortSignal.timeout(5e3)})).ok}async function Cd(i,{onProgress:e,signal:t}={}){let n=await qr(),s=(i.hasCut?await wt(_e("cut",i.id)):null)||await wt(_e("photo",i.id));if(!(s instanceof Blob))throw Error("\u627E\u4E0D\u5230\u7269\u54C1\u7167\u7247\u6570\u636E");let r=null;typeof e=="function"&&(r=setInterval(async()=>{let l=await _l();l.ok&&l.busy&&e(l.stage,l.elapsed)},1200));let o=t?AbortSignal.any([t,AbortSignal.timeout(25e4)]):AbortSignal.timeout(25e4);try{let a=await fetch(`${ra}/generate`,{method:"POST",headers:{"X-Mythings":n},body:s,signal:o});if(!a.ok)throw a.status===499?Error("\u5DF2\u53D6\u6D88\u5EFA\u6A21"):a.status===409?Error("\u6B63\u5728\u751F\u6210\u5176\u4ED6\u6A21\u578B\uFF0C\u8BF7\u7A0D\u5019"):a.status===403?Error("\u542F\u52A8\u670D\u52A1"):a.status===504?Error("\u5EFA\u6A21\u8D85\u65F6\uFF0C\u8BF7\u68C0\u67E5\u663E\u5B58\u6216\u91CD\u8BD5"):Error("\u5EFA\u6A21\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7167\u7247\u548C\u663E\u5B58\u540E\u91CD\u8BD5");let l=await a.arrayBuffer();if(l.byteLength<12||new DataView(l).getUint32(0)!==1735152710)throw Error("\u6A21\u578B\u6570\u636E\u5F02\u5E38");return await vd(i,l),l}finally{r&&clearInterval(r)}}var aa={mode:"lan",url:"http://127.0.0.1:47831/sync/snapshot",username:"",password:"",token:"",lastSyncAt:""};function Id(i){return!i||typeof i!="object"?{...aa}:{mode:["lan","webdav","custom"].includes(i.mode)?i.mode:"lan",url:String(i.url||aa.url),username:String(i.username||""),password:"",token:"",lastSyncAt:String(i.lastSyncAt||"")}}function oa(i,e){let t=Date.parse(i||"")||0,n=Date.parse(e||"")||0;return t>n?i:e}function Ws(i,e,t){let n=i?.[e];return n?(Date.parse(n)||0)>=(Date.parse(t||"")||0):!1}function Rd(i,e=90){let t=Date.now()-e*864e5,n={};for(let[s,r]of Object.entries(i||{})){let o=Date.parse(r);Number.isFinite(o)&&o>=t&&(n[s]=r)}return n}function Jm(i,e){let t=Rd({...i.tombstones?.items||{},...e.tombstones?.items||{}});for(let[x,A]of Object.entries(e.tombstones?.items||{}))t[x]&&(t[x]=oa(t[x],A));let n=Rd({...i.tombstones?.notes||{},...e.tombstones?.notes||{}});for(let[x,A]of Object.entries(e.tombstones?.notes||{}))n[x]&&(n[x]=oa(n[x],A));let s=Math.max(Number(i.next)||1,...(i.items||[]).map(x=>Number(x.id)||0),0)+1,r=new Map((i.items||[]).map(x=>[x.uid||`legacy-${x.id}`,x])),o=new Map((e.items||[]).map(x=>[x.uid||`legacy-${x.id}`,x])),a=new Set([...r.keys(),...o.keys()]),l=[],c=new Map,h=[],u={addedItems:0,updatedItems:0,deletedItems:0,addedNotes:0,updatedNotes:0};for(let x of a){let A=r.get(x),I=o.get(x);if(A&&I){let M=oa(A.updatedAt,I.updatedAt);if(Ws(t,x,M)){u.deletedItems++;continue}(Date.parse(I.updatedAt||"")||0)>(Date.parse(A.updatedAt||"")||0)?(l.push({...I,id:A.id,uid:x}),c.set(I.id,A.id),h.push({remoteId:I.id,targetId:A.id}),u.updatedItems++):(l.push({...A,uid:x}),c.set(I.id,A.id))}else if(A){if(Ws(t,x,A.updatedAt)){u.deletedItems++;continue}l.push({...A,uid:x})}else if(I){if(Ws(t,x,I.updatedAt))continue;let M=s++;l.push({...I,id:M,uid:x,demo:!1}),c.set(I.id,M),h.push({remoteId:I.id,targetId:M}),u.addedItems++}}l.sort((x,A)=>(Date.parse(A.updatedAt||"")||0)-(Date.parse(x.updatedAt||"")||0)||A.id-x.id);let d=new Map((i.notes||[]).map(x=>[x.uid||`note-${x.id}`,x])),f=new Map((e.notes||[]).map(x=>[x.uid||`note-${x.id}`,x])),g=new Set([...d.keys(),...f.keys()]),y=[],p=Date.now(),m=new Set;for(let x of g){let A=d.get(x),I=f.get(x),M=null;if(A&&I){let w=oa(A.updatedAt,I.updatedAt);if(Ws(n,x,w))continue;(Date.parse(I.updatedAt||"")||0)>(Date.parse(A.updatedAt||"")||0)?(M={...I,id:A.id,uid:x,link:c.get(I.link)||A.link||0},u.updatedNotes++):M={...A,uid:x}}else if(A){if(Ws(n,x,A.updatedAt))continue;M={...A,uid:x}}else if(I){if(Ws(n,x,I.updatedAt))continue;let w=I.id;(!w||m.has(w))&&(w=p++),M={...I,id:w,uid:x,link:c.get(I.link)||0},u.addedNotes++}M&&(m.has(M.id)&&(M.id=p++),m.add(M.id),y.push(M))}let _=new Map;for(let x of i.spaces||Oi())_.set(x.id,x);for(let x of e.spaces||[])_.has(x.id)||_.set(x.id,x);let v=[...new Set([...i.categories||[],...e.categories||[]])],b=[...new Set([...i.family?.members||["\u6211","\u5BB6\u4EBA"],...e.family?.members||[]])];return{state:{...i,version:3,next:s,categories:v,spaces:[..._.values()],family:{...i.family||{name:"\u6211\u7684\u5BB6",activeMember:"\u6211"},members:b},tombstones:{items:t,notes:n},items:l,notes:y},remoteMediaToCopy:h,stats:u}}async function jm(i){let e={"Content-Type":"application/json"};if(i.mode==="lan")if(i.token)e.Authorization=`Bearer ${i.token}`;else{let t=await qr().catch(()=>"");t&&(e["X-Mythings"]=t)}else i.mode==="webdav"?(i.username||i.password)&&(e.Authorization="Basic "+btoa(unescape(encodeURIComponent(`${i.username}:${i.password}`)))):i.mode==="custom"&&i.token&&(e.Authorization=`Bearer ${i.token}`);return e}async function Pd(i,e,{includeMeshes:t=!1}={}){let n=String(e?.url||"").trim();if(!n)throw Error("\u8BF7\u5148\u914D\u7F6E\u540C\u6B65\u5730\u5740");let s=await jm(e),r=null,o=await fetch(n,{method:"GET",headers:s,signal:AbortSignal.timeout(25e3)});if(o.status===200){let u=await o.text();if(u.trim()){let d=JSON.parse(u);r=vl(d)}}else if(o.status!==404)throw Error(`\u62C9\u53D6\u8FDC\u7AEF\u540C\u6B65\u6570\u636E\u5931\u8D25\uFF08HTTP ${o.status}\uFF09`);let a=i,l={addedItems:0,updatedItems:0,deletedItems:0,addedNotes:0,updatedNotes:0};if(r){let u=Jm(i,{...r,items:r.items,notes:r.notes,spaces:r.spaces||[],tombstones:r.tombstones||{items:{},notes:{}}});l=u.stats;let d=[];for(let{remoteId:m,targetId:_}of u.remoteMediaToCopy){let v=r.media?.[String(m)];if(v){if(v.photo){let b=on(v.photo);if(b){d.push([_e("photo",_),b]);let E=await Jn(b).catch(()=>null);E&&d.push([_e("thumb",_),E])}}if(v.cut){let b=on(v.cut);b&&d.push([_e("cut",_),b])}if(v.extra){let b=on(v.extra);b&&d.push([_e("extra",_),b])}}}let f=new Date().toISOString();a=Jt({...u.state,rev:(i.rev||1)+1,syncConfig:{...e,lastSyncAt:f}});let y=(await Ct()).transaction("data","readwrite"),p=y.objectStore("data");for(let[m,_]of d)p.put(_,m);p.put(a,1),await new Promise((m,_)=>{y.oncomplete=m,y.onabort=()=>_(y.error||Error("\u540C\u6B65\u5199\u5165\u672C\u5730\u5931\u8D25")),y.onerror=()=>_(y.error||Error("\u540C\u6B65\u5199\u5165\u672C\u5730\u5931\u8D25"))}),await Qn(a.items,a.spaces),jn(a.rev)}else{a=Jt({...i,rev:(i.rev||1)+1,syncConfig:{...e,lastSyncAt:new Date().toISOString()}});let d=(await Ct()).transaction("data","readwrite");d.objectStore("data").put(a,1),await new Promise((f,g)=>{d.oncomplete=f,d.onabort=g}),jn(a.rev)}let c=await Xs(a,{includeMeshes:t}),h=await fetch(n,{method:"PUT",headers:s,body:JSON.stringify(c),signal:AbortSignal.timeout(4e4)});if(!h.ok)throw Error(`\u4E0A\u4F20\u540C\u6B65\u5FEB\u7167\u5931\u8D25\uFF08HTTP ${h.status}\uFF09`);return{state:a,stats:l,createdRemote:!r}}var Qm=new Set([1,2,3]);function eg(i){let e=new Uint8Array(i),t=[],n=32768;for(let s=0;s<e.length;s+=n)t.push(String.fromCharCode(...e.subarray(s,s+n)));return btoa(t.join(""))}function Ld(i){if(typeof i!="string"||!i.length)throw Error("3D \u6A21\u578B\u7F16\u7801\u6570\u636E\u4E3A\u7A7A");let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);if(t.byteLength<12||new DataView(t.buffer).getUint32(0)!==1735152710)throw Error("3D \u6A21\u578B\u4E8C\u8FDB\u5236\u5934\u6821\u9A8C\u5931\u8D25");return t.buffer}function gi(i,e){if(typeof i!="string"||!/^data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+$/.test(i))throw Error(`\u5907\u4EFD\u5A92\u4F53\u6587\u4EF6\u635F\u574F\uFF08${e}\uFF09`);let t=on(i);if(!t||t.size===0)throw Error(`\u65E0\u6CD5\u89E3\u7801\u5907\u4EFD\u56FE\u7247\uFF08${e}\uFF09`);return t}async function Xs(i,{includeMeshes:e=!1}={}){let t={},n={},s=0,r=0;for(let a of i.items){let l={};if(a.hasPhoto){let c=await wt(_e("photo",a.id));c instanceof Blob&&(l.photo=await ki(c),s++)}if(a.hasCut){let c=await wt(_e("cut",a.id));c instanceof Blob&&(l.cut=await ki(c),s++)}if(a.hasExtra){let c=await wt(_e("extra",a.id));c instanceof Blob&&(l.extra=await ki(c),s++)}if(e){let c=await wt(_e("mesh",a.id));c instanceof ArrayBuffer&&(l.mesh=eg(c),r++)}Object.keys(l).length&&(t[String(a.id)]=l)}for(let a of i.spaces||[]){if(!a.hasPhoto)continue;let l=await wt(_e("space-photo",a.id));l instanceof Blob&&(n[String(a.id)]=await ki(l),s++)}let o={...i,aiConfig:id(i.aiConfig),syncConfig:Id(i.syncConfig)};return{format:"mythings-backup",version:3,exportedAt:new Date().toISOString(),meta:{itemCount:i.items.length,noteCount:i.notes.length,spaceCount:(i.spaces||[]).length,mediaCount:s,meshCount:r},state:o,media:t,spaceMedia:n}}function vl(i){if(!i||typeof i!="object"||Array.isArray(i))throw Error("\u5907\u4EFD\u6587\u4EF6\u683C\u5F0F\u65E0\u6548\uFF08\u975E JSON \u5BF9\u8C61\uFF09");if(i.format!=="mythings-backup")throw Error("\u4E0D\u662F\u6709\u6548\u7684 mythings \u5907\u4EFD\u6587\u4EF6\uFF08format \u4E0D\u5339\u914D\uFF09");if(typeof i.version!="number"||!Qm.has(i.version))throw Error(`\u4E0D\u652F\u6301\u7684\u5907\u4EFD\u7248\u672C\uFF1A${String(i.version??"\u7F3A\u5931")}\uFF08\u4EC5\u652F\u6301 v1\uFF5Ev3\uFF09`);if(!i.state||typeof i.state!="object"||Array.isArray(i.state))throw Error("\u5907\u4EFD\u4E2D\u7F3A\u5C11 state \u6570\u636E");if(!Array.isArray(i.state.items))throw Error("\u5907\u4EFD\u4E2D\u7F3A\u5C11\u7269\u54C1\u5217\u8868 items");let e=i.state.items.map((c,h)=>{if(!c||typeof c!="object"||Array.isArray(c))throw Error(`\u5907\u4EFD\u6570\u636E\u635F\u574F\uFF1A\u7B2C ${h+1} \u6761\u7269\u54C1\u4E0D\u662F\u6709\u6548\u5BF9\u8C61`);let u=Number(c.id);if(!Number.isInteger(u)||u<=0)throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${h+1} \u6761\u7269\u54C1\u7F3A\u5C11\u6709\u6548 id`);if(typeof c.name!="string"||!c.name.trim())throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${h+1} \u6761\u7269\u54C1\u7F3A\u5C11\u540D\u79F0`);if(typeof c.loc!="string")throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${h+1} \u6761\u7269\u54C1\u7F3A\u5C11\u4F4D\u7F6E\u5B57\u6BB5`);return{...c,id:u}});if(i.state.notes!==void 0&&!Array.isArray(i.state.notes))throw Error("\u5907\u4EFD\u4E2D notes \u5B57\u6BB5\u683C\u5F0F\u65E0\u6548");let t=(i.state.notes||[]).map((c,h)=>{if(!c||typeof c!="object"||typeof c.text!="string")throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${h+1} \u6761\u5907\u5FD8\u683C\u5F0F\u9519\u8BEF`);return{...c}});if(i.state.spaces!==void 0&&!Array.isArray(i.state.spaces))throw Error("\u5907\u4EFD\u4E2D spaces \u5B57\u6BB5\u683C\u5F0F\u65E0\u6548");let n=Array.isArray(i.state.spaces)?i.state.spaces.map((c,h)=>{if(!c||typeof c!="object"||!c.id||typeof c.name!="string")throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${h+1} \u4E2A\u7A7A\u95F4\u683C\u5F0F\u9519\u8BEF`);return{...c}}):null;if(i.meta&&typeof i.meta=="object"){if(typeof i.meta.itemCount=="number"&&i.meta.itemCount!==e.length)throw Error(`\u5907\u4EFD\u5B8C\u6574\u6027\u6821\u9A8C\u5931\u8D25\uFF1A\u58F0\u660E ${i.meta.itemCount} \u4EF6\u7269\u54C1\uFF0C\u5B9E\u9645\u4E3A ${e.length} \u4EF6`);if(typeof i.meta.noteCount=="number"&&i.meta.noteCount!==t.length)throw Error(`\u5907\u4EFD\u5B8C\u6574\u6027\u6821\u9A8C\u5931\u8D25\uFF1A\u58F0\u660E ${i.meta.noteCount} \u6761\u5907\u5FD8\uFF0C\u5B9E\u9645\u4E3A ${t.length} \u6761`)}if(i.media!==void 0&&(typeof i.media!="object"||Array.isArray(i.media)))throw Error("\u5907\u4EFD\u4E2D media \u5B57\u6BB5\u683C\u5F0F\u65E0\u6548");let s=i.media||{},r=0,o=0;for(let[c,h]of Object.entries(s)){if(!h||typeof h!="object")throw Error(`\u5907\u4EFD\u5A92\u4F53\u7D22\u5F15 #${c} \u635F\u574F`);h.photo!==void 0&&(gi(h.photo,`\u7269\u54C1#${c}\u539F\u56FE`),r++),h.cut!==void 0&&(gi(h.cut,`\u7269\u54C1#${c}\u62A0\u56FE`),r++),h.extra!==void 0&&(gi(h.extra,`\u7269\u54C1#${c}\u9644\u56FE`),r++),h.mesh!==void 0&&(Ld(h.mesh),o++)}let a=i.spaceMedia&&typeof i.spaceMedia=="object"?i.spaceMedia:{};for(let[c,h]of Object.entries(a))gi(h,`\u7A7A\u95F4#${c}\u7167\u7247`),r++;let l=Array.isArray(i.state.categories)&&i.state.categories.length?[...new Set(i.state.categories.map(c=>String(c).trim()).filter(Boolean))]:[...Tn];return{version:i.version,exportedAt:typeof i.exportedAt=="string"?i.exportedAt:"",items:e,notes:t,spaces:n,family:i.state.family||null,tombstones:i.state.tombstones||{items:{},notes:{}},categories:l,dueThreshold:Number(i.state.dueThreshold)||30,media:s,spaceMedia:a,summary:{itemCount:e.length,noteCount:t.length,spaceCount:n?n.length:0,imageCount:r,meshCount:o,sampleNames:e.slice(0,5).map(c=>c.name)}}}function Dd(i){let e;try{e=JSON.parse(i)}catch{throw Error("\u5907\u4EFD\u6587\u4EF6\u4E0D\u662F\u5408\u6CD5\u7684 JSON \u6587\u672C")}return vl(e)}function tg(i,e){let t=Math.max(i.next||1,...i.items.map(f=>Number(f.id)||0),0)+1,n=new Map,s=[];for(let f of e.items){let g=t++;n.set(f.id,g),s.push({...f,id:g,demo:!1})}let r=new Set(i.notes.map(f=>f.id)),o=Date.now(),a=e.notes.map(f=>{let g=f.id;return(!g||r.has(g))&&(g=o++),r.add(g),{...f,id:g,link:f.link&&n.has(f.link)?n.get(f.link):0}}),l=i.spaces||Oi(),c=new Set(l.map(f=>f.id)),h=[...l],u=[];for(let f of e.spaces||[])c.has(f.id)||(h.push({...f}),c.add(f.id),u.push(f.id));let d=[...new Set([...i.categories,...e.categories])];return{state:{...i,version:3,next:t,categories:d,spaces:h,items:[...s,...i.items],notes:[...a,...i.notes]},idMap:n,addedSpaceIds:u}}async function Nd(i,e,t="merge"){let n=[],s=async(g,y)=>{let p=e.media[String(g)];if(p){if(p.photo){let m=gi(p.photo,`\u7269\u54C1#${g}\u539F\u56FE`);n.push([_e("photo",y),m]);let _=await Jn(m).catch(()=>null);_&&n.push([_e("thumb",y),_])}p.cut&&n.push([_e("cut",y),gi(p.cut,`\u7269\u54C1#${g}\u62A0\u56FE`)]),p.extra&&n.push([_e("extra",y),gi(p.extra,`\u7269\u54C1#${g}\u9644\u56FE`)]),p.mesh&&n.push([_e("mesh",y),Ld(p.mesh)])}};if(t==="replace"){if(e.items.length===0&&i.items.length>0)throw Error("\u62D2\u7EDD\u7528\u7A7A\u7269\u54C1\u5907\u4EFD\u8986\u76D6\u73B0\u6709\u6570\u636E\uFF0C\u8BF7\u68C0\u67E5\u5907\u4EFD\u6587\u4EF6");for(let m of e.items)await s(m.id,m.id);for(let[m,_]of Object.entries(e.spaceMedia||{}))n.push([_e("space-photo",m),gi(_,`\u7A7A\u95F4#${m}`)]);let y={version:3,next:e.items.reduce((m,_)=>Math.max(m,Number(_.id)||0),0)+1,categories:e.categories,dueThreshold:e.dueThreshold,spaces:e.spaces||Oi(),items:e.items,notes:e.notes};return{state:await xl(y,n,{saveRollback:!0}),importedItems:e.items.length,importedNotes:e.notes.length}}let r=await wt(1),o=r?Jt(r):i,{state:a,idMap:l,addedSpaceIds:c}=tg(o,e);for(let[g,y]of l.entries())await s(g,y);for(let g of c){let y=e.spaceMedia?.[g];y&&n.push([_e("space-photo",g),gi(y,`\u7A7A\u95F4#${g}`)])}let h=Jt({...a,rev:(o.rev||1)+1}),d=(await Ct()).transaction("data","readwrite"),f=d.objectStore("data");for(let[g,y]of n)f.put(y,g);return f.put(h,1),await new Promise((g,y)=>{d.oncomplete=g,d.onabort=()=>y(d.error||Error("\u5BFC\u5165\u5931\u8D25\uFF0C\u5B58\u50A8\u7A7A\u95F4\u53EF\u80FD\u4E0D\u8DB3")),d.onerror=()=>y(d.error||Error("\u5BFC\u5165\u5931\u8D25"))}),await Qn(h.items,h.spaces),jn(h.rev),{state:h,importedItems:e.items.length,importedNotes:e.notes.length}}function qs(i){return String(i??"").replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n")}function ca(i){let e=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//mythings//Local Inventory//ZH","CALSCALE:GREGORIAN"],t=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z");for(let n of i.items){let s=n.status||"normal";if(s==="used"||s==="archived")continue;let r=bt(n,i.dueThreshold||30);if(!r.date)continue;let o=r.date.replace(/-/g,""),a=r.source==="pao"?"[\u5F00\u5C01\u5230\u671F]":"[\u5230\u671F]";e.push("BEGIN:VEVENT",`UID:mythings-item-${n.id}@local`,`DTSTAMP:${t}`,`DTSTART;VALUE=DATE:${o}`,`SUMMARY:${qs(`${a} ${n.name}`)}`,`LOCATION:${qs(n.loc)}`,`DESCRIPTION:${qs(`\u5206\u7C7B\uFF1A${n.cat}${r.source==="pao"?`
\u5F00\u5C01\u65E5\u671F\uFF1A${n.openedAt}\uFF08${n.paoMonths}\u4E2A\u6708\uFF09`:""}${n.memo?`
\u5907\u6CE8\uFF1A`+n.memo:""}`)}`,"END:VEVENT")}for(let n of i.notes){if(n.done||!n.when)continue;let s=n.when.replace(/[-:]/g,"")+"00",r=i.items.find(a=>a.id===n.link),o=Wr(n.repeat);e.push("BEGIN:VEVENT",`UID:mythings-note-${n.id}@local`,`DTSTAMP:${t}`,`DTSTART:${s}`,...o.rrule?[`RRULE:${o.rrule}`]:[],`SUMMARY:${qs(`[\u5907\u5FD8] ${n.text}`)}`,...r?[`LOCATION:${qs(r.loc)}`]:[],`DESCRIPTION:${qs(r?`\u5173\u8054\u7269\u54C1\uFF1A${r.name}`:"mythings \u5907\u5FD8")}`,"END:VEVENT")}return e.push("END:VCALENDAR"),e.join(`\r
`)+`\r
`}function ls(i,e){let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}function la(){return`mythings-backup-${lt()}.json`}async function Ud(i,{sharedBy:e=""}={}){let t=i.family?.name||"\u6211\u7684\u5BB6",n=e||i.family?.activeMember||"\u6211",s=(i.items||[]).filter(l=>l.shared!==!1),r=new Set(s.map(l=>l.id)),o=(i.notes||[]).filter(l=>!l.link||r.has(l.link)),a={};for(let l of s){let c={};if(l.hasPhoto){let h=await wt(_e("photo",l.id));h instanceof Blob&&(c.photo=await ki(h))}if(l.hasCut){let h=await wt(_e("cut",l.id));h instanceof Blob&&(c.cut=await ki(h))}Object.keys(c).length&&(a[String(l.id)]=c)}return{format:"mythings-family-share",version:1,exportedAt:new Date().toISOString(),familyName:t,sharedBy:n,members:i.family?.members||["\u6211","\u5BB6\u4EBA"],spaces:i.spaces||[],categories:i.categories||[],items:s,notes:o,media:a}}function Fd(i){if(!i||typeof i!="object"||i.format!=="mythings-family-share")throw Error("\u4E0D\u662F\u6709\u6548\u7684 mythings \u5BB6\u5EAD\u5171\u4EAB\u5305");if(i.version!==1)throw Error(`\u4E0D\u652F\u6301\u7684\u5BB6\u5EAD\u5171\u4EAB\u5305\u7248\u672C\uFF1A${i.version}`);if(!Array.isArray(i.items))throw Error("\u5BB6\u5EAD\u5171\u4EAB\u5305\u7F3A\u5C11\u7269\u54C1\u5217\u8868");for(let[e,t]of i.items.entries())if(!t||typeof t!="object"||!t.name||typeof t.loc!="string")throw Error(`\u5BB6\u5EAD\u5171\u4EAB\u5305\u7B2C ${e+1} \u4EF6\u7269\u54C1\u6570\u636E\u4E0D\u5B8C\u6574`);return i}function ng(i,e){let t=Fd(e),n=Math.max(Number(i.next)||1,...(i.items||[]).map(y=>Number(y.id)||0),0)+1,s=[...i.items||[]],r=new Map(s.map((y,p)=>[y.uid||`legacy-${y.id}`,p])),o=new Map,a=[],l=0,c=0;for(let y of t.items){let p=y.uid||`family-${t.sharedBy}-${y.id}`,m=r.get(p),_=y.owner||t.sharedBy||"\u5BB6\u4EBA";if(m!==void 0){let v=s[m];if(v.shared===!1)continue;let b=Date.parse(y.updatedAt||"")||0,E=Date.parse(v.updatedAt||"")||0;o.set(y.id,v.id),b>=E&&(s[m]={...y,id:v.id,uid:p,owner:_,shared:!0,demo:!1},a.push({remoteId:y.id,targetId:v.id}),c++)}else{let v=n++;r.set(p,s.length),s.unshift({...y,id:v,uid:p,owner:_,shared:!0,demo:!1}),r.clear(),s.forEach((b,E)=>r.set(b.uid||`legacy-${b.id}`,E)),o.set(y.id,v),a.push({remoteId:y.id,targetId:v}),l++}}let h=new Map((i.spaces||[]).map(y=>[y.id,y]));for(let y of t.spaces||[])y?.id&&!h.has(y.id)&&h.set(y.id,y);let u=new Set((i.notes||[]).map(y=>y.uid||`note-${y.id}`)),d=[...i.notes||[]],f=Date.now();for(let y of t.notes||[]){let p=y.uid||`fnote-${y.id}`;u.has(p)||(u.add(p),d.unshift({...y,id:f++,uid:p,link:y.link&&o.has(y.link)?o.get(y.link):0}))}let g=[...new Set([...i.family?.members||["\u6211","\u5BB6\u4EBA"],...t.members||[],t.sharedBy].filter(Boolean))];return{state:{...i,version:3,next:n,categories:[...new Set([...i.categories||[],...t.categories||[]])],spaces:[...h.values()],family:{name:i.family?.name||t.familyName||"\u6211\u7684\u5BB6",activeMember:i.family?.activeMember||"\u6211",members:g},items:s,notes:d},mediaJobs:a,stats:{added:l,updated:c,sharedBy:t.sharedBy||"\u5BB6\u4EBA"}}}async function Od(i,e){let t=JSON.parse(e),n=Fd(t),{state:s,mediaJobs:r,stats:o}=ng(i,n),a=[];for(let{remoteId:d,targetId:f}of r){let g=n.media?.[String(d)];if(g){if(g.photo){let y=on(g.photo);if(y){a.push([_e("photo",f),y]);let p=await Jn(y).catch(()=>null);p&&a.push([_e("thumb",f),p])}}if(g.cut){let y=on(g.cut);y&&a.push([_e("cut",f),y])}}}let l=Jt({...s,rev:(i.rev||1)+1}),h=(await Ct()).transaction("data","readwrite"),u=h.objectStore("data");for(let[d,f]of a)u.put(f,d);return u.put(l,1),await new Promise((d,f)=>{h.oncomplete=d,h.onabort=()=>f(h.error||Error("\u5BFC\u5165\u5BB6\u5EAD\u5171\u4EAB\u5305\u5931\u8D25")),h.onerror=()=>f(h.error||Error("\u5BFC\u5165\u5BB6\u5EAD\u5171\u4EAB\u5305\u5931\u8D25"))}),await Qn(l.items,l.spaces),jn(l.rev),{state:l,stats:o}}function Bd(i){return`mythings-family-${lt()}.json`}var us=null,bl=new Set;typeof window<"u"&&(window.addEventListener("beforeinstallprompt",i=>{i.preventDefault(),us=i;for(let e of bl)e(!0)}),window.addEventListener("appinstalled",()=>{us=null;for(let i of bl)i(!1)}));function Yr(){if(typeof window>"u")return"node";let i=window.Capacitor;if(i&&typeof i.getPlatform=="function"){let e=i.getPlatform();if(e==="android"||e==="ios")return e}return typeof matchMedia=="function"&&(matchMedia("(display-mode: standalone)").matches||window.navigator?.standalone)?"pwa":location.protocol==="file:"?"file":"web"}function Ys(){let i=Yr();return i==="android"||i==="ios"}function kd(){return!!us}async function zd(){if(!us)return"unavailable";us.prompt();let i=await us.userChoice;us=null;for(let e of bl)e(!1);return i?.outcome||"dismissed"}function ua(i="light"){try{let e=window.Capacitor?.Plugins?.Haptics;if(e?.impact){e.impact({style:i==="medium"?"MEDIUM":"LIGHT"});return}typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(i==="medium"?18:10)}catch{}}async function Hd(){if(typeof navigator>"u"||!("serviceWorker"in navigator)||location.protocol!=="http:"&&location.protocol!=="https:"||Ys())return null;try{return await navigator.serviceWorker.register("./sw.js",{scope:"./"})}catch{return null}}function Sl(i,e=lt()){let t=[],n=Date.parse(e+"T09:00:00");for(let s of i.items||[]){let r=s.status||"normal";if(r==="used"||r==="archived")continue;let o=bt(s,i.dueThreshold||30);if(o.date){let a=Dt(o.date,e),l=s.cat==="\u836F\u54C1"?"\u{1F48A}":s.cat==="\u7F8E\u5986"?"\u{1F9F4}":"\u23F3",c=o.source==="pao"?"\u5F00\u5C01\u4F7F\u7528\u671F":"\u6709\u6548\u671F";a<=o.threshold?t.push({id:1e5+Number(s.id),kind:"expiry",at:`${e}T09:00`,title:a<0?`${l} \u7269\u54C1\u5DF2\u8FC7\u671F`:`${l} \u7269\u54C1\u5373\u5C06\u8FC7\u671F`,body:`${s.name}\uFF08${c}\uFF09${Gt(o.date,e)}
\u5B58\u653E\u4F4D\u7F6E\uFF1A${s.loc}`,itemId:s.id,urgent:a<=7}):o.remindDate&&o.remindDate>e&&t.push({id:1e5+Number(s.id),kind:"expiry",at:`${o.remindDate}T09:00`,title:`${l} \u7269\u54C1\u5373\u5C06\u8FC7\u671F`,body:`${s.name}\uFF08${c}\uFF09\u5C06\u4E8E ${o.date} \u5230\u671F
\u5B58\u653E\u4F4D\u7F6E\uFF1A${s.loc}`,itemId:s.id,urgent:!1})}if(r==="lent"&&s.returnBy){let a=Dt(s.returnBy,e);a<=3&&t.push({id:2e5+Number(s.id),kind:"lent",at:`${s.returnBy>=e?s.returnBy:e}T10:00`,title:"\u{1F7E1} \u501F\u51FA\u5F52\u8FD8\u63D0\u9192",body:`${s.name}\uFF08\u501F\u7ED9 ${s.lentTo||"\u670B\u53CB"}\uFF09\u9884\u8BA1 ${s.returnBy} \u5F52\u8FD8`,itemId:s.id,urgent:a<=0})}}for(let s of i.notes||[]){if(s.done||!s.when)continue;let r=Date.parse(s.when);if(!Number.isFinite(r)||r<n-864e5*30)continue;let o=(i.items||[]).find(a=>a.id===s.link);t.push({id:3e5+Math.abs(Number(s.id))%9e4,kind:"note",at:s.when,repeat:s.repeat||"none",title:"\u{1F4DD} mythings \u5907\u5FD8\u63D0\u9192",body:o?`${s.text}
\u5173\u8054\u7269\u54C1\uFF1A${o.name}\uFF08${o.loc}\uFF09`:s.text,noteId:s.id,urgent:r<=n+864e5})}return t.sort((s,r)=>s.at.localeCompare(r.at))}async function Vd(i){let e=window.Capacitor?.Plugins?.LocalNotifications;if(!e)return{mode:"web",scheduled:0};try{let t=await e.getPending();if(t?.notifications?.length&&await e.cancel({notifications:t.notifications.map(a=>({id:a.id}))}),!i.notificationsEnabled)return{mode:"native",scheduled:0};if((await e.requestPermissions())?.display!=="granted")return{mode:"native",scheduled:0,denied:!0};let s=Sl(i),r=Date.now(),o=s.map(a=>{let l=new Date(a.at);if(!Number.isFinite(l.getTime()))return null;let c=l.getTime()<=r?new Date(r+15e3):l,h=a.repeat==="daily"?{every:"day"}:a.repeat==="weekly"?{every:"week"}:a.repeat==="monthly"?{every:"month"}:a.repeat==="yearly"?{every:"year"}:{};return{id:a.id,title:a.title,body:a.body,schedule:{at:c,allowWhileIdle:!0,...h}}}).filter(Boolean).slice(0,60);return o.length&&await e.schedule({notifications:o}),{mode:"native",scheduled:o.length}}catch{return{mode:"native",scheduled:0,error:!0}}}var Gd="mythings-notified-v1";function Vi(){return Ys()?!!window.Capacitor?.Plugins?.LocalNotifications:typeof Notification<"u"&&location.protocol!=="file:"}function Ml(){return Ys()?"native":Vi()?Notification.permission:"unsupported"}async function wl(){return Ys()?(await window.Capacitor?.Plugins?.LocalNotifications?.requestPermissions?.())?.display==="granted"?"granted":"denied":Vi()?Notification.permission==="granted"?"granted":Notification.requestPermission():"unsupported"}async function Kr(i){if(Ys())return Vd(i);let e=Tl(i);return{mode:Yr(),dispatched:e}}function ig(){try{let i=JSON.parse(localStorage.getItem(Gd)||"{}");return i.day!==lt()?new Set:new Set(Array.isArray(i.ids)?i.ids:[])}catch{return new Set}}function sg(i){try{localStorage.setItem(Gd,JSON.stringify({day:lt(),ids:[...i]}))}catch{}}function $d(){return!Vi()||Notification.permission!=="granted"?!1:(new Notification("mythings \u63D0\u9192\u6D4B\u8BD5",{body:"\u684C\u9762\u63D0\u9192\u5DF2\u5F00\u542F\uFF01\u9875\u9762\u8FD0\u884C\u65F6\u5C06\u81EA\u52A8\u63A8\u9001\u7269\u54C1\u5230\u671F\u4E0E\u5907\u5FD8\u63D0\u9192\u3002"}),!0)}function Tl(i){if(!i?.notificationsEnabled||!Vi()||Notification.permission!=="granted")return 0;let e=ig(),t=new Date,n=0;for(let s of i.items||[]){let r=s.status||"normal";if(r==="used"||r==="archived")continue;let o=bt(s,i.dueThreshold||30);if(!o.date)continue;let a=Dt(o.date);if(a>o.threshold)continue;let l=`item:${s.id}:${o.date}`;if(e.has(l))continue;e.add(l);let c=s.cat==="\u836F\u54C1"?"\u{1F48A}":s.cat==="\u7F8E\u5986"?"\u{1F9F4}":"\u23F3",h=a<0?`${c} \u7269\u54C1\u5DF2\u8FC7\u671F`:`${c} \u7269\u54C1\u5373\u5C06\u8FC7\u671F`,u=o.source==="pao"?"\u5F00\u5C01\u4F7F\u7528\u671F":"\u6709\u6548\u671F";new Notification(h,{body:`${s.name}\uFF08${u}\uFF09${Gt(o.date)}
\u5B58\u653E\u4F4D\u7F6E\uFF1A${s.loc}`}),n++}for(let s of i.notes||[]){if(s.done||!s.when)continue;let r=Date.parse(s.when);if(!Number.isFinite(r)||r>t.getTime())continue;let o=`note:${s.id}:${s.when}`;if(e.has(o))continue;e.add(o);let a=(i.items||[]).find(l=>l.id===s.link);new Notification("\u{1F4DD} mythings \u5907\u5FD8\u63D0\u9192",{body:a?`${s.text}
\u5173\u8054\u7269\u54C1\uFF1A${a.name}\uFF08${a.loc}\uFF09`:s.text}),n++}return n>0&&sg(e),n}function rg(i,e,t){let{modal:n,getState:s,openModal:r,toast:o,onStateReplaced:a}=t,l=i.summary,c=i.exportedAt?new Date(i.exportedAt).toLocaleString("zh-CN"):"\u672A\u77E5\u65F6\u95F4";r(e==="replace"?"\u786E\u8BA4\u8986\u76D6\u6062\u590D":"\u786E\u8BA4\u5408\u5E76\u5BFC\u5165",`<div class="settings">
      <div class="settingGroup">
        <h3>\u5907\u4EFD\u6587\u4EF6\u6821\u9A8C\u901A\u8FC7 \u2713</h3>
        <div class="field"><span>\u5907\u4EFD\u7248\u672C</span><b>v${i.version}</b></div>
        <div class="field"><span>\u5BFC\u51FA\u65F6\u95F4</span><b>${Z(c)}</b></div>
        <div class="field"><span>\u7269\u54C1 / \u5907\u5FD8 / \u7A7A\u95F4</span><b>${l.itemCount} \u4EF6 \xB7 ${l.noteCount} \u6761 \xB7 ${l.spaceCount} \u4E2A</b></div>
        <div class="field"><span>\u56FE\u7247 / 3D \u6A21\u578B</span><b>${l.imageCount} \u4EFD \xB7 ${l.meshCount} \u4E2A</b></div>
        ${l.sampleNames.length?`<p class="scanHelp" style="margin-top:10px">\u793A\u4F8B\u7269\u54C1\uFF1A${Z(l.sampleNames.join("\u3001"))}${l.itemCount>5?" \u7B49":""}</p>`:""}
      </div>
      <p class="scanHelp">${e==="replace"?"\u26A0\uFE0F \u8986\u76D6\u6062\u590D\u5C06\u66FF\u6362\u5F53\u524D\u6570\u636E\u3002\u7CFB\u7EDF\u4F1A\u5148\u81EA\u52A8\u4FDD\u5B58\u4E00\u4EFD\u56DE\u6EDA\u5FEB\u7167\uFF0C\u5982\u53D1\u73B0\u8BEF\u64CD\u4F5C\u53EF\u5728\u300C\u6570\u636E\u4E0E\u8BBE\u7F6E\u300D\u4E2D\u4E00\u952E\u56DE\u6EDA\u3002":"\u5408\u5E76\u5BFC\u5165\u4F1A\u628A\u5907\u4EFD\u4E2D\u7684\u7269\u54C1\u3001\u7A7A\u95F4\u4E0E\u5907\u5FD8\u8FFD\u52A0\u5230\u5F53\u524D\u6536\u85CF\u4E2D\uFF0C\u4E0D\u4F1A\u5220\u9664\u73B0\u6709\u5185\u5BB9\u3002"}</p>
      <div class="row wrapRow">
        <button type="button" class="soft" id="cancelImport">\u53D6\u6D88</button>
        <button type="button" class="${e==="replace"?"primary dangerBg":"primary"}" id="confirmImport">${e==="replace"?"\u786E\u8BA4\u8986\u76D6\u6062\u590D":"\u786E\u8BA4\u5408\u5E76\u5BFC\u5165"}</button>
      </div>
    </div>`),n.querySelector("#cancelImport").onclick=()=>El(t),n.querySelector("#confirmImport").onclick=async()=>{let h=n.querySelector("#confirmImport");h.disabled=!0,h.textContent="\u5BFC\u5165\u4E2D\u2026";try{let u=await Nd(s(),i,e);a(u.state,`\u5DF2${e==="replace"?"\u6062\u590D":"\u5BFC\u5165"} ${u.importedItems} \u4EF6\u7269\u54C1\u548C ${u.importedNotes} \u6761\u5907\u5FD8`)}catch(u){o("\u5BFC\u5165\u5931\u8D25\uFF1A"+u.message),h.disabled=!1,h.textContent=e==="replace"?"\u786E\u8BA4\u8986\u76D6\u6062\u590D":"\u786E\u8BA4\u5408\u5E76\u5BFC\u5165"}}}function El(i){let{modal:e,getState:t,openModal:n,toast:s,onStateReplaced:r,onMutate:o}=i,a=t(),l=location.protocol==="file:",c=a.album||{title:"\u6211\u7684\u6536\u85CF",subtitle:"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361",cover:"aurora"},h={...zi,...a.aiConfig||{}},u={...aa,...a.syncConfig||{}},d=a.family||{name:"\u6211\u7684\u5BB6",activeMember:"\u6211",members:["\u6211","\u5BB6\u4EBA"]},f=a.items.filter(P=>P.shared!==!1).length,g=a.items.length-f;n("\u6570\u636E\u4E0E\u8BBE\u7F6E",`<div class="settings">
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
              ${na.map(P=>`<option value="${P.key}" ${c.cover===P.key?"selected":""}>${P.label}</option>`).join("")}
            </select>
          </label>
        </div>
        <div class="row wrapRow">
          <label>\u6536\u85CF\u518C\u6807\u9898<input id="albumTitleInput" maxlength="24" value="${Z(c.title)}"></label>
          <label>\u526F\u6807\u9898<input id="albumSubInput" maxlength="50" value="${Z(c.subtitle)}"></label>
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
          <input type="checkbox" id="toggleNotify" ${a.notificationsEnabled?"checked":""} ${Vi()?"":"disabled"}>
          \u5F00\u542F\u6D4F\u89C8\u5668\u684C\u9762\u63D0\u9192\u901A\u77E5\uFF08\u5E94\u7528\u6253\u5F00\u671F\u95F4\u81EA\u52A8\u63A8\u9001\u4E34\u671F\u4E0E\u5230\u671F\u5907\u5FD8\uFF09
        </label>
        <p class="scanHelp" id="notifyStatus">${Vi()?Ml()==="denied"?"\u6D4F\u89C8\u5668\u5DF2\u62D2\u7EDD\u901A\u77E5\u6743\u9650\uFF0C\u8BF7\u5728\u5730\u5740\u680F\u5DE6\u4FA7\u7AD9\u70B9\u8BBE\u7F6E\u4E2D\u624B\u52A8\u5141\u8BB8\u3002":a.notificationsEnabled&&Ml()==="granted"?"\u684C\u9762\u63D0\u9192\u5DF2\u5F00\u542F \u2713\uFF08\u5173\u95ED\u6D4F\u89C8\u5668\u540E\u6682\u4E0D\u63A8\u9001\uFF0C\u79FB\u52A8\u7AEF\u79BB\u7EBF\u63A8\u9001\u5C06\u5728\u72EC\u7ACB App \u7248\u63D0\u4F9B\uFF09":"\u5F00\u542F\u540E\u53EF\u5728\u9875\u9762\u8FD0\u884C\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5\u3002":"\u5F53\u524D\u4EE5 file:// \u6253\u5F00\uFF0C\u6D4F\u89C8\u5668\u9650\u5236\u901A\u77E5 API\uFF1B\u901A\u8FC7\u300C\u542F\u52A8mythings.cmd\u300D\u6253\u5F00 127.0.0.1 \u540E\u5373\u53EF\u5F00\u542F\u3002"}</p>
        ${Vi()?'<div class="row wrapRow"><button type="button" class="soft slim" id="testNotify">\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5</button></div>':""}
        <details id="schedulePreview" style="margin-top:8px">
          <summary style="cursor:pointer;font-size:13px;color:var(--muted)">\u67E5\u770B\u5373\u5C06\u89E6\u53D1\u7684\u63D0\u9192\u8BA1\u5212\u961F\u5217</summary>
          <div id="scheduleList" class="scanHelp" style="margin-top:6px"></div>
        </details>
      </section>

      <section class="settingGroup">
        <h3>\u{1F4F1} \u79FB\u52A8\u7AEF\u5B89\u88C5\u4E0E\u72EC\u7ACB App\uFF08PWA / Capacitor\uFF09</h3>
        <p class="scanHelp">\u5F53\u524D\u8FD0\u884C\u73AF\u5883\uFF1A<b>${Z(Yr().toUpperCase())}</b>\u3002\u5728\u624B\u673A\u6D4F\u89C8\u5668\u4E2D\u53EF\u5C06 mythings \u5B89\u88C5\u5230\u4E3B\u5C4F\u5E55\u79BB\u7EBF\u4F7F\u7528\uFF1B\u539F\u751F Android/iOS \u5B89\u88C5\u5305\u652F\u6301\u79BB\u7EBF\u7CFB\u7EDF\u7EA7\u672C\u5730\u901A\u77E5\uFF08\u8BE6\u89C1 MOBILE.md\uFF09\u3002</p>
        <div class="row wrapRow">
          <button type="button" class="primary slim" id="installPwaBtn" ${kd()?"":"hidden"}>\u{1F4F2} \u5B89\u88C5\u5230\u4E3B\u5C4F\u5E55 / \u684C\u9762</button>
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
        <p class="scanHelp">\u652F\u6301 WebDAV\uFF08\u575A\u679C\u4E91 / Nextcloud / \u7FA4\u6656 NAS\uFF09\u3001\u672C\u673A\u5C40\u57DF\u7F51\u4E2D\u67A2\u6216\u81EA\u5B9A\u4E49 HTTP \u7AEF\u70B9\u3002\u91C7\u7528\u65F6\u95F4\u6233 + \u5220\u9664\u5893\u7891\u53CC\u5411\u5408\u5E76\uFF0C\u907F\u514D\u8986\u76D6\u53E6\u4E00\u53F0\u8BBE\u5907\u7684\u4FEE\u6539\u3002${u.lastSyncAt?`\u4E0A\u6B21\u540C\u6B65\uFF1A${new Date(u.lastSyncAt).toLocaleString("zh-CN")}`:""}</p>
        <label>\u540C\u6B65\u65B9\u5F0F
          <select id="syncModeSelect">
            <option value="lan" ${u.mode==="lan"?"selected":""}>\u672C\u673A / \u5C40\u57DF\u7F51\u79C1\u6709\u4E2D\u67A2 (/sync/snapshot)</option>
            <option value="webdav" ${u.mode==="webdav"?"selected":""}>WebDAV \u4E91\u76D8\uFF08\u575A\u679C\u4E91 / Nextcloud / NAS\uFF09</option>
            <option value="custom" ${u.mode==="custom"?"selected":""}>\u81EA\u5B9A\u4E49 HTTP JSON \u63A5\u53E3</option>
          </select>
        </label>
        <label>\u540C\u6B65\u5730\u5740 URL
          <input id="syncUrl" type="url" placeholder="http://127.0.0.1:47831/sync/snapshot" value="${Z(u.url)}">
        </label>
        <div id="webdavFields" class="row wrapRow" ${u.mode==="webdav"?"":"hidden"}>
          <label>\u8D26\u53F7<input id="syncUser" value="${Z(u.username)}"></label>
          <label>\u5E94\u7528\u5BC6\u7801<input id="syncPass" type="password" value="${Z(u.password)}"></label>
        </div>
        <div id="tokenField" ${u.mode==="webdav"?"hidden":""}>
          <label>\u8BBF\u95EE\u4EE4\u724C Token\uFF08\u5C40\u57DF\u7F51\u7559\u7A7A\u81EA\u52A8\u8BFB\u53D6\u672C\u673A\u5BC6\u94A5\uFF09
            <input id="syncToken" type="password" placeholder="\u9009\u586B Bearer Token" value="${Z(u.token)}">
          </label>
        </div>
        <div class="row wrapRow">
          <button type="button" class="soft slim" id="saveSyncConfig">\u4FDD\u5B58\u540C\u6B65\u914D\u7F6E</button>
          <button type="button" class="primary slim" id="runSyncNow">\u{1F504} \u7ACB\u5373\u53CC\u5411\u540C\u6B65</button>
        </div>
      </section>

      <section class="settingGroup">
        <h3>\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5BB6\u5EAD\u5171\u4EAB\u4E0E\u6210\u5458\u7BA1\u7406</h3>
        <p class="scanHelp">\u5F53\u524D\u5171 ${f} \u4EF6\u5BB6\u5EAD\u5171\u4EAB\u7269\u54C1\u3001${g} \u4EF6\u4E2A\u4EBA\u79C1\u5BC6\u7269\u54C1\u3002\u5BFC\u51FA\u5171\u4EAB\u5305\u4F1A\u81EA\u52A8\u5254\u9664\u6240\u6709\u79C1\u5BC6\u7269\u54C1\uFF0C\u5BB6\u4EBA\u5BFC\u5165\u65F6\u6309\u5168\u5C40 ID \u5E42\u7B49\u5408\u5E76\u3001\u7EDD\u4E0D\u91CD\u590D\u3002</p>
        <div class="row wrapRow">
          <label>\u5BB6\u5EAD\u540D\u79F0<input id="familyNameInput" maxlength="24" value="${Z(d.name)}"></label>
          <label>\u5F53\u524D\u9ED8\u8BA4\u5F52\u5C5E\u6210\u5458
            <select id="activeMemberSelect">
              ${d.members.map(P=>`<option value="${Z(P)}" ${d.activeMember===P?"selected":""}>${Z(P)}</option>`).join("")}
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
            <option value="local" ${h.mode==="local"?"selected":""}>\u672C\u5730\u79BB\u7EBF\u8BC6\u522B\uFF08\u9ED8\u8BA4 \xB7 \u96F6\u8D39\u7528\u3001\u7167\u7247\u4E0D\u51FA\u672C\u673A\uFF09</option>
            <option value="cloud" ${h.mode==="cloud"?"selected":""}>\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\uFF08\u652F\u6301\u54C1\u724C\u578B\u53F7\u4E0E\u590D\u6742\u5305\u88C5\uFF0C\u5931\u8D25\u81EA\u52A8\u56DE\u9000\u672C\u5730\uFF09</option>
          </select>
        </label>
        <div id="cloudAiFields" ${h.mode==="cloud"?"":"hidden"}>
          <label>OpenAI \u517C\u5BB9\u63A5\u53E3\u5730\u5740
            <input id="aiEndpoint" type="url" placeholder="https://api.openai.com/v1/chat/completions" value="${Z(h.endpoint)}">
          </label>
          <div class="row wrapRow">
            <label>\u89C6\u89C9\u6A21\u578B\u540D
              <input id="aiModel" placeholder="gpt-4o-mini" value="${Z(h.model)}">
            </label>
            <label>API Key\uFF08\u4EC5\u5B58\u672C\u673A\u6D4F\u89C8\u5668\uFF0C\u4E0D\u968F\u5907\u4EFD\u5BFC\u51FA\uFF09
              <input id="aiKey" type="password" placeholder="sk-..." value="${Z(h.apiKey)}">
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
    </div>`);let y=()=>{let P=t(),N=e.querySelector("#catList");N&&(N.innerHTML=P.categories.map(F=>`<span class="tag">${Z(F)}${F!=="\u5176\u4ED6"?`<button type="button" class="tagDel" data-del-cat="${Z(F)}" aria-label="\u5220\u9664\u5206\u7C7B ${Z(F)}">\xD7</button>`:""}</span>`).join(""),N.querySelectorAll("[data-del-cat]").forEach(F=>{F.onclick=async()=>{let H=F.dataset.delCat;await o(J=>{let V=J.categories.filter(q=>q!==H);return V.length||V.push(...Tn),{...J,categories:V,items:J.items.map(q=>q.cat===H?{...q,cat:"\u5176\u4ED6"}:q)}},`\u5DF2\u5220\u9664\u5206\u7C7B\u300C${H}\u300D`,{keepModal:!0}),y()}}))};y(),e.querySelector("#addCatBtn").onclick=async()=>{let P=e.querySelector("#newCatInput"),N=P.value.trim();if(N){if(t().categories.includes(N)){s("\u8BE5\u5206\u7C7B\u5DF2\u5B58\u5728");return}await o(F=>({...F,categories:[...new Set([...F.categories,N])]}),`\u5DF2\u6DFB\u52A0\u5206\u7C7B\u300C${N}\u300D`,{keepModal:!0}),P.value="",y()}},e.querySelector("#saveDueDays").onclick=async()=>{let P=Math.min(365,Math.max(1,Math.round(Number(e.querySelector("#dueDays").value)||30)));await o(N=>({...N,dueThreshold:P}),`\u5DF2\u8BBE\u7F6E\u63D0\u524D ${P} \u5929\u63D0\u9192`,{keepModal:!0})};let p=e.querySelector("#toggleNotify");p&&(p.onchange=async()=>{let P=p.checked;if(P&&await wl()!=="granted"){p.checked=!1,s("\u672A\u83B7\u5F97\u6D4F\u89C8\u5668\u901A\u77E5\u6743\u9650");return}await o(N=>({...N,notificationsEnabled:P}),P?"\u5DF2\u5F00\u542F\u63D0\u9192\u901A\u77E5\u5E76\u66F4\u65B0\u8BA1\u5212\u961F\u5217":"\u5DF2\u5173\u95ED\u63D0\u9192\u901A\u77E5",{keepModal:!0}),Kr(t())});let m=e.querySelector("#scheduleList");if(m){let P=Sl(t()).slice(0,8);m.innerHTML=P.length?P.map(N=>`<div class="field" style="padding:6px 0"><span>${Z(N.title)}</span><b>${Z(N.at.replace("T"," "))}</b></div>`).join(""):"\u6682\u65E0\u5F85\u89E6\u53D1\u7684\u63D0\u9192\u8BA1\u5212\u3002"}let _=e.querySelector("#installPwaBtn");_&&(_.onclick=async()=>{await zd()==="accepted"&&(_.hidden=!0,s("\u5DF2\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55"))});let v=e.querySelector("#testNotify");v&&(v.onclick=async()=>{if(await wl()!=="granted"){s("\u8BF7\u5148\u5141\u8BB8\u6D4F\u89C8\u5668\u901A\u77E5\u6743\u9650");return}$d(),s("\u5DF2\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5")}),e.querySelector("#exportBackup").onclick=async()=>{let P=e.querySelector("#exportBackup");P.disabled=!0,P.textContent="\u6253\u5305\u4E2D\u2026";try{let N=e.querySelector("#includeMeshes").checked,F=await Xs(t(),{includeMeshes:N}),H=new Blob([JSON.stringify(F)],{type:"application/json"});ls(H,la()),s("\u5907\u4EFD\u6587\u4EF6\u5DF2\u5BFC\u51FA")}catch(N){s("\u5BFC\u51FA\u5931\u8D25\uFF1A"+N.message)}finally{P.disabled=!1,P.textContent="\u5BFC\u51FA\u5907\u4EFD (.json)"}};let b=P=>{let N=document.createElement("input");N.type="file",N.accept=".json,application/json",N.onchange=async()=>{if(N.files?.length)try{let F=await N.files[0].text(),H=Dd(F);rg(H,P,i)}catch(F){s("\u5907\u4EFD\u6821\u9A8C\u5931\u8D25\uFF1A"+F.message)}},N.click()};e.querySelector("#importMerge").onclick=()=>b("merge"),e.querySelector("#importReplace").onclick=()=>b("replace"),Md().then(P=>{let N=e.querySelector("#rollbackRow"),F=e.querySelector("#rollbackBtn");if(!P||!N||!F)return;let H=new Date(P.savedAt).toLocaleString("zh-CN");F.textContent=`\u21A9 \u56DE\u6EDA\u81F3\u8986\u76D6\u524D\u81EA\u52A8\u5907\u4EFD\uFF08${H} \xB7 ${P.itemCount} \u4EF6\u7269\u54C1\uFF09`,N.hidden=!1,F.onclick=async()=>{F.disabled=!0;try{let J=await wd();r(J,"\u5DF2\u56DE\u6EDA\u81F3\u8986\u76D6\u524D\u7684\u81EA\u52A8\u5907\u4EFD")}catch(J){s("\u56DE\u6EDA\u5931\u8D25\uFF1A"+J.message),F.disabled=!1}}}).catch(()=>{}),e.querySelector("#exportIcs").onclick=()=>{let P=ca(t());ls(new Blob([P],{type:"text/calendar;charset=utf-8"}),`mythings-reminders-${lt()}.ics`),s("\u65E5\u5386\u6587\u4EF6\u5DF2\u5BFC\u51FA")},e.querySelector("#saveAppearance").onclick=async()=>{let P=e.querySelector("#themeSelect").value,N=e.querySelector("#albumCoverSelect").value,F=e.querySelector("#albumTitleInput").value.trim()||"\u6211\u7684\u6536\u85CF",H=e.querySelector("#albumSubInput").value.trim()||"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361";await o(J=>({...J,theme:P,album:{title:F,subtitle:H,cover:N}}),"\u5916\u89C2\u4E0E\u6536\u85CF\u518C\u5C01\u9762\u5DF2\u66F4\u65B0",{keepModal:!0})};let E=e.querySelector("#syncModeSelect"),x=e.querySelector("#webdavFields"),A=e.querySelector("#tokenField");E.onchange=()=>{x.hidden=E.value!=="webdav",A.hidden=E.value==="webdav"};let I=()=>({mode:E.value,url:e.querySelector("#syncUrl").value.trim(),username:e.querySelector("#syncUser").value.trim(),password:e.querySelector("#syncPass").value,token:e.querySelector("#syncToken").value.trim(),lastSyncAt:t().syncConfig?.lastSyncAt||""});e.querySelector("#saveSyncConfig").onclick=async()=>{let P=I();await o(N=>({...N,syncConfig:P}),"\u540C\u6B65\u914D\u7F6E\u5DF2\u4FDD\u5B58",{keepModal:!0})},e.querySelector("#runSyncNow").onclick=async()=>{let P=e.querySelector("#runSyncNow"),N=I();P.disabled=!0,P.textContent="\u540C\u6B65\u4E2D\u2026";try{let F=await Pd(t(),N),H=F.stats;r(F.state,F.createdRemote?"\u9996\u6B21\u540C\u6B65\u5B8C\u6210\uFF0C\u5DF2\u4E0A\u4F20\u672C\u673A\u5FEB\u7167":`\u540C\u6B65\u5B8C\u6210\uFF1A\u65B0\u589E ${H.addedItems} \u4EF6\u3001\u66F4\u65B0 ${H.updatedItems} \u4EF6\u3001\u5907\u5FD8 +${H.addedNotes}`)}catch(F){s("\u540C\u6B65\u5931\u8D25\uFF1A"+F.message),P.disabled=!1,P.textContent="\u{1F504} \u7ACB\u5373\u53CC\u5411\u540C\u6B65"}};let M=()=>{let P=t().family||{name:"\u6211\u7684\u5BB6",activeMember:"\u6211",members:["\u6211","\u5BB6\u4EBA"]},N=e.querySelector("#memberList"),F=e.querySelector("#activeMemberSelect");N&&(N.innerHTML=P.members.map(H=>`<span class="tag">${Z(H)}${P.members.length>1?`<button type="button" class="tagDel" data-del-member="${Z(H)}" aria-label="\u79FB\u9664\u6210\u5458 ${Z(H)}">\xD7</button>`:""}</span>`).join(""),N.querySelectorAll("[data-del-member]").forEach(H=>{H.onclick=async()=>{let J=H.dataset.delMember;await o(V=>{let q=V.family.members.filter(ne=>ne!==J);return{...V,family:{...V.family,members:q.length?q:["\u6211"],activeMember:V.family.activeMember===J?q[0]||"\u6211":V.family.activeMember}}},`\u5DF2\u79FB\u9664\u6210\u5458\u300C${J}\u300D`,{keepModal:!0}),M()}})),F&&(F.innerHTML=P.members.map(H=>`<option value="${Z(H)}" ${P.activeMember===H?"selected":""}>${Z(H)}</option>`).join(""))};M(),e.querySelector("#familyNameInput").onchange=async P=>{let N=P.target.value.trim()||"\u6211\u7684\u5BB6";await o(F=>({...F,family:{...F.family,name:N}}),"\u5BB6\u5EAD\u540D\u79F0\u5DF2\u66F4\u65B0",{keepModal:!0})},e.querySelector("#activeMemberSelect").onchange=async P=>{let N=P.target.value;await o(F=>({...F,family:{...F.family,activeMember:N}}),"",{keepModal:!0})},e.querySelector("#addMemberBtn").onclick=async()=>{let P=e.querySelector("#newMemberInput"),N=P.value.trim();N&&(await o(F=>({...F,family:{...F.family,members:[...new Set([...F.family.members,N])]}}),`\u5DF2\u6DFB\u52A0\u6210\u5458\u300C${N}\u300D`,{keepModal:!0}),P.value="",M())},e.querySelector("#exportFamilyShare").onclick=async()=>{let P=await Ud(t());ls(new Blob([JSON.stringify(P)],{type:"application/json"}),Bd(t())),s(`\u5DF2\u5BFC\u51FA\u5BB6\u5EAD\u5171\u4EAB\u5305\uFF08${P.items.length} \u4EF6\u5171\u4EAB\u7269\u54C1\uFF0C\u79C1\u5BC6\u7269\u54C1\u5DF2\u81EA\u52A8\u6392\u9664\uFF09`)},e.querySelector("#importFamilyShare").onclick=()=>{let P=document.createElement("input");P.type="file",P.accept=".json,application/json",P.onchange=async()=>{if(P.files?.length)try{let N=await P.files[0].text(),F=await Od(t(),N);r(F.state,`\u5DF2\u5408\u5E76\u6765\u81EA\u300C${F.stats.sharedBy}\u300D\u7684\u5171\u4EAB\uFF1A\u65B0\u589E ${F.stats.added} \u4EF6\u3001\u66F4\u65B0 ${F.stats.updated} \u4EF6`)}catch(N){s("\u5BB6\u5EAD\u5171\u4EAB\u5305\u5BFC\u5165\u5931\u8D25\uFF1A"+N.message)}},P.click()};let w=e.querySelector("#aiModeSelect"),L=e.querySelector("#cloudAiFields");w.onchange=()=>{L.hidden=w.value!=="cloud"},e.querySelector("#saveAiConfig").onclick=async()=>{let P=w.value==="cloud"?"cloud":"local",N=e.querySelector("#aiEndpoint").value.trim()||zi.endpoint,F=e.querySelector("#aiModel").value.trim()||zi.model,H=e.querySelector("#aiKey").value.trim();if(P==="cloud"&&!H){s("\u4E91\u7AEF\u6A21\u5F0F\u9700\u8981\u586B\u5199 API Key");return}await o(J=>({...J,aiConfig:{mode:P,endpoint:N,model:F,apiKey:H}}),P==="cloud"?"\u5DF2\u5207\u6362\u81F3\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\u6A21\u5F0F":"\u5DF2\u5207\u6362\u81F3\u672C\u5730\u79BB\u7EBF\u8BC6\u522B\u6A21\u5F0F",{keepModal:!0})};let O=()=>{bd().then(P=>{let N=e.querySelector("#storageInfo");N&&(N.textContent=`\u5171 ${t().items.length} \u4EF6\u7269\u54C1 \xB7 \u56FE\u7247\u7F13\u5B58 ${P.photoCount} \u4EFD (${pl(P.photoBytes)}) \xB7 3D \u6A21\u578B ${P.meshCount} \u4E2A (${pl(P.meshBytes)})`);let F=ia(t(),P),H=e.querySelector("#achieveSummary"),J=e.querySelector("#achieveGrid");H&&(H.textContent=`\u5DF2\u89E3\u9501 ${F.unlockedCount} / ${F.totalCount}`),J&&(J.innerHTML=F.list.map(V=>`<div class="achieveCard ${V.unlocked?"unlocked":"locked"}">
                <span class="achieveIcon">${V.icon}</span>
                <div><b>${Z(V.title)}</b><small>${Z(V.desc)} \xB7 ${Z(V.progress)}</small></div>
              </div>`).join(""))}).catch(()=>{})};O(),e.querySelector("#clearMeshes").onclick=async()=>{let P=await Sd();s(P?`\u5DF2\u6E05\u7406 ${P} \u4E2A 3D \u6A21\u578B\u7F13\u5B58`:"\u5F53\u524D\u6CA1\u6709 3D \u6A21\u578B\u7F13\u5B58"),O()},_l().then(P=>{let N=e.querySelector("#serviceInfo"),F=e.querySelector("#stopLocal3d");N&&(P.ok?(N.textContent=`\u672C\u5730 3D \u670D\u52A1\u8FD0\u884C\u4E2D\uFF08PID ${P.pid}\uFF0C\u72B6\u6001\uFF1A${P.busy?"\u5EFA\u6A21\u4E2D":"\u7A7A\u95F2"}\uFF09`,F.hidden=!1,F.onclick=async()=>{try{await Ad(),N.textContent="\u672C\u5730 3D \u670D\u52A1\u5DF2\u5B89\u5168\u5173\u95ED",F.hidden=!0,s("\u672C\u5730 3D \u670D\u52A1\u5DF2\u5173\u95ED")}catch{s("\u5173\u95ED\u670D\u52A1\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6743\u9650\u6216\u4F7F\u7528\u505C\u6B62\u811A\u672C")}}):N.textContent="\u672C\u5730 3D \u670D\u52A1\u672A\u542F\u52A8\uFF08\u53CC\u51FB\u300C\u542F\u52A8mythings.cmd\u300D\u5373\u53EF\u542F\u7528\uFF09")})}var Cn="",pn=!1;function Wd(i){Cn=i||"",pn=!1}function Xd(i,e,t=null,n=0){let s=i.filter(o=>(o.parentId||null)===t),r="";for(let o of s){let a=e.filter(c=>Bi(c,i,o.id)).length,l=Cn===o.id;r+=`<button type="button" class="spaceNode ${l?"on":""}" data-space="${Z(o.id)}" style="--depth:${n}">
      <span class="spaceIcon">${Z(o.icon||"\u{1F4E6}")}</span>
      <span class="spaceName">${Z(o.name)}</span>
      ${o.hasPhoto?'<span class="spaceTag" title="\u6709\u5B9E\u666F\u56FE">\u{1F4F7}</span>':""}
      <small class="spaceCount">${a}</small>
    </button>`,r+=Xd(i,e,o.id,n+1)}return r}function Ks(i,{editSpace:e=null,defaultParentId:t=null}={}){let{modal:n,getState:s,openModal:r,onMutate:o}=i,l=s().spaces||[],c=e?Qo(l,e.id):new Set,h=l.filter(f=>!c.has(f.id)),u=e?e.parentId||"":t||"",d=e?.icon||(u?"\u{1F5C4}\uFE0F":"\u{1F6CF}\uFE0F");r(e?"\u7F16\u8F91\u7A7A\u95F4":"\u65B0\u5EFA\u7A7A\u95F4",`<form id="spaceForm">
      <label>\u7A7A\u95F4\u540D\u79F0<input name="name" required maxlength="30" placeholder="\u4F8B\u5982 \u5367\u5BA4\u3001\u5E8A\u5934\u67DC\u3001\u7B2C\u4E00\u5C42\u62BD\u5C49" value="${Z(e?.name||"")}"></label>
      <label>\u4E0A\u7EA7\u7A7A\u95F4
        <select name="parentId">
          <option value="">\u{1F3E0} \u6211\u7684\u5BB6\uFF08\u9876\u5C42\u623F\u95F4\uFF09</option>
          ${h.map(f=>`<option value="${Z(f.id)}" ${f.id===u?"selected":""}>${Z(En(l,f.id))}</option>`).join("")}
        </select>
      </label>
      <fieldset>
        <legend>\u7A7A\u95F4\u56FE\u6807</legend>
        <div class="iconPicker">
          ${jh.map(f=>`<label><input type="radio" name="icon" value="${f}" ${d===f?"checked":""}><span>${f}</span></label>`).join("")}
        </div>
      </fieldset>
      <button class="primary wide" type="submit">${e?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u7A7A\u95F4"}</button>
    </form>`),n.querySelector("#spaceForm").onsubmit=async f=>{f.preventDefault();let g=new FormData(f.target),y=String(g.get("name")||"").trim(),p=String(g.get("parentId")||"")||null,m=String(g.get("icon")||"\u{1F4E6}");if(y)if(e)await o(_=>({..._,spaces:_.spaces.map(v=>v.id===e.id?{...v,name:y,parentId:p,icon:m}:v)}),"\u7A7A\u95F4\u5DF2\u66F4\u65B0");else{let _=`sp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`;Cn=_,await o(v=>({...v,spaces:[...v.spaces,{id:_,name:y,icon:m,parentId:p,hasPhoto:!1,pins:[]}]}),`\u5DF2\u521B\u5EFA\u7A7A\u95F4\u300C${y}\u300D`)}}}function og(i,e,t,n){let{modal:s,getState:r,openModal:o,onMutate:a}=n,l=r(),c=l.spaces.filter(d=>d.parentId===i.id),h=l.items.filter(d=>Bi(d,l.spaces,i.id));o("\u5728\u5B9E\u666F\u56FE\u4E0A\u6DFB\u52A0\u4F4D\u7F6E\u6807\u6CE8",`<form id="pinForm">
      <label>\u6807\u6CE8\u540D\u79F0<input name="label" required maxlength="30" placeholder="\u4F8B\u5982 \u7B2C\u4E00\u5C42\u62BD\u5C49 / \u76F8\u673A"></label>
      <label>\u70B9\u51FB\u540E\u8DF3\u8F6C\u5230\u5B50\u7A7A\u95F4\uFF08\u53EF\u9009\uFF09
        <select name="childSpaceId">
          <option value="">\u4E0D\u5173\u8054\u5B50\u7A7A\u95F4</option>
          ${c.map(d=>`<option value="${Z(d.id)}">${Z(d.icon)} ${Z(d.name)}</option>`).join("")}
        </select>
      </label>
      <label>\u6216\u76F4\u63A5\u6253\u5F00\u7269\u54C1\u95EA\u5361\uFF08\u53EF\u9009\uFF09
        <select name="itemId">
          <option value="0">\u4E0D\u5173\u8054\u5177\u4F53\u7269\u54C1</option>
          ${h.map(d=>`<option value="${d.id}">${Z(d.name)} \xB7 ${Z(d.loc)}</option>`).join("")}
        </select>
      </label>
      <button class="primary wide" type="submit">\u4FDD\u5B58\u6807\u6CE8\u70B9</button>
    </form>`);let u=s.querySelector("#pinForm");u.childSpaceId.onchange=()=>{if(u.childSpaceId.value&&!u.label.value.trim()){let d=c.find(f=>f.id===u.childSpaceId.value);d&&(u.label.value=d.name)}},u.itemId.onchange=()=>{if(Number(u.itemId.value)&&!u.label.value.trim()){let d=h.find(f=>f.id===Number(u.itemId.value));d&&(u.label.value=d.name)}},u.onsubmit=async d=>{d.preventDefault();let f=u.label.value.trim();if(!f)return;let g=u.childSpaceId.value||"",y=Number(u.itemId.value)||0,p={id:`pin-${Date.now().toString(36)}`,x:Number(e.toFixed(4)),y:Number(t.toFixed(4)),label:f,childSpaceId:g,itemId:y};await a(m=>({...m,spaces:m.spaces.map(_=>_.id===i.id?{..._,pins:[..._.pins||[],p]}:_)}),"\u5DF2\u6DFB\u52A0\u5B9E\u666F\u6807\u6CE8\u70B9")}}function Zr(i,e){let{getState:t,cardHtml:n,bindAllCards:s,onAddItemInSpace:r,onOpenItem:o,onMutate:a,toast:l}=e,c=t(),h=c.spaces||[];Cn&&!h.some(v=>v.id===Cn)&&(Cn="");let u=Cn?h.find(v=>v.id===Cn):null,d=h.filter(v=>(v.parentId||null)===(u?u.id:null)),f=u?c.items.filter(v=>Bi(v,h,u.id)):c.items,g=u?`<div class="spaceCrumb">
        <button type="button" data-space="">\u{1F3E0} \u6211\u7684\u5BB6</button>
        ${(()=>{let v=[],b=u,E=new Map(h.map(A=>[A.id,A])),x=new Set;for(;b&&!x.has(b.id);)x.add(b.id),v.unshift(b),b=b.parentId?E.get(b.parentId):null;return v.map((A,I)=>`<span>\u203A</span><button type="button" class="${I===v.length-1?"current":""}" data-space="${Z(A.id)}">${Z(A.icon)} ${Z(A.name)}</button>`).join("")})()}
      </div>`:'<div class="spaceCrumb"><span class="current">\u{1F3E0} \u6211\u7684\u5BB6 \xB7 \u5168\u90E8\u7A7A\u95F4</span></div>',y=u?.hasPhoto?cs("space-photo",u.id):"",p=u?`<div class="spacePhotoCard">
        <div class="row between wrapRow">
          <h3>\u5B9E\u666F\u7167\u7247\u4E0E\u4F4D\u7F6E\u6807\u6CE8</h3>
          <div class="row wrapRow" style="margin:0">
            <button type="button" class="soft slim" id="uploadSpacePhoto">${u.hasPhoto?"\u66F4\u6362\u5B9E\u666F\u56FE":"\u4E0A\u4F20\u5B9E\u666F\u56FE"}</button>
            ${u.hasPhoto?`<button type="button" class="soft slim ${pn?"on":""}" id="togglePinMode">${pn?"\u9000\u51FA\u6807\u6CE8\u6A21\u5F0F":"\u70B9\u51FB\u56FE\u7247\u6807\u6CE8"}</button>
                  <button type="button" class="soft slim danger" id="removeSpacePhoto">\u79FB\u9664\u7167\u7247</button>`:""}
          </div>
        </div>
        ${u.hasPhoto?`<p class="scanHelp">${pn?"\u{1F4CD} \u6807\u6CE8\u6A21\u5F0F\u5DF2\u5F00\u542F\uFF1A\u76F4\u63A5\u70B9\u51FB\u7167\u7247\u4E0A\u7684\u62BD\u5C49\u3001\u9694\u5C42\u6216\u7269\u54C1\u533A\u57DF\u5373\u53EF\u6DFB\u52A0\u6807\u6CE8\u70B9\u3002":"\u70B9\u51FB\u7167\u7247\u4E0A\u7684\u6807\u6CE8\u70B9\u53EF\u76F4\u63A5\u8FDB\u5165\u5B50\u7A7A\u95F4\u6216\u6253\u5F00\u5BF9\u5E94\u7269\u54C1\u95EA\u5361\u3002"}</p>
              <div class="spaceStage ${pn?"pinning":""}" id="spaceStage">
                <img id="spacePhotoImg" src="${y}" alt="${Z(u.name)} \u5B9E\u666F\u7167\u7247">
                ${(u.pins||[]).map(v=>`<div class="pinMarker" style="left:${v.x*100}%;top:${v.y*100}%">
                      <button type="button" class="pinDot" data-pin-id="${Z(v.id)}" data-pin-space="${Z(v.childSpaceId||"")}" data-pin-item="${v.itemId||0}">
                        <span class="pinPulse"></span>
                        <span class="pinLabel">${Z(v.label)}</span>
                      </button>
                      ${pn?`<button type="button" class="pinDel" data-del-pin="${Z(v.id)}" aria-label="\u5220\u9664\u6807\u6CE8">\xD7</button>`:""}
                    </div>`).join("")}
              </div>`:'<p class="scanHelp">\u4E3A\u623F\u95F4\u3001\u8863\u67DC\u6216\u62BD\u5C49\u62CD\u4E00\u5F20\u5B9E\u666F\u7167\u7247\uFF0C\u5373\u53EF\u5728\u7167\u7247\u4E0A\u76F4\u63A5\u6253\u70B9\u6807\u6CE8\u6BCF\u4E2A\u62BD\u5C49\u548C\u7269\u54C1\u7684\u4F4D\u7F6E\u3002</p>'}
      </div>`:"";i.innerHTML=`
    <div class="spacesLayout">
      <aside class="spaceTreePanel">
        <div class="row between">
          <h3>\u{1F3E0} \u7A7A\u95F4\u7ED3\u6784</h3>
          <button type="button" class="soft slim" id="addRootSpace">+ \u623F\u95F4</button>
        </div>
        <div class="spaceTree">
          <button type="button" class="spaceNode ${Cn?"":"on"}" data-space="" style="--depth:0">
            <span class="spaceIcon">\u{1F3E0}</span>
            <span class="spaceName">\u5168\u90E8\u7A7A\u95F4</span>
            <small class="spaceCount">${c.items.length}</small>
          </button>
          ${Xd(h,c.items)}
        </div>
      </aside>
      <div class="spaceDetailPanel">
        <div class="spaceHeader">
          ${g}
          <div class="row wrapRow" style="margin:0">
            ${u?`<button type="button" class="soft slim" id="addChildSpace">+ \u5B50\u7A7A\u95F4</button>
                   <button type="button" class="soft slim" id="editSpaceBtn">\u7F16\u8F91</button>
                   <button type="button" class="soft slim danger" id="delSpaceBtn">\u5220\u9664</button>
                   <button type="button" class="primary slim" id="addItemHere">${Ot(3)}\u5728\u6B64\u6DFB\u52A0\u7269\u54C1</button>`:`<button type="button" class="primary slim" id="addTopSpace">${Ot(3)}\u65B0\u5EFA\u623F\u95F4</button>`}
          </div>
        </div>

        ${p}

        ${d.length?`<div class="subSpaces">
                <h4>${u?"\u4E0B\u7EA7\u533A\u57DF":"\u623F\u95F4\u5217\u8868"}\uFF08${d.length}\uFF09</h4>
                <div class="subSpaceChips">
                  ${d.map(v=>{let b=c.items.filter(E=>Bi(E,h,v.id)).length;return`<button type="button" class="spaceChip" data-space="${Z(v.id)}">
                        <span>${Z(v.icon)}</span>
                        <b>${Z(v.name)}</b>
                        <small>${b} \u4EF6</small>
                      </button>`}).join("")}
                </div>
              </div>`:""}

        <div class="spaceItemsBlock">
          <h4>${u?`\u300C${Z(u.name)}\u300D\u5185\u7684\u7269\u54C1`:"\u5168\u90E8\u7269\u54C1"}\uFF08${f.length}\uFF09</h4>
          ${f.length?`<div class="grid">${f.map(n).join("")}</div>`:'<p class="hint">\u8FD9\u4E2A\u7A7A\u95F4\u8FD8\u6CA1\u6709\u6536\u5F55\u7269\u54C1\uFF0C\u70B9\u4E0A\u65B9\u300C\u5728\u6B64\u6DFB\u52A0\u7269\u54C1\u300D\u5373\u53EF\u5FEB\u901F\u5F55\u5165\u3002</p>'}
        </div>
      </div>
    </div>`,s(),u?.hasPhoto&&!y&&Hi("space-photo",u.id).then(v=>{let b=i.querySelector("#spacePhotoImg");b&&v&&(b.src=v)}),i.querySelectorAll("[data-space]").forEach(v=>{v.onclick=()=>{Cn=v.dataset.space||"",pn=!1,Zr(i,e)}});let m=i.querySelector("#addRootSpace");m&&(m.onclick=()=>Ks(e,{defaultParentId:null}));let _=i.querySelector("#addTopSpace");if(_&&(_.onclick=()=>Ks(e,{defaultParentId:null})),u){i.querySelector("#addChildSpace").onclick=()=>Ks(e,{defaultParentId:u.id}),i.querySelector("#editSpaceBtn").onclick=()=>Ks(e,{editSpace:u}),i.querySelector("#delSpaceBtn").onclick=async()=>{let x=Qo(h,u.id);confirm(`\u786E\u8BA4\u5220\u9664\u7A7A\u95F4\u300C${u.name}\u300D${x.size>1?`\u53CA\u5176 ${x.size-1} \u4E2A\u5B50\u7A7A\u95F4`:""}\uFF1F\u5176\u4E2D\u7684\u7269\u54C1\u4E0D\u4F1A\u88AB\u5220\u9664\u3002`)&&(Cn=u.parentId||"",pn=!1,await a(A=>({...A,spaces:A.spaces.filter(I=>!x.has(I.id)),items:A.items.map(I=>x.has(I.spaceId)?{...I,spaceId:""}:I)}),`\u5DF2\u5220\u9664\u7A7A\u95F4\u300C${u.name}\u300D`))},i.querySelector("#addItemHere").onclick=()=>r(u.id,En(h,u.id)),i.querySelector("#uploadSpacePhoto").onclick=()=>{let x=document.createElement("input");x.type="file",x.accept="image/*",x.onchange=async()=>{if(x.files?.length)try{let A=await createImageBitmap(x.files[0]),I=document.createElement("canvas"),M=Math.min(1,1600/Math.max(A.width,A.height));I.width=Math.max(1,Math.round(A.width*M)),I.height=Math.max(1,Math.round(A.height*M)),I.getContext("2d").drawImage(A,0,0,I.width,I.height),A.close();let w=await as(I,"image/webp",.88);await a(L=>({...L,spaces:L.spaces.map(O=>O.id===u.id?{...O,hasPhoto:!0}:O)}),"\u5DF2\u4E0A\u4F20\u7A7A\u95F4\u5B9E\u666F\u7167\u7247",{spaceMediaChange:{spaceId:u.id,photo:w}})}catch{l("\u65E0\u6CD5\u8BFB\u53D6\u56FE\u7247\uFF0C\u8BF7\u6362\u7528 JPG \u6216 PNG")}},x.click()};let v=i.querySelector("#togglePinMode");v&&(v.onclick=()=>{pn=!pn,Zr(i,e)});let b=i.querySelector("#removeSpacePhoto");b&&(b.onclick=async()=>{pn=!1,await a(x=>({...x,spaces:x.spaces.map(A=>A.id===u.id?{...A,hasPhoto:!1,pins:[]}:A)}),"\u5DF2\u79FB\u9664\u7A7A\u95F4\u7167\u7247",{spaceMediaChange:{spaceId:u.id,photo:null}})});let E=i.querySelector("#spaceStage");E&&(E.onclick=x=>{if(!pn||x.target.closest(".pinMarker"))return;let I=E.querySelector("#spacePhotoImg").getBoundingClientRect();if(!I.width||!I.height)return;let M=Math.max(.03,Math.min(.97,(x.clientX-I.left)/I.width)),w=Math.max(.03,Math.min(.97,(x.clientY-I.top)/I.height));og(u,M,w,e)},E.querySelectorAll(".pinDot").forEach(x=>{x.onclick=A=>{if(A.stopPropagation(),pn)return;let I=x.dataset.pinSpace,M=Number(x.dataset.pinItem);I?(Cn=I,Zr(i,e)):M?o(M):l(`\u4F4D\u7F6E\u6807\u6CE8\uFF1A${x.querySelector(".pinLabel")?.textContent||""}`)}}),E.querySelectorAll("[data-del-pin]").forEach(x=>{x.onclick=async A=>{A.stopPropagation();let I=x.dataset.delPin;await a(M=>({...M,spaces:M.spaces.map(w=>w.id===u.id?{...w,pins:(w.pins||[]).filter(L=>L.id!==I)}:w)}),"\u5DF2\u5220\u9664\u6807\u6CE8\u70B9")}}))}}var If=0,hu=1,Pf=2;var du=1,Lf=2,li=3,Vn=0,zt=1,un=2,Ii=0,gs=1,fu=2,pu=3,mu=4,Df=5,Zi=100,Nf=101,Uf=102,Ff=103,Of=104,Bf=200,kf=201,zf=202,Hf=203,Fa=204,Oa=205,Vf=206,Gf=207,$f=208,Wf=209,Xf=210,qf=211,Yf=212,Kf=213,Zf=214,tc=0,nc=1,ic=2,ys=3,sc=4,rc=5,oc=6,ac=7,cc=0,Jf=1,jf=2,Pi=0,Qf=1,ep=2,tp=3,np=4,ip=5,sp=6,rp=7,eu="attached",op="detached",gu=300,As=301,Cs=302,lc=303,uc=304,No=306,Ji=1e3,ti=1001,hr=1002,Bt=1003,hc=1004;var Rs=1005;var Qt=1006,Tr=1007;var Wn=1008;var Xn=1009,yu=1010,xu=1011,Er=1012,dc=1013,Qi=1014,Pn=1015,Ar=1016,fc=1017,pc=1018,Cr=1020,_u=35902,vu=35899,bu=1021,Su=1022,xn=1023,dr=1026,Rr=1027,mc=1028,gc=1029,Mu=1030,yc=1031;var xc=1033,Uo=33776,Fo=33777,Oo=33778,Bo=33779,_c=35840,vc=35841,bc=35842,Sc=35843,Mc=36196,wc=37492,Tc=37496,Ec=37808,Ac=37809,Cc=37810,Rc=37811,Ic=37812,Pc=37813,Lc=37814,Dc=37815,Nc=37816,Uc=37817,Fc=37818,Oc=37819,Bc=37820,kc=37821,zc=36492,Hc=36494,Vc=36495,Gc=36283,$c=36284,Wc=36285,Xc=36286;var xs=2300,_s=2301,Ua=2302,tu=2400,nu=2401,iu=2402,ap=2500;var wu=0,ko=1,Ir=2,cp=3200,lp=3201;var qc=0,up=1,Li="",Rt="srgb",kt="srgb-linear",ao="linear",ot="srgb";var ms=7680;var su=519,hp=512,dp=513,fp=514,Tu=515,pp=516,mp=517,gp=518,yp=519,Ba=35044;var Eu="300 es",zn=2e3,co=2001;var wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qd=1234567,ro=Math.PI/180,vs=180/Math.PI;function Hn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Au(i,e){return(i%e+e)%e}function ag(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function cg(i,e,t){return i!==e?(t-i)/(e-i):0}function oo(i,e,t){return(1-t)*i+t*e}function lg(i,e,t,n){return oo(i,e,1-Math.exp(-t*n))}function ug(i,e=1){return e-Math.abs(Au(i,e*2)-e)}function hg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function dg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function pg(i,e){return i+Math.random()*(e-i)}function mg(i){return i*(.5-Math.random())}function gg(i){i!==void 0&&(qd=i);let e=qd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yg(i){return i*ro}function xg(i){return i*vs}function _g(i){return(i&i-1)===0&&i!==0}function vg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function bg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Cu={DEG2RAD:ro,RAD2DEG:vs,generateUUID:Hn,clamp:Ze,euclideanModulo:Au,mapLinear:ag,inverseLerp:cg,lerp:oo,damp:lg,pingpong:ug,smoothstep:hg,smootherstep:dg,randInt:fg,randFloat:pg,randFloatSpread:mg,seededRandom:gg,degToRad:yg,radToDeg:xg,isPowerOfTwo:_g,ceilPowerOfTwo:vg,floorPowerOfTwo:bg,setQuaternionFromProperEuler:Sg,normalize:rt,denormalize:kn},Ke=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==d||c!==f||h!==g){let p=1-a,m=l*d+c*f+h*g+u*y,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let E=Math.sqrt(v),x=Math.atan2(E,m*_);p=Math.sin(p*x)/E,a=Math.sin(a*x)/E}let b=a*_;if(l=l*p+d*b,c=c*p+f*b,h=h*p+g*b,u=u*p+y*b,p===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Al.copy(this).projectOnVector(e),this.sub(Al)}reflect(e){return this.sub(Al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Al=new D,Yd=new en,$e=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],y=s[0],p=s[3],m=s[6],_=s[1],v=s[4],b=s[7],E=s[2],x=s[5],A=s[8];return r[0]=o*y+a*_+l*E,r[3]=o*p+a*v+l*x,r[6]=o*m+a*b+l*A,r[1]=c*y+h*_+u*E,r[4]=c*p+h*v+u*x,r[7]=c*m+h*b+u*A,r[2]=d*y+f*_+g*E,r[5]=d*p+f*v+g*x,r[8]=d*m+f*b+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Cl.makeScale(e,t)),this}rotate(e){return this.premultiply(Cl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new $e;function Ru(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xp(){let i=fr("canvas");return i.style.display="block",i}var Kd={};function pr(i){i in Kd||(Kd[i]=!0,console.warn(i))}function _p(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Zd=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jd=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mg(){let i={enabled:!0,workingColorSpace:kt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ot&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kt]:{primaries:e,whitePoint:n,transfer:ao,toXYZ:Zd,fromXYZ:Jd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Zd,fromXYZ:Jd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),i}var Qe=Mg();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,ka=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zs===void 0&&(Zs=fr("canvas")),Zs.width=e.width,Zs.height=e.height;let s=Zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wg=0,mr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rl(s[o].image)):r.push(Rl(s[o]))}else r=Rl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tg=0,Il=new D,Ft=class i extends wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ti,s=ti,r=Qt,o=Wn,a=xn,l=Xn,c=i.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Hn(),this.name="",this.source=new mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Il).x}get height(){return this.source.getSize(Il).y}get depth(){return this.source.getSize(Il).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ji:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ji:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=gu;Ft.DEFAULT_ANISOTROPY=1;var nt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(f+1)/2,E=(m+1)/2,x=(h+d)/4,A=(u+y)/4,I=(g+p)/4;return v>b&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=x/n,r=A/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=x/s,r=I/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=I/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-y)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},za=class extends wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Ft(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lo=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yt=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jr),da.subVectors(this.max,Jr),Js.subVectors(e.a,Jr),js.subVectors(e.b,Jr),Qs.subVectors(e.c,Jr),Gi.subVectors(js,Js),$i.subVectors(Qs,js),hs.subVectors(Js,Qs);let t=[0,-Gi.z,Gi.y,0,-$i.z,$i.y,0,-hs.z,hs.y,Gi.z,0,-Gi.x,$i.z,0,-$i.x,hs.z,0,-hs.x,-Gi.y,Gi.x,0,-$i.y,$i.x,0,-hs.y,hs.x,0];return!Pl(t,Js,js,Qs,da)||(t=[1,0,0,0,1,0,0,0,1],!Pl(t,Js,js,Qs,da))?!1:(fa.crossVectors(Gi,$i),t=[fa.x,fa.y,fa.z],Pl(t,Js,js,Qs,da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yi=[new D,new D,new D,new D,new D,new D,new D,new D],Fn=new D,ha=new Yt,Js=new D,js=new D,Qs=new D,Gi=new D,$i=new D,hs=new D,Jr=new D,da=new D,fa=new D,ds=new D;function Pl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ds.fromArray(i,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=e.dot(ds),c=t.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Eg=new Yt,jr=new D,Ll=new D,an=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Eg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jr.subVectors(e,this.center);let t=jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ll.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jr.copy(e.center).add(Ll)),this.expandByPoint(jr.copy(e.center).sub(Ll))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xi=new D,Dl=new D,pa=new D,Wi=new D,Nl=new D,ma=new D,Ul=new D,bs=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Dl.copy(e).add(t).multiplyScalar(.5),pa.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(Dl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(pa),a=Wi.dot(this.direction),l=-Wi.dot(pa),c=Wi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Dl).addScaledVector(pa,d),f}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,s,r){Nl.subVectors(t,e),ma.subVectors(n,e),Ul.crossVectors(Nl,ma);let o=this.direction.dot(Ul),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,e);let l=a*this.direction.dot(ma.crossVectors(Wi,ma));if(l<0)return null;let c=a*this.direction.dot(Nl.cross(Wi));if(c<0||l+c>o)return null;let h=-a*Wi.dot(Ul);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,y,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,y,p)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/er.setFromMatrixColumn(e,0).length(),r=1/er.setFromMatrixColumn(e,1).length(),o=1/er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,y=c*u;t[0]=d+y*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,y=c*u;t[0]=d-y*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ag,e,Cg)}lookAt(e,t,n){let s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Xi.crossVectors(n,mn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Xi.crossVectors(n,mn)),Xi.normalize(),ga.crossVectors(mn,Xi),s[0]=Xi.x,s[4]=ga.x,s[8]=mn.x,s[1]=Xi.y,s[5]=ga.y,s[9]=mn.y,s[2]=Xi.z,s[6]=ga.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],y=n[6],p=n[10],m=n[14],_=n[3],v=n[7],b=n[11],E=n[15],x=s[0],A=s[4],I=s[8],M=s[12],w=s[1],L=s[5],O=s[9],P=s[13],N=s[2],F=s[6],H=s[10],J=s[14],V=s[3],q=s[7],ne=s[11],ue=s[15];return r[0]=o*x+a*w+l*N+c*V,r[4]=o*A+a*L+l*F+c*q,r[8]=o*I+a*O+l*H+c*ne,r[12]=o*M+a*P+l*J+c*ue,r[1]=h*x+u*w+d*N+f*V,r[5]=h*A+u*L+d*F+f*q,r[9]=h*I+u*O+d*H+f*ne,r[13]=h*M+u*P+d*J+f*ue,r[2]=g*x+y*w+p*N+m*V,r[6]=g*A+y*L+p*F+m*q,r[10]=g*I+y*O+p*H+m*ne,r[14]=g*M+y*P+p*J+m*ue,r[3]=_*x+v*w+b*N+E*V,r[7]=_*A+v*L+b*F+E*q,r[11]=_*I+v*O+b*H+E*ne,r[15]=_*M+v*P+b*J+E*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],y=e[7],p=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+y*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+p*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+m*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],y=e[13],p=e[14],m=e[15],_=u*p*c-y*d*c+y*l*f-a*p*f-u*l*m+a*d*m,v=g*d*c-h*p*c-g*l*f+o*p*f+h*l*m-o*d*m,b=h*y*c-g*u*c+g*a*f-o*y*f-h*a*m+o*u*m,E=g*u*l-h*y*l-g*a*d+o*y*d+h*a*p-o*u*p,x=t*_+n*v+s*b+r*E;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/x;return e[0]=_*A,e[1]=(y*d*r-u*p*r-y*s*f+n*p*f+u*s*m-n*d*m)*A,e[2]=(a*p*r-y*l*r+y*s*c-n*p*c-a*s*m+n*l*m)*A,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*A,e[4]=v*A,e[5]=(h*p*r-g*d*r+g*s*f-t*p*f-h*s*m+t*d*m)*A,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*m-t*l*m)*A,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*A,e[8]=b*A,e[9]=(g*u*r-h*y*r-g*n*f+t*y*f+h*n*m-t*u*m)*A,e[10]=(o*y*r-g*a*r+g*n*c-t*y*c-o*n*m+t*a*m)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*A,e[12]=E*A,e[13]=(h*y*s-g*u*s+g*n*d-t*y*d-h*n*p+t*u*p)*A,e[14]=(g*a*s-o*y*s-g*n*l+t*y*l+o*n*p-t*a*p)*A,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,y=o*h,p=o*u,m=a*u,_=l*c,v=l*h,b=l*u,E=n.x,x=n.y,A=n.z;return s[0]=(1-(y+m))*E,s[1]=(f+b)*E,s[2]=(g-v)*E,s[3]=0,s[4]=(f-b)*x,s[5]=(1-(d+m))*x,s[6]=(p+_)*x,s[7]=0,s[8]=(g+v)*A,s[9]=(p-_)*A,s[10]=(1-(d+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),a=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],On.copy(this);let c=1/r,h=1/o,u=1/a;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,t.setFromRotationMatrix(On),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=zn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===zn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===co)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=zn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===zn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===co)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},er=new D,On=new Xe,Ag=new D(0,0,0),Cg=new D(1,1,1),Xi=new D,ga=new D,mn=new D,jd=new Xe,Qd=new en,In=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qd.setFromEuler(this),this.setFromQuaternion(Qd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rg=0,ef=new D,tr=new en,_i=new Xe,ya=new D,Qr=new D,Ig=new D,Pg=new en,tf=new D(1,0,0),nf=new D(0,1,0),sf=new D(0,0,1),rf={type:"added"},Lg={type:"removed"},nr={type:"childadded",child:null},Fl={type:"childremoved",child:null},gt=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new In,n=new en,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new $e}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.multiply(tr),this}rotateOnWorldAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.premultiply(tr),this}rotateX(e){return this.rotateOnAxis(tf,e)}rotateY(e){return this.rotateOnAxis(nf,e)}rotateZ(e){return this.rotateOnAxis(sf,e)}translateOnAxis(e,t){return ef.copy(e).applyQuaternion(this.quaternion),this.position.add(ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tf,e)}translateY(e){return this.translateOnAxis(nf,e)}translateZ(e){return this.translateOnAxis(sf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ya.copy(e):ya.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Qr,ya,this.up):_i.lookAt(ya,Qr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(_i),this.quaternion.premultiply(tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rf),nr.child=e,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lg),Fl.child=e,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rf),nr.child=e,this.dispatchEvent(nr),nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,e,Ig),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,Pg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};gt.DEFAULT_UP=new D(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new D,vi=new D,Ol=new D,bi=new D,ir=new D,sr=new D,of=new D,Bl=new D,kl=new D,zl=new D,Hl=new nt,Vl=new nt,Gl=new nt,Ki=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Bn.subVectors(e,t),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Bn.subVectors(s,t),vi.subVectors(n,t),Ol.subVectors(e,t);let o=Bn.dot(Bn),a=Bn.dot(vi),l=Bn.dot(Ol),c=vi.dot(vi),h=vi.dot(Ol),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Hl.setScalar(0),Vl.setScalar(0),Gl.setScalar(0),Hl.fromBufferAttribute(e,t),Vl.fromBufferAttribute(e,n),Gl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Hl,r.x),o.addScaledVector(Vl,r.y),o.addScaledVector(Gl,r.z),o}static isFrontFacing(e,t,n,s){return Bn.subVectors(n,t),vi.subVectors(e,t),Bn.cross(vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Bn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ir.subVectors(s,n),sr.subVectors(r,n),Bl.subVectors(e,n);let l=ir.dot(Bl),c=sr.dot(Bl);if(l<=0&&c<=0)return t.copy(n);kl.subVectors(e,s);let h=ir.dot(kl),u=sr.dot(kl);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(ir,o);zl.subVectors(e,r);let f=ir.dot(zl),g=sr.dot(zl);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(sr,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return of.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(of,a);let m=1/(p+y+d);return o=y*m,a=d*m,t.copy(n).addScaledVector(ir,o).addScaledVector(sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},xa={h:0,s:0,l:0};function $l(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=Au(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=$l(o,r,e+1/3),this.g=$l(o,r,e),this.b=$l(o,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Rt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=vp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return Qe.workingToColorSpace(Xt.copy(this),e),Math.round(Ze(Xt.r*255,0,255))*65536+Math.round(Ze(Xt.g*255,0,255))*256+Math.round(Ze(Xt.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Rt){Qe.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(xa);let n=oo(qi.h,xa.h,t),s=oo(qi.s,xa.s,t),r=oo(qi.l,xa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new Be;Be.NAMES=vp;var Dg=0,tn=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=gs,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=Oa,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fa&&(n.blendSrc=this.blendSrc),this.blendDst!==Oa&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==su&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gn=class extends tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tt=new D,_a=new Ke,Ng=0,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ng++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ba,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ba&&(e.usage=this.usage),e}};var ho=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fo=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var It=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ug=0,Rn=new Xe,Wl=new gt,rr=new D,gn=new Yt,eo=new Yt,Nt=new D,nn=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ru(e)?fo:ho)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Wl.lookAt(e),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new It(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(gn.min,eo.min),gn.expandByPoint(Nt),Nt.addVectors(gn.max,eo.max),gn.expandByPoint(Nt)):(gn.expandByPoint(eo.min),gn.expandByPoint(eo.max))}gn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Nt.fromBufferAttribute(a,c),l&&(rr.fromBufferAttribute(e,c),Nt.add(rr)),s=Math.max(s,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new D,l[I]=new D;let c=new D,h=new D,u=new D,d=new Ke,f=new Ke,g=new Ke,y=new D,p=new D;function m(I,M,w){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,w),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,w),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[I].add(y),a[M].add(y),a[w].add(y),l[I].add(p),l[M].add(p),l[w].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,M=_.length;I<M;++I){let w=_[I],L=w.start,O=w.count;for(let P=L,N=L+O;P<N;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let v=new D,b=new D,E=new D,x=new D;function A(I){E.fromBufferAttribute(s,I),x.copy(E);let M=a[I];v.copy(M),v.sub(E.multiplyScalar(E.dot(M))).normalize(),b.crossVectors(x,M);let L=b.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,L)}for(let I=0,M=_.length;I<M;++I){let w=_[I],L=w.start,O=w.count;for(let P=L,N=L+O;P<N;P+=3)A(e.getX(P+0)),A(e.getX(P+1)),A(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new Et(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},af=new Xe,fs=new bs,va=new an,cf=new D,ba=new D,Sa=new D,Ma=new D,Xl=new D,wa=new D,lf=new D,Ta=new D,ht=class extends gt{constructor(e=new nn,t=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Xl.fromBufferAttribute(u,e),o?wa.addScaledVector(Xl,h):wa.addScaledVector(Xl.sub(t),h))}t.add(wa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(va.containsPoint(fs.origin)===!1&&(fs.intersectSphere(va,cf)===null||fs.origin.distanceToSquared(cf)>(e.far-e.near)**2))&&(af.copy(r).invert(),fs.copy(e.ray).applyMatrix4(af),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=o[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,E=v;b<E;b+=3){let x=a.getX(b),A=a.getX(b+1),I=a.getX(b+2);s=Ea(this,m,e,n,c,h,u,x,A,I),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let _=a.getX(p),v=a.getX(p+1),b=a.getX(p+2);s=Ea(this,o,e,n,c,h,u,_,v,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=o[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,E=v;b<E;b+=3){let x=b,A=b+1,I=b+2;s=Ea(this,m,e,n,c,h,u,x,A,I),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let _=p,v=p+1,b=p+2;s=Ea(this,o,e,n,c,h,u,_,v,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Fg(i,e,t,n,s,r,o,a){let l;if(e.side===zt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Vn,a),l===null)return null;Ta.copy(a),Ta.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ta);return c<t.near||c>t.far?null:{distance:c,point:Ta.clone(),object:i}}function Ea(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ba),i.getVertexPosition(l,Sa),i.getVertexPosition(c,Ma);let h=Fg(i,e,t,n,ba,Sa,Ma,lf);if(h){let u=new D;Ki.getBarycoord(lf,ba,Sa,Ma,u),s&&(h.uv=Ki.getInterpolatedAttribute(s,a,l,c,u,new Ke)),r&&(h.uv1=Ki.getInterpolatedAttribute(r,a,l,c,u,new Ke)),o&&(h.normal=Ki.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};Ki.getNormal(ba,Sa,Ma,d.normal),h.face=d,h.barycoord=u}return h}var si=class i extends nn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(u,2));function g(y,p,m,_,v,b,E,x,A,I,M){let w=b/A,L=E/I,O=b/2,P=E/2,N=x/2,F=A+1,H=I+1,J=0,V=0,q=new D;for(let ne=0;ne<H;ne++){let ue=ne*L-P;for(let Ee=0;Ee<F;Ee++){let ke=Ee*w-O;q[y]=ke*_,q[p]=ue*v,q[m]=N,c.push(q.x,q.y,q.z),q[y]=0,q[p]=0,q[m]=x>0?1:-1,h.push(q.x,q.y,q.z),u.push(Ee/A),u.push(1-ne/I),J+=1}}for(let ne=0;ne<I;ne++)for(let ue=0;ue<A;ue++){let Ee=d+ue+F*ne,ke=d+ue+F*(ne+1),Ge=d+(ue+1)+F*(ne+1),Pe=d+(ue+1)+F*ne;l.push(Ee,ke,Pe),l.push(ke,Ge,Pe),V+=6}a.addGroup(f,V,M),f+=V,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Kt(i){let e={};for(let t=0;t<i.length;t++){let n=Is(i[t]);for(let s in n)e[s]=n[s]}return e}function Og(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Iu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var bp={clone:Is,merge:Kt},Bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bg,this.fragmentShader=kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=Og(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},po=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new D,uf=new Ke,hf=new Ke,Ut=class extends po{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,uf,hf),t.subVectors(hf,uf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ro*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},or=-90,ar=1,Va=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(or,ar,e,t);s.layers=this.layers,this.add(s);let r=new Ut(or,ar,e,t);r.layers=this.layers,this.add(r);let o=new Ut(or,ar,e,t);o.layers=this.layers,this.add(o);let a=new Ut(or,ar,e,t);a.layers=this.layers,this.add(a);let l=new Ut(or,ar,e,t);l.layers=this.layers,this.add(l);let c=new Ut(or,ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===co)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},mo=class extends Ft{constructor(e=[],t=As,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ga=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new mo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new si(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:Ii});r.uniforms.tEquirect.value=t;let o=new ht(s,r),a=t.minFilter;return t.minFilter===Wn&&(t.minFilter=Qt),new Va(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},qt=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},zg={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ss=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ba,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},jt=new D,xr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var df=new D,ff=new nt,pf=new nt,Hg=new D,mf=new Xe,Aa=new D,ql=new an,gf=new Xe,Yl=new bs,go=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eu,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Aa),this.boundingBox.expandByPoint(Aa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new an),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Aa),this.boundingSphere.expandByPoint(Aa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ql.copy(this.boundingSphere),ql.applyMatrix4(s),e.ray.intersectsSphere(ql)!==!1&&(gf.copy(s).invert(),Yl.copy(e.ray).applyMatrix4(gf),!(this.boundingBox!==null&&Yl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Yl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===op?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ff.fromBufferAttribute(s.attributes.skinIndex,e),pf.fromBufferAttribute(s.attributes.skinWeight,e),df.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=pf.getComponent(r);if(o!==0){let a=ff.getComponent(r);mf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Hg.copy(df).applyMatrix4(mf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},_r=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},yo=class extends Ft{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Bt,h=Bt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yf=new Xe,Vg=new Xe,xo=class i{constructor(e=[],t=[]){this.uuid=Hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Vg;yf.multiplyMatrices(a,t[r]),yf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new yo(t,e,e,xn,Pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new _r),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ji=class extends Et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cr=new Xe,xf=new Xe,Ca=[],_f=new Yt,Gg=new Xe,to=new ht,no=new an,Ms=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),_f.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(_f)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new an),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),no.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(no)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(n),e.ray.intersectsSphere(no)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),xf.multiplyMatrices(n,cr),to.matrixWorld=xf,to.raycast(e,Ca);for(let o=0,a=Ca.length;o<a;o++){let l=Ca[o];l.instanceId=r,l.object=this,t.push(l)}Ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yo(new Float32Array(s*this.count),s,this.count,mc,Pn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Kl=new D,$g=new D,Wg=new $e,ei=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Kl.subVectors(n,t).cross($g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Kl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wg.getNormalMatrix(e),s=this.coplanarPoint(Kl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new an,Xg=new Ke(.5,.5),Ra=new D,vr=class{constructor(e=new ei,t=new ei,n=new ei,s=new ei,r=new ei,o=new ei){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],y=r[9],p=r[10],m=r[11],_=r[12],v=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-o,f-h,m-g,E-_).normalize(),s[1].setComponents(c+o,f+h,m+g,E+_).normalize(),s[2].setComponents(c+a,f+u,m+y,E+v).normalize(),s[3].setComponents(c-a,f-u,m-y,E-v).normalize(),n)s[4].setComponents(l,d,p,b).normalize(),s[5].setComponents(c-l,f-d,m-p,E-b).normalize();else if(s[4].setComponents(c-l,f-d,m-p,E-b).normalize(),t===zn)s[5].setComponents(c+l,f+d,m+p,E+b).normalize();else if(t===co)s[5].setComponents(l,d,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=Xg.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ra.x=s.normal.x>0?e.max.x:e.min.x,Ra.y=s.normal.y>0?e.max.y:e.min.y,Ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var br=class extends tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$a=new D,Wa=new D,vf=new Xe,io=new bs,Ia=new an,Zl=new D,bf=new D,ws=class extends gt{constructor(e=new nn,t=new br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)$a.fromBufferAttribute(t,s-1),Wa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=$a.distanceTo(Wa);e.setAttribute("lineDistance",new It(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;vf.copy(s).invert(),io.copy(e.ray).applyMatrix4(vf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=f,p=g-1;y<p;y+=c){let m=h.getX(y),_=h.getX(y+1),v=Pa(this,e,io,l,m,_,y);v&&t.push(v)}if(this.isLineLoop){let y=h.getX(g-1),p=h.getX(f),m=Pa(this,e,io,l,y,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=f,p=g-1;y<p;y+=c){let m=Pa(this,e,io,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=Pa(this,e,io,l,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pa(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if($a.fromBufferAttribute(a,s),Wa.fromBufferAttribute(a,r),t.distanceSqToSegment($a,Wa,Zl,bf)>n)return;Zl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Zl);if(!(c<e.near||c>e.far))return{distance:c,point:bf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Sf=new D,Mf=new D,_o=class extends ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Sf.fromBufferAttribute(t,s),Mf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Sf.distanceTo(Mf);e.setAttribute("lineDistance",new It(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},vo=class extends ws{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Sr=class extends tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wf=new Xe,ru=new bs,La=new an,Da=new D,bo=class extends gt{constructor(e=new nn,t=new Sr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,e.ray.intersectsSphere(La)===!1)return;wf.copy(s).invert(),ru.copy(e.ray).applyMatrix4(wf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,y=f;g<y;g++){let p=c.getX(g);Da.fromBufferAttribute(u,p),Tf(Da,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,y=f;g<y;g++)Da.fromBufferAttribute(u,g),Tf(Da,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tf(i,e,t,n,s,r,o){let a=ru.distanceSqToPoint(i);if(a<t){let l=new D;ru.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var So=class extends Ft{constructor(e,t,n=Qi,s,r,o,a=Bt,l=Bt,c,h=dr,u=1){if(h!==dr&&h!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mo=class extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var wo=class i extends nn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],p=n/2,m=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new It(u,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(f,2));function _(){let b=new D,E=new D,x=0,A=(t-e)/n;for(let I=0;I<=r;I++){let M=[],w=I/r,L=w*(t-e)+e;for(let O=0;O<=s;O++){let P=O/s,N=P*l+a,F=Math.sin(N),H=Math.cos(N);E.x=L*F,E.y=-w*n+p,E.z=L*H,u.push(E.x,E.y,E.z),b.set(F,A,H).normalize(),d.push(b.x,b.y,b.z),f.push(P,1-w),M.push(g++)}y.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let w=y[M][I],L=y[M+1][I],O=y[M+1][I+1],P=y[M][I+1];(e>0||M!==0)&&(h.push(w,L,P),x+=3),(t>0||M!==r-1)&&(h.push(L,O,P),x+=3)}c.addGroup(m,x,0),m+=x}function v(b){let E=g,x=new Ke,A=new D,I=0,M=b===!0?e:t,w=b===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,p*w,0),d.push(0,w,0),f.push(.5,.5),g++;let L=g;for(let O=0;O<=s;O++){let N=O/s*l+a,F=Math.cos(N),H=Math.sin(N);A.x=M*H,A.y=p*w,A.z=M*F,u.push(A.x,A.y,A.z),d.push(0,w,0),x.x=F*.5+.5,x.y=H*.5*w+.5,f.push(x.x,x.y),g++}for(let O=0;O<s;O++){let P=E+O,N=L+O;b===!0?h.push(N,N+1,P):h.push(N+1,N,P),I+=3}c.addGroup(m,I,b===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var To=class i extends nn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let _=m*d-o;for(let v=0;v<c;v++){let b=v*u-r;g.push(b,-_,0),y.push(0,0,1),p.push(v/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let v=_+c*m,b=_+c*(m+1),E=_+1+c*(m+1),x=_+1+c*m;f.push(v,b,x),f.push(b,E,x)}this.setIndex(f),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(y,3)),this.setAttribute("uv",new It(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Eo=class i extends nn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let y=g/s*r,p=f/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(y),u.y=(e+t*Math.cos(p))*Math.sin(y),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let y=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,_=(s+1)*f+g;o.push(y,p,_),o.push(p,m,_)}this.setIndex(o),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(l,3)),this.setAttribute("uv",new It(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var yn=class extends tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cn=class extends yn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ao=class extends tn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xa=class extends tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qa=class extends tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Na(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Yg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ef(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Sp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ti=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ya=class extends Ti{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tu,endingEnd:tu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nu:r=e,a=2*t-n;break;case iu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nu:o=e,l=2*n-t;break;case iu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,p=y*g,m=-d*p+2*d*y-d*g,_=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*g+1,v=(-1-f)*p+(1.5+f)*y+.5*g,b=f*p-f*y;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+_*o[c+E]+v*o[l+E]+b*o[u+E];return r}},Ka=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Za=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Na(t,this.TimeBufferType),this.values=Na(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Na(e.times,Array),values:Na(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ya(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xs:t=this.InterpolantFactoryMethodDiscrete;break;case _s:t=this.InterpolantFactoryMethodLinear;break;case Ua:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return _s;case this.InterpolantFactoryMethodSmooth:return Ua}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&qg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ua,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let y=t[u+g];if(y!==t[d+g]||y!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=_s;var Ei=class extends ln{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=xs;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};Co.prototype.ValueTypeName="color";var ri=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};ri.prototype.ValueTypeName="number";var Ja=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)en.slerpFlat(r,0,o,c-a,o,c,l);return r}},oi=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}};oi.prototype.ValueTypeName="quaternion";oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends ln{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=xs;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};ai.prototype.ValueTypeName="vector";var Ro=class{constructor(e="",t=-1,n=[],s=ap){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Hn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Zg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ln.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Yg(l);l=Ef(l,1,h),c=Ef(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ri(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,y){if(f.length!==0){let p=[],m=[];Sp(f,p,m,g),p.length!==0&&y.push(new u(d,p,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let y=0;y<d[g].morphTargets.length;y++)f[d[g].morphTargets[y]]=-1;for(let y in f){let p=[],m=[];for(let _=0;_!==d[g].morphTargets.length;++_){let v=d[g];p.push(v.time),m.push(v.morphTarget===y?1:0)}s.push(new ri(".morphTargetInfluence["+y+"]",p,m))}l=f.length*o}else{let f=".bones["+t[u].name+"]";n(ai,f+".position",d,"pos",s),n(oi,f+".quaternion",d,"rot",s),n(ai,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Kg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ri;case"vector":case"vector2":case"vector3":case"vector4":return ai;case"color":return Co;case"quaternion":return oi;case"bool":case"boolean":return Ei;case"string":return Ai}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Zg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Kg(i.type);if(i.times===void 0){let t=[],n=[];Sp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ni={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ja=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Mp=new ja,ci=class{constructor(e){this.manager=e!==void 0?e:Mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var Si={},ou=class extends Error{constructor(e,t){super(e),this.response=t}},Mr=class extends ci{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ni.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Si[e]!==void 0){Si[e].push({onLoad:t,onProgress:n,onError:s});return}Si[e]=[],Si[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Si[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,y=0,p=new ReadableStream({start(m){_();function _(){u.read().then(({done:v,value:b})=>{if(v)m.close();else{y+=b.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let x=0,A=h.length;x<A;x++){let I=h[x];I.onProgress&&I.onProgress(E)}m.enqueue(b),_()}},v=>{m.error(v)})}}});return new Response(p)}else throw new ou(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ni.add(`file:${e}`,c);let h=Si[e];delete Si[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Si[e];if(h===void 0)throw this.manager.itemError(e),c;delete Si[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var lr=new WeakMap,Qa=class extends ci{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ni.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=lr.get(o);u===void 0&&(u=[],lr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=fr("img");function l(){h(),t&&t(this);let u=lr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}lr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),ni.remove(`image:${e}`);let d=lr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}lr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ni.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Io=class extends ci{constructor(e){super(e)}load(e,t,n,s){let r=new Ft,o=new Qa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},wr=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Jl=new Xe,Af=new D,Cf=new D,Po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Af.setFromMatrixPosition(e.matrixWorld),t.position.copy(Af),Cf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cf),t.updateMatrixWorld(),Jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},au=class extends Po{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=vs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Lo=class extends wr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new au}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Rf=new Xe,so=new D,jl=new D,cu=class extends Po{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ke(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),so.setFromMatrixPosition(e.matrixWorld),n.position.copy(so),jl.copy(n.position),jl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(jl),n.updateMatrixWorld(),s.makeTranslation(-so.x,-so.y,-so.z),Rf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rf,n.coordinateSystem,n.reversedDepth)}},Ts=class extends wr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new cu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ci=class extends po{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lu=class extends Po{constructor(){super(new Ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new lu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ri=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ql=new WeakMap,Do=class extends ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ni.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Ql.has(o)===!0)s&&s(Ql.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ni.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ql.set(l,c),ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ni.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ec=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Pu="\\[\\]\\.:\\/",Jg=new RegExp("["+Pu+"]","g"),Lu="[^"+Pu+"]",jg="[^"+Pu.replace("\\.","")+"]",Qg=/((?:WC+[\/:])*)/.source.replace("WC",Lu),e0=/(WCOD+)?/.source.replace("WCOD",jg),t0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),n0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),i0=new RegExp("^"+Qg+e0+t0+n0+"$"),s0=["material","materials","bones","map"],uu=class{constructor(e,t,n){let s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jg,"")}static parseTrackName(e){let t=i0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);s0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=uu;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qb=new Float32Array(1);function Du(i,e,t,n){let s=r0(n);switch(t){case bu:return i*e;case mc:return i*e/s.components*s.byteLength;case gc:return i*e/s.components*s.byteLength;case Mu:return i*e*2/s.components*s.byteLength;case yc:return i*e*2/s.components*s.byteLength;case Su:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case xc:return i*e*4/s.components*s.byteLength;case Uo:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oo:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vc:case Sc:return Math.max(i,16)*Math.max(e,8)/4;case _c:case bc:return Math.max(i,8)*Math.max(e,8)/2;case Mc:case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zc:case Hc:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gc:case $c:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function r0(i){switch(i){case Xn:case yu:return{byteLength:1,components:1};case Er:case xu:case Ar:return{byteLength:2,components:1};case fc:case pc:return{byteLength:2,components:4};case Qi:case dc:case Pn:return{byteLength:4,components:1};case _u:case vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function qp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function a0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let y=u[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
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
#endif`,u0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b0=`#ifdef USE_IRIDESCENCE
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
#endif`,S0=`#ifdef USE_BUMPMAP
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,L0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D0=`vec3 transformedNormal = objectNormal;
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
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B0="gl_FragColor = linearToOutputTexel( gl_FragColor );",k0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K0=`#ifdef USE_GRADIENTMAP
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
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q0=`uniform bool receiveShadow;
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
#endif`,ey=`#ifdef USE_ENVMAP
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
#endif`,ty=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ry=`PhysicalMaterial material;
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
#endif`,oy=`struct PhysicalMaterial {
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
}`,ay=`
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
#endif`,cy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ly=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,py=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,my=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yy=`#if defined( USE_POINTS_UV )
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
#endif`,xy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_y=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,by=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,My=`#ifdef USE_MORPHTARGETS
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
#endif`,wy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ty=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Iy=`#ifdef USE_NORMALMAP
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
#endif`,Py=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ly=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ny=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Oy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,By=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ky=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xy=`float getShadowMask() {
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
}`,qy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yy=`#ifdef USE_SKINNING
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
#endif`,Ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zy=`#ifdef USE_SKINNING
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
#endif`,Jy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cx=`uniform sampler2D t2D;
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`#include <common>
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
}`,px=`#if DEPTH_PACKING == 3200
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
}`,mx=`#define DISTANCE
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
}`,gx=`#define DISTANCE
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`uniform float scale;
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
}`,vx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,Sx=`uniform vec3 diffuse;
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
}`,Mx=`#define LAMBERT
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
}`,wx=`#define LAMBERT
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
}`,Tx=`#define MATCAP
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
}`,Ex=`#define MATCAP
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
}`,Ax=`#define NORMAL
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
}`,Cx=`#define NORMAL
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
}`,Rx=`#define PHONG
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
}`,Ix=`#define PHONG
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
}`,Px=`#define STANDARD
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
}`,Lx=`#define STANDARD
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
}`,Dx=`#define TOON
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
}`,Nx=`#define TOON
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
}`,Ux=`uniform float size;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Bx=`uniform vec3 color;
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
}`,kx=`uniform float rotation;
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
}`,zx=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:c0,alphahash_pars_fragment:l0,alphamap_fragment:u0,alphamap_pars_fragment:h0,alphatest_fragment:d0,alphatest_pars_fragment:f0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:y0,begin_vertex:x0,beginnormal_vertex:_0,bsdfs:v0,iridescence_fragment:b0,bumpmap_pars_fragment:S0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:E0,color_fragment:A0,color_pars_fragment:C0,color_pars_vertex:R0,color_vertex:I0,common:P0,cube_uv_reflection_fragment:L0,defaultnormal_vertex:D0,displacementmap_pars_vertex:N0,displacementmap_vertex:U0,emissivemap_fragment:F0,emissivemap_pars_fragment:O0,colorspace_fragment:B0,colorspace_pars_fragment:k0,envmap_fragment:z0,envmap_common_pars_fragment:H0,envmap_pars_fragment:V0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:ey,envmap_vertex:$0,fog_vertex:W0,fog_pars_vertex:X0,fog_fragment:q0,fog_pars_fragment:Y0,gradientmap_pars_fragment:K0,lightmap_pars_fragment:Z0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:j0,lights_pars_begin:Q0,lights_toon_fragment:ty,lights_toon_pars_fragment:ny,lights_phong_fragment:iy,lights_phong_pars_fragment:sy,lights_physical_fragment:ry,lights_physical_pars_fragment:oy,lights_fragment_begin:ay,lights_fragment_maps:cy,lights_fragment_end:ly,logdepthbuf_fragment:uy,logdepthbuf_pars_fragment:hy,logdepthbuf_pars_vertex:dy,logdepthbuf_vertex:fy,map_fragment:py,map_pars_fragment:my,map_particle_fragment:gy,map_particle_pars_fragment:yy,metalnessmap_fragment:xy,metalnessmap_pars_fragment:_y,morphinstance_vertex:vy,morphcolor_vertex:by,morphnormal_vertex:Sy,morphtarget_pars_vertex:My,morphtarget_vertex:wy,normal_fragment_begin:Ty,normal_fragment_maps:Ey,normal_pars_fragment:Ay,normal_pars_vertex:Cy,normal_vertex:Ry,normalmap_pars_fragment:Iy,clearcoat_normal_fragment_begin:Py,clearcoat_normal_fragment_maps:Ly,clearcoat_pars_fragment:Dy,iridescence_pars_fragment:Ny,opaque_fragment:Uy,packing:Fy,premultiplied_alpha_fragment:Oy,project_vertex:By,dithering_fragment:ky,dithering_pars_fragment:zy,roughnessmap_fragment:Hy,roughnessmap_pars_fragment:Vy,shadowmap_pars_fragment:Gy,shadowmap_pars_vertex:$y,shadowmap_vertex:Wy,shadowmask_pars_fragment:Xy,skinbase_vertex:qy,skinning_pars_vertex:Yy,skinning_vertex:Ky,skinnormal_vertex:Zy,specularmap_fragment:Jy,specularmap_pars_fragment:jy,tonemapping_fragment:Qy,tonemapping_pars_fragment:ex,transmission_fragment:tx,transmission_pars_fragment:nx,uv_pars_fragment:ix,uv_pars_vertex:sx,uv_vertex:rx,worldpos_vertex:ox,background_vert:ax,background_frag:cx,backgroundCube_vert:lx,backgroundCube_frag:ux,cube_vert:hx,cube_frag:dx,depth_vert:fx,depth_frag:px,distanceRGBA_vert:mx,distanceRGBA_frag:gx,equirect_vert:yx,equirect_frag:xx,linedashed_vert:_x,linedashed_frag:vx,meshbasic_vert:bx,meshbasic_frag:Sx,meshlambert_vert:Mx,meshlambert_frag:wx,meshmatcap_vert:Tx,meshmatcap_frag:Ex,meshnormal_vert:Ax,meshnormal_frag:Cx,meshphong_vert:Rx,meshphong_frag:Ix,meshphysical_vert:Px,meshphysical_frag:Lx,meshtoon_vert:Dx,meshtoon_frag:Nx,points_vert:Ux,points_frag:Fx,shadow_vert:Ox,shadow_frag:Bx,sprite_vert:kx,sprite_frag:zx},de={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ui={basic:{uniforms:Kt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Kt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Kt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Kt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Kt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Kt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Kt([de.points,de.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Kt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Kt([de.common,de.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Kt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Kt([de.sprite,de.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Kt([de.common,de.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Kt([de.lights,de.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};ui.physical={uniforms:Kt([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Yc={r:0,b:0,g:0},Ps=new In,Hx=new Xe;function Vx(i,e,t,n,s,r,o){let a=new Be(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?t:e).get(b)),b}function y(v){let b=!1,E=g(v);E===null?m(a,l):E&&E.isColor&&(m(E,1),b=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,b){let E=g(b);E&&(E.isCubeTexture||E.mapping===No)?(h===void 0&&(h=new ht(new si(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Is(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(x,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ps.copy(b.backgroundRotation),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(Ps)),h.material.toneMapped=Qe.getTransfer(E.colorSpace)!==ot,(u!==E||d!==E.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new ht(new To(2,2),new $n({name:"BackgroundMaterial",uniforms:Is(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(E.colorSpace)!==ot,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,b){v.getRGB(Yc,Iu(i)),n.buffers.color.setClear(Yc.r,Yc.g,Yc.b,b,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:y,addToRenderList:p,dispose:_}}function Gx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(w,L,O,P,N){let F=!1,H=u(P,O,L);r!==H&&(r=H,c(r.object)),F=f(w,P,O,N),F&&g(w,P,O,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,b(w,L,O,P),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,L,O){let P=O.wireframe===!0,N=n[w.id];N===void 0&&(N={},n[w.id]=N);let F=N[L.id];F===void 0&&(F={},N[L.id]=F);let H=F[P];return H===void 0&&(H=d(l()),F[P]=H),H}function d(w){let L=[],O=[],P=[];for(let N=0;N<t;N++)L[N]=0,O[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:P,object:w,attributes:{},index:null}}function f(w,L,O,P){let N=r.attributes,F=L.attributes,H=0,J=O.getAttributes();for(let V in J)if(J[V].location>=0){let ne=N[V],ue=F[V];if(ue===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(ue=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(ue=w.instanceColor)),ne===void 0||ne.attribute!==ue||ue&&ne.data!==ue.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function g(w,L,O,P){let N={},F=L.attributes,H=0,J=O.getAttributes();for(let V in J)if(J[V].location>=0){let ne=F[V];ne===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(ne=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(ne=w.instanceColor));let ue={};ue.attribute=ne,ne&&ne.data&&(ue.data=ne.data),N[V]=ue,H++}r.attributes=N,r.attributesNum=H,r.index=P}function y(){let w=r.newAttributes;for(let L=0,O=w.length;L<O;L++)w[L]=0}function p(w){m(w,0)}function m(w,L){let O=r.newAttributes,P=r.enabledAttributes,N=r.attributeDivisors;O[w]=1,P[w]===0&&(i.enableVertexAttribArray(w),P[w]=1),N[w]!==L&&(i.vertexAttribDivisor(w,L),N[w]=L)}function _(){let w=r.newAttributes,L=r.enabledAttributes;for(let O=0,P=L.length;O<P;O++)L[O]!==w[O]&&(i.disableVertexAttribArray(O),L[O]=0)}function v(w,L,O,P,N,F,H){H===!0?i.vertexAttribIPointer(w,L,O,N,F):i.vertexAttribPointer(w,L,O,P,N,F)}function b(w,L,O,P){y();let N=P.attributes,F=O.getAttributes(),H=L.defaultAttributeValues;for(let J in F){let V=F[J];if(V.location>=0){let q=N[J];if(q===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(q=w.instanceColor)),q!==void 0){let ne=q.normalized,ue=q.itemSize,Ee=e.get(q);if(Ee===void 0)continue;let ke=Ee.buffer,Ge=Ee.type,Pe=Ee.bytesPerElement,X=Ge===i.INT||Ge===i.UNSIGNED_INT||q.gpuType===dc;if(q.isInterleavedBufferAttribute){let j=q.data,ge=j.stride,Q=q.offset;if(j.isInstancedInterleavedBuffer){for(let he=0;he<V.locationSize;he++)m(V.location+he,j.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let he=0;he<V.locationSize;he++)p(V.location+he);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let he=0;he<V.locationSize;he++)v(V.location+he,ue/V.locationSize,Ge,ne,ge*Pe,(Q+ue/V.locationSize*he)*Pe,X)}else{if(q.isInstancedBufferAttribute){for(let j=0;j<V.locationSize;j++)m(V.location+j,q.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let j=0;j<V.locationSize;j++)p(V.location+j);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let j=0;j<V.locationSize;j++)v(V.location+j,ue/V.locationSize,Ge,ne,ue*Pe,ue/V.locationSize*j*Pe,X)}}else if(H!==void 0){let ne=H[J];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(V.location,ne);break;case 3:i.vertexAttrib3fv(V.location,ne);break;case 4:i.vertexAttrib4fv(V.location,ne);break;default:i.vertexAttrib1fv(V.location,ne)}}}}_()}function E(){I();for(let w in n){let L=n[w];for(let O in L){let P=L[O];for(let N in P)h(P[N].object),delete P[N];delete L[O]}delete n[w]}}function x(w){if(n[w.id]===void 0)return;let L=n[w.id];for(let O in L){let P=L[O];for(let N in P)h(P[N].object),delete P[N];delete L[O]}delete n[w.id]}function A(w){for(let L in n){let O=n[L];if(O[w.id]===void 0)continue;let P=O[w.id];for(let N in P)h(P[N].object),delete P[N];delete O[w.id]}}function I(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:x,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:p,disableUnusedAttributes:_}}function $x(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*d[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Wx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==xn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===Ar&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Xn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Pn&&!I)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,x=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:E,maxSamples:x}}function Xx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ei,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,v=_*4,b=m.clippingState||null;l.value=b,b=h(g,d,v,f);for(let E=0;E!==v;++E)b[E]=t[E];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=f+y*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,b=f;v!==y;++v,b+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function qx(i){let e=new WeakMap;function t(o,a){return a===lc?o.mapping=As:a===uc&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===lc||a===uc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ga(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Lr=4,wp=[.125,.215,.35,.446,.526,.582],Ns=20,Nu=new Ci,Tp=new Be,Uu=null,Fu=0,Ou=0,Bu=!1,Ds=(1+Math.sqrt(5))/2,Pr=1/Ds,Ep=[new D(-Ds,Pr,0),new D(Ds,Pr,0),new D(-Pr,0,Ds),new D(Pr,0,Ds),new D(0,Ds,-Pr),new D(0,Ds,Pr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Yx=new D,Nr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Yx}=r;Uu=this._renderer.getRenderTarget(),Fu=this._renderer.getActiveCubeFace(),Ou=this._renderer.getActiveMipmapLevel(),Bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uu,Fu,Ou),this._renderer.xr.enabled=Bu,e.scissorTest=!1,Kc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===As||e.mapping===Cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uu=this._renderer.getRenderTarget(),Fu=this._renderer.getActiveCubeFace(),Ou=this._renderer.getActiveMipmapLevel(),Bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:Ar,format:xn,colorSpace:kt,depthBuffer:!1},s=Ap(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ap(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kx(r)),this._blurMaterial=Zx(r,e,t)}return s}_compileMaterial(e){let t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,Nu)}_sceneToCubeUV(e,t,n,s,r){let l=new Ut(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Tp),u.toneMapping=Pi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new Gn({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),p=new ht(new si,y),m=!1,_=e.background;_?_.isColor&&(y.color.copy(_),e.background=null,m=!0):(y.color.copy(Tp),m=!0);for(let v=0;v<6;v++){let b=v%3;b===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):b===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let E=this._cubeSize;Kc(s,b*E,v>2?E:0,E,E),u.setRenderTarget(s),m&&u.render(p,l),u.render(e,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===As||e.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Kc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Nu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ep[(s-r-1)%Ep.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ht(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ns-1),y=r/g,p=isFinite(r)?1+Math.floor(h*y):Ns;p>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ns}`);let m=[],_=0;for(let A=0;A<Ns;++A){let I=A/y,M=Math.exp(-I*I/2);m.push(M),A===0?_+=M:A<p&&(_+=2*M)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let b=this._sizeLods[s],E=3*b*(s>v-Lr?s-v+Lr:0),x=4*(this._cubeSize-b);Kc(t,E,x,3*b,2*b),l.setRenderTarget(t),l.render(u,Nu)}};function Kx(i){let e=[],t=[],n=[],s=i,r=i-Lr+1+wp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Lr?l=wp[o-i+Lr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,y=3,p=2,m=1,_=new Float32Array(y*g*f),v=new Float32Array(p*g*f),b=new Float32Array(m*g*f);for(let x=0;x<f;x++){let A=x%3*2/3-1,I=x>2?0:-1,M=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];_.set(M,y*g*x),v.set(d,p*g*x);let w=[x,x,x,x,x,x];b.set(w,m*g*x)}let E=new nn;E.setAttribute("position",new Et(_,y)),E.setAttribute("uv",new Et(v,p)),E.setAttribute("faceIndex",new Et(b,m)),e.push(E),s>Lr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ap(i,e,t){let n=new ii(i,e,t);return n.texture.mapping=No,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Kc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Zx(i,e,t){let n=new Float32Array(Ns),s=new D(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Cp(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Rp(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Yu(){return`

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
	`}function Jx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===lc||l===uc,h=l===As||l===Cs;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Nr(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Nr(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function jx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qx(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,y=0;if(f!==null){let _=f.array;y=f.version;for(let v=0,b=_.length;v<b;v+=3){let E=_[v+0],x=_[v+1],A=_[v+2];d.push(E,x,x,A,A,E)}}else if(g!==void 0){let _=g.array;y=g.version;for(let v=0,b=_.length/3-1;v<b;v+=3){let E=v+0,x=v+1,A=v+2;d.push(E,x,x,A,A,E)}}else return;let p=new(Ru(d)?fo:ho)(d,1);p.version=y;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function e_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function u(d,f,g,y){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],y[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,g);let m=0;for(let _=0;_<g;_++)m+=f[_]*y[_];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function t_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function n_(i,e,t){let n=new WeakMap,s=new nt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let b=a.attributes.position.count*v,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let x=new Float32Array(b*E*4*u),A=new lo(x,b,E,u);A.type=Pn,A.needsUpdate=!0;let I=v*4;for(let w=0;w<u;w++){let L=p[w],O=m[w],P=_[w],N=b*E*4*w;for(let F=0;F<L.count;F++){let H=F*I;f===!0&&(s.fromBufferAttribute(L,F),x[N+H+0]=s.x,x[N+H+1]=s.y,x[N+H+2]=s.z,x[N+H+3]=0),g===!0&&(s.fromBufferAttribute(O,F),x[N+H+4]=s.x,x[N+H+5]=s.y,x[N+H+6]=s.z,x[N+H+7]=0),y===!0&&(s.fromBufferAttribute(P,F),x[N+H+8]=s.x,x[N+H+9]=s.y,x[N+H+10]=s.z,x[N+H+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new Ke(b,E)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function i_(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Yp=new Ft,Ip=new So(1,1),Kp=new lo,Zp=new Ha,Jp=new mo,Pp=[],Lp=[],Dp=new Float32Array(16),Np=new Float32Array(9),Up=new Float32Array(4);function Ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Pp[s];if(r===void 0&&(r=new Float32Array(s),Pp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jc(i,e){let t=Lp[e];t===void 0&&(t=new Int32Array(e),Lp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function s_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function c_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Up.set(n),i.uniformMatrix2fv(this.addr,!1,Up),Lt(t,n)}}function l_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Np.set(n),i.uniformMatrix3fv(this.addr,!1,Np),Lt(t,n)}}function u_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Dp.set(n),i.uniformMatrix4fv(this.addr,!1,Dp),Lt(t,n)}}function h_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function d_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function f_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function m_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function g_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function x_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function __(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ip.compareFunction=Tu,r=Ip):r=Yp,t.setTexture2D(e||r,s)}function v_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zp,s)}function b_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Jp,s)}function S_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kp,s)}function M_(i){switch(i){case 5126:return s_;case 35664:return r_;case 35665:return o_;case 35666:return a_;case 35674:return c_;case 35675:return l_;case 35676:return u_;case 5124:case 35670:return h_;case 35667:case 35671:return d_;case 35668:case 35672:return f_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return y_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return S_}}function w_(i,e){i.uniform1fv(this.addr,e)}function T_(i,e){let t=Ur(e,this.size,2);i.uniform2fv(this.addr,t)}function E_(i,e){let t=Ur(e,this.size,3);i.uniform3fv(this.addr,t)}function A_(i,e){let t=Ur(e,this.size,4);i.uniform4fv(this.addr,t)}function C_(i,e){let t=Ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function R_(i,e){let t=Ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function I_(i,e){let t=Ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function P_(i,e){i.uniform1iv(this.addr,e)}function L_(i,e){i.uniform2iv(this.addr,e)}function D_(i,e){i.uniform3iv(this.addr,e)}function N_(i,e){i.uniform4iv(this.addr,e)}function U_(i,e){i.uniform1uiv(this.addr,e)}function F_(i,e){i.uniform2uiv(this.addr,e)}function O_(i,e){i.uniform3uiv(this.addr,e)}function B_(i,e){i.uniform4uiv(this.addr,e)}function k_(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Yp,r[o])}function z_(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Zp,r[o])}function H_(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Jp,r[o])}function V_(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Kp,r[o])}function G_(i){switch(i){case 5126:return w_;case 35664:return T_;case 35665:return E_;case 35666:return A_;case 35674:return C_;case 35675:return R_;case 35676:return I_;case 5124:case 35670:return P_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return N_;case 5125:return U_;case 36294:return F_;case 36295:return O_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return V_}}var zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=M_(t.type)}},Hu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G_(t.type)}},Vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ku=/(\w+)(\])?(\[|\.)?/g;function Fp(i,e){i.seq.push(e),i.map[e.id]=e}function $_(i,e,t){let n=i.name,s=n.length;for(ku.lastIndex=0;;){let r=ku.exec(n),o=ku.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fp(t,c===void 0?new zu(a,i,e):new Hu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Vu(a),Fp(t,u)),t=u}}}var Dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);$_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Op(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var W_=37297,X_=0;function q_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Bp=new $e;function Y_(i){Qe._getMatrix(Bp,Qe.workingColorSpace,i);let e=`mat3( ${Bp.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case ao:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+q_(i.getShaderSource(e),a)}else return r}function K_(i,e){let t=Y_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Z_(i,e){let t;switch(e){case Qf:t="Linear";break;case ep:t="Reinhard";break;case tp:t="Cineon";break;case np:t="ACESFilmic";break;case sp:t="AgX";break;case rp:t="Neutral";break;case ip:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zc=new D;function J_(){Qe.getLuminanceCoefficients(Zc);let i=Zc.x.toFixed(4),e=Zc.y.toFixed(4),t=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function Q_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ev(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function zo(i){return i!==""}function zp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gu(i){return i.replace(tv,iv)}var nv=new Map;function iv(i,e){let t=Ye[e];if(t===void 0){let n=nv.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gu(t)}var sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vp(i){return i.replace(sv,rv)}function rv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ov(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===du?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(e="SHADOWMAP_TYPE_VSM"),e}function av(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Cs:e="ENVMAP_TYPE_CUBE";break;case No:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Cs:e="ENVMAP_MODE_REFRACTION";break}return e}function lv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cc:e="ENVMAP_BLENDING_MULTIPLY";break;case Jf:e="ENVMAP_BLENDING_MIX";break;case jf:e="ENVMAP_BLENDING_ADD";break}return e}function uv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function hv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ov(t),c=av(t),h=cv(t),u=lv(t),d=uv(t),f=j_(t),g=Q_(r),y=s.createProgram(),p,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zo).join(`
`),m.length>0&&(m+=`
`)):(p=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),m=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Pi?Z_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,K_("linearToOutputTexel",t.outputColorSpace),J_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zo).join(`
`)),o=Gu(o),o=zp(o,t),o=Hp(o,t),a=Gu(a),a=zp(a,t),a=Hp(a,t),o=Vp(o),a=Vp(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+p+o,b=_+m+a,E=Op(s,s.VERTEX_SHADER,v),x=Op(s,s.FRAGMENT_SHADER,b);s.attachShader(y,E),s.attachShader(y,x),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(L){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(y)||"",P=s.getShaderInfoLog(E)||"",N=s.getShaderInfoLog(x)||"",F=O.trim(),H=P.trim(),J=N.trim(),V=!0,q=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,E,x);else{let ne=kp(s,E,"vertex"),ue=kp(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+ne+`
`+ue)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(H===""||J==="")&&(q=!1);q&&(L.diagnostics={runnable:V,programLog:F,vertexShader:{log:H,prefix:p},fragmentShader:{log:J,prefix:m}})}s.deleteShader(E),s.deleteShader(x),I=new Dr(s,y),M=ev(s,y)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(y,W_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X_++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=x,this}var dv=0,$u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wu(e),t.set(e,n)),n}},Wu=class{constructor(e){this.id=dv++,this.code=e,this.usedTimes=0}};function fv(i,e,t,n,s,r,o){let a=new uo,l=new $u,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,w,L,O,P){let N=O.fog,F=P.geometry,H=M.isMeshStandardMaterial?O.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),V=J&&J.mapping===No?J.image.height:null,q=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ne=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ue=ne!==void 0?ne.length:0,Ee=0;F.morphAttributes.position!==void 0&&(Ee=1),F.morphAttributes.normal!==void 0&&(Ee=2),F.morphAttributes.color!==void 0&&(Ee=3);let ke,Ge,Pe,X;if(q){let it=ui[q];ke=it.vertexShader,Ge=it.fragmentShader}else ke=M.vertexShader,Ge=M.fragmentShader,l.update(M),Pe=l.getVertexShaderID(M),X=l.getFragmentShaderID(M);let j=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Q=P.isInstancedMesh===!0,he=P.isBatchedMesh===!0,G=!!M.map,ie=!!M.matcap,R=!!J,qe=!!M.aoMap,Ne=!!M.lightMap,Le=!!M.bumpMap,ve=!!M.normalMap,et=!!M.displacementMap,be=!!M.emissiveMap,Fe=!!M.metalnessMap,yt=!!M.roughnessMap,dt=M.anisotropy>0,C=M.clearcoat>0,S=M.dispersion>0,z=M.iridescence>0,Y=M.sheen>0,te=M.transmission>0,K=dt&&!!M.anisotropyMap,Ie=C&&!!M.clearcoatMap,ce=C&&!!M.clearcoatNormalMap,Ae=C&&!!M.clearcoatRoughnessMap,Ce=z&&!!M.iridescenceMap,oe=z&&!!M.iridescenceThicknessMap,me=Y&&!!M.sheenColorMap,ze=Y&&!!M.sheenRoughnessMap,Re=!!M.specularMap,fe=!!M.specularColorMap,We=!!M.specularIntensityMap,U=te&&!!M.transmissionMap,ae=te&&!!M.thicknessMap,le=!!M.gradientMap,Me=!!M.alphaMap,se=M.alphaTest>0,ee=!!M.alphaHash,Te=!!M.extensions,Ve=Pi;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ve=i.toneMapping);let ft={shaderID:q,shaderType:M.type,shaderName:M.name,vertexShader:ke,fragmentShader:Ge,defines:M.defines,customVertexShaderID:Pe,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:he,batchingColor:he&&P._colorsTexture!==null,instancing:Q,instancingColor:Q&&P.instanceColor!==null,instancingMorph:Q&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:kt,alphaToCoverage:!!M.alphaToCoverage,map:G,matcap:ie,envMap:R,envMapMode:R&&J.mapping,envMapCubeUVHeight:V,aoMap:qe,lightMap:Ne,bumpMap:Le,normalMap:ve,displacementMap:d&&et,emissiveMap:be,normalMapObjectSpace:ve&&M.normalMapType===up,normalMapTangentSpace:ve&&M.normalMapType===qc,metalnessMap:Fe,roughnessMap:yt,anisotropy:dt,anisotropyMap:K,clearcoat:C,clearcoatMap:Ie,clearcoatNormalMap:ce,clearcoatRoughnessMap:Ae,dispersion:S,iridescence:z,iridescenceMap:Ce,iridescenceThicknessMap:oe,sheen:Y,sheenColorMap:me,sheenRoughnessMap:ze,specularMap:Re,specularColorMap:fe,specularIntensityMap:We,transmission:te,transmissionMap:U,thicknessMap:ae,gradientMap:le,opaque:M.transparent===!1&&M.blending===gs&&M.alphaToCoverage===!1,alphaMap:Me,alphaTest:se,alphaHash:ee,combine:M.combine,mapUv:G&&y(M.map.channel),aoMapUv:qe&&y(M.aoMap.channel),lightMapUv:Ne&&y(M.lightMap.channel),bumpMapUv:Le&&y(M.bumpMap.channel),normalMapUv:ve&&y(M.normalMap.channel),displacementMapUv:et&&y(M.displacementMap.channel),emissiveMapUv:be&&y(M.emissiveMap.channel),metalnessMapUv:Fe&&y(M.metalnessMap.channel),roughnessMapUv:yt&&y(M.roughnessMap.channel),anisotropyMapUv:K&&y(M.anisotropyMap.channel),clearcoatMapUv:Ie&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:ce&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:me&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:ze&&y(M.sheenRoughnessMap.channel),specularMapUv:Re&&y(M.specularMap.channel),specularColorMapUv:fe&&y(M.specularColorMap.channel),specularIntensityMapUv:We&&y(M.specularIntensityMap.channel),transmissionMapUv:U&&y(M.transmissionMap.channel),thicknessMapUv:ae&&y(M.thicknessMap.channel),alphaMapUv:Me&&y(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ve||dt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(G||Me),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:P.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Ee,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:G&&M.map.isVideoTexture===!0&&Qe.getTransfer(M.map.colorSpace)===ot,decodeVideoTextureEmissive:be&&M.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(M.emissiveMap.colorSpace)===ot,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===un,flipSided:M.side===zt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Te&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&M.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function m(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)w.push(L),w.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(_(w,M),v(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function _(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function v(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function b(M){let w=g[M.type],L;if(w){let O=ui[w];L=bp.clone(O.uniforms)}else L=M.uniforms;return L}function E(M,w){let L;for(let O=0,P=h.length;O<P;O++){let N=h[O];if(N.cacheKey===w){L=N,++L.usedTimes;break}}return L===void 0&&(L=new hv(i,w,M,r),h.push(L)),L}function x(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function I(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:b,acquireProgram:E,releaseProgram:x,releaseShaderCache:A,programs:h,dispose:I}}function pv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function mv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function $p(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,y,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:y,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=y,m.group=p),e++,m}function a(u,d,f,g,y,p){let m=o(u,d,f,g,y,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(u,d,f,g,y,p){let m=o(u,d,f,g,y,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||mv),n.length>1&&n.sort(d||$p),s.length>1&&s.sort(d||$p)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function gv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Wp,i.set(n,[o])):s>=r.length?(o=new Wp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function yv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Be};break;case"SpotLight":t={position:new D,direction:new D,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function xv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _v=0;function vv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bv(i){let e=new yv,t=xv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Xe,o=new Xe;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,y=0,p=0,m=0,_=0,v=0,b=0,E=0,x=0,A=0;c.sort(vv);for(let M=0,w=c.length;M<w;M++){let L=c[M],O=L.color,P=L.intensity,N=L.distance,F=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=O.r*P,u+=O.g*P,d+=O.b*P;else if(L.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(L.sh.coefficients[H],P);A++}else if(L.isDirectionalLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,V=t.get(L);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=L.shadow.matrix,_++}n.directional[f]=H,f++}else if(L.isSpotLight){let H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(O).multiplyScalar(P),H.distance=N,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[y]=H;let J=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,J.updateMatrices(L),L.castShadow&&x++),n.spotLightMatrix[y]=J.matrix,L.castShadow){let V=t.get(L);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=F,b++}y++}else if(L.isRectAreaLight){let H=e.get(L);H.color.copy(O).multiplyScalar(P),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=H,p++}else if(L.isPointLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let J=L.shadow,V=t.get(L);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=L.shadow.matrix,v++}n.point[g]=H,g++}else if(L.isHemisphereLight){let H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(P),H.groundColor.copy(L.groundColor).multiplyScalar(P),n.hemi[m]=H,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==p||I.hemiLength!==m||I.numDirectionalShadows!==_||I.numPointShadows!==v||I.numSpotShadows!==b||I.numSpotMaps!==E||I.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+E-x,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=A,I.directionalLength=f,I.pointLength=g,I.spotLength=y,I.rectAreaLength=p,I.hemiLength=m,I.numDirectionalShadows=_,I.numPointShadows=v,I.numSpotShadows=b,I.numSpotMaps=E,I.numLightProbes=A,n.version=_v++)}function l(c,h){let u=0,d=0,f=0,g=0,y=0,p=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let v=c[m];if(v.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),u++}else if(v.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),f++}else if(v.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let b=n.hemi[y];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),y++}}}return{setup:a,setupView:l,state:n}}function Xp(i){let e=new bv(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Sv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Xp(i),e.set(s,[a])):r>=o.length?(a=new Xp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wv=`uniform sampler2D shadow_pass;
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
}`;function Tv(i,e,t){let n=new vr,s=new Ke,r=new Ke,o=new nt,a=new Xa({depthPacking:lp}),l=new qa,c={},h=t.maxTextureSize,u={[Vn]:zt,[zt]:Vn,[un]:un},d=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:Mv,fragmentShader:wv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ht(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=du;let m=this.type;this.render=function(x,A,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||x.length===0)return;let M=i.getRenderTarget(),w=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ii),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=m!==li&&this.type===li,N=m===li&&this.type!==li;for(let F=0,H=x.length;F<H;F++){let J=x[F],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let q=V.getFrameExtents();if(s.multiply(q),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,V.mapSize.y=r.y)),V.map===null||P===!0||N===!0){let ue=this.type!==li?{minFilter:Bt,magFilter:Bt}:{};V.map!==null&&V.map.dispose(),V.map=new ii(s.x,s.y,ue),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ne=V.getViewportCount();for(let ue=0;ue<ne;ue++){let Ee=V.getViewport(ue);o.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),O.viewport(o),V.updateMatrices(J,ue),n=V.getFrustum(),b(A,I,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===li&&_(V,I),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(M,w,L)};function _(x,A){let I=e.update(y);d.defines.VSM_SAMPLES!==x.blurSamples&&(d.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new ii(s.x,s.y)),d.uniforms.shadow_pass.value=x.map.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(A,null,I,d,y,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value=x.mapSize,f.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(A,null,I,f,y,null)}function v(x,A,I,M){let w=null,L=I.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(L!==void 0)w=L;else if(w=I.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let O=w.uuid,P=A.uuid,N=c[O];N===void 0&&(N={},c[O]=N);let F=N[P];F===void 0&&(F=w.clone(),N[P]=F,A.addEventListener("dispose",E)),w=F}if(w.visible=A.visible,w.wireframe=A.wireframe,M===li?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:u[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let O=i.properties.get(w);O.light=I}return w}function b(x,A,I,M,w){if(x.visible===!1)return;if(x.layers.test(A.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&w===li)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,x.matrixWorld);let P=e.update(x),N=x.material;if(Array.isArray(N)){let F=P.groups;for(let H=0,J=F.length;H<J;H++){let V=F[H],q=N[V.materialIndex];if(q&&q.visible){let ne=v(x,q,M,w);x.onBeforeShadow(i,x,A,I,P,ne,V),i.renderBufferDirect(I,null,P,ne,x,V),x.onAfterShadow(i,x,A,I,P,ne,V)}}}else if(N.visible){let F=v(x,N,M,w);x.onBeforeShadow(i,x,A,I,P,F,null),i.renderBufferDirect(I,null,P,F,x,null),x.onAfterShadow(i,x,A,I,P,F,null)}}let O=x.children;for(let P=0,N=O.length;P<N;P++)b(O[P],A,I,M,w)}function E(x){x.target.removeEventListener("dispose",E);for(let I in c){let M=c[I],w=x.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var Ev={[tc]:nc,[ic]:oc,[sc]:ac,[ys]:rc,[nc]:tc,[oc]:ic,[ac]:sc,[rc]:ys};function Av(i,e){function t(){let U=!1,ae=new nt,le=null,Me=new nt(0,0,0,0);return{setMask:function(se){le!==se&&!U&&(i.colorMask(se,se,se,se),le=se)},setLocked:function(se){U=se},setClear:function(se,ee,Te,Ve,ft){ft===!0&&(se*=Ve,ee*=Ve,Te*=Ve),ae.set(se,ee,Te,Ve),Me.equals(ae)===!1&&(i.clearColor(se,ee,Te,Ve),Me.copy(ae))},reset:function(){U=!1,le=null,Me.set(-1,0,0,0)}}}function n(){let U=!1,ae=!1,le=null,Me=null,se=null;return{setReversed:function(ee){if(ae!==ee){let Te=e.get("EXT_clip_control");ee?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),ae=ee;let Ve=se;se=null,this.setClear(Ve)}},getReversed:function(){return ae},setTest:function(ee){ee?j(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(ee){le!==ee&&!U&&(i.depthMask(ee),le=ee)},setFunc:function(ee){if(ae&&(ee=Ev[ee]),Me!==ee){switch(ee){case tc:i.depthFunc(i.NEVER);break;case nc:i.depthFunc(i.ALWAYS);break;case ic:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case sc:i.depthFunc(i.EQUAL);break;case rc:i.depthFunc(i.GEQUAL);break;case oc:i.depthFunc(i.GREATER);break;case ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=ee}},setLocked:function(ee){U=ee},setClear:function(ee){se!==ee&&(ae&&(ee=1-ee),i.clearDepth(ee),se=ee)},reset:function(){U=!1,le=null,Me=null,se=null,ae=!1}}}function s(){let U=!1,ae=null,le=null,Me=null,se=null,ee=null,Te=null,Ve=null,ft=null;return{setTest:function(it){U||(it?j(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(it){ae!==it&&!U&&(i.stencilMask(it),ae=it)},setFunc:function(it,mi,Kn){(le!==it||Me!==mi||se!==Kn)&&(i.stencilFunc(it,mi,Kn),le=it,Me=mi,se=Kn)},setOp:function(it,mi,Kn){(ee!==it||Te!==mi||Ve!==Kn)&&(i.stencilOp(it,mi,Kn),ee=it,Te=mi,Ve=Kn)},setLocked:function(it){U=it},setClear:function(it){ft!==it&&(i.clearStencil(it),ft=it)},reset:function(){U=!1,ae=null,le=null,Me=null,se=null,ee=null,Te=null,Ve=null,ft=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,y=!1,p=null,m=null,_=null,v=null,b=null,E=null,x=null,A=new Be(0,0,0),I=0,M=!1,w=null,L=null,O=null,P=null,N=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=J>=2);let q=null,ne={},ue=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),ke=new nt().fromArray(ue),Ge=new nt().fromArray(Ee);function Pe(U,ae,le,Me){let se=new Uint8Array(4),ee=i.createTexture();i.bindTexture(U,ee),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<le;Te++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(ae+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return ee}let X={};X[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(ys),Le(!1),ve(hu),j(i.CULL_FACE),qe(Ii);function j(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function ge(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Q(U,ae){return u[U]!==ae?(i.bindFramebuffer(U,ae),u[U]=ae,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ae),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function he(U,ae){let le=f,Me=!1;if(U){le=d.get(ae),le===void 0&&(le=[],d.set(ae,le));let se=U.textures;if(le.length!==se.length||le[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,Te=se.length;ee<Te;ee++)le[ee]=i.COLOR_ATTACHMENT0+ee;le.length=se.length,Me=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,Me=!0);Me&&i.drawBuffers(le)}function G(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let ie={[Zi]:i.FUNC_ADD,[Nf]:i.FUNC_SUBTRACT,[Uf]:i.FUNC_REVERSE_SUBTRACT};ie[Ff]=i.MIN,ie[Of]=i.MAX;let R={[Bf]:i.ZERO,[kf]:i.ONE,[zf]:i.SRC_COLOR,[Fa]:i.SRC_ALPHA,[Xf]:i.SRC_ALPHA_SATURATE,[$f]:i.DST_COLOR,[Vf]:i.DST_ALPHA,[Hf]:i.ONE_MINUS_SRC_COLOR,[Oa]:i.ONE_MINUS_SRC_ALPHA,[Wf]:i.ONE_MINUS_DST_COLOR,[Gf]:i.ONE_MINUS_DST_ALPHA,[qf]:i.CONSTANT_COLOR,[Yf]:i.ONE_MINUS_CONSTANT_COLOR,[Kf]:i.CONSTANT_ALPHA,[Zf]:i.ONE_MINUS_CONSTANT_ALPHA};function qe(U,ae,le,Me,se,ee,Te,Ve,ft,it){if(U===Ii){y===!0&&(ge(i.BLEND),y=!1);return}if(y===!1&&(j(i.BLEND),y=!0),U!==Df){if(U!==p||it!==M){if((m!==Zi||b!==Zi)&&(i.blendEquation(i.FUNC_ADD),m=Zi,b=Zi),it)switch(U){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fu:i.blendFunc(i.ONE,i.ONE);break;case pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,v=null,E=null,x=null,A.set(0,0,0),I=0,p=U,M=it}return}se=se||ae,ee=ee||le,Te=Te||Me,(ae!==m||se!==b)&&(i.blendEquationSeparate(ie[ae],ie[se]),m=ae,b=se),(le!==_||Me!==v||ee!==E||Te!==x)&&(i.blendFuncSeparate(R[le],R[Me],R[ee],R[Te]),_=le,v=Me,E=ee,x=Te),(Ve.equals(A)===!1||ft!==I)&&(i.blendColor(Ve.r,Ve.g,Ve.b,ft),A.copy(Ve),I=ft),p=U,M=!1}function Ne(U,ae){U.side===un?ge(i.CULL_FACE):j(i.CULL_FACE);let le=U.side===zt;ae&&(le=!le),Le(le),U.blending===gs&&U.transparent===!1?qe(Ii):qe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Me=U.stencilWrite;a.setTest(Me),Me&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),be(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(U){w!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),w=U)}function ve(U){U!==If?(j(i.CULL_FACE),U!==L&&(U===hu?i.cullFace(i.BACK):U===Pf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),L=U}function et(U){U!==O&&(H&&i.lineWidth(U),O=U)}function be(U,ae,le){U?(j(i.POLYGON_OFFSET_FILL),(P!==ae||N!==le)&&(i.polygonOffset(ae,le),P=ae,N=le)):ge(i.POLYGON_OFFSET_FILL)}function Fe(U){U?j(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function yt(U){U===void 0&&(U=i.TEXTURE0+F-1),q!==U&&(i.activeTexture(U),q=U)}function dt(U,ae,le){le===void 0&&(q===null?le=i.TEXTURE0+F-1:le=q);let Me=ne[le];Me===void 0&&(Me={type:void 0,texture:void 0},ne[le]=Me),(Me.type!==U||Me.texture!==ae)&&(q!==le&&(i.activeTexture(le),q=le),i.bindTexture(U,ae||X[U]),Me.type=U,Me.texture=ae)}function C(){let U=ne[q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(U){ke.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ke.copy(U))}function ze(U){Ge.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Ge.copy(U))}function Re(U,ae){let le=c.get(ae);le===void 0&&(le=new WeakMap,c.set(ae,le));let Me=le.get(U);Me===void 0&&(Me=i.getUniformBlockIndex(ae,U.name),le.set(U,Me))}function fe(U,ae){let Me=c.get(ae).get(U);l.get(ae)!==Me&&(i.uniformBlockBinding(ae,Me,U.__bindingPointIndex),l.set(ae,Me))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},q=null,ne={},u={},d=new WeakMap,f=[],g=null,y=!1,p=null,m=null,_=null,v=null,b=null,E=null,x=null,A=new Be(0,0,0),I=0,M=!1,w=null,L=null,O=null,P=null,N=null,ke.set(0,0,i.canvas.width,i.canvas.height),Ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:ge,bindFramebuffer:Q,drawBuffers:he,useProgram:G,setBlending:qe,setMaterial:Ne,setFlipSided:Le,setCullFace:ve,setLineWidth:et,setPolygonOffset:be,setScissorTest:Fe,activeTexture:yt,bindTexture:dt,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:z,texImage2D:Ce,texImage3D:oe,updateUBOMapping:Re,uniformBlockBinding:fe,texStorage2D:ce,texStorage3D:Ae,texSubImage2D:Y,texSubImage3D:te,compressedTexSubImage2D:K,compressedTexSubImage3D:Ie,scissor:me,viewport:ze,reset:We}}function Cv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return f?new OffscreenCanvas(C,S):fr("canvas")}function y(C,S,z){let Y=1,te=dt(C);if((te.width>z||te.height>z)&&(Y=z/Math.max(te.width,te.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let K=Math.floor(Y*te.width),Ie=Math.floor(Y*te.height);u===void 0&&(u=g(K,Ie));let ce=S?g(K,Ie):u;return ce.width=K,ce.height=Ie,ce.getContext("2d").drawImage(C,0,0,K,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+K+"x"+Ie+")."),ce}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),C;return C}function p(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,S,z,Y,te=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=S;if(S===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),S===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),S===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),S===i.RGBA){let Ie=te?ao:Qe.getTransfer(Y);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=Ie===ot?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function b(C,S){let z;return C?S===null||S===Qi||S===Cr?z=i.DEPTH24_STENCIL8:S===Pn?z=i.DEPTH32F_STENCIL8:S===Er&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Qi||S===Cr?z=i.DEPTH_COMPONENT24:S===Pn?z=i.DEPTH_COMPONENT32F:S===Er&&(z=i.DEPTH_COMPONENT16),z}function E(C,S){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==Bt&&C.minFilter!==Qt?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function x(C){let S=C.target;S.removeEventListener("dispose",x),I(S),S.isVideoTexture&&h.delete(S)}function A(C){let S=C.target;S.removeEventListener("dispose",A),w(S)}function I(C){let S=n.get(C);if(S.__webglInit===void 0)return;let z=C.source,Y=d.get(z);if(Y){let te=Y[S.__cacheKey];te.usedTimes--,te.usedTimes===0&&M(C),Object.keys(Y).length===0&&d.delete(z)}n.remove(C)}function M(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let z=C.source,Y=d.get(z);delete Y[S.__cacheKey],o.memory.textures--}function w(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let te=0;te<S.__webglFramebuffer[Y].length;te++)i.deleteFramebuffer(S.__webglFramebuffer[Y][te]);else i.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)i.deleteFramebuffer(S.__webglFramebuffer[Y]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=C.textures;for(let Y=0,te=z.length;Y<te;Y++){let K=n.get(z[Y]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(z[Y])}n.remove(C)}let L=0;function O(){L=0}function P(){let C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function N(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function F(C,S){let z=n.get(C);if(C.isVideoTexture&&Fe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let Y=C.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,C,S);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function H(C,S){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){X(z,C,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function J(C,S){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){X(z,C,S);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function V(C,S){let z=n.get(C);if(C.version>0&&z.__version!==C.version){j(z,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}let q={[Ji]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[hr]:i.MIRRORED_REPEAT},ne={[Bt]:i.NEAREST,[hc]:i.NEAREST_MIPMAP_NEAREST,[Rs]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[Tr]:i.LINEAR_MIPMAP_NEAREST,[Wn]:i.LINEAR_MIPMAP_LINEAR},ue={[hp]:i.NEVER,[yp]:i.ALWAYS,[dp]:i.LESS,[Tu]:i.LEQUAL,[fp]:i.EQUAL,[gp]:i.GEQUAL,[pp]:i.GREATER,[mp]:i.NOTEQUAL};function Ee(C,S){if(S.type===Pn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Qt||S.magFilter===Tr||S.magFilter===Rs||S.magFilter===Wn||S.minFilter===Qt||S.minFilter===Tr||S.minFilter===Rs||S.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,q[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,q[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,q[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ne[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ne[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ue[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Bt||S.minFilter!==Rs&&S.minFilter!==Wn||S.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ke(C,S){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",x));let Y=S.source,te=d.get(Y);te===void 0&&(te={},d.set(Y,te));let K=N(S);if(K!==C.__cacheKey){te[K]===void 0&&(te[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),te[K].usedTimes++;let Ie=te[C.__cacheKey];Ie!==void 0&&(te[C.__cacheKey].usedTimes--,Ie.usedTimes===0&&M(S)),C.__cacheKey=K,C.__webglTexture=te[K].texture}return z}function Ge(C,S,z){return Math.floor(Math.floor(C/z)/S)}function Pe(C,S,z,Y){let K=C.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,z,Y,S.data);else{K.sort((oe,me)=>oe.start-me.start);let Ie=0;for(let oe=1;oe<K.length;oe++){let me=K[Ie],ze=K[oe],Re=me.start+me.count,fe=Ge(ze.start,S.width,4),We=Ge(me.start,S.width,4);ze.start<=Re+1&&fe===We&&Ge(ze.start+ze.count-1,S.width,4)===fe?me.count=Math.max(me.count,ze.start+ze.count-me.start):(++Ie,K[Ie]=ze)}K.length=Ie+1;let ce=i.getParameter(i.UNPACK_ROW_LENGTH),Ae=i.getParameter(i.UNPACK_SKIP_PIXELS),Ce=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let oe=0,me=K.length;oe<me;oe++){let ze=K[oe],Re=Math.floor(ze.start/4),fe=Math.ceil(ze.count/4),We=Re%S.width,U=Math.floor(Re/S.width),ae=fe,le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,We,U,ae,le,z,Y,S.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ce),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function X(C,S,z){let Y=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=i.TEXTURE_3D);let te=ke(C,S),K=S.source;t.bindTexture(Y,C.__webglTexture,i.TEXTURE0+z);let Ie=n.get(K);if(K.version!==Ie.__version||te===!0){t.activeTexture(i.TEXTURE0+z);let ce=Qe.getPrimaries(Qe.workingColorSpace),Ae=S.colorSpace===Li?null:Qe.getPrimaries(S.colorSpace),Ce=S.colorSpace===Li||ce===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let oe=y(S.image,!1,s.maxTextureSize);oe=yt(S,oe);let me=r.convert(S.format,S.colorSpace),ze=r.convert(S.type),Re=v(S.internalFormat,me,ze,S.colorSpace,S.isVideoTexture);Ee(Y,S);let fe,We=S.mipmaps,U=S.isVideoTexture!==!0,ae=Ie.__version===void 0||te===!0,le=K.dataReady,Me=E(S,oe);if(S.isDepthTexture)Re=b(S.format===Rr,S.type),ae&&(U?t.texStorage2D(i.TEXTURE_2D,1,Re,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Re,oe.width,oe.height,0,me,ze,null));else if(S.isDataTexture)if(We.length>0){U&&ae&&t.texStorage2D(i.TEXTURE_2D,Me,Re,We[0].width,We[0].height);for(let se=0,ee=We.length;se<ee;se++)fe=We[se],U?le&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,fe.width,fe.height,me,ze,fe.data):t.texImage2D(i.TEXTURE_2D,se,Re,fe.width,fe.height,0,me,ze,fe.data);S.generateMipmaps=!1}else U?(ae&&t.texStorage2D(i.TEXTURE_2D,Me,Re,oe.width,oe.height),le&&Pe(S,oe,me,ze)):t.texImage2D(i.TEXTURE_2D,0,Re,oe.width,oe.height,0,me,ze,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Re,We[0].width,We[0].height,oe.depth);for(let se=0,ee=We.length;se<ee;se++)if(fe=We[se],S.format!==xn)if(me!==null)if(U){if(le)if(S.layerUpdates.size>0){let Te=Du(fe.width,fe.height,S.format,S.type);for(let Ve of S.layerUpdates){let ft=fe.data.subarray(Ve*Te/fe.data.BYTES_PER_ELEMENT,(Ve+1)*Te/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Ve,fe.width,fe.height,1,me,ft)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,fe.width,fe.height,oe.depth,me,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Re,fe.width,fe.height,oe.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,fe.width,fe.height,oe.depth,me,ze,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Re,fe.width,fe.height,oe.depth,0,me,ze,fe.data)}else{U&&ae&&t.texStorage2D(i.TEXTURE_2D,Me,Re,We[0].width,We[0].height);for(let se=0,ee=We.length;se<ee;se++)fe=We[se],S.format!==xn?me!==null?U?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,fe.width,fe.height,me,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Re,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?le&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,fe.width,fe.height,me,ze,fe.data):t.texImage2D(i.TEXTURE_2D,se,Re,fe.width,fe.height,0,me,ze,fe.data)}else if(S.isDataArrayTexture)if(U){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Re,oe.width,oe.height,oe.depth),le)if(S.layerUpdates.size>0){let se=Du(oe.width,oe.height,S.format,S.type);for(let ee of S.layerUpdates){let Te=oe.data.subarray(ee*se/oe.data.BYTES_PER_ELEMENT,(ee+1)*se/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,oe.width,oe.height,1,me,ze,Te)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,me,ze,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,oe.width,oe.height,oe.depth,0,me,ze,oe.data);else if(S.isData3DTexture)U?(ae&&t.texStorage3D(i.TEXTURE_3D,Me,Re,oe.width,oe.height,oe.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,me,ze,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Re,oe.width,oe.height,oe.depth,0,me,ze,oe.data);else if(S.isFramebufferTexture){if(ae)if(U)t.texStorage2D(i.TEXTURE_2D,Me,Re,oe.width,oe.height);else{let se=oe.width,ee=oe.height;for(let Te=0;Te<Me;Te++)t.texImage2D(i.TEXTURE_2D,Te,Re,se,ee,0,me,ze,null),se>>=1,ee>>=1}}else if(We.length>0){if(U&&ae){let se=dt(We[0]);t.texStorage2D(i.TEXTURE_2D,Me,Re,se.width,se.height)}for(let se=0,ee=We.length;se<ee;se++)fe=We[se],U?le&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,me,ze,fe):t.texImage2D(i.TEXTURE_2D,se,Re,me,ze,fe);S.generateMipmaps=!1}else if(U){if(ae){let se=dt(oe);t.texStorage2D(i.TEXTURE_2D,Me,Re,se.width,se.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,ze,oe)}else t.texImage2D(i.TEXTURE_2D,0,Re,me,ze,oe);p(S)&&m(Y),Ie.__version=K.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function j(C,S,z){if(S.image.length!==6)return;let Y=ke(C,S),te=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);let K=n.get(te);if(te.version!==K.__version||Y===!0){t.activeTexture(i.TEXTURE0+z);let Ie=Qe.getPrimaries(Qe.workingColorSpace),ce=S.colorSpace===Li?null:Qe.getPrimaries(S.colorSpace),Ae=S.colorSpace===Li||Ie===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Ce=S.isCompressedTexture||S.image[0].isCompressedTexture,oe=S.image[0]&&S.image[0].isDataTexture,me=[];for(let ee=0;ee<6;ee++)!Ce&&!oe?me[ee]=y(S.image[ee],!0,s.maxCubemapSize):me[ee]=oe?S.image[ee].image:S.image[ee],me[ee]=yt(S,me[ee]);let ze=me[0],Re=r.convert(S.format,S.colorSpace),fe=r.convert(S.type),We=v(S.internalFormat,Re,fe,S.colorSpace),U=S.isVideoTexture!==!0,ae=K.__version===void 0||Y===!0,le=te.dataReady,Me=E(S,ze);Ee(i.TEXTURE_CUBE_MAP,S);let se;if(Ce){U&&ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,We,ze.width,ze.height);for(let ee=0;ee<6;ee++){se=me[ee].mipmaps;for(let Te=0;Te<se.length;Te++){let Ve=se[Te];S.format!==xn?Re!==null?U?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,Ve.width,Ve.height,Re,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,We,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,Ve.width,Ve.height,Re,fe,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,We,Ve.width,Ve.height,0,Re,fe,Ve.data)}}}else{if(se=S.mipmaps,U&&ae){se.length>0&&Me++;let ee=dt(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,We,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(oe){U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,me[ee].width,me[ee].height,Re,fe,me[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,We,me[ee].width,me[ee].height,0,Re,fe,me[ee].data);for(let Te=0;Te<se.length;Te++){let ft=se[Te].image[ee].image;U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,ft.width,ft.height,Re,fe,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,We,ft.width,ft.height,0,Re,fe,ft.data)}}else{U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Re,fe,me[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,We,Re,fe,me[ee]);for(let Te=0;Te<se.length;Te++){let Ve=se[Te];U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,Re,fe,Ve.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,We,Re,fe,Ve.image[ee])}}}p(S)&&m(i.TEXTURE_CUBE_MAP),K.__version=te.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ge(C,S,z,Y,te,K){let Ie=r.convert(z.format,z.colorSpace),ce=r.convert(z.type),Ae=v(z.internalFormat,Ie,ce,z.colorSpace),Ce=n.get(S),oe=n.get(z);if(oe.__renderTarget=S,!Ce.__hasExternalTextures){let me=Math.max(1,S.width>>K),ze=Math.max(1,S.height>>K);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,K,Ae,me,ze,S.depth,0,Ie,ce,null):t.texImage2D(te,K,Ae,me,ze,0,Ie,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),be(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,te,oe.__webglTexture,0,et(S)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,te,oe.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(C,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let Y=S.depthTexture,te=Y&&Y.isDepthTexture?Y.type:null,K=b(S.stencilBuffer,te),Ie=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=et(S);be(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,K,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,C)}else{let Y=S.textures;for(let te=0;te<Y.length;te++){let K=Y[te],Ie=r.convert(K.format,K.colorSpace),ce=r.convert(K.type),Ae=v(K.internalFormat,Ie,ce,K.colorSpace),Ce=et(S);z&&be(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,Ae,S.width,S.height):be(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,Ae,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),F(S.depthTexture,0);let te=Y.__webglTexture,K=et(S);if(S.depthTexture.format===dr)be(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(S.depthTexture.format===Rr)be(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function G(C){let S=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){let te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",te)};Y.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=Y}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let Y=C.texture.mipmaps;Y&&Y.length>0?he(S.__webglFramebuffer[0],C):he(S.__webglFramebuffer,C)}else if(z){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=i.createRenderbuffer(),Q(S.__webglDepthbuffer[Y],C,!1);else{let te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,K)}}else{let Y=C.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Q(S.__webglDepthbuffer,C,!1);else{let te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(C,S,z){let Y=n.get(C);S!==void 0&&ge(Y.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&G(C)}function R(C){let S=C.texture,z=n.get(C),Y=n.get(S);C.addEventListener("dispose",A);let te=C.textures,K=C.isWebGLCubeRenderTarget===!0,Ie=te.length>1;if(Ie||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=S.version,o.memory.textures++),K){z.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[ce]=[];for(let Ae=0;Ae<S.mipmaps.length;Ae++)z.__webglFramebuffer[ce][Ae]=i.createFramebuffer()}else z.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let ce=0;ce<S.mipmaps.length;ce++)z.__webglFramebuffer[ce]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ce=0,Ae=te.length;ce<Ae;ce++){let Ce=n.get(te[ce]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&be(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ce=0;ce<te.length;ce++){let Ae=te[ce];z.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ce]);let Ce=r.convert(Ae.format,Ae.colorSpace),oe=r.convert(Ae.type),me=v(Ae.internalFormat,Ce,oe,Ae.colorSpace,C.isXRRenderTarget===!0),ze=et(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,me,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,z.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,S);for(let ce=0;ce<6;ce++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ae=0;Ae<S.mipmaps.length;Ae++)ge(z.__webglFramebuffer[ce][Ae],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae);else ge(z.__webglFramebuffer[ce],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);p(S)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ce=0,Ae=te.length;ce<Ae;ce++){let Ce=te[ce],oe=n.get(Ce),me=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(me=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,oe.__webglTexture),Ee(me,Ce),ge(z.__webglFramebuffer,C,Ce,i.COLOR_ATTACHMENT0+ce,me,0),p(Ce)&&m(me)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ce=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,Y.__webglTexture),Ee(ce,S),S.mipmaps&&S.mipmaps.length>0)for(let Ae=0;Ae<S.mipmaps.length;Ae++)ge(z.__webglFramebuffer[Ae],C,S,i.COLOR_ATTACHMENT0,ce,Ae);else ge(z.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,ce,0);p(S)&&m(ce),t.unbindTexture()}C.depthBuffer&&G(C)}function qe(C){let S=C.textures;for(let z=0,Y=S.length;z<Y;z++){let te=S[z];if(p(te)){let K=_(C),Ie=n.get(te).__webglTexture;t.bindTexture(K,Ie),m(K),t.unbindTexture()}}}let Ne=[],Le=[];function ve(C){if(C.samples>0){if(be(C)===!1){let S=C.textures,z=C.width,Y=C.height,te=i.COLOR_BUFFER_BIT,K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(C),ce=S.length>1;if(ce)for(let Ce=0;Ce<S.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let Ae=C.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ce=0;Ce<S.length;Ce++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);let oe=n.get(S[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,z,Y,0,0,z,Y,te,i.NEAREST),l===!0&&(Ne.length=0,Le.length=0,Ne.push(i.COLOR_ATTACHMENT0+Ce),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ne.push(K),Le.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Ce=0;Ce<S.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);let oe=n.get(S[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function et(C){return Math.min(s.maxSamples,C.samples)}function be(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Fe(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function yt(C,S){let z=C.colorSpace,Y=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==kt&&z!==Li&&(Qe.getTransfer(z)===ot?(Y!==xn||te!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function dt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=O,this.setTexture2D=F,this.setTexture2DArray=H,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=ie,this.setupRenderTarget=R,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=be}function Rv(i,e){function t(n,s=Li){let r,o=Qe.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yu)return i.BYTE;if(n===xu)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===dc)return i.INT;if(n===Qi)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Ar)return i.HALF_FLOAT;if(n===bu)return i.ALPHA;if(n===Su)return i.RGB;if(n===xn)return i.RGBA;if(n===dr)return i.DEPTH_COMPONENT;if(n===Rr)return i.DEPTH_STENCIL;if(n===mc)return i.RED;if(n===gc)return i.RED_INTEGER;if(n===Mu)return i.RG;if(n===yc)return i.RG_INTEGER;if(n===xc)return i.RGBA_INTEGER;if(n===Uo||n===Fo||n===Oo||n===Bo)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_c||n===vc||n===bc||n===Sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mc||n===wc||n===Tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mc||n===wc)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ec||n===Ac||n===Cc||n===Rc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===kc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ec)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ic)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zc||n===Hc||n===Vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zc)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gc||n===$c||n===Wc||n===Xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pv=`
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

}`,Xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $n({vertexShader:Iv,fragmentShader:Pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new To(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qu=class extends wi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,y=typeof XRWebGLBinding<"u",p=new Xu,m={},_=t.getContextAttributes(),v=null,b=null,E=[],x=[],A=new Ke,I=null,M=new Ut;M.viewport=new nt;let w=new Ut;w.viewport=new nt;let L=[M,w],O=new ec,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=E[X];return j===void 0&&(j=new gr,E[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=E[X];return j===void 0&&(j=new gr,E[X]=j),j.getGripSpace()},this.getHand=function(X){let j=E[X];return j===void 0&&(j=new gr,E[X]=j),j.getHandSpace()};function F(X){let j=x.indexOf(X.inputSource);if(j===-1)return;let ge=E[j];ge!==void 0&&(ge.update(X.inputSource,X.frame,c||o),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let X=0;X<E.length;X++){let j=x[X];j!==null&&(x[X]=null,E[X].disconnect(j))}P=null,N=null,p.reset();for(let X in m)delete m[X];e.setRenderTarget(v),f=null,d=null,u=null,s=null,b=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Q=null,he=null;_.depth&&(he=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=_.stencil?Rr:dr,Q=_.stencil?Cr:Qi);let G={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(G),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new ii(d.textureWidth,d.textureHeight,{format:xn,type:Xn,depthTexture:new So(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ii(f.framebufferWidth,f.framebufferHeight,{format:xn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(X){for(let j=0;j<X.removed.length;j++){let ge=X.removed[j],Q=x.indexOf(ge);Q>=0&&(x[Q]=null,E[Q].disconnect(ge))}for(let j=0;j<X.added.length;j++){let ge=X.added[j],Q=x.indexOf(ge);if(Q===-1){for(let G=0;G<E.length;G++)if(G>=x.length){x.push(ge),Q=G;break}else if(x[G]===null){x[G]=ge,Q=G;break}if(Q===-1)break}let he=E[Q];he&&he.connect(ge)}}let V=new D,q=new D;function ne(X,j,ge){V.setFromMatrixPosition(j.matrixWorld),q.setFromMatrixPosition(ge.matrixWorld);let Q=V.distanceTo(q),he=j.projectionMatrix.elements,G=ge.projectionMatrix.elements,ie=he[14]/(he[10]-1),R=he[14]/(he[10]+1),qe=(he[9]+1)/he[5],Ne=(he[9]-1)/he[5],Le=(he[8]-1)/he[0],ve=(G[8]+1)/G[0],et=ie*Le,be=ie*ve,Fe=Q/(-Le+ve),yt=Fe*-Le;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(yt),X.translateZ(Fe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),he[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let dt=ie+Fe,C=R+Fe,S=et-yt,z=be+(Q-yt),Y=qe*R/C*dt,te=Ne*R/C*dt;X.projectionMatrix.makePerspective(S,z,Y,te,dt,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ue(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let j=X.near,ge=X.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(ge=p.depthFar)),O.near=w.near=M.near=j,O.far=w.far=M.far=ge,(P!==O.near||N!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,N=O.far),O.layers.mask=X.layers.mask|6,M.layers.mask=O.layers.mask&3,w.layers.mask=O.layers.mask&5;let Q=X.parent,he=O.cameras;ue(O,Q);for(let G=0;G<he.length;G++)ue(he[G],Q);he.length===2?ne(O,M,w):O.projectionMatrix.copy(M.projectionMatrix),Ee(X,O,Q)};function Ee(X,j,ge){ge===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=vs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(X){return m[X]};let ke=null;function Ge(X,j){if(h=j.getViewerPose(c||o),g=j,h!==null){let ge=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Q=!1;ge.length!==O.cameras.length&&(O.cameras.length=0,Q=!0);for(let R=0;R<ge.length;R++){let qe=ge[R],Ne=null;if(f!==null)Ne=f.getViewport(qe);else{let ve=u.getViewSubImage(d,qe);Ne=ve.viewport,R===0&&(e.setRenderTargetTextures(b,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(b))}let Le=L[R];Le===void 0&&(Le=new Ut,Le.layers.enable(R),Le.viewport=new nt,L[R]=Le),Le.matrix.fromArray(qe.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(qe.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),R===0&&(O.matrix.copy(Le.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Q===!0&&O.cameras.push(Le)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let R=u.getDepthInformation(ge[0]);R&&R.isValid&&R.texture&&p.init(R,s.renderState)}if(he&&he.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let R=0;R<ge.length;R++){let qe=ge[R].camera;if(qe){let Ne=m[qe];Ne||(Ne=new Mo,m[qe]=Ne);let Le=u.getCameraImage(qe);Ne.sourceTexture=Le}}}}for(let ge=0;ge<E.length;ge++){let Q=x[ge],he=E[ge];Q!==null&&he!==void 0&&he.update(Q,j,c||o)}ke&&ke(X,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let Pe=new qp;Pe.setAnimationLoop(Ge),this.setAnimationLoop=function(X){ke=X},this.dispose=function(){}}},Ls=new In,Lv=new Xe;function Dv(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Iu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,v,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===zt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===zt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),v=_.envMap,b=_.envMapRotation;v&&(p.envMap.value=v,Ls.copy(b),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),p.envMapRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(Ls)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===zt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Nv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let b=v.program;n.uniformBlockBinding(_,b)}function c(_,v){let b=s[_.id];b===void 0&&(g(_),b=h(_),s[_.id]=b,_.addEventListener("dispose",p));let E=v.program;n.updateUBOMapping(_,E);let x=e.render.frame;r[_.id]!==x&&(d(_),r[_.id]=x)}function h(_){let v=u();_.__bindingPointIndex=v;let b=i.createBuffer(),E=_.__size,x=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,E,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,b),b}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=s[_.id],b=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let x=0,A=b.length;x<A;x++){let I=Array.isArray(b[x])?b[x]:[b[x]];for(let M=0,w=I.length;M<w;M++){let L=I[M];if(f(L,x,M,E)===!0){let O=L.__offset,P=Array.isArray(L.value)?L.value:[L.value],N=0;for(let F=0;F<P.length;F++){let H=P[F],J=y(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,O+N,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,N),N+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,v,b,E){let x=_.value,A=v+"_"+b;if(E[A]===void 0)return typeof x=="number"||typeof x=="boolean"?E[A]=x:E[A]=x.clone(),!0;{let I=E[A];if(typeof x=="number"||typeof x=="boolean"){if(I!==x)return E[A]=x,!0}else if(I.equals(x)===!1)return I.copy(x),!0}return!1}function g(_){let v=_.uniforms,b=0,E=16;for(let A=0,I=v.length;A<I;A++){let M=Array.isArray(v[A])?v[A]:[v[A]];for(let w=0,L=M.length;w<L;w++){let O=M[w],P=Array.isArray(O.value)?O.value:[O.value];for(let N=0,F=P.length;N<F;N++){let H=P[N],J=y(H),V=b%E,q=V%J.boundary,ne=V+q;b+=q,ne!==0&&E-ne<J.storage&&(b+=E-ne),O.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=b,b+=J.storage}}}let x=b%E;return x>0&&(b+=E-x),_.__size=b,_.__cache={},this}function y(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function p(_){let v=_.target;v.removeEventListener("dispose",p);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Jc=class{constructor(e={}){let{canvas:t=xp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),y=new Int32Array(4),p=null,m=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,E=!1;this._outputColorSpace=Rt;let x=0,A=0,I=null,M=-1,w=null,L=new nt,O=new nt,P=null,N=new Be(0),F=0,H=t.width,J=t.height,V=1,q=null,ne=null,ue=new nt(0,0,H,J),Ee=new nt(0,0,H,J),ke=!1,Ge=new vr,Pe=!1,X=!1,j=new Xe,ge=new D,Q=new nt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function ie(){return I===null?V:1}let R=n;function qe(T,B){return t.getContext(T,B)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",se,!1),R===null){let B="webgl2";if(R=qe(B,T),R===null)throw qe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ne,Le,ve,et,be,Fe,yt,dt,C,S,z,Y,te,K,Ie,ce,Ae,Ce,oe,me,ze,Re,fe,We;function U(){Ne=new jx(R),Ne.init(),Re=new Rv(R,Ne),Le=new Wx(R,Ne,e,Re),ve=new Av(R,Ne),Le.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),et=new t_(R),be=new pv,Fe=new Cv(R,Ne,ve,be,Le,Re,et),yt=new qx(b),dt=new Jx(b),C=new a0(R),fe=new Gx(R,C),S=new Qx(R,C,et,fe),z=new i_(R,S,C,et),oe=new n_(R,Le,Fe),ce=new Xx(be),Y=new fv(b,yt,dt,Ne,Le,fe,ce),te=new Dv(b,be),K=new gv,Ie=new Sv(Ne),Ce=new Vx(b,yt,dt,ve,z,f,l),Ae=new Tv(b,z,Le),We=new Nv(R,et,Le,ve),me=new $x(R,Ne,et),ze=new e_(R,Ne,et),et.programs=Y.programs,b.capabilities=Le,b.extensions=Ne,b.properties=be,b.renderLists=K,b.shadowMap=Ae,b.state=ve,b.info=et}U();let ae=new qu(b,R);this.xr=ae,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let T=Ne.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ne.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(H,J,!1))},this.getSize=function(T){return T.set(H,J)},this.setSize=function(T,B,$=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,J=B,t.width=Math.floor(T*V),t.height=Math.floor(B*V),$===!0&&(t.style.width=T+"px",t.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(H*V,J*V).floor()},this.setDrawingBufferSize=function(T,B,$){H=T,J=B,V=$,t.width=Math.floor(T*$),t.height=Math.floor(B*$),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(ue)},this.setViewport=function(T,B,$,W){T.isVector4?ue.set(T.x,T.y,T.z,T.w):ue.set(T,B,$,W),ve.viewport(L.copy(ue).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(Ee)},this.setScissor=function(T,B,$,W){T.isVector4?Ee.set(T.x,T.y,T.z,T.w):Ee.set(T,B,$,W),ve.scissor(O.copy(Ee).multiplyScalar(V).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(T){ve.setScissorTest(ke=T)},this.setOpaqueSort=function(T){q=T},this.setTransparentSort=function(T){ne=T},this.getClearColor=function(T){return T.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,$=!0){let W=0;if(T){let k=!1;if(I!==null){let re=I.texture.format;k=re===xc||re===yc||re===gc}if(k){let re=I.texture.type,pe=re===Xn||re===Qi||re===Er||re===Cr||re===fc||re===pc,we=Ce.getClearColor(),Se=Ce.getClearAlpha(),Oe=we.r,He=we.g,De=we.b;pe?(g[0]=Oe,g[1]=He,g[2]=De,g[3]=Se,R.clearBufferuiv(R.COLOR,0,g)):(y[0]=Oe,y[1]=He,y[2]=De,y[3]=Se,R.clearBufferiv(R.COLOR,0,y))}else W|=R.COLOR_BUFFER_BIT}B&&(W|=R.DEPTH_BUFFER_BIT),$&&(W|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Ce.dispose(),K.dispose(),Ie.dispose(),be.dispose(),yt.dispose(),dt.dispose(),z.dispose(),fe.dispose(),We.dispose(),Y.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Kn),ae.removeEventListener("sessionend",zh),ss.stop()};function le(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=et.autoReset,B=Ae.enabled,$=Ae.autoUpdate,W=Ae.needsUpdate,k=Ae.type;U(),et.autoReset=T,Ae.enabled=B,Ae.autoUpdate=$,Ae.needsUpdate=W,Ae.type=k}function se(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ee(T){let B=T.target;B.removeEventListener("dispose",ee),Te(B)}function Te(T){Ve(T),be.remove(T)}function Ve(T){let B=be.get(T).programs;B!==void 0&&(B.forEach(function($){Y.releaseProgram($)}),T.isShaderMaterial&&Y.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,$,W,k,re){B===null&&(B=he);let pe=k.isMesh&&k.matrixWorld.determinant()<0,we=_m(T,B,$,W,k);ve.setMaterial(W,pe);let Se=$.index,Oe=1;if(W.wireframe===!0){if(Se=S.getWireframeAttribute($),Se===void 0)return;Oe=2}let He=$.drawRange,De=$.attributes.position,je=He.start*Oe,at=(He.start+He.count)*Oe;re!==null&&(je=Math.max(je,re.start*Oe),at=Math.min(at,(re.start+re.count)*Oe)),Se!==null?(je=Math.max(je,0),at=Math.min(at,Se.count)):De!=null&&(je=Math.max(je,0),at=Math.min(at,De.count));let St=at-je;if(St<0||St===1/0)return;fe.setup(k,W,we,$,Se);let mt,ct=me;if(Se!==null&&(mt=C.get(Se),ct=ze,ct.setIndex(mt)),k.isMesh)W.wireframe===!0?(ve.setLineWidth(W.wireframeLinewidth*ie()),ct.setMode(R.LINES)):ct.setMode(R.TRIANGLES);else if(k.isLine){let Ue=W.linewidth;Ue===void 0&&(Ue=1),ve.setLineWidth(Ue*ie()),k.isLineSegments?ct.setMode(R.LINES):k.isLineLoop?ct.setMode(R.LINE_LOOP):ct.setMode(R.LINE_STRIP)}else k.isPoints?ct.setMode(R.POINTS):k.isSprite&&ct.setMode(R.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))ct.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ue=k._multiDrawStarts,_t=k._multiDrawCounts,tt=k._multiDrawCount,hn=Se?C.get(Se).bytesPerElement:1,Os=be.get(W).currentProgram.getUniforms();for(let dn=0;dn<tt;dn++)Os.setValue(R,"_gl_DrawID",dn),ct.render(Ue[dn]/hn,_t[dn])}else if(k.isInstancedMesh)ct.renderInstances(je,St,k.count);else if($.isInstancedBufferGeometry){let Ue=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,_t=Math.min($.instanceCount,Ue);ct.renderInstances(je,St,_t)}else ct.render(je,St)};function ft(T,B,$){T.transparent===!0&&T.side===un&&T.forceSinglePass===!1?(T.side=zt,T.needsUpdate=!0,Ko(T,B,$),T.side=Vn,T.needsUpdate=!0,Ko(T,B,$),T.side=un):Ko(T,B,$)}this.compile=function(T,B,$=null){$===null&&($=T),m=Ie.get($),m.init(B),v.push(m),$.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),T!==$&&T.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();let W=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let re=k.material;if(re)if(Array.isArray(re))for(let pe=0;pe<re.length;pe++){let we=re[pe];ft(we,$,k),W.add(we)}else ft(re,$,k),W.add(re)}),m=v.pop(),W},this.compileAsync=function(T,B,$=null){let W=this.compile(T,B,$);return new Promise(k=>{function re(){if(W.forEach(function(pe){be.get(pe).currentProgram.isReady()&&W.delete(pe)}),W.size===0){k(T);return}setTimeout(re,10)}Ne.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let it=null;function mi(T){it&&it(T)}function Kn(){ss.stop()}function zh(){ss.start()}let ss=new qp;ss.setAnimationLoop(mi),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(T){it=T,ae.setAnimationLoop(T),T===null?ss.stop():ss.start()},ae.addEventListener("sessionstart",Kn),ae.addEventListener("sessionend",zh),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(B),B=ae.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,B,I),m=Ie.get(T,v.length),m.init(B),v.push(m),j.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Ge.setFromProjectionMatrix(j,zn,B.reversedDepth),X=this.localClippingEnabled,Pe=ce.init(this.clippingPlanes,X),p=K.get(T,_.length),p.init(),_.push(p),ae.enabled===!0&&ae.isPresenting===!0){let re=b.xr.getDepthSensingMesh();re!==null&&cl(re,B,-1/0,b.sortObjects)}cl(T,B,0,b.sortObjects),p.finish(),b.sortObjects===!0&&p.sort(q,ne),G=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,G&&Ce.addToRenderList(p,T),this.info.render.frame++,Pe===!0&&ce.beginShadows();let $=m.state.shadowsArray;Ae.render($,T,B),Pe===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=p.opaque,k=p.transmissive;if(m.setupLights(),B.isArrayCamera){let re=B.cameras;if(k.length>0)for(let pe=0,we=re.length;pe<we;pe++){let Se=re[pe];Vh(W,k,T,Se)}G&&Ce.render(T);for(let pe=0,we=re.length;pe<we;pe++){let Se=re[pe];Hh(p,T,Se,Se.viewport)}}else k.length>0&&Vh(W,k,T,B),G&&Ce.render(T),Hh(p,T,B);I!==null&&A===0&&(Fe.updateMultisampleRenderTarget(I),Fe.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(b,T,B),fe.resetDefaultState(),M=-1,w=null,v.pop(),v.length>0?(m=v[v.length-1],Pe===!0&&ce.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function cl(T,B,$,W){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ge.intersectsSprite(T)){W&&Q.setFromMatrixPosition(T.matrixWorld).applyMatrix4(j);let pe=z.update(T),we=T.material;we.visible&&p.push(T,pe,we,$,Q.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ge.intersectsObject(T))){let pe=z.update(T),we=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Q.copy(T.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Q.copy(pe.boundingSphere.center)),Q.applyMatrix4(T.matrixWorld).applyMatrix4(j)),Array.isArray(we)){let Se=pe.groups;for(let Oe=0,He=Se.length;Oe<He;Oe++){let De=Se[Oe],je=we[De.materialIndex];je&&je.visible&&p.push(T,pe,je,$,Q.z,De)}}else we.visible&&p.push(T,pe,we,$,Q.z,null)}}let re=T.children;for(let pe=0,we=re.length;pe<we;pe++)cl(re[pe],B,$,W)}function Hh(T,B,$,W){let k=T.opaque,re=T.transmissive,pe=T.transparent;m.setupLightsView($),Pe===!0&&ce.setGlobalState(b.clippingPlanes,$),W&&ve.viewport(L.copy(W)),k.length>0&&Yo(k,B,$),re.length>0&&Yo(re,B,$),pe.length>0&&Yo(pe,B,$),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Vh(T,B,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new ii(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?Ar:Xn,minFilter:Wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let re=m.state.transmissionRenderTarget[W.id],pe=W.viewport||L;re.setSize(pe.z*b.transmissionResolutionScale,pe.w*b.transmissionResolutionScale);let we=b.getRenderTarget(),Se=b.getActiveCubeFace(),Oe=b.getActiveMipmapLevel();b.setRenderTarget(re),b.getClearColor(N),F=b.getClearAlpha(),F<1&&b.setClearColor(16777215,.5),b.clear(),G&&Ce.render($);let He=b.toneMapping;b.toneMapping=Pi;let De=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),Pe===!0&&ce.setGlobalState(b.clippingPlanes,W),Yo(T,$,W),Fe.updateMultisampleRenderTarget(re),Fe.updateRenderTargetMipmap(re),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let at=0,St=B.length;at<St;at++){let mt=B[at],ct=mt.object,Ue=mt.geometry,_t=mt.material,tt=mt.group;if(_t.side===un&&ct.layers.test(W.layers)){let hn=_t.side;_t.side=zt,_t.needsUpdate=!0,Gh(ct,$,W,Ue,_t,tt),_t.side=hn,_t.needsUpdate=!0,je=!0}}je===!0&&(Fe.updateMultisampleRenderTarget(re),Fe.updateRenderTargetMipmap(re))}b.setRenderTarget(we,Se,Oe),b.setClearColor(N,F),De!==void 0&&(W.viewport=De),b.toneMapping=He}function Yo(T,B,$){let W=B.isScene===!0?B.overrideMaterial:null;for(let k=0,re=T.length;k<re;k++){let pe=T[k],we=pe.object,Se=pe.geometry,Oe=pe.group,He=pe.material;He.allowOverride===!0&&W!==null&&(He=W),we.layers.test($.layers)&&Gh(we,B,$,Se,He,Oe)}}function Gh(T,B,$,W,k,re){T.onBeforeRender(b,B,$,W,k,re),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(b,B,$,W,T,re),k.transparent===!0&&k.side===un&&k.forceSinglePass===!1?(k.side=zt,k.needsUpdate=!0,b.renderBufferDirect($,B,W,k,T,re),k.side=Vn,k.needsUpdate=!0,b.renderBufferDirect($,B,W,k,T,re),k.side=un):b.renderBufferDirect($,B,W,k,T,re),T.onAfterRender(b,B,$,W,k,re)}function Ko(T,B,$){B.isScene!==!0&&(B=he);let W=be.get(T),k=m.state.lights,re=m.state.shadowsArray,pe=k.state.version,we=Y.getParameters(T,k.state,re,B,$),Se=Y.getProgramCacheKey(we),Oe=W.programs;W.environment=T.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(T.isMeshStandardMaterial?dt:yt).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Oe===void 0&&(T.addEventListener("dispose",ee),Oe=new Map,W.programs=Oe);let He=Oe.get(Se);if(He!==void 0){if(W.currentProgram===He&&W.lightsStateVersion===pe)return Wh(T,we),He}else we.uniforms=Y.getUniforms(T),T.onBeforeCompile(we,b),He=Y.acquireProgram(we,Se),Oe.set(Se,He),W.uniforms=we.uniforms;let De=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(De.clippingPlanes=ce.uniform),Wh(T,we),W.needsLights=bm(T),W.lightsStateVersion=pe,W.needsLights&&(De.ambientLightColor.value=k.state.ambient,De.lightProbe.value=k.state.probe,De.directionalLights.value=k.state.directional,De.directionalLightShadows.value=k.state.directionalShadow,De.spotLights.value=k.state.spot,De.spotLightShadows.value=k.state.spotShadow,De.rectAreaLights.value=k.state.rectArea,De.ltc_1.value=k.state.rectAreaLTC1,De.ltc_2.value=k.state.rectAreaLTC2,De.pointLights.value=k.state.point,De.pointLightShadows.value=k.state.pointShadow,De.hemisphereLights.value=k.state.hemi,De.directionalShadowMap.value=k.state.directionalShadowMap,De.directionalShadowMatrix.value=k.state.directionalShadowMatrix,De.spotShadowMap.value=k.state.spotShadowMap,De.spotLightMatrix.value=k.state.spotLightMatrix,De.spotLightMap.value=k.state.spotLightMap,De.pointShadowMap.value=k.state.pointShadowMap,De.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=He,W.uniformsList=null,He}function $h(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Dr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Wh(T,B){let $=be.get(T);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function _m(T,B,$,W,k){B.isScene!==!0&&(B=he),Fe.resetTextureUnits();let re=B.fog,pe=W.isMeshStandardMaterial?B.environment:null,we=I===null?b.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:kt,Se=(W.isMeshStandardMaterial?dt:yt).get(W.envMap||pe),Oe=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,He=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),De=!!$.morphAttributes.position,je=!!$.morphAttributes.normal,at=!!$.morphAttributes.color,St=Pi;W.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(St=b.toneMapping);let mt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ct=mt!==void 0?mt.length:0,Ue=be.get(W),_t=m.state.lights;if(Pe===!0&&(X===!0||T!==w)){let Zt=T===w&&W.id===M;ce.setState(W,T,Zt)}let tt=!1;W.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==_t.state.version||Ue.outputColorSpace!==we||k.isBatchedMesh&&Ue.batching===!1||!k.isBatchedMesh&&Ue.batching===!0||k.isBatchedMesh&&Ue.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ue.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ue.instancing===!1||!k.isInstancedMesh&&Ue.instancing===!0||k.isSkinnedMesh&&Ue.skinning===!1||!k.isSkinnedMesh&&Ue.skinning===!0||k.isInstancedMesh&&Ue.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ue.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ue.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ue.instancingMorph===!1&&k.morphTexture!==null||Ue.envMap!==Se||W.fog===!0&&Ue.fog!==re||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ce.numPlanes||Ue.numIntersection!==ce.numIntersection)||Ue.vertexAlphas!==Oe||Ue.vertexTangents!==He||Ue.morphTargets!==De||Ue.morphNormals!==je||Ue.morphColors!==at||Ue.toneMapping!==St||Ue.morphTargetsCount!==ct)&&(tt=!0):(tt=!0,Ue.__version=W.version);let hn=Ue.currentProgram;tt===!0&&(hn=Ko(W,B,k));let Os=!1,dn=!1,Vr=!1,vt=hn.getUniforms(),Mn=Ue.uniforms;if(ve.useProgram(hn.program)&&(Os=!0,dn=!0,Vr=!0),W.id!==M&&(M=W.id,dn=!0),Os||w!==T){ve.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),vt.setValue(R,"projectionMatrix",T.projectionMatrix),vt.setValue(R,"viewMatrix",T.matrixWorldInverse);let sn=vt.map.cameraPosition;sn!==void 0&&sn.setValue(R,ge.setFromMatrixPosition(T.matrixWorld)),Le.logarithmicDepthBuffer&&vt.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&vt.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),w!==T&&(w=T,dn=!0,Vr=!0)}if(k.isSkinnedMesh){vt.setOptional(R,k,"bindMatrix"),vt.setOptional(R,k,"bindMatrixInverse");let Zt=k.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),vt.setValue(R,"boneTexture",Zt.boneTexture,Fe))}k.isBatchedMesh&&(vt.setOptional(R,k,"batchingTexture"),vt.setValue(R,"batchingTexture",k._matricesTexture,Fe),vt.setOptional(R,k,"batchingIdTexture"),vt.setValue(R,"batchingIdTexture",k._indirectTexture,Fe),vt.setOptional(R,k,"batchingColorTexture"),k._colorsTexture!==null&&vt.setValue(R,"batchingColorTexture",k._colorsTexture,Fe));let wn=$.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&oe.update(k,$,hn),(dn||Ue.receiveShadow!==k.receiveShadow)&&(Ue.receiveShadow=k.receiveShadow,vt.setValue(R,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Mn.envMap.value=Se,Mn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(Mn.envMapIntensity.value=B.environmentIntensity),dn&&(vt.setValue(R,"toneMappingExposure",b.toneMappingExposure),Ue.needsLights&&vm(Mn,Vr),re&&W.fog===!0&&te.refreshFogUniforms(Mn,re),te.refreshMaterialUniforms(Mn,W,V,J,m.state.transmissionRenderTarget[T.id]),Dr.upload(R,$h(Ue),Mn,Fe)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Dr.upload(R,$h(Ue),Mn,Fe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&vt.setValue(R,"center",k.center),vt.setValue(R,"modelViewMatrix",k.modelViewMatrix),vt.setValue(R,"normalMatrix",k.normalMatrix),vt.setValue(R,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Zt=W.uniformsGroups;for(let sn=0,ll=Zt.length;sn<ll;sn++){let rs=Zt[sn];We.update(rs,hn),We.bind(rs,hn)}}return hn}function vm(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function bm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,B,$){let W=be.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),be.get(T.texture).__webglTexture=B,be.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let $=be.get(T);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0};let Sm=R.createFramebuffer();this.setRenderTarget=function(T,B=0,$=0){I=T,x=B,A=$;let W=!0,k=null,re=!1,pe=!1;if(T){let Se=be.get(T);if(Se.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(R.FRAMEBUFFER,null),W=!1;else if(Se.__webglFramebuffer===void 0)Fe.setupRenderTarget(T);else if(Se.__hasExternalTextures)Fe.rebindTextures(T,be.get(T.texture).__webglTexture,be.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let De=T.depthTexture;if(Se.__boundDepthTexture!==De){if(De!==null&&be.has(De)&&(T.width!==De.image.width||T.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(T)}}let Oe=T.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(pe=!0);let He=be.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(He[B])?k=He[B][$]:k=He[B],re=!0):T.samples>0&&Fe.useMultisampledRTT(T)===!1?k=be.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?k=He[$]:k=He,L.copy(T.viewport),O.copy(T.scissor),P=T.scissorTest}else L.copy(ue).multiplyScalar(V).floor(),O.copy(Ee).multiplyScalar(V).floor(),P=ke;if($!==0&&(k=Sm),ve.bindFramebuffer(R.FRAMEBUFFER,k)&&W&&ve.drawBuffers(T,k),ve.viewport(L),ve.scissor(O),ve.setScissorTest(P),re){let Se=be.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+B,Se.__webglTexture,$)}else if(pe){let Se=B;for(let Oe=0;Oe<T.textures.length;Oe++){let He=be.get(T.textures[Oe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Oe,He.__webglTexture,$,Se)}}else if(T!==null&&$!==0){let Se=be.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Se.__webglTexture,$)}M=-1},this.readRenderTargetPixels=function(T,B,$,W,k,re,pe,we=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pe!==void 0&&(Se=Se[pe]),Se){ve.bindFramebuffer(R.FRAMEBUFFER,Se);try{let Oe=T.textures[we],He=Oe.format,De=Oe.type;if(!Le.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-W&&$>=0&&$<=T.height-k&&(T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+we),R.readPixels(B,$,W,k,Re.convert(He),Re.convert(De),re))}finally{let Oe=I!==null?be.get(I).__webglFramebuffer:null;ve.bindFramebuffer(R.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(T,B,$,W,k,re,pe,we=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pe!==void 0&&(Se=Se[pe]),Se)if(B>=0&&B<=T.width-W&&$>=0&&$<=T.height-k){ve.bindFramebuffer(R.FRAMEBUFFER,Se);let Oe=T.textures[we],He=Oe.format,De=Oe.type;if(!Le.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,je),R.bufferData(R.PIXEL_PACK_BUFFER,re.byteLength,R.STREAM_READ),T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+we),R.readPixels(B,$,W,k,Re.convert(He),Re.convert(De),0);let at=I!==null?be.get(I).__webglFramebuffer:null;ve.bindFramebuffer(R.FRAMEBUFFER,at);let St=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await _p(R,St,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,je),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,re),R.deleteBuffer(je),R.deleteSync(St),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,$=0){let W=Math.pow(2,-$),k=Math.floor(T.image.width*W),re=Math.floor(T.image.height*W),pe=B!==null?B.x:0,we=B!==null?B.y:0;Fe.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,$,0,0,pe,we,k,re),ve.unbindTexture()};let Mm=R.createFramebuffer(),wm=R.createFramebuffer();this.copyTextureToTexture=function(T,B,$=null,W=null,k=0,re=null){re===null&&(k!==0?(pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=k,k=0):re=0);let pe,we,Se,Oe,He,De,je,at,St,mt=T.isCompressedTexture?T.mipmaps[re]:T.image;if($!==null)pe=$.max.x-$.min.x,we=$.max.y-$.min.y,Se=$.isBox3?$.max.z-$.min.z:1,Oe=$.min.x,He=$.min.y,De=$.isBox3?$.min.z:0;else{let wn=Math.pow(2,-k);pe=Math.floor(mt.width*wn),we=Math.floor(mt.height*wn),T.isDataArrayTexture?Se=mt.depth:T.isData3DTexture?Se=Math.floor(mt.depth*wn):Se=1,Oe=0,He=0,De=0}W!==null?(je=W.x,at=W.y,St=W.z):(je=0,at=0,St=0);let ct=Re.convert(B.format),Ue=Re.convert(B.type),_t;B.isData3DTexture?(Fe.setTexture3D(B,0),_t=R.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Fe.setTexture2DArray(B,0),_t=R.TEXTURE_2D_ARRAY):(Fe.setTexture2D(B,0),_t=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,B.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,B.unpackAlignment);let tt=R.getParameter(R.UNPACK_ROW_LENGTH),hn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Os=R.getParameter(R.UNPACK_SKIP_PIXELS),dn=R.getParameter(R.UNPACK_SKIP_ROWS),Vr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,mt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,mt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Oe),R.pixelStorei(R.UNPACK_SKIP_ROWS,He),R.pixelStorei(R.UNPACK_SKIP_IMAGES,De);let vt=T.isDataArrayTexture||T.isData3DTexture,Mn=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let wn=be.get(T),Zt=be.get(B),sn=be.get(wn.__renderTarget),ll=be.get(Zt.__renderTarget);ve.bindFramebuffer(R.READ_FRAMEBUFFER,sn.__webglFramebuffer),ve.bindFramebuffer(R.DRAW_FRAMEBUFFER,ll.__webglFramebuffer);for(let rs=0;rs<Se;rs++)vt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,be.get(T).__webglTexture,k,De+rs),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,be.get(B).__webglTexture,re,St+rs)),R.blitFramebuffer(Oe,He,pe,we,je,at,pe,we,R.DEPTH_BUFFER_BIT,R.NEAREST);ve.bindFramebuffer(R.READ_FRAMEBUFFER,null),ve.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||be.has(T)){let wn=be.get(T),Zt=be.get(B);ve.bindFramebuffer(R.READ_FRAMEBUFFER,Mm),ve.bindFramebuffer(R.DRAW_FRAMEBUFFER,wm);for(let sn=0;sn<Se;sn++)vt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,wn.__webglTexture,k,De+sn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,wn.__webglTexture,k),Mn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Zt.__webglTexture,re,St+sn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Zt.__webglTexture,re),k!==0?R.blitFramebuffer(Oe,He,pe,we,je,at,pe,we,R.COLOR_BUFFER_BIT,R.NEAREST):Mn?R.copyTexSubImage3D(_t,re,je,at,St+sn,Oe,He,pe,we):R.copyTexSubImage2D(_t,re,je,at,Oe,He,pe,we);ve.bindFramebuffer(R.READ_FRAMEBUFFER,null),ve.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Mn?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(_t,re,je,at,St,pe,we,Se,ct,Ue,mt.data):B.isCompressedArrayTexture?R.compressedTexSubImage3D(_t,re,je,at,St,pe,we,Se,ct,mt.data):R.texSubImage3D(_t,re,je,at,St,pe,we,Se,ct,Ue,mt):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,re,je,at,pe,we,ct,Ue,mt.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,re,je,at,mt.width,mt.height,ct,mt.data):R.texSubImage2D(R.TEXTURE_2D,re,je,at,pe,we,ct,Ue,mt);R.pixelStorei(R.UNPACK_ROW_LENGTH,tt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,hn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Os),R.pixelStorei(R.UNPACK_SKIP_ROWS,dn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Vr),re===0&&B.generateMipmaps&&R.generateMipmap(_t),ve.unbindTexture()},this.initRenderTarget=function(T){be.get(T).__webglFramebuffer===void 0&&Fe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Fe.setTextureCube(T,0):T.isData3DTexture?Fe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Fe.setTexture2DArray(T,0):Fe.setTexture2D(T,0),ve.unbindTexture()},this.resetState=function(){x=0,A=0,I=null,ve.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var Ho=new D;function Ln(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ho.copy(e),Ho[n]=0,Ho.normalize();let c=.5*o/(o+a),h=1-Ho.angleTo(i)/l;return Math.sign(Ho[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Qc=class i extends si{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,h=new D(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,y=new D,p=.5/o;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:y.set(1,0,0),f[_+0]=Ln(y,c,"z","y",r,n),f[_+1]=1-Ln(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),f[_+0]=1-Ln(y,c,"z","y",r,n),f[_+1]=1-Ln(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),f[_+0]=1-Ln(y,c,"x","z",r,e),f[_+1]=Ln(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),f[_+0]=1-Ln(y,c,"x","z",r,e),f[_+1]=1-Ln(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),f[_+0]=1-Ln(y,c,"x","y",r,e),f[_+1]=1-Ln(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),f[_+0]=Ln(y,c,"x","y",r,e),f[_+1]=1-Ln(y,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var el=class extends Ss{constructor(){super();let e=new si;e.deleteAttribute("uv");let t=new yn({side:zt}),n=new yn,s=new Ts(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ht(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ms(e,n,6),a=new gt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ht(e,Fr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ht(e,Fr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ht(e,Fr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ht(e,Fr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ht(e,Fr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ht(e,Fr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Fr(i){return new Ao({color:0,emissive:16777215,emissiveIntensity:i})}function Ku(i,e){if(e===wu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ir||e===ko){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ir)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var tl=class extends ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new nh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new gh(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ri.extractUrlBase(e);o=Ri.resolveURL(c,this.path)}else o=Ri.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Mr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===nm){try{o[Je.KHR_BINARY_GLTF]=new yh(e)}catch(u){s&&s(u);return}r=JSON.parse(o[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new wh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Je.KHR_MATERIALS_UNLIT:o[u]=new eh;break;case Je.KHR_DRACO_MESH_COMPRESSION:o[u]=new xh(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:o[u]=new _h;break;case Je.KHR_MESH_QUANTIZATION:o[u]=new vh;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Fv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Qu=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Be(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],kt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Es(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ts(h),c.distance=u;break;case"spot":c=new Lo(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),hi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},eh=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return Gn}extendParams(e,t,n){let s=[];e.color=new Be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],kt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Rt))}return Promise.all(s)}},th=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},nh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ke(a,a)}return Promise.all(r)}},ih=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},sh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},rh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],kt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Rt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},oh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},ah=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(a[0],a[1],a[2],kt),Promise.all(r)}},ch=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},lh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(a[0],a[1],a[2],kt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Rt)),Promise.all(r)}},uh=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},hh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},dh=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},fh=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},ph=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},mh=class{constructor(e){this.name=Je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},gh=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Dn.TRIANGLES&&c.mode!==Dn.TRIANGLE_STRIP&&c.mode!==Dn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let y=new Xe,p=new D,m=new en,_=new D(1,1,1),v=new Ms(g.geometry,g.material,d);for(let b=0;b<d;b++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,b),l.SCALE&&_.fromBufferAttribute(l.SCALE,b),v.setMatrixAt(b,y.compose(p,m,_));for(let b in l)if(b==="_COLOR_0"){let E=l[b];v.instanceColor=new ji(E.array,E.itemSize,E.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,l[b]);gt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},nm="glTF",Vo=12,jp={JSON:1313821514,BIN:5130562},yh=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==nm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Vo,r=new DataView(e,Vo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===jp.JSON){let c=new Uint8Array(e,Vo+o,a);this.content=n.decode(c)}else if(l===jp.BIN){let c=Vo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},xh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Sh[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Sh[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Or[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let y=f.attributes[g],p=l[g];p!==void 0&&(y.normalized=p)}u(f)},a,c,kt,d)})})}},_h=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},vh=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},nl=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,y=g-c,p=-2*f+3*d,m=f-d,_=1-p,v=m-d+u;for(let b=0;b!==a;b++){let E=o[y+b+a],x=o[y+b+l]*h,A=o[g+b+a],I=o[g+b]*h;r[b]=_*E+v*x+p*A+m*I}return r}},Ov=new en,bh=class extends nl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Ov.fromArray(r).normalize().toArray(r),r}},Dn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Or={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qp={9728:Bt,9729:Qt,9984:hc,9985:Tr,9986:Rs,9987:Wn},em={33071:ti,33648:hr,10497:Ji},Zu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Sh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Bv={CUBICSPLINE:void 0,LINEAR:_s,STEP:xs},Ju={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function kv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new yn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vn})),i.DefaultMaterial}function Us(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function hi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function zv(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Hv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Vv(i){let e,t=i.extensions&&i.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ju(t.attributes):e=i.indices+":"+ju(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ju(i.targets[n]);return e}function ju(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Mh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Gv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var $v=new Xe,wh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Fv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Io(this.options.manager):this.textureLoader=new Do(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Us(r,a,s),hi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ri.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Zu[s.type],a=Or[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Et(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Zu[s.type],c=Or[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,p;if(f&&f!==u){let m=Math.floor(d/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,v=t.cache.get(_);v||(y=new c(a,m*f,s.count*f/h),v=new yr(y,f/h),t.cache.add(_,v)),p=new xr(v,l,d%f/h,g)}else a===null?y=new c(s.count*l):y=new c(a,d,s.count*l),p=new Et(y,l,g);if(s.sparse!==void 0){let m=Zu.SCALAR,_=Or[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,E=new _(o[1],v,s.sparse.count*m),x=new c(o[2],b,s.sparse.count*l);a!==null&&(p=new Et(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let A=0,I=E.length;A<I;A++){let M=E[A];if(p.setX(M,x[A*l]),l>=2&&p.setY(M,x[A*l+1]),l>=3&&p.setZ(M,x[A*l+2]),l>=4&&p.setW(M,x[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Qp[d.magFilter]||Qt,h.minFilter=Qp[d.minFilter]||Wn,h.wrapS=em[d.wrapS]||Ji,h.wrapT=em[d.wrapT]||Ji,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Bt&&h.minFilter!==Qt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(y){let p=new Ft(y);p.needsUpdate=!0,d(p)}),t.load(Ri.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),hi(u,o),u.userData.mimeType=o.mimeType||Gv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Sr,tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new br,tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return yn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Je.KHR_MATERIALS_UNLIT]){let u=s[Je.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Be(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],kt),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Rt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=un);let h=r.alphaMode||Ju.OPAQUE;if(h===Ju.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ju.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Gn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ke(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Gn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Gn){let u=r.emissiveFactor;a.emissive=new Be().setRGB(u[0],u[1],u[2],kt)}return r.emissiveTexture!==void 0&&o!==Gn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Rt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),hi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Us(s,u,r),u})}createUniqueName(e){let t=ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return tm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Vv(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=tm(new nn,c,t),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?kv(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let y=h[f],p=o[f],m,_=c[f];if(p.mode===Dn.TRIANGLES||p.mode===Dn.TRIANGLE_STRIP||p.mode===Dn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new go(y,_):new ht(y,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Dn.TRIANGLE_STRIP?m.geometry=Ku(m.geometry,ko):p.mode===Dn.TRIANGLE_FAN&&(m.geometry=Ku(m.geometry,Ir));else if(p.mode===Dn.LINES)m=new _o(y,_);else if(p.mode===Dn.LINE_STRIP)m=new ws(y,_);else if(p.mode===Dn.LINE_LOOP)m=new vo(y,_);else if(p.mode===Dn.POINTS)m=new bo(y,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Hv(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),hi(m,r),p.extensions&&Us(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Us(s,u[0],r),u[0];let d=new qt;r.extensions&&Us(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ut(Cu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ci(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),hi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Xe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new xo(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],y=f.target,p=y.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(g),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],y=u[3],p=u[4],m=[];for(let v=0,b=d.length;v<b;v++){let E=d[v],x=f[v],A=g[v],I=y[v],M=p[v];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let w=n._createAnimationTracks(E,x,A,I,M);if(w)for(let L=0;L<w.length;L++)m.push(w[L])}let _=new Ro(r,void 0,m);return hi(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,$v)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new _r:c.length>1?h=new qt:c.length===1?h=c[0]:h=new gt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),hi(h,r),r.extensions&&Us(n,h,r),r.matrix!==void 0){let u=new Xe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new qt;n.name&&(r.name=s.createUniqueName(n.name)),hi(r,n),n.extensions&&Us(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof tn||d instanceof Ft)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];es[r.path]===es.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(es[r.path]){case es.weights:c=ri;break;case es.rotation:c=oi;break;case es.translation:case es.scale:c=ai;break;default:switch(n.itemSize){case 1:c=ri;break;case 2:case 3:default:c=ai;break}break}let h=s.interpolation!==void 0?Bv[s.interpolation]:_s,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+es[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Mh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof oi?bh:nl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Wv(i,e,t){let n=e.attributes,s=new Yt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let h=Mh(Or[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let y=Mh(Or[d.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new an;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function tm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Sh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Qe.workingColorSpace!==kt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),hi(i,e),Wv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?zv(i,e.targets,t):i})}var Br,Di,qn,_n=2433844,Yn=12042193,kr=16774635,im=16745368,il=5726939,Go=15313753;function sm(i){i&&(Array.isArray(i)?i.forEach(e=>e?.dispose()):i.dispose())}function Xv(i){i.traverse(e=>{e.geometry?.dispose(),sm(e.material)})}function qv(i){let e=new qt,t=(d=0,f=0,g=0,y=e)=>{let p=new qt;return p.position.set(d,f,g),y.add(p),p};function n(d,f,g,y,p,m=e,_=.15){let v=new ht(d,new yn({color:f,roughness:.32,metalness:_}));return m.add(v),v.position.set(g,y,p),v}let s=(d,f,g,y,p,m=0,_=0,v=0,b,E)=>n(new Qc(d,f,g,5,y),p,m,_,v,b,E),r=(d,f,g,y=0,p=0,m=0,_,v)=>n(new wo(d,d,f,64),g,y,p,m,_,v),o=(...d)=>{let f=r(...d);return f.rotation.x=Math.PI/2,f},a=(d,f,g,y,p,m,_,v=Math.PI*2)=>n(new Eo(d,f,20,80,v),g,y,p,m,_);if(i===0){a(1,.119,_n,0,.2,0,e,Math.PI),a(1,.117,Yn,0,.27,0,e,Math.PI);for(let d of[-1,1]){r(.079,.68,Yn,d,.01,0);let f=t(d,-.56,0);f.rotation.z=d*.23,s(.42,1.3,1.04,.205,Yn,0,0,0,f,.62),s(.38,1.22,1,.18,_n,-d*.31,0,0,f),s(.12,.81,.62,.06,1118234,-d*.5,0,0,f),r(.09,.1,_n,0,.65,.23,f)}}else if(i===1)s(2.85,1.66,1.2,.31,15895176,0,-.31),s(2.9,.34,1.24,.14,16759725,0,.23),s(.92,.35,.64,.09,kr,0,.01,.61),r(.45,.58,16761524,0,.62),r(.49,.12,Go,0,.88,0,e,.8),s(1.19,.67,.95,.2,6501438,0,1.27);else if(i===2)s(3.1,1.94,1.25,.25,_n),s(3.13,.47,1.28,.12,Yn,0,.72,0,e,.7),s(1,.45,.96,.08,Yn,0,1),r(.22,.22,_n,-1,1.04),r(.15,.13,16738629,1,1),o(.76,.64,1578791,.13,-.05,.84),o(.72,.11,Yn,.13,-.05,1.13),o(.69,.17,_n,.13,-.05,1.23),o(.53,.05,591896,.13,-.05,1.33),o(.39,.04,2503531,.13,-.05,1.37,e,.75),o(.11,.02,7503045,-.01,.08,1.4),s(.49,.23,.08,.04,kr,.99,.72,.65);else if(i===3){s(2.96,1.26,.91,.42,kr,0,.18);for(let d of[-1,1])s(.87,1.78,.92,.4,kr,d*1.13,-.17).rotation.z=d*.36,o(.23,.22,_n,d*.47,-.18,.49),o(.18,.06,4342356,d*.47,-.18,.61);s(.6,.17,.14,.05,_n,-.99,.35,.49),s(.17,.59,.14,.05,_n,-.99,.35,.49),[im,il,Go,4243091].forEach((d,f)=>o(.115,.15,d,.97+.22*Math.cos(f*1.57),.35+.22*Math.sin(f*1.57),.49)),s(.75,.43,.1,.05,_n,0,.52,.45)}else if(i===4)s(1.28,3.4,.51,.24,16090428),s(1.95,2.11,.8,.45,Yn,0,0,.21,e,.65),s(1.8,1.96,.39,.19,1315361,0,0,.49),a(.65,.066,im,0,0,.7,e,5.3),a(.46,.067,12710212,0,0,.7,e,4.6),a(.27,.069,6348287,0,0,.7,e,3.6),r(.18,.19,Yn,1,.35,.19).rotation.z=1.57;else if(i===5)for(let d of[-1,1]){let f=t(d*.42,d*.29,0);f.rotation.z=-.61,a(.55,.125,d<0?Go:Yn,0,.73,0,f),s(.31,1.47,.21,.08,d<0?Go:Yn,0,-.49,0,f,.68);for(let g=0;g<3;g++)s(.31,.19,.21,.03,d<0?Go:Yn,.14,-.61-g*.26,0,f)}else if(i===6){s(2,2.48,1.2,.54,5470565),a(.34,.084,_n,0,1.19,0,e,3.14),s(1.68,1.09,.69,.27,8296833,0,-.54,.51),s(1.43,.06,.1,.03,_n,0,-.28,.85),s(.5,.34,.1,.03,13404242,0,.61,.6);for(let d of[-1,1])s(.32,2.1,.61,.15,_n,d*.57,.01,-.6)}else r(.93,1.94,kr,0,-.25),r(.72,.45,kr,0,.73),r(.88,.58,il,0,1.06),r(.94,1.21,11652863,0,-.25),s(.76,.26,.12,.04,il,0,-.25,.94),s(.26,.76,.12,.04,il,0,-.25,.94);e.rotation.set(.18,[-.65,-.39,-.46,.38,-.5,.35,-.48,-.37][i]||-.4,[-.16,.12,.09,-.17,-.21,.1,.09,-.18][i]||0);let l=new Yt().setFromObject(e,!0),c=l.getSize(new D),h=Math.max(c.x,c.y)||1,u=new qt;return u.add(e),e.position.sub(l.getCenter(new D)),u.scale.setScalar(3.48/h),u}var Yv=new D(0,1,0),Kv=new D(1,0,0);function Th(i,e){if(!Br){Br=new Jc({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),Br.setSize(600,600,!1),Di=new Ss;let l=new Nr(Br),c=new el;Di.environment=l.fromScene(c).texture,Di.environmentIntensity=.85,l.dispose(),c.dispose(),qn=new Ci(-2,2,2,-2,.1,40),qn.position.z=10;let h=new Es(16774637,1.7);h.position.set(-4,6,5),Di.add(h)}for(;Di.children.length>1;){let l=Di.children[1];Xv(l),Di.remove(l)}let t=e||qv(i);Di.add(t),qn.zoom=1,qn.updateProjectionMatrix();let n=()=>Br.render(Di,qn),s=(l,c)=>{let h=new en().setFromAxisAngle(Yv,l),u=new en().setFromAxisAngle(Kv,c);t.quaternion.premultiply(h).premultiply(u).normalize(),n()},r=(l=0,c=0)=>{t.rotation.set(c,l,0),n()},o=l=>(qn.zoom=Math.max(.55,Math.min(2.5,qn.zoom*l)),qn.updateProjectionMatrix(),n(),qn.zoom),a=()=>{t.quaternion.identity(),qn.zoom=1,qn.updateProjectionMatrix(),n()};return n(),{canvas:Br.domElement,draw:r,rotate:s,zoom:o,reset:a}}async function rm(i){let{scene:e}=await new tl().parseAsync(i,""),t=new Yt().setFromObject(e),n=t.getSize(new D),s=Math.max(n.x,n.y,n.z);if(!Number.isFinite(s)||s<=0)throw Error("\u6A21\u578B\u51E0\u4F55\u5C3A\u5BF8\u5F02\u5E38");e.position.sub(t.getCenter(new D)),e.traverse(o=>{o.isMesh&&(o.geometry.computeVertexNormals(),sm(o.material),o.material=new yn({vertexColors:!0,roughness:1,color:12829635,envMapIntensity:.55,metalness:0,side:un}))});let r=new qt;return r.add(e),r.scale.setScalar(3.36/s),Th(0,r)}function Eh(){return typeof window<"u"&&"DeviceOrientationEvent"in window}async function om(){if(!Eh())return"unsupported";if(typeof DeviceOrientationEvent.requestPermission=="function")try{return await DeviceOrientationEvent.requestPermission()}catch{return"denied"}return"granted"}function am(i,e){let t=null,n=null,s=r=>{if(e?.matches||typeof r.beta!="number"||typeof r.gamma!="number")return;t===null&&(t=r.beta,n=r.gamma);let o=Math.max(-25,Math.min(25,r.beta-t)),l=.5+Math.max(-25,Math.min(25,r.gamma-n))/50,c=.5+o/50,h=12;i.style.setProperty("--x",`${(l*100).toFixed(1)}%`),i.style.setProperty("--y",`${(c*100).toFixed(1)}%`),i.style.setProperty("--rx",`${((.5-c)*h).toFixed(2)}deg`),i.style.setProperty("--ry",`${((l-.5)*h).toFixed(2)}deg`),i.style.setProperty("--angle",`${(110+l*35).toFixed(1)}deg`)};return window.addEventListener("deviceorientation",s),()=>{window.removeEventListener("deviceorientation",s);for(let r of["rx","ry","x","y","angle"])i.style.removeProperty("--"+r)}}var cm={prism:{bg1:"#cabffc",bg2:"#b7d8ff",bg3:"#ffffff",ink:"#23233a",line:"rgba(255,255,255,0.62)"},ice:{bg1:"#fafcff",bg2:"#a4d8fc",bg3:"#bbc5ef",ink:"#1d2b44",line:"rgba(255,255,255,0.72)"},rose:{bg1:"#ffedde",bg2:"#f9afc0",bg3:"#ffdec5",ink:"#3b1f2b",line:"rgba(255,255,255,0.65)"},gold:{bg1:"#15151d",bg2:"#39343a",bg3:"#17161b",ink:"#fff0c9",line:"rgba(244,193,116,0.5)"}};function lm(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function Zv(i){return new Promise((e,t)=>{let n=new Image;n.crossOrigin="anonymous",n.onload=()=>e(n),n.onerror=t,n.src=i})}async function Jv(i,{artSource:e,dueThreshold:t=30}={}){let r=document.createElement("canvas");r.width=900,r.height=1320;let o=r.getContext("2d"),a=i.finish||"prism",l={...cm[a]||cm.prism};if(a==="prism"&&ks[i.k]){let[q,ne]=ks[i.k].split(" ");l.bg1=`#${q}`,l.bg2=`#${ne}`}let c=o.createLinearGradient(0,0,900,1320);c.addColorStop(0,a==="gold"?"#0d0c14":"#eceaf8"),c.addColorStop(1,a==="gold"?"#1e1b2c":"#f7f4fb"),o.fillStyle=c,o.fillRect(0,0,900,1320);let h=64,u=900-h*2,d=1320-h*2-48,f=o.createLinearGradient(h,h,h+u,h+d);a==="gold"?(f.addColorStop(0,"#ffd698"),f.addColorStop(.5,"#996324"),f.addColorStop(1,"#fff0ac")):(f.addColorStop(0,"#ffffff"),f.addColorStop(.3,"#b7bfef"),f.addColorStop(.6,"#fbcde6"),f.addColorStop(1,"#9ae6ec")),o.save(),o.shadowColor="rgba(20, 16, 48, 0.22)",o.shadowBlur=42,o.shadowOffsetY=18,lm(o,h,h,u,d,46),o.fillStyle=f,o.fill(),o.restore();let g=12,y=h+g,p=h+g,m=u-g*2,_=d-g*2;o.save(),lm(o,y,p,m,_,38),o.clip();let v=o.createLinearGradient(y,p,y+m,p+_);v.addColorStop(0,l.bg1),v.addColorStop(.62,l.bg2),v.addColorStop(1,l.bg3),o.fillStyle=v,o.fillRect(y,p,m,_);let b=o.createLinearGradient(y,p,y+m,p+_);b.addColorStop(.15,"rgba(255,255,255,0)"),b.addColorStop(.38,"rgba(255,248,187,0.34)"),b.addColorStop(.52,"rgba(162,255,255,0.28)"),b.addColorStop(.68,"rgba(255,186,226,0.24)"),b.addColorStop(.85,"rgba(255,255,255,0)"),o.fillStyle=b,o.fillRect(y,p,m,_);let E=900/2,x=p+470;o.strokeStyle=l.line,o.lineWidth=2;for(let q of[240,265,295])o.beginPath(),o.arc(E,x,q,0,Math.PI*2),o.stroke();o.fillStyle=l.ink,o.globalAlpha=.84,o.font="600 28px monospace",o.fillText(`\u2726 #${String(i.id).padStart(4,"0")}`,y+44,p+66),o.font="700 32px Arial, sans-serif";let A="mythings",I=o.measureText(A).width;o.fillText(A,y+m-44-I,p+66),o.globalAlpha=1;let M={x:y+74,y:p+130,w:m-148,h:660};try{let q=null;if(e instanceof HTMLCanvasElement?q=e:typeof e=="string"&&e&&(q=await Zv(e)),q){let ne=q.naturalWidth||q.width||1,ue=q.naturalHeight||q.height||1,Ee=Math.min(M.w/ne,M.h/ue),ke=ne*Ee,Ge=ue*Ee;o.save(),o.shadowColor="rgba(24, 16, 62, 0.26)",o.shadowBlur=24,o.shadowOffsetY=16,o.drawImage(q,M.x+(M.w-ke)/2,M.y+(M.h-Ge)/2,ke,Ge),o.restore()}}catch{}o.fillStyle="rgba(255,255,255,0.9)",o.font="40px Arial",o.fillText("\u2726",y+62,p+240),o.font="28px Arial",o.fillText("\u2726",y+m-92,p+640),o.fillStyle=l.ink,o.font='700 46px "Microsoft YaHei", system-ui, sans-serif';let w=String(i.name||"").slice(0,18);o.fillText(w,y+44,p+_-196),o.globalAlpha=.82,o.font='500 28px "Microsoft YaHei", system-ui, sans-serif',o.fillText(`\u{1F4CD} ${String(i.loc||"").slice(0,26)}`,y+44,p+_-142);let L=Vs(i,t),O=bt(i,t),P=[`${L.badge} ${L.label}`,O.date?`${O.source==="pao"?"\u5F00\u5C01\u5230\u671F":"\u5230\u671F"} ${O.date} (${Gt(O.date)})`:""].filter(Boolean).join("  \xB7  ");o.font='500 23px "Microsoft YaHei", system-ui, sans-serif',o.fillText(P,y+44,p+_-96),o.globalAlpha=1,o.strokeStyle=l.line,o.lineWidth=2,o.beginPath(),o.moveTo(y+44,p+_-68),o.lineTo(y+m-44,p+_-68),o.stroke();let N=Math.max(0,zs.indexOf(a));o.fillStyle=l.ink,o.globalAlpha=.86,o.font='600 24px "Microsoft YaHei", system-ui, sans-serif',o.fillText(i.cat||"\u5176\u4ED6",y+44,p+_-28);let F=`\u2727  ${Hs[N]}  \u2727`,H=o.measureText(F).width;o.fillText(F,y+m-44-H,p+_-28),o.restore(),o.fillStyle=a==="gold"?"rgba(255,240,201,0.55)":"rgba(60,58,86,0.55)",o.font='500 22px system-ui, "Microsoft YaHei", sans-serif';let J="mythings \xB7 \u6211\u7684\u5B9E\u4F53\u7269\u54C1 3D \u95EA\u5361\u6536\u85CF\u518C",V=o.measureText(J).width;return o.fillText(J,(900-V)/2,1286),new Promise((q,ne)=>{r.toBlob(ue=>ue?q(ue):ne(Error("\u6D77\u62A5\u5BFC\u51FA\u5931\u8D25")),"image/png")})}async function um(i,e){let t=await Jv(i,e),n=`${ea(i.name,`card-${i.id}`)}-poster.png`,s=new File([t],n,{type:"image/png"});if(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches&&typeof navigator<"u"&&navigator.canShare&&navigator.canShare({files:[s]}))try{return await navigator.share({title:i.name,text:`${i.name} \xB7 mythings \u6536\u85CF\u5361`,files:[s]}),"shared"}catch{}let o=document.createElement("a");return o.href=URL.createObjectURL(t),o.download=n,o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),3e4),"downloaded"}var Ni=null;function Ah(i){let[e,t]=(ks[i.k]||ks[0]).split(" ");return`--c:#${e};--d:#${t}`}function zr(i,e=!1){if(i.hasPhoto){if(i.useCut&&i.hasCut){let n=cs("cut",i.id);if(n)return n}if(!e){let n=cs("thumb",i.id);if(n)return n}let t=cs("photo",i.id);if(t)return t}return`${i.k??0}.png`}function sl(i,{preferFull:e=!1,dueThreshold:t=30}={}){let n=i.hasPhoto?i.useCut&&i.hasCut?"photo cut":"photo":"",s=i.status||"normal",r=bt(i,t),o=s!=="used"&&s!=="archived"&&r.date&&Dt(r.date)<=r.threshold,a=Fi(s),l=s!=="normal"?`<span class="statusPill status-${s}">${a.badge} ${s==="lent"&&i.lentTo?`\u501F\u7ED9 ${Z(i.lentTo)}`:a.label}</span>`:"",c=o?r.source==="pao"?`\u5F00\u5C01\xB7${Gt(r.date)}`:Gt(r.date):"";return`<div class="art"><img alt="" class="${n}" src="${zr(i,e)}">${l}${o?`<span class="badge">${c}</span>`:""}</div>`}function Ch(i,e,t=!1){i.onpointermove=n=>{if(e.matches||!t&&n.pointerType==="touch")return;let s=i.getBoundingClientRect(),r=Math.max(0,Math.min(1,(n.clientX-s.left)/s.width)),o=Math.max(0,Math.min(1,(n.clientY-s.top)/s.height)),a=t?9:14;for(let[l,c]of Object.entries({x:r*100+"%",y:o*100+"%",rx:(.5-o)*a+"deg",ry:(r-.5)*a+"deg",angle:110+r*35+"deg"}))i.style.setProperty("--"+l,c)},i.onpointerleave=i.onpointercancel=()=>{for(let n of["rx","ry","x","y","angle"])i.style.removeProperty("--"+n)},i.onpointerup=n=>{n.pointerType==="touch"&&i.onpointerleave()}}function hm(i,e){let{modal:t,state:n,motion:s,openModal:r,toast:o,onEdit:a,onBind:l,onRemove:c,onMarkOpened:h}=e,u=String(i.id).padStart(4,"0"),d=n.notes.filter(q=>q.link===i.id),f=`<div class="serial"><b>\u2726</b> #${u}</div>`,g=Math.max(0,zs.indexOf(i.finish||"prism")),y=Vs(i,n.dueThreshold||30),p=y.exp,m=Fi(i.status||"normal"),_=`${y.badge} ${y.label}`;if(i.status==="lent"){let q=[i.lentTo?`\u501F\u7ED9 ${i.lentTo}`:"\u5DF2\u501F\u51FA"];i.returnBy&&q.push(`\u9884\u8BA1 ${i.returnBy} \u5F52\u8FD8`),_=`${m.badge} ${q.join(" \xB7 ")}`}let v=[["\u72B6\u6001",_],["\u5B58\u653E\u4F4D\u7F6E",i.loc],["\u5206\u7C7B",i.cat],["\u8D2D\u4E70\u65E5\u671F",i.buy||"\u672A\u586B\u5199"],["\u5305\u88C5\u5230\u671F",i.end?`${i.end} \xB7 ${Gt(i.end)}`:"\u672A\u8BBE\u7F6E"]];if(i.opened||i.paoMonths>0){let q=i.opened?`\u5DF2\u5F00\u5C01\uFF08${i.openedAt||"\u672A\u586B\u65E5\u671F"}${i.paoMonths?` \xB7 ${i.paoMonths}\u4E2A\u6708 \u2192 ${p.paoEnd}`:""}\uFF09`:`\u672A\u5F00\u5C01${i.paoMonths?`\uFF08\u5F00\u5C01\u540E\u53EF\u7528 ${i.paoMonths} \u4E2A\u6708\uFF09`:""}`;v.push(["\u5F00\u5C01\u7BA1\u7406",q])}p.date&&v.push(["\u751F\u6548\u5230\u671F",`${p.date}\uFF08${p.source==="pao"?"\u6309\u5F00\u5C01\u671F\u8F83\u65E9":"\u6309\u5305\u88C5\u671F"} \xB7 \u63D0\u9192\u65E5 ${p.remindDate}\uFF09`]),i.qty&&Number(i.qty)>1&&v.push(["\u6570\u91CF",`${i.qty}`]),i.price!==""&&i.price!=null&&v.push(["\u8D2D\u5165\u4EF7\u683C",`\xA5${i.price}`]),(i.owner||i.shared===!1)&&v.push(["\u5F52\u5C5E\u4E0E\u5171\u4EAB",`${i.owner||"\u6211"} \xB7 ${i.shared===!1?"\u{1F512} \u4EC5\u4E2A\u4EBA\u79C1\u5BC6":"\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5BB6\u5EAD\u5171\u4EAB"}`]),i.memo&&v.push(["\u5907\u6CE8",i.memo]);let b=Array.isArray(i.locHistory)?[...i.locHistory].reverse():[];r("\u6536\u85CF\u5361",`
    <div class="tilt ${i.finish||"prism"}" style="${Ah(i)}">
      <div class="turn">
        <section class="side front" aria-label="\u5361\u7247\u6B63\u9762">
          <div class="face">
            <div class="row between">${f}<span class="stamp">mythings</span></div>
            ${sl(i,{preferFull:!0,dueThreshold:n.dueThreshold})}
            <div class="caption"><h2>${Z(i.name)}</h2><span class="loc">${Ot(6)}${Z(i.loc)}</span></div>
            <div class="row between edition"><span>${Z(i.cat)}</span><span>\u2727\u3000${Hs[g]}\u3000\u2727</span></div>
          </div>
        </section>
        <section class="side back" aria-label="\u5361\u7247\u80CC\u9762" inert>
          <div class="face">
            <div class="row between">${f}<span class="stamp">mythings</span></div>
            <div class="records">
              <h2>${Z(i.name)}</h2>
              ${v.map(([q,ne])=>`<div class="field"><span>${q}</span><b>${Z(ne)}</b></div>`).join("")}
              ${i.hasExtra?'<div class="extraWrap"><img id="extraPreview" alt="\u9644\u4EF6\u7167\u7247"></div>':""}
              ${b.length?`<details class="locHistoryBox">
                      <summary>\u4F4D\u7F6E\u53D8\u66F4\u5386\u53F2 \xB7 ${b.length}</summary>
                      <ul class="historyList">
                        ${b.map(q=>`<li><span>${Z(q.from)} \u2192 <b>${Z(q.to)}</b></span><small>${Z((q.at||"").slice(0,16).replace("T"," "))}</small></li>`).join("")}
                      </ul>
                    </details>`:""}
              <h4>\u5173\u8054\u5907\u5FD8 \xB7 ${d.length}</h4>
              ${d.map(q=>`<button class="task" data-note="${q.id}">${q.done?"\u2713":"\u25CB"} ${Z(q.text)}</button>`).join("")}
            </div>
            <div class="row between actions">
              <button id="edit">\u7F16\u8F91\u7269\u54C1</button>
              ${!i.opened&&h?'<button id="markOpened">\u6807\u8BB0\u5F00\u5C01</button>':""}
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
      <button type="button" id="sharePoster" class="viewerPill" title="\u751F\u6210\u5E76\u5206\u4EAB\u9AD8\u6E05\u6536\u85CF\u5361\u6D77\u62A5">\u5206\u4EAB\u6D77\u62A5</button>
      ${Eh()?'<button type="button" id="gyroToggle" class="viewerPill" aria-pressed="false" title="\u7528\u624B\u673A\u503E\u659C\u611F\u5E94\u9A71\u52A8\u956D\u5C04\u53CD\u5149">\u{1F9ED} \u9640\u87BA\u4EEA</button>':""}
      <div id="viewTools" hidden>
        <button type="button" id="zoomOut" aria-label="\u7F29\u5C0F" title="\u7F29\u5C0F">\uFF0D</button>
        <button type="button" id="zoomIn" aria-label="\u653E\u5927" title="\u653E\u5927">\uFF0B</button>
        <button type="button" id="resetView" title="\u91CD\u7F6E\u89C6\u89D2">\u91CD\u7F6E</button>
      </div>
      ${i.hasPhoto?'<div id="modelBar"><button id="build3d" disabled>\u751F\u6210 3D</button><button id="cancel3d" hidden>\u53D6\u6D88</button><button id="download3d" hidden>\u4E0B\u8F7D GLB</button></div>':""}
    </div>`),t.classList.add("viewer");let E=t.querySelector(".tilt"),x=t.querySelector(".front"),A=t.querySelector(".back"),I=t.querySelector(".hint"),M=t.querySelector("#viewTools");Ch(E,s,!0);let w=null,L=t.onclose;t.onclose=()=>{w?.(),w=null,L?.()};let O=t.querySelector("#gyroToggle");O&&(O.onclick=async()=>{if(w){w(),w=null,O.setAttribute("aria-pressed","false"),O.textContent="\u{1F9ED} \u9640\u87BA\u4EEA";return}if(await om()!=="granted"){o("\u672A\u83B7\u5F97\u8BBE\u5907\u9640\u87BA\u4EEA\u6743\u9650");return}w=am(E,s),O.setAttribute("aria-pressed","true"),O.textContent="\u{1F9ED} \u611F\u5E94\u4E2D",o("\u503E\u659C\u624B\u673A\u5373\u53EF\u4F53\u9A8C\u956D\u5C04\u5149\u6548")});let P=t.querySelector("#sharePoster");P.onclick=async()=>{P.disabled=!0,P.textContent="\u751F\u6210\u4E2D\u2026";try{let ne=t.querySelector(".front .art canvas")||zr(i,!0),ue=await um(i,{artSource:ne,dueThreshold:n.dueThreshold||30});o(ue==="shared"?"\u6D77\u62A5\u5DF2\u8C03\u7528\u7CFB\u7EDF\u5206\u4EAB":"\u9AD8\u6E05\u6536\u85CF\u5361\u6D77\u62A5\u5DF2\u4E0B\u8F7D")}catch(q){o("\u6D77\u62A5\u751F\u6210\u5931\u8D25\uFF1A"+(q?.message||""))}finally{P.disabled=!1,P.textContent="\u5206\u4EAB\u6D77\u62A5"}},i.hasExtra&&Hi("extra",i.id).then(q=>{let ne=t.querySelector("#extraPreview");ne&&q&&(ne.src=q)}),t.querySelector("#edit").onclick=()=>a(i);let N=t.querySelector("#markOpened");N&&(N.onclick=()=>h(i)),t.querySelector("#bind").onclick=()=>l(i),t.querySelector("#remove").onclick=()=>c(i);let F=!1;function H(){ua("light");let q=E.classList.toggle("reversed");x.inert=q,A.inert=!q,t.querySelector("#flip span").textContent=q?"\u7FFB\u56DE\u6B63\u9762":"\u7FFB\u9762\u67E5\u770B\u8BE6\u60C5",I.style.visibility=q?"hidden":"visible"}t.querySelector("#flip").onclick=H,x.addEventListener("pointerdown",()=>F=!1,!0),x.onclick=()=>{F||H()};function J(q){let{canvas:ne,rotate:ue,zoom:Ee,reset:ke}=q,Ge=t.querySelector(".art img");Ge&&Ge.replaceWith(ne),ne.tabIndex=0,ne.setAttribute("aria-label",`${i.name} 3D \u89C6\u56FE\uFF0C\u53EF\u62D6\u52A8\u6216\u4F7F\u7528\u65B9\u5411\u952E\u65CB\u8F6C`);let Pe=new Map,X=null,j=0;ne.onpointerdown=Q=>{if(ne.setPointerCapture(Q.pointerId),Pe.set(Q.pointerId,{x:Q.clientX,y:Q.clientY}),Pe.size===1)X={x:Q.clientX,y:Q.clientY,startX:Q.clientX,startY:Q.clientY};else if(Pe.size===2){F=!0;let[he,G]=[...Pe.values()];j=Math.hypot(G.x-he.x,G.y-he.y)}},ne.onpointermove=Q=>{if(!Pe.has(Q.pointerId))return;if(Pe.set(Q.pointerId,{x:Q.clientX,y:Q.clientY}),Pe.size===2){let[G,ie]=[...Pe.values()],R=Math.hypot(ie.x-G.x,ie.y-G.y);j>0&&R>0&&Ee(R/j),j=R;return}if(!X)return;if(Math.hypot(Q.clientX-X.startX,Q.clientY-X.startY)>5&&(F=!0),F){let G=Q.clientX-X.x,ie=Q.clientY-X.y;ue(G*.015,ie*.015),X.x=Q.clientX,X.y=Q.clientY}};let ge=Q=>{Pe.delete(Q.pointerId),Pe.size<2&&(j=0),Pe.size===0&&(X=null)};ne.onpointerup=ge,ne.onpointercancel=ge,ne.onwheel=Q=>{Q.preventDefault(),Ee(Q.deltaY<0?1.12:.89)},ne.onkeydown=Q=>{Q.key==="ArrowLeft"?(Q.preventDefault(),ue(-.18,0)):Q.key==="ArrowRight"?(Q.preventDefault(),ue(.18,0)):Q.key==="ArrowUp"?(Q.preventDefault(),ue(0,-.18)):Q.key==="ArrowDown"?(Q.preventDefault(),ue(0,.18)):Q.key==="+"||Q.key==="="?(Q.preventDefault(),Ee(1.15)):Q.key==="-"?(Q.preventDefault(),Ee(.87)):Q.key==="0"&&(Q.preventDefault(),ke())},M.hidden=!1,t.querySelector("#zoomIn").onclick=()=>Ee(1.18),t.querySelector("#zoomOut").onclick=()=>Ee(.84),t.querySelector("#resetView").onclick=()=>ke()}function V(){let q=t.querySelector("#modelBar"),ne=t.querySelector("#build3d"),ue=t.querySelector("#cancel3d"),Ee=t.querySelector("#download3d"),ke=null,Ge=!1,Pe=()=>t.open&&q.isConnected;function X(Q){I.textContent=Q,ne.disabled=!1,ne.textContent=ke?Ge?"\u67E5\u770B\u7167\u7247":"\u67E5\u770B 3D":"\u751F\u6210 3D",ue.hidden=!0,Ee.hidden=!ke}async function j(){if(Pe())try{let Q=await rm(ke);if(!Pe())return;J(Q),Ge=!0,X("\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u80CC\u9762\u7531 AI \u63A8\u6D4B")}catch{X("\u5F53\u524D\u8BBE\u5907\u65E0\u6CD5\u9884\u89C8\uFF0C\u53EF\u4E0B\u8F7D\u6A21\u578B")}}async function ge(Q){ne.disabled=!0,ne.textContent="\u751F\u6210\u4E2D\u2026",ue.hidden=!1,I.textContent=Q.stageText||"\u6B63\u5728\u672C\u673A\u5EFA\u6A21\uFF0C\u53EF\u5173\u95ED\u5361\u7247\uFF0C\u4FDD\u6301\u9875\u9762\u6253\u5F00",Q.onStage=he=>{Pe()&&(I.textContent=he)};try{ke=await Q.job,await j(),Pe()||o("3D \u6A21\u578B\u5DF2\u4FDD\u5B58\uFF0C\u91CD\u65B0\u6253\u5F00\u5361\u7247\u5373\u53EF\u67E5\u770B")}catch(he){let G=he instanceof TypeError||he.message==="\u542F\u52A8\u670D\u52A1"?"\u8BF7\u53CC\u51FB\u9879\u76EE\u4E2D\u7684\u300C\u542F\u52A8mythings.cmd\u300D\u540E\u91CD\u8BD5":he.message;Pe()?X(G):o(G)}}ue.onclick=async()=>{!Ni||Ni.id!==i.id||(ue.disabled=!0,I.textContent="\u6B63\u5728\u53D6\u6D88\u5EFA\u6A21\u2026",Ni.controller?.abort(),await Ed().catch(()=>{}),ue.disabled=!1)},ne.onclick=()=>{if(Ge){t.querySelector(".art").outerHTML=sl(i,{preferFull:!0,dueThreshold:n.dueThreshold}),M.hidden=!0,Ge=!1,X("\u7167\u7247\u5361 \xB7 \u70B9\u51FB\u7167\u7247\u7FFB\u9762");return}if(ke)return j();if(Ni){X("\u8BF7\u7B49\u5F85\u4E0A\u4E00\u4EF6\u7269\u54C1\u751F\u6210\u5B8C\u6210");return}let Q=new AbortController,he={id:i.id,controller:Q,stageText:"",onStage:null};he.job=Cd(i,{signal:Q.signal,onProgress:(G,ie)=>{let R=Td(G,ie);he.stageText=R,he.onStage?.(R)}}).finally(()=>{Ni===he&&(Ni=null)}),Ni=he,ge(he)},Ee.onclick=()=>{let Q=document.createElement("a");Q.href=URL.createObjectURL(new Blob([ke],{type:"model/gltf-binary"})),Q.download=ea(i.name,`item-${i.id}`)+".glb",Q.click(),setTimeout(()=>URL.revokeObjectURL(Q.href),3e4)},Ni?.id===i.id?ge(Ni):_d(i.id).then(Q=>{Pe()&&(Q?(ke=Q,j()):X(i.hasCut?"\u4F7F\u7528\u62A0\u56FE\u5728\u672C\u673A\u5EFA\u6A21 \xB7 \u80CC\u9762\u7531 AI \u63A8\u6D4B":"\u5EFA\u8BAE\u4F7F\u7528\u80CC\u666F\u5E72\u51C0\u7684\u5355\u4EF6\u7269\u54C1\u7167\u7247"))}).catch(()=>X("\u65E0\u6CD5\u8BFB\u53D6\u6A21\u578B\u7F13\u5B58"))}if(i.hasPhoto)V();else try{J(Th(i.k))}catch{I.textContent="\u9759\u6001\u9884\u89C8 \xB7 \u8F7B\u70B9\u7FFB\u9762"}}var ye=i=>document.querySelector(i),Mt=ye("dialog"),fm=ye("main"),$o=ye("#toast"),Lh=matchMedia("(prefers-reduced-motion: reduce)"),jv=matchMedia("(pointer: coarse)"),pm=matchMedia("(prefers-color-scheme: dark)"),Qv=[{id:"home",label:"\u9996\u9875",iconIndex:9},{id:"0",label:"\u6536\u85CF\u518C",iconIndex:0},{id:"spaces",label:"\u7A7A\u95F4",iconIndex:10},{id:"1",label:"\u5230\u671F\u63D0\u9192",iconIndex:1},{id:"2",label:"\u5907\u5FD8\u5F55",iconIndex:2}],xe=null,st="home",Nn="\u5168\u90E8",Sn="\u5168\u90E8\u72B6\u6001",Ui="\u5168\u90E8\u8303\u56F4",vn="\u5168\u90E8\u4F4D\u7F6E",ns=!1,fi="recent",ts="grid",di=0,Vt="",Wo="",rl=!1,bn=!1,mm=!1,xt=new Set,Rh=null,ol=null,Xo=null;function Un(i,e=null){if(clearTimeout(Rh),ol=e,$o.replaceChildren(),!i)return;let t=document.createElement("span");if(t.textContent=i,$o.append(t),e){let n=document.createElement("button");n.type="button",n.className="undoBtn",n.textContent="\u64A4\u9500",n.onclick=async()=>{let s=ol;ol=null,clearTimeout(Rh),$o.replaceChildren(),s&&await s()},$o.append(n)}Rh=setTimeout(()=>{ol=null,$o.replaceChildren()},e?6500:2800)}function Fs(i){return xe.items.find(e=>e.id===Number(i))}function Dh(){let i=xe.items.map(t=>t.loc.trim()).filter(Boolean),e=(xe.spaces||[]).map(t=>En(xe.spaces,t.id)).filter(Boolean);return[...new Set([...i,...e])].sort((t,n)=>t.localeCompare(n,"zh-CN"))}function is(i,e){Mt.onclose=null,Mt.classList.remove("viewer"),Mt.innerHTML=`<div class="row between"><h2>${Z(i)}</h2><button aria-label="\u5173\u95ED" id="close">${Ot(7)}</button></div>${e}`,ye("#close").onclick=()=>Mt.close(),Mt.showModal(),Mt.scrollTop=0}Mt.addEventListener("click",i=>{i.target===Mt&&Mt.close()});async function At(i,e="",t={}){let{added:n=!1,mediaChanges:s=null,spaceMediaChange:r=null,keepModal:o=!1,undoAction:a=null}=t;try{return xe=await gd(i,{mediaChanges:s,spaceMediaChange:r}),!o&&Mt.open&&Mt.close(),pi(),n&&eb(),e&&Un(e,a),Kr(xe),xe}catch(l){return Un("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u7A7A\u95F4\uFF1A"+(l?.message||"")),null}}function eb(){let i=ye(".card");i&&(i.getBoundingClientRect().top<0&&window.scrollTo(0,0),!Lh.matches&&(i.classList.add("arrive"),i.addEventListener("animationend",e=>{e.animationName==="arrive"&&i.classList.remove("arrive")})))}function Nh(i,e){if(!e)return!0;let t=xe.notes.filter(n=>n.link===i.id).map(n=>n.text).join(" ");return[i.name,i.loc,i.cat,i.memo||"",i.lentTo||"",t].join(" ").toLowerCase().includes(e)}function gm(i){let e=Nn==="\u5168\u90E8"||i.cat===Nn||Nn==="\u7279\u522B\u6536\u85CF"&&i.fav,t=vn==="\u5168\u90E8\u4F4D\u7F6E"||i.loc===vn;if(!e||!t)return!1;if(Sn!=="\u5168\u90E8\u72B6\u6001"){let n=Vs(i,xe.dueThreshold||30);if(Sn==="expiring"||Sn==="expired"){if(n.key!==Sn)return!1}else if((i.status||"normal")!==Sn)return!1}return Ui==="shared"&&i.shared===!1||Ui==="private"&&i.shared!==!1||Ui.startsWith("owner:")&&(i.owner||"\u6211")!==Ui.slice(6)?!1:Nh(i,Vt.trim().toLowerCase())}function tb(i){let e=[...i];return fi==="due"?e.sort((t,n)=>Dt(bt(t,xe.dueThreshold).date)-Dt(bt(n,xe.dueThreshold).date)):fi==="name"?e.sort((t,n)=>t.name.localeCompare(n.name,"zh-CN")):fi==="loc"?e.sort((t,n)=>t.loc.localeCompare(n.loc,"zh-CN")||t.name.localeCompare(n.name,"zh-CN")):fi==="cat"&&e.sort((t,n)=>t.cat.localeCompare(n.cat,"zh-CN")||t.name.localeCompare(n.name,"zh-CN")),e}function ym(){let i=xe?.theme||"auto",e=i==="auto"?pm.matches?"dark":"light":i;document.documentElement.dataset.theme=e;let t=ye("#themeBtn");t&&(t.textContent=e==="dark"?"\u2600\uFE0F":"\u{1F319}",t.title=e==="dark"?"\u5207\u6362\u6D45\u8272\u6A21\u5F0F":"\u5207\u6362\u6DF1\u8272\u6A21\u5F0F")}pm.addEventListener("change",()=>ym());function Hr(i){let e=xt.has(i.id),t=bn&&st===0;return`<article class="card ${i.finish||"prism"} ${t&&e?"picked":""}" style="${Ah(i)}">
    <div class="face">
      <button class="open" data-show="${i.id}">
        <div class="serial"><b>\u2726</b> #${String(i.id).padStart(4,"0")}</div>
        ${sl(i,{preferFull:!1,dueThreshold:xe.dueThreshold})}
        <div class="name">${Z(i.name)}</div>
        <span class="loc">${Ot(6)}${Z(i.loc)}</span>
      </button>
      ${t?`<button class="pickBox ${e?"checked":""}" aria-label="\u9009\u62E9\u7269\u54C1" aria-pressed="${e}" data-pick="${i.id}">${e?"\u2713":""}</button>`:`<button class="fav ${i.fav?"liked":""}" aria-label="\u7279\u522B\u6536\u85CF" aria-pressed="${!!i.fav}" data-fav="${i.id}">${Ot(5)}</button>`}
    </div>
  </article>`}function Uh(){document.querySelectorAll(".card").forEach(i=>Ch(i,Lh))}function nb(){if(mm)return"";let i=location.protocol==="file:",e=xe.items.some(t=>!t.demo);return i&&e?`<div class="migrationBanner">
      <span>\u5F53\u524D\u4EE5\u672C\u5730\u6587\u4EF6 (file://) \u6253\u5F00\u3002\u82E5\u6539\u7528\u300C\u542F\u52A8mythings.cmd\u300D(127.0.0.1)\uFF0C\u9700\u5148\u5BFC\u51FA\u8FC1\u79FB\u5305\u518D\u5BFC\u5165\u3002</span>
      <div class="row" style="margin:0">
        <button type="button" class="soft slim" id="quickExportMigrate">\u4E00\u952E\u5BFC\u51FA\u8FC1\u79FB\u5305</button>
        <button type="button" class="soft slim" id="dismissBanner">\u77E5\u9053\u4E86</button>
      </div>
    </div>`:!i&&!e&&xe.notes.length===0?`<div class="migrationBanner">
      <span>\u6B22\u8FCE\u4F7F\u7528\u672C\u5730\u670D\u52A1\u5165\u53E3\uFF01\u5982\u679C\u4F60\u4E4B\u524D\u76F4\u63A5\u6253\u5F00\u8FC7 index.html \u5E76\u5F55\u5165\u8FC7\u7269\u54C1\uFF0C\u53EF\u4ECE\u65E7\u9875\u9762\u5BFC\u51FA\u540E\u5728\u6B64\u5BFC\u5165\u3002</span>
      <div class="row" style="margin:0">
        <button type="button" class="soft slim" id="openSettingsFromBanner">\u524D\u5F80\u5BFC\u5165\u8FC1\u79FB\u5305</button>
        <button type="button" class="soft slim" id="dismissBanner">\u77E5\u9053\u4E86</button>
      </div>
    </div>`:""}function xm(i,e){i&&(i.onclick=()=>{if(Xo){Xo(),Xo=null,i.classList.remove("listening");return}if(!ud()){Un("\u5F53\u524D\u6D4F\u89C8\u5668\u6682\u4E0D\u652F\u6301\u8BED\u97F3\u641C\u7D22\uFF0C\u5EFA\u8BAE\u4F7F\u7528 Edge / Chrome");return}i.classList.add("listening"),Un("\u6B63\u5728\u8046\u542C\uFF0C\u8BF7\u8BF4\u51FA\u4F60\u60F3\u627E\u7684\u7269\u54C1\u6216\u95EE\u9898\u2026"),Xo=hd({onInterim:t=>e(t,!1),onResult:t=>e(t,!0),onError:t=>Un(t),onEnd:()=>{Xo=null,i.classList.remove("listening")}})})}function qo(i){let e=xe.notes.filter(d=>!d.done).sort((d,f)=>(d.when||"z").localeCompare(f.when||"z")),t=xe.items.filter(d=>d.status==="lent"||d.status==="lost"),n=i.length+e.length+t.length,s=Vt.trim(),r=s.toLowerCase(),o=s?(()=>{let f=cd(s)?ld(s,xe):null,g=f?f.items:xe.items.filter(p=>Nh(p,r)),y=f?f.notes:[];return`<div class="homeBlock">
          ${f?`<div class="nlAnswerCard">
                  <div class="nlHead"><span>\u2728 \u667A\u80FD\u67E5\u7269\u56DE\u7B54</span><button type="button" class="soft slim" id="clearHomeQuery">\u6E05\u9664</button></div>
                  <p class="nlText">${Z(f.answer)}</p>
                </div>`:`<div class="row between">
                  <h3>\u{1F50D} \u641C\u7D22\u7ED3\u679C\uFF08${g.length}\uFF09</h3>
                  <button type="button" class="soft slim" id="goGallerySearch">\u5728\u6536\u85CF\u518C\u4E2D\u7B5B\u9009 \u2192</button>
                </div>`}
          ${g.length?`<div class="grid">${g.map(Hr).join("")}</div>`:y.length||f?"":'<p class="hint">\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u7269\u54C1\uFF0C\u8BD5\u8BD5\u6362\u4E2A\u5173\u952E\u8BCD\u3002</p>'}
          ${y.length?`<div style="margin-top:12px">${y.map(p=>`<div class="entry compact">
                      <button data-note="${p.id}">
                        <span class="${p.done?"done":""}">\u25CB ${Z(p.text)}<small>${p.when?Z(p.when.replace("T"," ")):"\u65E0\u8BA1\u5212\u65F6\u95F4"}</small></span>
                      </button>
                      <button class="soft slim" data-toggle="${p.id}">${p.done?"\u64A4\u9500":"\u5B8C\u6210"}</button>
                    </div>`).join("")}</div>`:""}
        </div>`})():"",a=xe.items.slice(0,4),l=(xe.spaces||[]).filter(d=>!d.parentId).slice(0,6);ye("section").innerHTML=`
    <div class="homeHero">
      <div class="homeHeroTop">
        <div>
          <h2>${td()} \u{1F44B}</h2>
          <p class="heroSub">${n?`\u4ECA\u5929\u6709 <b>${n}</b> \u4EF6\u4E8B\u60C5\u9700\u8981\u5173\u6CE8`:"\u4E00\u5207\u4E95\u4E95\u6709\u6761\uFF0C\u4ECA\u5929\u6CA1\u6709\u7D27\u6025\u63D0\u9192"}</p>
        </div>
        <div class="search homeSearch">
          ${Ot(4)}
          <input type="search" id="homeSearchInput" placeholder="\u641C\u7269\u54C1\uFF0C\u6216\u76F4\u63A5\u95EE\uFF1A\u8033\u673A\u5728\u54EA\uFF1F\u54EA\u4E9B\u5316\u5986\u54C1\u4E0B\u4E2A\u6708\u8FC7\u671F\uFF1F" value="${Z(Vt)}">
          <button type="button" class="voiceBtn" id="homeVoiceBtn" aria-label="\u8BED\u97F3\u641C\u7D22" title="\u8BED\u97F3\u641C\u7D22">\u{1F399}\uFE0F</button>
        </div>
      </div>
      ${s?"":`<div class="nlPrompts">
              ${ad.map(d=>`<button type="button" class="promptChip" data-nl-prompt="${Z(d)}">${Z(d)}</button>`).join("")}
            </div>`}
    </div>

    ${o}

    <div class="statGrid">
      <button type="button" class="statCard" data-page="0">
        <span class="statNum">${xe.items.length}</span>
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
            ${a.length?`<div class="grid">${a.map(Hr).join("")}</div>`:'<p class="hint">\u8FD8\u6CA1\u6709\u6536\u85CF\u7269\u54C1\uFF0C\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u6DFB\u52A0\u7269\u54C1\u300D\u5236\u4F5C\u7B2C\u4E00\u5F20\u95EA\u5361\u5427\u3002</p>'}
          </div>`}

    <div class="homeColumns">
      <div class="homeBlock">
        <div class="row between">
          <h3>\u23F3 \u5373\u5C06\u8FC7\u671F</h3>
          <button type="button" class="soft slim" data-page="1">\u5168\u90E8 (${i.length})</button>
        </div>
        ${i.length?i.slice(0,4).map(({item:d,exp:f})=>`<div class="entry compact">
                    <button data-show="${d.id}">
                      <img src="${zr(d)}">
                      <span>${Z(d.name)}<small>${Z(d.loc)} \xB7 ${f.source==="pao"?"\u5F00\u5C01\u5230\u671F ":""}${f.date}</small></span>
                    </button>
                    <span class="danger">${Gt(f.date)}</span>
                  </div>`).join(""):'<p class="hint">\u6682\u65E0\u4E34\u671F\u6216\u8FC7\u671F\u7269\u54C1</p>'}
      </div>

      <div class="homeBlock">
        <div class="row between">
          <h3>\u{1F4DD} \u5F85\u529E\u5907\u5FD8</h3>
          <button type="button" class="soft slim" data-page="2">\u5168\u90E8 (${e.length})</button>
        </div>
        ${e.length?e.slice(0,4).map(d=>{let f=Wr(d.repeat);return`<div class="entry compact">
                    <button data-note="${d.id}">
                      <span>\u25CB ${Z(d.text)}${f.key!=="none"?`<em class="repeatBadge">\u{1F501} ${f.label}</em>`:""}<small>${d.when?Z(d.when.replace("T"," ")):"\u65E0\u8BA1\u5212\u65F6\u95F4"}</small></span>
                    </button>
                    <button class="soft slim" data-toggle="${d.id}">\u5B8C\u6210</button>
                  </div>`}).join(""):'<p class="hint">\u6CA1\u6709\u5F85\u529E\u5907\u5FD8\uFF0C\u751F\u6D3B\u8F7B\u677E\u81EA\u5728</p>'}
      </div>
    </div>

    ${t.length?`<div class="homeBlock">
            <h3>\u{1F4CC} \u72B6\u6001\u5173\u6CE8\uFF08\u501F\u51FA / \u627E\u4E0D\u5230\uFF09</h3>
            <div class="subSpaceChips">
              ${t.map(d=>`<button type="button" class="spaceChip" data-show="${d.id}">
                    <span>${d.status==="lent"?"\u{1F7E1}":"\u2753"}</span>
                    <b>${Z(d.name)}</b>
                    <small>${d.status==="lent"?d.lentTo?`\u501F\u7ED9 ${Z(d.lentTo)}`:"\u5DF2\u501F\u51FA":"\u627E\u4E0D\u5230"}</small>
                  </button>`).join("")}
            </div>
          </div>`:""}

    <div class="homeBlock">
      <div class="row between">
        <h3>\u{1F3E0} \u6211\u7684\u7A7A\u95F4</h3>
        <button type="button" class="soft slim" data-page="spaces">\u8FDB\u5165\u7A7A\u95F4\u7BA1\u7406 \u2192</button>
      </div>
      <div class="subSpaceChips">
        ${l.map(d=>`<button type="button" class="spaceChip" data-jump-space="${Z(d.id)}">
              <span>${Z(d.icon)}</span>
              <b>${Z(d.name)}</b>
            </button>`).join("")}
      </div>
    </div>`,Uh();let c=ye("#homeSearchInput");c.oninput=d=>{Vt=d.target.value,qo(i);let f=ye("#homeSearchInput");f&&(f.focus(),f.setSelectionRange(Vt.length,Vt.length))},xm(ye("#homeVoiceBtn"),d=>{Vt=d,qo(i)});let h=ye("#clearHomeQuery");h&&(h.onclick=()=>{Vt="",qo(i)}),document.querySelectorAll("[data-nl-prompt]").forEach(d=>{d.onclick=()=>{Vt=d.dataset.nlPrompt,qo(i)}});let u=ye("#goGallerySearch");u&&(u.onclick=()=>{st=0,pi()}),document.querySelectorAll("[data-jump-space]").forEach(d=>{d.onclick=()=>{Wd(d.dataset.jumpSpace),st="spaces",pi()}})}function Ht(){let i=xe.categories||Tn;Nn!=="\u5168\u90E8"&&Nn!=="\u7279\u522B\u6536\u85CF"&&!i.includes(Nn)&&(Nn="\u5168\u90E8");let e=Dh();vn!=="\u5168\u90E8\u4F4D\u7F6E"&&!e.includes(vn)&&(vn="\u5168\u90E8\u4F4D\u7F6E");let t=tb(xe.items.filter(gm)),n=ns?`<div class="locMenu" role="menu">
        <button type="button" class="${vn==="\u5168\u90E8\u4F4D\u7F6E"?"on":""}" data-loc="\u5168\u90E8\u4F4D\u7F6E">\u5168\u90E8\u4F4D\u7F6E</button>
        ${e.map(u=>`<button type="button" class="${vn===u?"on":""}" data-loc="${Z(u)}">${Z(u)}</button>`).join("")}
      </div>`:"",s=`
    <div class="filters">
      ${["\u5168\u90E8",...i,"\u7279\u522B\u6536\u85CF"].map(u=>`<button class="${Nn===u?"on":""}" data-filter="${Z(u)}">${u==="\u7279\u522B\u6536\u85CF"?Ot(5):""}${Z(u)}</button>`).join("")}
    </div>
    <div class="subbar">
      <div class="locWrap">
        <button type="button" class="soft slim ${vn!=="\u5168\u90E8\u4F4D\u7F6E"?"on":""}" id="locFilterBtn" aria-expanded="${ns}">${Ot(6)}<span>${Z(vn)}</span></button>
        ${n}
      </div>
      <select id="statusSelect" aria-label="\u6309\u72B6\u6001\u7B5B\u9009">
        <option value="\u5168\u90E8\u72B6\u6001" ${Sn==="\u5168\u90E8\u72B6\u6001"?"selected":""}>\u5168\u90E8\u72B6\u6001</option>
        ${os.map(u=>`<option value="${u.key}" ${Sn===u.key?"selected":""}>${u.badge} ${u.label}</option>`).join("")}
        <option value="expiring" ${Sn==="expiring"?"selected":""}>\u{1F7E0} \u5373\u5C06\u8FC7\u671F</option>
        <option value="expired" ${Sn==="expired"?"selected":""}>\u{1F534} \u5DF2\u8FC7\u671F</option>
      </select>
      <select id="scopeSelect" aria-label="\u6309\u6210\u5458\u6216\u5171\u4EAB\u8303\u56F4\u7B5B\u9009">
        <option value="\u5168\u90E8\u8303\u56F4" ${Ui==="\u5168\u90E8\u8303\u56F4"?"selected":""}>\u5168\u90E8\u6210\u5458</option>
        <option value="shared" ${Ui==="shared"?"selected":""}>\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u4EC5\u5BB6\u5EAD\u5171\u4EAB</option>
        <option value="private" ${Ui==="private"?"selected":""}>\u{1F512} \u4EC5\u4E2A\u4EBA\u79C1\u5BC6</option>
        ${(xe.family?.members||["\u6211","\u5BB6\u4EBA"]).map(u=>`<option value="owner:${Z(u)}" ${Ui===`owner:${u}`?"selected":""}>\u6210\u5458\uFF1A${Z(u)}</option>`).join("")}
      </select>
      <select id="sortSelect" aria-label="\u6392\u5E8F\u65B9\u5F0F">
        <option value="recent" ${fi==="recent"?"selected":""}>\u9ED8\u8BA4\u6392\u5E8F</option>
        <option value="due" ${fi==="due"?"selected":""}>\u5230\u671F\u65F6\u95F4\u4F18\u5148</option>
        <option value="name" ${fi==="name"?"selected":""}>\u6309\u540D\u79F0\u6392\u5E8F</option>
        <option value="loc" ${fi==="loc"?"selected":""}>\u6309\u4F4D\u7F6E\u5206\u7EC4</option>
        <option value="cat" ${fi==="cat"?"selected":""}>\u6309\u5206\u7C7B\u6392\u5E8F</option>
      </select>
      <div class="viewSwitch" role="group" aria-label="\u5207\u6362\u6D4F\u89C8\u6A21\u5F0F">
        <button type="button" class="${ts==="grid"?"on":""}" data-view="grid">\u7F51\u683C</button>
        <button type="button" class="${ts==="deck"?"on":""}" data-view="deck">\u5361\u5806</button>
        <button type="button" class="${ts==="timeline"?"on":""}" data-view="timeline">\u65F6\u95F4\u8F74</button>
      </div>
      <button type="button" class="soft slim ${bn?"on":""}" id="toggleBatch">${bn?"\u5B8C\u6210\u6279\u91CF":"\u6279\u91CF\u7BA1\u7406"}</button>
    </div>
    ${bn?`<div class="batchBar">
            <span>\u5DF2\u9009 ${xt.size} \u9879</span>
            <button type="button" class="soft slim" id="batchAll">${xt.size===t.length&&t.length?"\u53D6\u6D88\u5168\u9009":"\u5168\u9009\u5F53\u524D"}</button>
            <button type="button" class="soft slim" id="batchMove" ${xt.size?"":"disabled"}>\u6279\u91CF\u6539\u4F4D\u7F6E</button>
            <button type="button" class="soft slim" id="batchCat" ${xt.size?"":"disabled"}>\u6279\u91CF\u6539\u5206\u7C7B</button>
            <button type="button" class="soft slim danger" id="batchDel" ${xt.size?"":"disabled"}>\u6279\u91CF\u5220\u9664</button>
          </div>`:""}`,r=xe.album||{title:"\u6211\u7684\u6536\u85CF",subtitle:"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361",cover:"aurora"},o=nd(r.cover),a=ia(xe),l=`
    <div class="albumBanner" style="background:${o.grad}">
      <div>
        <div class="albumTitle">${Z(r.title)}</div>
        <div class="albumSub">${Z(r.subtitle)}</div>
      </div>
      <button type="button" class="albumPill" id="openAlbumSettings">\u{1F3C6} \u6210\u5C31 ${a.unlockedCount}/${a.totalCount} \xB7 \u81EA\u5B9A\u4E49\u5C01\u9762</button>
    </div>`,c="";if(!t.length)c='<p class="hint">\u8FD9\u91CC\u8FD8\u6CA1\u6709\u7269\u54C1\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u5206\u7C7B\u6216\u6DFB\u52A0\u4E00\u4EF6\u3002</p>';else if(ts==="deck")di>=t.length&&(di=0),di<0&&(di=t.length-1),c=`
      <div class="deckView">
        <div class="deckStage" id="deckStage">
          ${[0,1,2].map(d=>({item:t[(di+d)%t.length],offset:d})).filter((d,f,g)=>g.findIndex(y=>y.item.id===d.item.id)===f).reverse().map(({item:d,offset:f})=>`<div class="deckSlot offset-${f}">${Hr(d)}</div>`).join("")}
        </div>
        <div class="deckControls">
          <button type="button" class="soft slim" id="deckPrev">\u2190 \u4E0A\u4E00\u5F20</button>
          <span class="deckCounter">${di+1} / ${t.length}</span>
          <button type="button" class="soft slim" id="deckNext">\u4E0B\u4E00\u5F20 \u2192</button>
        </div>
      </div>`;else if(ts==="timeline"){let u=new Map;for(let f of t){let g=f.buy?f.buy.slice(0,7):"\u672A\u6807\u6CE8\u8D2D\u5165\u65E5\u671F";u.has(g)||u.set(g,[]),u.get(g).push(f)}c=`<div class="timelineList">
      ${[...u.keys()].sort((f,g)=>f==="\u672A\u6807\u6CE8\u8D2D\u5165\u65E5\u671F"?1:g==="\u672A\u6807\u6CE8\u8D2D\u5165\u65E5\u671F"?-1:g.localeCompare(f)).map(f=>`<div class="timelineGroup">
            <div class="timelineDate"><span>\u2726</span><b>${Z(f)}</b><small>${u.get(f).length} \u4EF6</small></div>
            <div class="grid">${u.get(f).map(Hr).join("")}</div>
          </div>`).join("")}
    </div>`}else c='<div class="grid">'+t.map(Hr).join("")+"</div>";ye("section").innerHTML=l+s+c;let h=ye("#openAlbumSettings");if(h&&(h.onclick=()=>Bh()),document.querySelectorAll(".viewSwitch [data-view]").forEach(u=>{u.onclick=()=>{ts=u.dataset.view,ts!=="grid"&&(bn=!1,xt.clear()),Ht()}}),ts==="deck"&&t.length){let u=()=>{di=(di+1)%t.length,Ht()},d=()=>{di=(di-1+t.length)%t.length,Ht()};ye("#deckNext").onclick=u,ye("#deckPrev").onclick=d;let f=ye("#deckStage"),g=null;f.onpointerdown=y=>{g=y.clientX},f.onpointerup=y=>{if(g===null)return;let p=y.clientX-g;g=null,p<-45?u():p>45&&d()}}ye("#locFilterBtn").onclick=u=>{u.stopPropagation(),ns=!ns,Ht()},document.querySelectorAll(".locMenu [data-loc]").forEach(u=>{u.onclick=d=>{d.stopPropagation(),vn=u.dataset.loc,ns=!1,Ht()}}),ye("#statusSelect").onchange=u=>{Sn=u.target.value,Ht()},ye("#scopeSelect").onchange=u=>{Ui=u.target.value,Ht()},ye("#sortSelect").onchange=u=>{fi=u.target.value,Ht()},ye("#toggleBatch").onclick=()=>{bn=!bn,xt.clear(),Ht()},bn&&(ye("#batchAll").onclick=()=>{xt.size===t.length&&t.length?xt.clear():t.forEach(u=>xt.add(u.id)),Ht()},ye("#batchMove").onclick=()=>ib(),ye("#batchCat").onclick=()=>sb(),ye("#batchDel").onclick=()=>Fh(u=>xt.has(u.id),{skipConfirm:!1})),Uh()}function ib(){let i=Dh(),e=new Set(xt);is(`\u6279\u91CF\u4FEE\u6539\u4F4D\u7F6E\uFF08${e.size} \u4EF6\uFF09`,`<form id="batchForm">
      <label>\u65B0\u7684\u5B58\u653E\u4F4D\u7F6E
        <input name="loc" list="batchLocList" required maxlength="100" placeholder="\u4F8B\u5982 \u4E66\u623F\u7B2C\u4E8C\u5C42\u62BD\u5C49">
        <datalist id="batchLocList">${i.map(t=>`<option value="${Z(t)}">`).join("")}</datalist>
      </label>
      <button class="primary wide" type="submit">\u786E\u8BA4\u4FEE\u6539</button>
    </form>`),ye("#batchForm").onsubmit=async t=>{t.preventDefault();let n=t.target.loc.value.trim();if(!n)return;let s=new Date().toISOString();bn=!1,xt.clear(),await At(r=>({...r,items:r.items.map(o=>{if(!e.has(o.id))return o;let a=o.loc!==n?[...o.locHistory||[],{from:o.loc,to:n,at:s}].slice(-30):o.locHistory||[];return{...o,loc:n,locHistory:a}})}),`\u5DF2\u66F4\u65B0 ${e.size} \u4EF6\u7269\u54C1\u7684\u4F4D\u7F6E`)}}function sb(){let i=new Set(xt);is(`\u6279\u91CF\u4FEE\u6539\u5206\u7C7B\uFF08${i.size} \u4EF6\uFF09`,`<form id="batchForm">
      <label>\u76EE\u6807\u5206\u7C7B
        <select name="cat">${xe.categories.map(e=>`<option>${Z(e)}</option>`).join("")}</select>
      </label>
      <button class="primary wide" type="submit">\u786E\u8BA4\u4FEE\u6539</button>
    </form>`),ye("#batchForm").onsubmit=async e=>{e.preventDefault();let t=e.target.cat.value;bn=!1,xt.clear(),await At(n=>({...n,items:n.items.map(s=>i.has(s.id)?{...s,cat:t}:s)}),`\u5DF2\u5C06 ${i.size} \u4EF6\u7269\u54C1\u79FB\u81F3\u300C${t}\u300D`)}}function Ih(){let i=Wo.trim().toLowerCase(),e=[...xe.notes].filter(r=>{if(rl&&r.done)return!1;if(!i)return!0;let o=Fs(r.link);return[r.text,r.when||"",o?.name||"",o?.loc||""].join(" ").toLowerCase().includes(i)}).sort((r,o)=>Number(r.done)-Number(o.done)||(r.when||"z").localeCompare(o.when||"z")),t=`
    <div class="subbar notesBar">
      <div class="search slimSearch">${Ot(4)}<input id="noteSearch" type="search" placeholder="\u641C\u7D22\u5907\u5FD8\u6216\u5173\u8054\u7269\u54C1" value="${Z(Wo)}"></div>
      <button type="button" class="soft slim ${rl?"on":""}" id="toggleTodoOnly">\u4EC5\u770B\u5F85\u529E</button>
      <button type="button" class="soft slim" id="exportNotesIcs">\u5BFC\u51FA .ics</button>
    </div>`,n=e.map(r=>{let o=Wr(r.repeat);return`<div class="entry">
        <button data-note="${r.id}">
          <span class="${r.done?"done":""}">${Z(r.text)}${o.key!=="none"?`<em class="repeatBadge">\u{1F501} ${o.label}</em>`:""}<small>${r.when?Z(r.when.replace("T"," ")):""}</small></span>
        </button>
        ${Fs(r.link)?`<button data-show="${r.link}">${Z(Fs(r.link).name)}</button>`:""}
        <button class="soft" data-toggle="${r.id}">${r.done?"\u64A4\u9500":"\u5B8C\u6210"}</button>
      </div>`}).join("");ye("section").innerHTML=t+(n||'<p class="hint">\u8FD8\u6CA1\u6709\u5339\u914D\u7684\u5907\u5FD8\uFF0C\u70B9\u51FB\u300C\u65B0\u5EFA\u5907\u5FD8\u300D\u8BB0\u5F55\u4E00\u4EF6\u4E8B</p>');let s=ye("#noteSearch");s.oninput=r=>{Wo=r.target.value,Ih();let o=ye("#noteSearch");o&&(o.focus(),o.setSelectionRange(Wo.length,Wo.length))},ye("#toggleTodoOnly").onclick=()=>{rl=!rl,Ih()},ye("#exportNotesIcs").onclick=()=>{let r=ca(xe);ls(new Blob([r],{type:"text/calendar;charset=utf-8"}),`mythings-reminders-${lt()}.ics`),Un("\u65E5\u5386\u6587\u4EF6\u5DF2\u5BFC\u51FA")}}function rb(i){let e=i.filter(l=>l.diff<0),t=i.filter(l=>l.diff>=0&&l.diff<=7),n=i.filter(l=>l.diff>7),s=xe.items.filter(l=>l.status==="lent"&&l.returnBy).map(l=>({item:l,diff:Dt(l.returnBy)})).sort((l,c)=>l.diff-c.diff),r=(l,c,h)=>h.length?`<div class="reminderGroup ${c}">
          <h3>${l}\uFF08${h.length}\uFF09</h3>
          ${h.map(({item:u,exp:d})=>`<div class="entry">
                <button data-show="${u.id}">
                  <img src="${zr(u)}">
                  <span>${Z(u.name)}<small>${Z(u.loc)} \xB7 ${d.source==="pao"?`\u5F00\u5C01\u5230\u671F ${d.date} (${u.paoMonths}M)`:`\u5305\u88C5\u5230\u671F ${d.date}`}</small></span>
                </button>
                <span class="danger">${Gt(d.date)}</span>
                <button type="button" class="soft slim" data-mark-used="${u.id}" title="\u6807\u8BB0\u4E3A\u5DF2\u7528\u5B8C\u5E76\u79FB\u51FA\u8FC7\u671F\u63D0\u9192">\u5DF2\u7528\u5B8C</button>
              </div>`).join("")}
        </div>`:"",o=s.length?`<div class="reminderGroup lent">
        <h3>\u{1F7E1} \u501F\u51FA\u5F52\u8FD8\u8DDF\u8E2A\uFF08${s.length}\uFF09</h3>
        ${s.map(({item:l})=>`<div class="entry">
              <button data-show="${l.id}">
                <img src="${zr(l)}">
                <span>${Z(l.name)}<small>\u501F\u7ED9 ${Z(l.lentTo||"\u672A\u586B\u5199")} \xB7 \u9884\u8BA1 ${l.returnBy} \u5F52\u8FD8</small></span>
              </button>
              <span class="danger">${Gt(l.returnBy)}</span>
              <button type="button" class="soft slim" data-mark-returned="${l.id}">\u5DF2\u5F52\u8FD8</button>
            </div>`).join("")}
      </div>`:"",a=r("\u{1F534} \u5DF2\u8FC7\u671F","expired",e)+r("\u{1F7E0} 7 \u5929\u5185\u7D27\u6025\u5904\u7406","urgent",t)+r("\u{1F7E1} \u5373\u5C06\u5230\u671F","upcoming",n)+o;ye("section").innerHTML=a||'<p class="hint">\u6682\u65E0\u4E34\u671F\u3001\u8FC7\u671F\u6216\u5F85\u5F52\u8FD8\u7269\u54C1</p>'}function pi(){ym();let{items:i,notes:e}=xe,t=xe.dueThreshold||30,n=i.map(c=>{let h=c.status||"normal";if(h==="used"||h==="archived")return null;let u=bt(c,t);if(!u.date)return null;let d=Dt(u.date);return d>u.threshold?null:{item:c,exp:u,diff:d}}).filter(Boolean).sort((c,h)=>c.diff-h.diff);ye("nav").innerHTML=Qv.map(c=>{let h=String(st)===c.id,u=c.id==="1"&&n.length?`<small>${n.length}</small>`:"";return`<button class="${h?"on":""}" data-page="${c.id}">${Ot(c.iconIndex)}<span>${c.label}</span>${u}</button>`}).join("");let s=st===2?"\u65B0\u5EFA\u5907\u5FD8":st==="spaces"?"\u65B0\u5EFA\u7A7A\u95F4":"\u6DFB\u52A0\u7269\u54C1";ye("#add").innerHTML=Ot(3)+s;let r=st==="home"?"":st===0?`<h1>\u6211\u7684\u6536\u85CF<small>${i.length} \u4EF6\u7269\u54C1</small></h1>`:st==="spaces"?`<h1>\u7A7A\u95F4\u7BA1\u7406<small>${(xe.spaces||[]).length} \u4E2A\u7A7A\u95F4</small></h1>`:st===1?`<h1>\u5230\u671F\u63D0\u9192<small>${t} \u5929\u5185\u53CA\u5DF2\u8FC7\u671F</small></h1>`:`<h1>\u5907\u5FD8\u5F55<small>${e.filter(c=>!c.done).length} \u9879\u5F85\u529E</small></h1>`;fm.innerHTML=`
    ${nb()}
    ${r?`<div class="title">
            ${r}
            ${st===0?`<div class="search">${Ot(4)}<input type="search" placeholder="\u641C\u7D22\u7269\u54C1\u3001\u4F4D\u7F6E\u3001\u5206\u7C7B\u6216\u5907\u6CE8" value="${Z(Vt)}"><button type="button" class="voiceBtn" id="galleryVoiceBtn" aria-label="\u8BED\u97F3\u641C\u7D22" title="\u8BED\u97F3\u641C\u7D22">\u{1F399}\uFE0F</button></div>`:""}
          </div>`:""}
    ${st===1||st===2?'<p class="hint">\u63D0\u9192\u4EC5\u5728\u5E94\u7528\u5185\u663E\u793A\uFF0C\u53EF\u5728\u300C\u6570\u636E\u4E0E\u8BBE\u7F6E\u300D\u4E2D\u5BFC\u51FA .ics \u65E5\u5386</p>':""}
    <section></section>
    <footer>
      <span>\u672C\u5730\u79BB\u7EBF\u5B58\u50A8</span>
      <button type="button" id="openSettings">${Ot(8)}\u6570\u636E\u4E0E\u8BBE\u7F6E</button>
      ${i.some(c=>c.demo)?'<button type="button" id="clear">\u6E05\u9664\u793A\u4F8B\u7269\u54C1</button>':""}
    </footer>`;let o=ye("#dismissBanner");o&&(o.onclick=()=>{mm=!0,pi()});let a=ye("#quickExportMigrate");a&&(a.onclick=async()=>{let c=await Xs(xe,{includeMeshes:!1});ls(new Blob([JSON.stringify(c)],{type:"application/json"}),la()),Un("\u8FC1\u79FB\u5907\u4EFD\u5305\u5DF2\u5BFC\u51FA\uFF0C\u53EF\u5728 127.0.0.1 \u9875\u9762\u5BFC\u5165")});let l=ye("#openSettingsFromBanner");l&&(l.onclick=()=>Bh()),st==="home"?qo(n):st===0?(ye(".search input").oninput=c=>{Vt=c.target.value,Ht()},xm(ye("#galleryVoiceBtn"),c=>{Vt=c;let h=ye(".search input");h&&(h.value=c),Ht()}),Ht()):st==="spaces"?Zr(ye("section"),{modal:Mt,getState:()=>xe,openModal:is,cardHtml:Hr,bindAllCards:Uh,toast:Un,onMutate:At,onOpenItem:c=>Oh(Fs(c)),onAddItemInSpace:(c,h)=>al({spaceId:c,loc:h})}):st===1?rb(n):Ih()}async function Fh(i,{skipConfirm:e=!1}={}){let t=xe.items.filter(i);if(!t.length||!e&&!confirm(`\u786E\u8BA4\u5220\u9664\u8FD9 ${t.length} \u4EF6\u7269\u54C1\uFF1F\u5173\u8054\u5907\u5FD8\u4F1A\u4FDD\u7559\uFF0C\u5220\u9664\u540E\u53EF\u7ACB\u5373\u64A4\u9500\u3002`))return;let n=new Map;for(let o of t)n.set(o.id,await yd(o.id));let s=new Set(t.map(o=>o.id)),r=new Map;for(let o of xe.notes)s.has(o.link)&&r.set(o.id,o.link);bn=!1,xt.clear(),await At(o=>({...o,items:o.items.filter(a=>!s.has(a.id)),notes:o.notes.map(a=>s.has(a.link)?{...a,link:0}:a)}),`\u5DF2\u5220\u9664 ${t.length} \u4EF6\u7269\u54C1`,{undoAction:async()=>{xe=await xd(t,r,n),pi(),Un("\u5DF2\u6062\u590D\u5220\u9664\u7684\u7269\u54C1")}})}function Oh(i){i&&hm(i,{modal:Mt,state:xe,motion:Lh,openModal:is,toast:Un,onEdit:e=>al(e),onBind:e=>Ph({link:e.id}),onRemove:e=>Fh(t=>t.id===e.id,{skipConfirm:!0}),onMarkOpened:async e=>{let t=lt(),n=e.paoMonths>0?e.paoMonths:e.cat==="\u7F8E\u5986"?12:6,r=(await At(o=>({...o,items:o.items.map(a=>a.id===e.id?{...a,opened:!0,openedAt:t,paoMonths:n}:a)}),`\u5DF2\u6807\u8BB0\u4ECA\u65E5\u5F00\u5C01\uFF08\u5F00\u5C01\u671F ${n} \u4E2A\u6708\uFF09`))?.items?.find(o=>o.id===e.id);r&&Oh(r)}})}async function al(i={}){let e=i.k??0,t=i.id&&i.hasPhoto?await Hi("photo",i.id):"",n=i.id&&i.hasCut?await Hi("cut",i.id):"",s=i.id&&i.hasExtra?await Hi("extra",i.id):"",r=null,o=null,a=null,l=null,c=!1,h=!1,u=!1,d=!!(n&&i.useCut),f=null,g=0,y=!1,p=xe.categories||Tn,m=i.cat&&p.includes(i.cat)?i.cat:p[0],_=Dh(),v=xe.spaces||[],b=i.status||"normal",E=jv.matches;is(i.id?"\u7F16\u8F91\u7269\u54C1":"\u6DFB\u52A0\u7269\u54C1",`<form>
      <div class="icons">
        ${dl.map((G,ie)=>`<button type="button" title="${G}"><img src="${ie}.png" alt="${G}"></button>`).join("")}
      </div>
      <input type="file" accept="image/*" hidden>
      <div class="row capture">
        ${E?'<button type="button" class="primary" id="snap">\u62CD\u7167\u8BC6\u522B</button>':""}
        <button type="button" class="${E?"soft":"primary"}" id="pick">\u9009\u62E9\u7167\u7247</button>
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
          ${zs.map((G,ie)=>`<label class="${G}"><input type="radio" name="finish" value="${G}" ${(i.finish||"prism")===G?"checked":""}><span>${Hs[ie]}</span></label>`).join("")}
        </div>
      </fieldset>
      <label>\u7269\u54C1\u540D\u79F0<input name="item" required maxlength="60" placeholder="\u4F8B\u5982 \u65C5\u884C\u76F8\u673A" value="${Z(i.name)}"></label>
      <label>\u5173\u8054\u7A7A\u95F4\uFF08\u9009\u586B\uFF09
        <select name="spaceId">
          <option value="">\u4E0D\u7ED1\u5B9A\u7A7A\u95F4\u6811</option>
          ${v.map(G=>`<option value="${Z(G.id)}" ${i.spaceId===G.id?"selected":""}>${Z(G.icon)} ${Z(En(v,G.id))}</option>`).join("")}
        </select>
      </label>
      <label>\u5B58\u653E\u4F4D\u7F6E
        <input name="loc" list="locSuggestions" required maxlength="100" placeholder="\u4F8B\u5982 \u4E66\u623F\u7B2C\u4E8C\u5C42\u62BD\u5C49" value="${Z(i.loc)}">
        <datalist id="locSuggestions">${_.map(G=>`<option value="${Z(G)}">`).join("")}</datalist>
      </label>
      <div class="row">
        <label>\u5206\u7C7B
          <select name="cat">${p.map(G=>`<option ${m===G?"selected":""}>${Z(G)}</option>`).join("")}</select>
        </label>
        <label>\u7269\u54C1\u72B6\u6001
          <select name="status">
            ${os.map(G=>`<option value="${G.key}" ${b===G.key?"selected":""}>${G.badge} ${G.label}</option>`).join("")}
          </select>
        </label>
      </div>
      <div id="lentFields" class="row" ${b==="lent"?"":"hidden"}>
        <label>\u501F\u7ED9\u8C01<input name="lentTo" maxlength="40" placeholder="\u4F8B\u5982 \u5C0F\u660E" value="${Z(i.lentTo||"")}"></label>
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
              ${Qh.map(G=>`<option value="${G.value}" ${Number(i.paoMonths||0)===G.value?"selected":""}>${G.label}</option>`).join("")}
            </select>
          </label>
        </div>
        <label>\u5355\u54C1\u63D0\u524D\u63D0\u9192\u5929\u6570\uFF08\u7559\u7A7A\u5219\u8DDF\u968F\u5168\u5C40 ${xe.dueThreshold||30} \u5929\uFF09
          <input type="number" name="remindDays" min="1" max="365" placeholder="\u4F8B\u5982 \u98DF\u54C1\u586B 7\u3001\u836F\u54C1\u586B 60" value="${i.remindDays||""}">
        </label>
        <p id="paoPreview" class="scanHelp" style="margin-top:6px"></p>
      </details>
      <details id="moreFields" ${i.qty>1||i.price||i.memo||i.hasExtra||i.shared===!1?"open":""}>
        <summary>\u66F4\u591A\u4FE1\u606F\uFF08\u6570\u91CF\u3001\u4EF7\u683C\u3001\u5F52\u5C5E\u6210\u5458\u3001\u5907\u6CE8\u3001\u9644\u56FE\uFF09</summary>
        <div class="row">
          <label>\u6570\u91CF<input type="number" name="qty" min="1" max="9999" value="${i.qty||1}"></label>
          <label>\u4EF7\u683C\uFF08\u5143\uFF09<input type="number" name="price" min="0" step="0.01" placeholder="\u9009\u586B" value="${Z(i.price??"")}"></label>
        </div>
        <div class="row">
          <label>\u5F52\u5C5E\u6210\u5458
            <select name="owner">
              ${(xe.family?.members||["\u6211","\u5BB6\u4EBA"]).map(G=>`<option value="${Z(G)}" ${(i.owner||xe.family?.activeMember||"\u6211")===G?"selected":""}>${Z(G)}</option>`).join("")}
            </select>
          </label>
          <label>\u5171\u4EAB\u8303\u56F4
            <select name="shared">
              <option value="1" ${i.shared!==!1?"selected":""}>\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5BB6\u5EAD\u5171\u4EAB</option>
              <option value="0" ${i.shared===!1?"selected":""}>\u{1F512} \u4EC5\u4E2A\u4EBA\u79C1\u5BC6</option>
            </select>
          </label>
        </div>
        <label>\u5907\u6CE8<textarea name="memo" rows="2" maxlength="300" placeholder="\u578B\u53F7\u3001\u5E8F\u5217\u53F7\u3001\u4F7F\u7528\u8BF4\u660E\u7B49">${Z(i.memo||"")}</textarea></label>
        <div class="row extraRow">
          <button type="button" class="soft slim" id="pickExtra">${s?"\u66F4\u6362\u9644\u56FE/\u51ED\u8BC1":"\u6DFB\u52A0\u9644\u56FE/\u51ED\u8BC1"}</button>
          <button type="button" class="soft slim danger" id="clearExtra" ${s?"":"hidden"}>\u79FB\u9664\u9644\u56FE</button>
          <img id="extraThumb" class="extraThumb" alt="" ${s?`src="${s}"`:"hidden"}>
        </div>
      </details>
      <p id="formError" class="formError" hidden></p>
      <button class="primary wide" type="submit">\u4FDD\u5B58\u5361\u7247</button>
    </form>`);let x=ye("form"),A=ye("[type=file]"),I=[...document.querySelectorAll(".icons button")],M=new Set(i.id?["item","loc","cat","buy","end"]:i.loc?["loc"]:[]),w=new Set,L=ye("#pick"),O=ye("#photoTools"),P=ye("#status"),N=ye("#choices"),F=ye("#preview"),H=x.querySelector("[type=submit]"),J=ye("#dates"),V=ye("#formError"),q=ye("#lentFields"),ne=[],ue=G=>{let ie=URL.createObjectURL(G);return ne.push(ie),ie};function Ee(G){V.textContent=G,V.hidden=!G}function ke(){J.querySelector("summary").textContent=x.buy.value||x.end.value||x.opened.checked?"\u8D2D\u4E70\u3001\u5230\u671F\u4E0E\u5F00\u5C01\u671F\u9650\uFF08\u9009\u586B\uFF09":"\u6DFB\u52A0\u8D2D\u4E70\u3001\u5230\u671F\u6216\u5F00\u5C01\u671F\u9650\uFF08\u9009\u586B\uFF09";let G=ye("#paoPreview");if(G){let ie=bt({end:x.end.value,opened:x.opened.checked,openedAt:x.openedAt.value,paoMonths:Number(x.paoMonths.value)||0,remindDays:Number(x.remindDays.value)||0},xe.dueThreshold||30);ie.date?G.textContent=`\u751F\u6548\u5230\u671F\u65E5\uFF1A${ie.date}\uFF08${ie.source==="pao"?"\u6309\u5F00\u5C01\u671F\u9650\u8F83\u65E9":"\u6309\u5305\u88C5\u5230\u671F"}\uFF09\xB7 \u63D0\u9192\u65E5\uFF1A${ie.remindDate}`:G.textContent=""}}x.opened.onchange=()=>{let G=ye("#paoFields");G.hidden=!x.opened.checked&&!Number(x.paoMonths.value),x.opened.checked&&!x.openedAt.value&&(x.openedAt.value=lt()),x.opened.checked&&!Number(x.paoMonths.value)&&(x.paoMonths.value="12"),ke()},x.openedAt.oninput=x.paoMonths.onchange=x.remindDays.oninput=ke,x.spaceId.onchange=()=>{if(x.spaceId.value){let G=En(v,x.spaceId.value);G&&(x.loc.value=G,M.add("loc"),w.delete("loc"),x.loc.classList.remove("autofilled"))}},x.status.onchange=()=>{q.hidden=x.status.value!=="lent"};for(let G of["item","loc","cat","buy","end"]){let ie=x.elements.namedItem(G);ie.oninput=ie.onchange=()=>{M.add(G),w.delete(G),ie.classList.remove("autofilled"),Ee(""),ke()}}function Ge(G,ie){if(!ie||M.has(G))return;let R=x.elements.namedItem(G);G==="cat"&&!p.includes(ie)||(R.value=ie,w.add(G),R.classList.add("autofilled"),(G==="buy"||G==="end")&&(J.open=!0,ke()))}function Pe(){for(let G of w){let ie=x.elements.namedItem(G);ie.value=G==="cat"?p.includes("\u5176\u4ED6")?"\u5176\u4ED6":p[0]:"",ie.classList.remove("autofilled")}w.clear(),ke()}J.open=!!(i.buy||i.end||i.opened||i.paoMonths||i.remindDays),ke();function X(){if(I.forEach((G,ie)=>G.classList.toggle("selected",ie===e&&!t)),O.hidden=!t,L.innerHTML=t?`<img width="32" height="32" style="object-fit:cover;border-radius:6px" src="${t}"> \u66F4\u6362\u7167\u7247`:"\u9009\u62E9\u7167\u7247",!!t){F.className=x.querySelector("[name=finish]:checked").value,F.querySelector("img").src=d&&n?n:t;for(let[G,ie]of[...O.querySelectorAll("[data-version]")].entries())ie.disabled=!!G&&!n,ie.setAttribute("aria-pressed",String(!!G===d))}}x.querySelectorAll("[name=finish]").forEach(G=>G.onchange=X),O.querySelectorAll("[data-version]").forEach((G,ie)=>{G.onclick=()=>{d=!!ie,X()}});function j(){g++,y=!1,f?.abort(),H.disabled=!1,N.replaceChildren(),P.textContent=""}Mt.onclose=()=>{j();for(let G of ne)URL.revokeObjectURL(G);ne.length=0};function ge(G){x.item.value=G.name,x.item.oninput(),M.has("cat")||Ge("cat",G.category)}async function Q(G){let ie=g;y=!0,f=new AbortController;let R=f.signal,qe=xe.aiConfig?.mode==="cloud"&&!!xe.aiConfig?.apiKey;P.textContent=qe?"\u6B63\u5728\u672C\u5730\u62A0\u56FE\u5E76\u8C03\u7528\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\u2026\uFF08\u53EF\u5148\u76F4\u63A5\u4FDD\u5B58\uFF09":"\u6B63\u5728\u672C\u673A\u8BC6\u522B\u7269\u54C1\u3001\u4F4D\u7F6E\u548C\u6807\u7B7E\u2026\uFF08\u53EF\u5148\u76F4\u63A5\u4FDD\u5B58\uFF09";let Ne=qh(G,R),Le=Jh(G,Y=>{ie===g&&(Y?(o=on(Y),n=o?ue(o):"",h=!0,d=!!n):(o=null,n="",h=!0,d=!1),X())},R),ve=qe?sd(G,xe.aiConfig,p,R):Promise.resolve(null),[et,be,Fe]=await Promise.allSettled([Le,Ne,ve]);if(ie!==g||R.aborted)return;y=!1;let yt=et.status==="fulfilled"?et.value?.items||[]:[],dt=yt[0],C=be.status==="fulfilled"?be.value||{}:{},S=Fe.status==="fulfilled"&&Fe.value?Fe.value:{};Pe(),Ge("item",S.item||C.item||dt?.name),Ge("cat",S.cat||C.cat||dt?.category),Ge("loc",S.loc||C.loc||(et.status==="fulfilled"?et.value?.location:"")),Ge("buy",S.buy||C.buy),Ge("end",S.end||C.end),S.paoMonths&&!x.paoMonths.value&&(x.paoMonths.value=String(S.paoMonths),J.open=!0,ye("#paoFields").hidden=!1,ke()),S.memo&&!x.memo.value&&(x.memo.value=S.memo);let z=[];qe&&Fe.status==="fulfilled"&&Object.keys(S).length?z.push("\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\u5B8C\u6210"):qe&&Fe.status==="rejected"&&z.push("\u4E91\u7AEF\u6682\u4E0D\u53EF\u7528\uFF0C\u5DF2\u56DE\u9000\u672C\u5730\u8BC6\u522B"),w.size&&z.push(`\u5DF2\u81EA\u52A8\u586B\u5199 ${w.size} \u9879\uFF0C\u8BF7\u6838\u5BF9`),x.item.value||z.push("\u8BF7\u624B\u52A8\u586B\u5199\u540D\u79F0"),x.loc.value||z.push("\u8BF7\u624B\u52A8\u586B\u5199\u5B58\u653E\u4F4D\u7F6E"),z.length||z.push("\u5DF2\u4FDD\u7559\u624B\u52A8\u586B\u5199\u7684\u5185\u5BB9"),(et.status==="rejected"||be.status==="rejected")&&z.push("\u90E8\u5206\u8BC6\u522B\u4E0D\u53EF\u7528"),P.textContent=z.join(" \xB7 "),N.replaceChildren();for(let Y of yt){if(x.item.value===Y.name)continue;let te=document.createElement("button");te.type="button",te.textContent=Y.name,te.onclick=()=>ge(Y),N.append(te)}}I.forEach((G,ie)=>{G.onclick=()=>{if(j(),t="",n="",r=null,o=null,a=null,c=!0,h=!0,d=!1,e=ie,A.value="",Pe(),!M.has("cat")){let R=Tn[fl[ie]];p.includes(R)&&(x.cat.value=R)}X()}}),X(),L.onclick=()=>{A.removeAttribute("capture"),A.click()};let he=ye("#snap");he&&(he.onclick=()=>{A.setAttribute("capture","environment"),A.click()}),ye("#retry").onclick=async()=>{if(!t)return;j();let G=g,ie=new Image;ie.src=t,await ie.decode(),g===G&&Q(ie)},ye("#pickExtra").onclick=()=>{let G=document.createElement("input");G.type="file",G.accept="image/*",G.onchange=async()=>{if(G.files?.length)try{let ie=await createImageBitmap(G.files[0]),R=document.createElement("canvas"),qe=Math.min(1,1400/Math.max(ie.width,ie.height));R.width=Math.max(1,Math.round(ie.width*qe)),R.height=Math.max(1,Math.round(ie.height*qe)),R.getContext("2d").drawImage(ie,0,0,R.width,R.height),ie.close(),l=await as(R,"image/webp",.88),s=ue(l),u=!0;let Ne=ye("#extraThumb");Ne.src=s,Ne.hidden=!1,ye("#clearExtra").hidden=!1,ye("#pickExtra").textContent="\u66F4\u6362\u9644\u56FE/\u51ED\u8BC1"}catch{Ee("\u65E0\u6CD5\u8BFB\u53D6\u9644\u56FE\uFF0C\u8BF7\u6362\u7528 JPG \u6216 PNG\u3002")}},G.click()},ye("#clearExtra").onclick=()=>{l=null,s="",u=!0,ye("#extraThumb").hidden=!0,ye("#clearExtra").hidden=!0,ye("#pickExtra").textContent="\u6DFB\u52A0\u9644\u56FE/\u51ED\u8BC1"},A.onchange=async()=>{if(!A.files.length)return;j();let G=g;H.disabled=!0,Ee("");try{let ie=await createImageBitmap(A.files[0]);if(G!==g){ie.close();return}let R=document.createElement("canvas"),qe=Math.min(1,1400/Math.max(ie.width,ie.height));if(R.width=Math.max(1,Math.round(ie.width*qe)),R.height=Math.max(1,Math.round(ie.height*qe)),R.getContext("2d").drawImage(ie,0,0,R.width,R.height),ie.close(),r=await as(R,"image/webp",.9),a=await Jn(R,420,.85),G!==g)return;t=ue(r),n="",o=null,c=!0,h=!0,d=!1,Pe(),!M.has("cat")&&p.includes("\u5176\u4ED6")&&(x.cat.value="\u5176\u4ED6"),X(),Q(R)}catch{Ee("\u65E0\u6CD5\u8BFB\u53D6\u7167\u7247\uFF0C\u8BF7\u6362\u7528 JPG\u3001PNG \u6216 WebP \u683C\u5F0F\u3002")}finally{G===g&&(H.disabled=!1),A.value=""}},x.onsubmit=async G=>{G.preventDefault(),Ee("");let ie=Object.fromEntries(new FormData(x)),R=String(ie.item||"").trim(),qe=String(ie.loc||"").trim();if(!R||!qe){Ee("\u8BF7\u8F93\u5165\u7269\u54C1\u540D\u79F0\u548C\u5B58\u653E\u4F4D\u7F6E");return}if(ie.buy&&ie.end&&ie.buy>ie.end){J.open=!0,Ee("\u5230\u671F\u65E5\u671F\u4E0D\u80FD\u65E9\u4E8E\u8D2D\u4E70\u65E5\u671F");return}if(!i.id){let Y=await yl(xe.rev);Y&&(xe=Y)}let Ne=i.id||xe.next,Le=!!t,ve=!!n,et=!!s,be=c||h?(i.photoRev||0)+1:i.photoRev||0,Fe=ie.status||"normal",yt=Array.isArray(i.locHistory)?i.locHistory:[],dt=i.id&&i.loc&&i.loc!==qe?[...yt,{from:i.loc,to:qe,at:new Date().toISOString()}].slice(-30):yt,C={id:Ne,uid:i.uid||`item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,updatedAt:new Date().toISOString(),owner:String(ie.owner||xe.family?.activeMember||"\u6211"),shared:ie.shared!=="0",k:e,name:R,loc:qe,spaceId:String(ie.spaceId||""),status:Fe,lentTo:Fe==="lent"?String(ie.lentTo||"").trim():"",returnBy:Fe==="lent"?String(ie.returnBy||""):"",locHistory:dt,finish:ie.finish||"prism",cat:ie.cat,buy:ie.buy||"",end:ie.end||"",opened:x.opened.checked,openedAt:x.opened.checked?ie.openedAt||lt():ie.openedAt||"",paoMonths:Math.max(0,Math.round(Number(ie.paoMonths)||0)),remindDays:Math.max(0,Math.round(Number(ie.remindDays)||0)),qty:Math.max(1,Math.round(Number(ie.qty)||1)),price:ie.price!==""?String(ie.price).trim():"",memo:String(ie.memo||"").trim(),fav:!!i.fav,hasPhoto:Le,hasCut:ve,hasExtra:et,useCut:ve&&d,photoRev:be,demo:!1},S={id:Ne};c&&(S.photo=Le?r:null,S.thumb=Le?a:null),h&&(S.cut=ve?o:null),u&&(S.extra=et?l:null),i.id?(st===0&&!gm(C)||st==="home"&&Vt.trim()&&!Nh(C,Vt.trim().toLowerCase()))&&(Nn="\u5168\u90E8",Sn="\u5168\u90E8\u72B6\u6001",vn="\u5168\u90E8\u4F4D\u7F6E",Vt=""):(st!=="spaces"&&(st=0),Nn="\u5168\u90E8",Sn="\u5168\u90E8\u72B6\u6001",vn="\u5168\u90E8\u4F4D\u7F6E",Vt="");let z=y;j(),await At(Y=>({...Y,next:Math.max(Y.next,Ne+1),items:i.id?Y.items.map(te=>te.id===i.id?C:te):[C,...Y.items]}),i.id?z?"\u5361\u7247\u5DF2\u4FDD\u5B58\uFF08\u8BC6\u522B\u672A\u5B8C\u6210\uFF0C\u53EF\u7A0D\u540E\u91CD\u65B0\u8BC6\u522B\uFF09":"\u5361\u7247\u5DF2\u4FDD\u5B58":"\u2726  \u65B0\u5361\u5DF2\u5165\u518C",{added:!i.id,mediaChanges:S})}}function Ph(i={}){let e=i.repeat||"none";is(i.id?"\u7F16\u8F91\u5907\u5FD8":"\u65B0\u5EFA\u5907\u5FD8",`<form>
      <label>\u8BB0\u5F97\u505A\u4EC0\u4E48<input name="task" required maxlength="160" value="${Z(i.text)}"></label>
      <div class="row">
        <label>\u8BA1\u5212\u65F6\u95F4<input type="datetime-local" name="when" value="${i.when||""}"></label>
        <label>\u91CD\u590D\u5468\u671F
          <select name="repeat">
            ${Bs.map(t=>`<option value="${t.key}" ${e===t.key?"selected":""}>${t.label}</option>`).join("")}
          </select>
        </label>
      </div>
      <label>\u5173\u8054\u7269\u54C1
        <select name="link">
          <option value="0">\u4E0D\u5173\u8054</option>
          ${xe.items.map(t=>`<option value="${t.id}" ${t.id===i.link?"selected":""}>${Z(t.name)} \xB7 ${Z(t.loc)}</option>`).join("")}
        </select>
      </label>
      <button class="primary wide" type="submit">\u4FDD\u5B58\u5907\u5FD8</button>
    </form>
    ${i.id?'<button class="wide danger" id="del">\u5220\u9664\u5907\u5FD8</button>':""}`),i.id&&(ye("#del").onclick=()=>{let t={...i};At(n=>({...n,notes:n.notes.filter(s=>s.id!==i.id)}),"\u5DF2\u5220\u9664\u5907\u5FD8",{undoAction:()=>At(n=>({...n,notes:n.notes.some(s=>s.id===t.id)?n.notes:[t,...n.notes]}),"\u5DF2\u6062\u590D\u5907\u5FD8")})}),ye("form").onsubmit=t=>{t.preventDefault();let n=t.target,s=n.task.value.trim();if(!s)return;let r={id:i.id||Date.now()+Math.floor(Math.random()*1e3),uid:i.uid||`note-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`,updatedAt:new Date().toISOString(),text:s,when:n.when.value,repeat:n.repeat.value||"none",link:Number(n.link.value),done:!!i.done};st=2,At(o=>({...o,notes:[r,...o.notes.filter(a=>a.id!==r.id)]}),"\u5907\u5FD8\u5DF2\u4FDD\u5B58")}}function Bh(){El({modal:Mt,getState:()=>xe,openModal:is,toast:Un,onStateReplaced:(i,e)=>{xe=i,st="home",Nn="\u5168\u90E8",Sn="\u5168\u90E8\u72B6\u6001",vn="\u5168\u90E8\u4F4D\u7F6E",Vt="",Mt.open&&Mt.close(),pi(),Un(e)},onMutate:At})}async function kh(){if(xe)try{let i=await yl(xe.rev);if(!i)return;xe=i,(!Mt.open||Mt.classList.contains("viewer"))&&pi()}catch{}}pd(()=>kh());window.addEventListener("focus",()=>kh());document.addEventListener("visibilitychange",()=>{document.hidden||kh()});document.addEventListener("click",i=>{ns&&!i.target.closest(".locWrap")&&(ns=!1,st===0&&xe&&Ht());let e=i.target.closest("button");if(!e||!xe)return;let t=e.dataset;if(e.id==="add")st===2?Ph():st==="spaces"?Ks({modal:Mt,getState:()=>xe,openModal:is,onMutate:At}):al();else if(e.id==="clear")Fh(n=>n.demo,{skipConfirm:!1});else if(e.id==="openSettings"||e.id==="settingsBtn")Bh();else if(e.id==="themeBtn"){let s=(document.documentElement.dataset.theme==="dark"?"dark":"light")==="dark"?"light":"dark";document.documentElement.dataset.theme=s,e.textContent=s==="dark"?"\u2600\uFE0F":"\u{1F319}",At(r=>({...r,theme:s}),s==="dark"?"\u5DF2\u5207\u6362\u6DF1\u8272\u6A21\u5F0F":"\u5DF2\u5207\u6362\u6D45\u8272\u6A21\u5F0F",{keepModal:!0})}else if(t.page!==void 0)st=t.page==="home"||t.page==="spaces"?t.page:Number(t.page),bn=!1,ns=!1,xt.clear(),pi();else if(t.filter!==void 0)Nn=t.filter,Ht();else if(t.pick!==void 0){let n=Number(t.pick);xt.has(n)?xt.delete(n):xt.add(n),Ht()}else if(t.show!==void 0)if(bn&&st===0&&!Mt.open){let n=Number(t.show);xt.has(n)?xt.delete(n):xt.add(n),Ht()}else Oh(Fs(t.show));else if(t.fav!==void 0){ua("light");let n=Number(t.fav);At(s=>({...s,items:s.items.map(r=>r.id===n?{...r,fav:!r.fav}:r)}),"",{keepModal:!0})}else if(t.markUsed!==void 0){let n=Number(t.markUsed),s=Fs(n)?.status||"normal";At(r=>({...r,items:r.items.map(o=>o.id===n?{...o,status:"used"}:o)}),"\u5DF2\u6807\u8BB0\u4E3A\u300C\u5DF2\u7528\u5B8C\u300D",{keepModal:!0,undoAction:()=>At(r=>({...r,items:r.items.map(o=>o.id===n?{...o,status:s}:o)}),"\u5DF2\u64A4\u9500\u72B6\u6001\u4FEE\u6539")})}else if(t.markReturned!==void 0){let n=Number(t.markReturned),s=Fs(n);At(r=>({...r,items:r.items.map(o=>o.id===n?{...o,status:"normal",lentTo:"",returnBy:""}:o)}),"\u5DF2\u6807\u8BB0\u4E3A\u5F52\u8FD8",{keepModal:!0,undoAction:()=>s?At(r=>({...r,items:r.items.map(o=>o.id===n?{...o,status:"lent",lentTo:s.lentTo,returnBy:s.returnBy}:o)}),"\u5DF2\u6062\u590D\u501F\u51FA\u72B6\u6001"):null})}else if(t.note!==void 0)Ph(xe.notes.find(n=>n.id===Number(t.note)));else if(t.toggle!==void 0){let n=Number(t.toggle),s=xe.notes.find(r=>r.id===n);if(s&&!s.done&&s.repeat&&s.repeat!=="none"){let r=ed(s.when,s.repeat),o=Date.now()+Math.floor(Math.random()*1e3)+1,a={...s,id:o,done:!1,when:r};At(l=>({...l,notes:[a,...l.notes.map(c=>c.id===n?{...c,done:!0}:c)]}),`\u5DF2\u5B8C\u6210\uFF0C\u5DF2\u751F\u6210\u4E0B\u6B21\u91CD\u590D\u5907\u5FD8\uFF08${r.replace("T"," ")}\uFF09`,{keepModal:!0,undoAction:()=>At(l=>({...l,notes:l.notes.filter(c=>c.id!==o).map(c=>c.id===n?{...c,done:!1}:c)}),"\u5DF2\u64A4\u9500\u672C\u6B21\u5B8C\u6210")})}else At(r=>({...r,notes:r.notes.map(o=>o.id===n?{...o,done:!o.done}:o)}),"",{keepModal:!0})}});var dm=lt();setInterval(()=>{xe&&(lt()!==dm&&(dm=lt(),pi()),Tl(xe))},3e4);md().then(i=>{xe=i;let e=new URLSearchParams(location.search),t=e.get("page");t==="spaces"||t==="home"?st=t:(t==="0"||t==="1"||t==="2")&&(st=Number(t)),pi(),e.get("action")==="add"&&al(),Hd(),Kr(xe)}).catch(()=>{fm.textContent="\u8BF7\u5141\u8BB8\u6D4F\u89C8\u5668\u4F7F\u7528\u672C\u5730\u5B58\u50A8\u540E\u91CD\u8BD5"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

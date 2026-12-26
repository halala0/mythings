(()=>{var da=null,ei=null,eg=0;function tg(){return da||(da=new Promise((i,e)=>{if(window.textWorker){i(window.textWorker);return}let t=document.createElement("script");t.src="ai/text.js",t.onload=()=>i(window.textWorker),t.onerror=()=>{da=null,e(Error("OCR unavailable"))},document.head.append(t)})),da}function ng(i,e){return new Date(Date.UTC(i,e,0)).getUTCDate()}function to(i,{allowYearMonth:e=!1}={}){let t=String(i??"").trim(),n=t.match(/(?:^|[^\d])(20\d{2})[-/.年](\d{1,2})[-/.月](\d{1,2})日?(?!\d)|(?:^|[^\d])(20\d{2})(\d{2})(\d{2})(?!\d)/);if(n){let[s,r,o]=n[1]?n.slice(1,4):n.slice(4,7),a=`${s}-${r.padStart(2,"0")}-${o.padStart(2,"0")}`,l=new Date(a);return Number.isFinite(+l)&&l.toISOString().startsWith(a)?a:""}if(e){let s=t.match(/(?:^|[^\d])(20\d{2})[-/.年](\d{1,2})月?(?!\d)/);if(s){let r=Number(s[1]),o=Number(s[2]);if(o>=1&&o<=12){let a=ng(r,o);return`${r}-${String(o).padStart(2,"0")}-${String(a).padStart(2,"0")}`}}}return""}var ig=[["\u6570\u7801",/耳机|音箱|相机|电脑|手机|平板|键盘|鼠标|充电|硬盘|路由器|手柄|手表|显示|镜头|麦克风/],["\u7F8E\u5986",/乳液|精华|口红|防晒|面霜|香水|洁面|粉饼|眼霜|面膜|护手霜|化妆/],["\u836F\u54C1",/胶囊|药片|药膏|颗粒剂?|维生素|创可贴|滴眼液|口服液|退烧|感冒/],["\u65E5\u7528",/毛巾|水杯|钥匙|背包|雨伞|收纳|牙刷|洗发|沐浴|纸巾|保温杯|水壶/]];function sg(i){let e={},t=String(i??"").normalize("NFKC").split(/\r?\n/);for(let n of t){let s=n.trim();if(!s)continue;let r=s.replace(/\s+/g,""),o=r.match(/^(?:物品名称|产品名称|商品名称|品名|物品名|ITEM|PRODUCTNAME)[:：]?([\u4e00-\u9fffA-Za-z0-9·()\-]{2,40})$/i),a=r.match(/^(?:存放位置|收纳位置|存放地点|位置|LOCATION)[:：]?([\u4e00-\u9fffA-Za-z0-9·层号()\-]{2,50})$/i),l=r.match(/^(?:分类|类别)[:：]?(数码|美妆|日用|药品|其他)$/);if(o&&(e.item=o[1]),a&&(e.loc=a[1].replace(/抽居/g,"\u62BD\u5C49")),l&&(e.cat=l[1]),/^(?:生产日期|制造日期|出厂日期|MFG|MFD|PRO|PRODUCTIONDATE)/i.test(r))continue;let c=r.match(/(?:购买日期|购买时间|购入日期|购入时间|PURCHASEDATE|DATEOFPURCHASE)[:：.]?(.+)$/i);if(c&&!e.buy){let h=to(c[1],{allowYearMonth:!1});h&&(e.buy=h)}let u=r.match(/(?:到期日期|到期时间|到期日|有效期至|有效期限至|限用日期|保质期至|失效日期|EXPIRYDATE|EXPIRATIONDATE|EXPIRY|EXP|USEBY|BESTBEFORE)[:：.]?(.+)$/i);if(u&&!e.end){let h=to(u[1],{allowYearMonth:!0});h&&(e.end=h)}}if(e.buy&&e.end&&e.buy>e.end&&(delete e.buy,delete e.end),!e.cat&&e.item){for(let[n,s]of ig)if(s.test(e.item)){e.cat=n;break}}return e}async function rg(i){let t=i.naturalWidth||i.width,n=i.naturalHeight||i.height,s=Math.min(1,1200/Math.max(t,n,1)),r=document.createElement("canvas");r.width=Math.max(1,Math.round(t*s)),r.height=Math.max(1,Math.round(n*s));let o=r.getContext("2d");return o.fillStyle="white",o.fillRect(0,0,r.width,r.height),o.drawImage(i,0,0,r.width,r.height),(await new Promise(l=>r.toBlob(l,"image/png"))).arrayBuffer()}function hd(i,e,t,n){if(!ei){let r=URL.createObjectURL(i);ei=new Worker(r),URL.revokeObjectURL(r)}let s=++eg;return new Promise((r,o)=>{let a=()=>{ei?.terminate(),ei=null},l=()=>u({}),c=setTimeout(()=>{a(),u(null,Error("OCR timeout"))},25e3);function u(d,f){clearTimeout(c),n?.removeEventListener("abort",l),ei&&(ei.onmessage=null,ei.onerror=null),f?o(f):r(d)}if(n?.aborted){u({});return}n?.addEventListener("abort",l,{once:!0}),ei.onmessage=({data:d})=>{d.id&&d.id!==s||(d.error?(a(),u(null,Error(d.error))):u(sg(d.text)))},ei.onerror=d=>{a(),u(null,Error(d.message||"OCR worker error"))};let h=e.slice(0);ei.postMessage({id:s,buffer:h,psm:t},[h])})}async function dd(i,e){let[t,n]=await Promise.all([tg(),rg(i)]);if(e?.aborted)return{};let s=await hd(t,n,"6",e);return e?.aborted||Object.keys(s).length>0?s:hd(t,n,"11",e)}var md={};for(let[i,e]of Object.entries({\u6570\u7801:"481\u78C1\u5E26 482\u5F55\u97F3\u673A 485\u5149\u76D8\u673A 487\u624B\u673A 508\u952E\u76D8 527\u53F0\u5F0F\u7535\u8111 528\u7535\u8BDD 530\u7535\u5B50\u949F 531\u7535\u5B50\u624B\u8868 590\u638C\u4E0A\u7535\u8111 592\u786C\u76D8 598\u5BB6\u5EAD\u5F71\u9662 605\u97F3\u4E50\u64AD\u653E\u5668 613\u6E38\u620F\u624B\u67C4 620\u7B14\u8BB0\u672C\u7535\u8111 622\u955C\u5934\u76D6 632\u97F3\u7BB1 650\u9EA6\u514B\u98CE 662\u8C03\u5236\u89E3\u8C03\u5668 664\u663E\u793A\u5668 673\u9F20\u6807 681\u7B14\u8BB0\u672C\u7535\u8111 713\u590D\u5370\u673A 732\u76F8\u673A 742\u6253\u5370\u673A 745\u6295\u5F71\u4EEA 754\u6536\u97F3\u673A 759\u76F8\u673A 761\u9065\u63A7\u5668 782\u663E\u793A\u5668 826\u79D2\u8868 848\u5F55\u97F3\u673A 851\u7535\u89C6\u673A 872\u4E09\u811A\u67B6",\u7F8E\u5986:"551\u7C89\u997C 584\u53D1\u5939 585\u53D1\u80F6 589\u5439\u98CE\u673A 629\u53E3\u7EA2 631\u4E73\u6DB2 711\u9999\u6C34 838\u9632\u6652\u971C 903\u5047\u53D1",\u836F\u54C1:"419\u521B\u53EF\u8D34 648\u836F\u7BB1 720\u836F\u74F6",\u65E5\u7528:"398\u7B97\u76D8 401\u624B\u98CE\u7434 402\u5409\u4ED6 409\u65F6\u949F 411\u56F4\u88D9 412\u5783\u573E\u6876 414\u80CC\u5305 417\u6C14\u7403 418\u5706\u73E0\u7B14 422\u6760\u94C3 429\u68D2\u7403 430\u7BEE\u7403 433\u6CF3\u5E3D 434\u6BDB\u5DFE 438\u70E7\u676F 440\u5564\u9152\u74F6 441\u5564\u9152\u676F 443\u56F4\u5634 445\u6CF3\u8863 446\u6587\u4EF6\u5939 447\u671B\u8FDC\u955C 453\u4E66\u67DC 455\u74F6\u76D6 457\u9886\u7ED3 459\u5185\u8863 462\u626B\u5E1A 463\u6C34\u6876 464\u76AE\u5E26\u6263 470\u8721\u70DB 473\u5F00\u7F50\u5668 474\u5F00\u886B 477\u5DE5\u5177\u7BB1 478\u7EB8\u7BB1 486\u5927\u63D0\u7434 488\u94FE\u6761 492\u6536\u7EB3\u7BB1 493\u62BD\u5C49\u67DC 502\u6728\u5C50 503\u6447\u9152\u58F6 504\u9A6C\u514B\u676F 505\u5496\u5561\u673A 507\u5BC6\u7801\u9501 512\u5F00\u74F6\u5668 514\u9774\u5B50 515\u5E3D\u5B50 518\u5934\u76D4 519\u7BB1\u5B50 521\u7096\u9505 526\u4E66\u684C 529\u7EB8\u5C3F\u88E4 533\u62B9\u5E03 534\u6D17\u7897\u673A 539\u5730\u57AB 543\u54D1\u94C3 544\u7096\u9505 545\u7535\u98CE\u6247 546\u7535\u5409\u4ED6 549\u4FE1\u5C01 550\u5496\u5561\u673A 558\u957F\u7B1B 559\u6298\u53E0\u6905 563\u94A2\u7B14 567\u5E73\u5E95\u9505 572\u9AD8\u811A\u676F 574\u9AD8\u5C14\u592B\u7403 579\u94A2\u7434 587\u9524\u5B50 588\u6D17\u8863\u7BEE 591\u624B\u5E15 593\u53E3\u7434 600\u6302\u94A9 604\u6C99\u6F0F 606\u71A8\u6597 608\u725B\u4ED4\u88E4 610T\u6064 611\u62FC\u56FE 615\u62A4\u819D 618\u6C64\u52FA 619\u706F\u7F69 630\u4FBF\u978B 633\u653E\u5927\u955C 635\u6307\u5357\u9488 638\u8FDE\u88E4\u889C 643\u9762\u5177 647\u91CF\u676F 651\u5FAE\u6CE2\u7089 655\u77ED\u88D9 658\u624B\u5957 659\u6405\u62CC\u7897 671\u5C71\u5730\u8F66 672\u5E10\u7BF7 679\u9879\u94FE 695\u6302\u9501 696\u753B\u7B14 697\u7761\u8863 700\u7EB8\u5DFE 709\u7B14\u888B 710\u5377\u7B14\u5200 719\u5B58\u94B1\u7F50 721\u6795\u5934 722\u4E52\u4E53\u7403 725\u6C34\u58F6 728\u5851\u6599\u888B 735\u96E8\u8863 737\u996E\u6599\u74F6 738\u82B1\u76C6 740\u7535\u94BB 748\u624B\u63D0\u5305 750\u88AB\u5B50 752\u7403\u62CD 760\u51B0\u7BB1 767\u6A61\u76AE 768\u6A44\u6984\u7403 769\u5C3A\u5B50 770\u8FD0\u52A8\u978B 771\u4FDD\u9669\u7BB1 772\u522B\u9488 774\u51C9\u978B 778\u79E4 783\u87BA\u4E1D 784\u87BA\u4E1D\u5200 786\u7F1D\u7EAB\u673A 790\u8D2D\u7269\u7BEE 793\u6D74\u5E3D 797\u7761\u888B 804\u6D17\u624B\u6DB2\u74F6 805\u8DB3\u7403 806\u889C\u5B50 809\u6C64\u7897 811\u53D6\u6696\u5668 813\u9505\u94F2 824\u56F4\u5DFE 828\u6EE4\u7F51 831\u6C99\u53D1 834\u897F\u88C5 836\u592A\u9633\u955C 837\u592A\u9633\u955C 840\u62D6\u628A 841\u536B\u8863 842\u6CF3\u8863 846\u53F0\u706F 849\u8336\u58F6 850\u6BDB\u7ED2\u718A 852\u7F51\u7403 859\u70E4\u9762\u5305\u673A 868\u6258\u76D8 869\u98CE\u8863 879\u96E8\u4F1E 882\u5438\u5C18\u5668 883\u82B1\u74F6 889\u5C0F\u63D0\u7434 890\u6392\u7403 892\u6302\u949F 893\u94B1\u5305 897\u6D17\u8863\u673A 898\u6C34\u74F6 899\u6C34\u58F6 902\u54E8\u5B50 906\u9886\u5E26 907\u9152\u74F6 909\u7092\u9505 910\u6728\u52FA 917\u6F2B\u753B\u4E66 921\u4E66\u7C4D 923\u76D8\u5B50 968\u676F\u5B50 999\u536B\u751F\u7EB8",\u5176\u4ED6:"928\u51B0\u6DC7\u6DCB 930\u9762\u5305 937\u897F\u5170\u82B1 938\u83DC\u82B1 943\u9EC4\u74DC 945\u751C\u6912 947\u8611\u83C7 948\u82F9\u679C 949\u8349\u8393 950\u6A59\u5B50 951\u67E0\u6AAC 953\u83E0\u841D 954\u9999\u8549 957\u77F3\u69B4 963\u62AB\u8428 966\u7EA2\u9152 967\u5496\u5561 987\u7389\u7C73"}))for(let t of e.split(" "))md[parseInt(t,10)]={category:i,name:t.replace(/^\d+/,"")};var fd={453:"\u4E66\u67DC",492:"\u6536\u7EB3\u7BB1",493:"\u62BD\u5C49\u67DC",495:"\u9910\u5177\u67DC",526:"\u4E66\u684C",532:"\u9910\u684C",553:"\u6587\u4EF6\u67DC",564:"\u5367\u5BA4",648:"\u836F\u7BB1",760:"\u51B0\u7BB1",831:"\u5BA2\u5385\u6C99\u53D1",885:"\u8863\u5E3D\u95F4",894:"\u8863\u67DC"},fa=null,ln=null,og=0;function ag(){return fa||(fa=new Promise((i,e)=>{if(window.mythingsWorker){i(window.mythingsWorker);return}let t=document.createElement("script");t.src="ai/offline.js",t.onload=()=>i(window.mythingsWorker),t.onerror=()=>{fa=null,e(Error("\u6A21\u578B\u6587\u4EF6\u4E0D\u53EF\u7528"))},document.head.append(t)})),fa}function no(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d",{willReadFrequently:!0})}function pa(i,e,t){let n=no(e),s=i.naturalWidth||i.width,r=i.naturalHeight||i.height,o=e/Math.max(s,r)*(t?1.12:1),a=t?s*o:e,l=t?r*o:e;n.fillStyle="white",n.fillRect(0,0,e,e),n.drawImage(i,(e-a)/2,(e-l)/2,a,l);let c=n.getImageData(0,0,e,e).data,u=e*e,h=new Float32Array(u*3);for(let d=0;d<3;d++){let f=[.485,.456,.406][d],g=[.229,.224,.225][d];for(let y=0;y<u;y++)h[y+d*u]=(c[y*4+d]/255-f)/g}return h}function pd(i,e){let t=i.naturalWidth||i.width,n=i.naturalHeight||i.height,s=no(t,n);if(s.drawImage(i,0,0),e){let d=no(320),f=d.createImageData(320,320);for(let g=0;g<e.length;g++)f.data[g*4+3]=255*((e[g]-.08)/.84);d.putImageData(f,0,0),s.globalCompositeOperation="destination-in",s.drawImage(d.canvas,0,0,t,n)}let r=s.getImageData(0,0,t,n).data,o=t,a=n,l=0,c=0,u=0;for(let d=0;d<n;d++)for(let f=0;f<t;f++)r[(d*t+f)*4+3]>100&&(o=Math.min(o,f),a=Math.min(a,d),l=Math.max(l,f),c=Math.max(c,d),u++);if(u<t*n*.012||u>t*n*.98)return"";let h=no(l-o+1,c-a+1);return h.drawImage(s.canvas,-o,-a),h.canvas}async function gd(i,e,t){let n=++og,s=no(32);s.drawImage(i,0,0,32,32);let r=s.getImageData(0,0,32,32).data,o=0;for(let h=3;h<r.length;h+=4)r[h]<32&&o++;let a=o>80,c=a?(()=>{let h=pd(i);return h&&e(h.toDataURL("image/webp",.94)),h||i})():i,u=await ag();if(!t?.aborted){if(!ln){let h=URL.createObjectURL(u);ln=new Worker(h),URL.revokeObjectURL(h)}return new Promise((h,d)=>{let f=()=>{ln?.terminate(),ln=null},g=()=>m(),y=setTimeout(()=>{f(),m(null,Error("\u5904\u7406\u8D85\u65F6"))},45e3);function m(v,w){clearTimeout(y),t?.removeEventListener("abort",g),ln&&ln._activeId===n&&(ln.onmessage=null,ln.onerror=null),w?d(w):h(v)}if(t?.aborted){m();return}t?.addEventListener("abort",g,{once:!0}),ln._activeId=n,ln.onerror=v=>{f(),m(null,Error(v.message||"Worker error"))};let p=[];ln.onmessage=({data:v})=>{if(v.id===n){if(v.error){f(),m(null,Error(v.error));return}if(v.mask){let w=pd(i,v.mask);e(w?w.toDataURL("image/webp",.94):""),ln.postMessage({id:n,cls:pa(w||i,224,!0)});return}if(v.scene){let[w,x]=v.ranked[0],S=x>=.55&&fd[w]!==p[0]?.name?fd[w]:"";m({items:p,location:S});return}for(let[w,x]of v.ranked){let S=md[w];S&&x>=.38&&x>=v.ranked[0][1]*.6&&!p.some(M=>M.name===S.name)&&p.push({...S,score:x})}a?m({items:p}):ln.postMessage({id:n,scene:!0,cls:pa(i,224,!1)})}},ln.postMessage(a?{id:n,cls:pa(c,224,!0)}:{id:n,seg:pa(i,320,!1)})})}}var Pn=["\u6570\u7801","\u7F8E\u5986","\u65E5\u7528","\u836F\u54C1","\u5176\u4ED6"],Cl=["\u5934\u6234\u5F0F\u8033\u673A","\u73AB\u7470\u9999\u6C34","\u590D\u53E4\u76F8\u673A","\u6E38\u620F\u624B\u67C4","\u8FD0\u52A8\u624B\u8868","\u5907\u7528\u94A5\u5319","\u65C5\u884C\u80CC\u5305","\u7EF4\u751F\u7D20 C"],Rl=[0,1,0,0,0,2,2,3],_i=["cabffc b7d8ff","ffc7dc ffdbc4","afd7ff 9ce7e6","d1c2fc f3ccf2","ffd395 ffcbad","fae5ac f9d9d3","aae2d3 bce9bc","bdcafb ddd4ff"],Js=["prism","ice","rose","gold"],Qs=["\u8679\u5F69","\u51B0\u6676","\u73AB\u7470","\u9ED1\u91D1"],vs=[{key:"normal",label:"\u6B63\u5E38",badge:"\u{1F7E2}",desc:"\u6B63\u5728\u4F7F\u7528\u6216\u5B58\u653E"},{key:"lent",label:"\u501F\u51FA",badge:"\u{1F7E1}",desc:"\u8BB0\u5F55\u501F\u7ED9\u8C01\u4E0E\u5F52\u8FD8\u65E5\u671F"},{key:"idle",label:"\u95F2\u7F6E",badge:"\u{1F535}",desc:"\u6682\u65F6\u4E0D\u7528"},{key:"used",label:"\u5DF2\u7528\u5B8C",badge:"\u26AA",desc:"\u4FDD\u7559\u5386\u53F2\u8BB0\u5F55"},{key:"archived",label:"\u5DF2\u5F52\u6863",badge:"\u{1F4E6}",desc:"\u6536\u5165\u5386\u53F2\u6536\u85CF\u518C"},{key:"lost",label:"\u627E\u4E0D\u5230",badge:"\u2753",desc:"\u6807\u8BB0\u9057\u5931\u7269\u54C1"}],yd=["\u{1F3E0}","\u{1F6CF}\uFE0F","\u{1F6CB}\uFE0F","\u{1F4DA}","\u{1F373}","\u{1F6AA}","\u{1F457}","\u{1F6C1}","\u{1F4E6}","\u{1F5C4}\uFE0F","\u{1F9F0}","\u{1F48A}"],xd=[{value:0,label:"\u672A\u8BBE\u7F6E"},{value:3,label:"3 \u4E2A\u6708 (3M)"},{value:6,label:"6 \u4E2A\u6708 (6M)"},{value:9,label:"9 \u4E2A\u6708 (9M)"},{value:12,label:"12 \u4E2A\u6708 (12M)"},{value:18,label:"18 \u4E2A\u6708 (18M)"},{value:24,label:"24 \u4E2A\u6708 (24M)"}],js=[{key:"none",label:"\u4E0D\u91CD\u590D",rrule:""},{key:"daily",label:"\u6BCF\u5929",rrule:"FREQ=DAILY"},{key:"weekly",label:"\u6BCF\u5468",rrule:"FREQ=WEEKLY"},{key:"monthly",label:"\u6BCF\u6708",rrule:"FREQ=MONTHLY"},{key:"yearly",label:"\u6BCF\u5E74",rrule:"FREQ=YEARLY"}];function so(i){return js.find(e=>e.key===i)||js[0]}function Al(i,e){if(!i||!e||e<=0)return"";let t=String(i).match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!t)return"";let n=Number(t[1]),s=Number(t[2])-1,r=Number(t[3]),o=n*12+s+Math.round(Number(e)),a=Math.floor(o/12),l=o%12,c=new Date(Date.UTC(a,l+1,0)).getUTCDate(),u=Math.min(r,c);return`${a}-${String(l+1).padStart(2,"0")}-${String(u).padStart(2,"0")}`}function io(i,e){if(!i)return"";let t=Date.parse(i);return Number.isFinite(t)?new Date(t+e*864e5).toISOString().slice(0,10):""}function _d(i,e,t=ht()){if(!e||e==="none")return"";let n=typeof i=="string"&&i.includes("T"),s=typeof i=="string"&&/^\d{4}-\d{2}-\d{2}/.test(i)?i.slice(0,10):t,r=n?i.slice(10):"T09:00",o=s;return e==="daily"?o=io(s,1):e==="weekly"?o=io(s,7):e==="monthly"?o=Al(s,1):e==="yearly"&&(o=Al(s,12)),o?o+r:""}function cg(i,e=30){let t=Number(i?.remindDays);return Number.isFinite(t)&&t>0?Math.min(365,Math.round(t)):Math.max(1,Number(e)||30)}function bt(i,e=30){let t=i?.end||"",n=Number(i?.paoMonths)||0,s=i?.opened&&i?.openedAt&&n>0?Al(i.openedAt,n):"",r="",o="";t&&s?s<=t?(r=s,o="pao"):(r=t,o="package"):s?(r=s,o="pao"):t&&(r=t,o="package");let a=cg(i,e),l=r?io(r,-a):"";return{date:r,source:o,packageEnd:t,paoEnd:s,threshold:a,remindDate:l}}function Yi(i){return vs.find(e=>e.key===i)||vs[0]}function Ki(i,e=30,t=ht()){let n=i.status||"normal",s=bt(i,e);if(n!=="used"&&n!=="archived"&&s.date){let o=Ft(s.date,t);if(o<0)return{key:"expired",label:s.source==="pao"?"\u5F00\u5C01\u5DF2\u8FC7\u671F":"\u5DF2\u8FC7\u671F",badge:"\u{1F534}",raw:n,exp:s};if(o<=s.threshold)return{key:"expiring",label:s.source==="pao"?"\u5F00\u5C01\u4E34\u671F":"\u5373\u5C06\u8FC7\u671F",badge:"\u{1F7E0}",raw:n,exp:s}}return{...Yi(n),raw:n,exp:s}}function vi(){return[{id:"sp-bedroom",name:"\u5367\u5BA4",icon:"\u{1F6CF}\uFE0F",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-nightstand",name:"\u5E8A\u5934\u67DC",icon:"\u{1F5C4}\uFE0F",parentId:"sp-bedroom",hasPhoto:!1,pins:[]},{id:"sp-vanity",name:"\u68B3\u5986\u53F0",icon:"\u{1F5C4}\uFE0F",parentId:"sp-bedroom",hasPhoto:!1,pins:[]},{id:"sp-living",name:"\u5BA2\u5385",icon:"\u{1F6CB}\uFE0F",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-tvstand",name:"\u7535\u89C6\u67DC",icon:"\u{1F5C4}\uFE0F",parentId:"sp-living",hasPhoto:!1,pins:[]},{id:"sp-medbox",name:"\u836F\u7BB1",icon:"\u{1F48A}",parentId:"sp-living",hasPhoto:!1,pins:[]},{id:"sp-study",name:"\u4E66\u623F",icon:"\u{1F4DA}",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-showcase",name:"\u5C55\u793A\u67DC",icon:"\u{1F5C4}\uFE0F",parentId:"sp-study",hasPhoto:!1,pins:[]},{id:"sp-entry",name:"\u7384\u5173",icon:"\u{1F6AA}",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-entry-d1",name:"\u7B2C\u4E00\u5C42\u62BD\u5C49",icon:"\u{1F4E6}",parentId:"sp-entry",hasPhoto:!1,pins:[]},{id:"sp-closet",name:"\u8863\u5E3D\u95F4",icon:"\u{1F457}",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-closet-top",name:"\u9876\u5C42",icon:"\u{1F4E6}",parentId:"sp-closet",hasPhoto:!1,pins:[]}]}function xn(i,e){if(!e||!Array.isArray(i))return"";let t=new Map(i.map(o=>[o.id,o])),n=[],s=t.get(e),r=new Set;for(;s&&!r.has(s.id);)r.add(s.id),n.unshift(s.name),s=s.parentId?t.get(s.parentId):null;return n.join(" \xB7 ")}function ma(i,e){let t=new Set([e]),n=!0;for(;n;){n=!1;for(let s of i||[])s.parentId&&t.has(s.parentId)&&!t.has(s.id)&&(t.add(s.id),n=!0)}return t}function ti(i,e,t){if(!t)return!0;let n=ma(e,t);if(i.spaceId&&n.has(i.spaceId))return!0;let s=xn(e,t);if(!s)return!1;let r=String(i.loc||"").replace(/\s*·\s*/g," \xB7 ").trim();return r===s||r.startsWith(s+" \xB7 ")}var lg=["M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z","M5 10a7 7 0 0 1 14 0q0 6 2 7H3q2-1 2-7M10 21h4","M9 5H5v16h14V5h-4M9 3h6v4H9zM8 13l3 3 5-5","M12 4v16M4 12h16","M18 18l4 4M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0","M12 21S2 15 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8q0 6-10 13Z","M20 10q0 5-8 12Q4 15 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0","M5 5l14 14M19 5 5 19","M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7.4-2.1a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V19a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H5a2 2 0 1 1 0-4h.2a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h.1a1.7 1.7 0 0 0 1-1.5V5a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.1a1.7 1.7 0 0 0 1.5 1H19a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.5 1Z","M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z","M3 7.5 12 3l9 4.5-9 4.5-9-4.5Zm0 4.5 9 4.5 9-4.5M3 16.5 12 21l9-4.5"];function kt(i){return`<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${lg[i]}"/></svg>`}function j(i){return String(i??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function ht(i=0){let e=new Date;return e.setDate(e.getDate()+i),new Date(+e-e.getTimezoneOffset()*6e4).toISOString().slice(0,10)}function Ft(i,e=ht()){return i?Math.round((Date.parse(i)-Date.parse(e))/864e5):1/0}function Wt(i,e=ht()){let t=Ft(i,e);return Number.isFinite(t)?t<0?`\u5DF2\u8FC7\u671F ${Math.abs(t)} \u5929`:t===0?"\u4ECA\u5929\u5230\u671F":`${t} \u5929\u540E\u5230\u671F`:""}function vd(i=new Date().getHours()){return i<6?"\u591C\u6DF1\u4E86":i<11?"\u65E9\u4E0A\u597D":i<14?"\u4E2D\u5348\u597D":i<18?"\u4E0B\u5348\u597D":"\u665A\u4E0A\u597D"}function ga(i,e="model"){return String(i??"").replace(/[<>:"/\\|?*\x00-\x1f]/g,"_").replace(/\s+/g," ").trim().replace(/\.+$/,"").slice(0,80)||e}function Il(i){return!i||i<1024?`${i||0} B`:i<1024*1024?`${(i/1024).toFixed(1)} KB`:`${(i/(1024*1024)).toFixed(2)} MB`}function ya(){let i=[["\u5367\u5BA4 \xB7 \u5E8A\u5934\u67DC","sp-nightstand"],["\u5367\u5BA4 \xB7 \u68B3\u5986\u53F0","sp-vanity"],["\u4E66\u623F \xB7 \u5C55\u793A\u67DC","sp-showcase"],["\u5BA2\u5385 \xB7 \u7535\u89C6\u67DC","sp-tvstand"],["\u5367\u5BA4 \xB7 \u5E8A\u5934\u67DC","sp-nightstand"],["\u7384\u5173 \xB7 \u7B2C\u4E00\u5C42\u62BD\u5C49","sp-entry-d1"],["\u8863\u5E3D\u95F4 \xB7 \u9876\u5C42","sp-closet-top"],["\u5BA2\u5385 \xB7 \u836F\u7BB1","sp-medbox"]];return{version:3,rev:1,next:9,categories:[...Pn],dueThreshold:30,spaces:vi(),notes:[],items:Cl.map((e,t)=>({id:t+1,k:t,name:e,cat:Pn[Rl[t]],loc:i[t][0],spaceId:i[t][1],status:"normal",lentTo:"",returnBy:"",locHistory:[],fav:t===0||t===2,end:t===1?ht(12):t===7?ht(5):"",buy:"",opened:!1,openedAt:"",paoMonths:t===1?12:0,remindDays:0,qty:1,price:"",memo:"",finish:"prism",hasPhoto:!1,hasCut:!1,hasExtra:!1,useCut:!1,photoRev:0,demo:!0}))}}function tn(i){if(!i||typeof i!="string")return null;let e=i.match(/^data:([^;]+);base64,(.+)$/);if(!e)return null;let t=atob(e[2]),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return new Blob([n],{type:e[1]})}function Zi(i){return new Promise((e,t)=>{let n=new FileReader;n.onload=()=>e(String(n.result)),n.onerror=()=>t(n.error),n.readAsDataURL(i)})}async function bs(i,e="image/webp",t=.9){return new Promise((n,s)=>{i.toBlob(r=>{r?n(r):s(Error("Canvas export failed"))},e,t)})}async function ni(i,e=420,t=.85){let n;try{if(i instanceof Blob)n=await createImageBitmap(i);else if(i instanceof HTMLCanvasElement||i instanceof HTMLImageElement){let o=i.naturalWidth||i.width,a=i.naturalHeight||i.height,l=Math.min(1,e/Math.max(o,a,1)),c=document.createElement("canvas");return c.width=Math.max(1,Math.round(o*l)),c.height=Math.max(1,Math.round(a*l)),c.getContext("2d").drawImage(i,0,0,c.width,c.height),await bs(c,"image/webp",t)}else return null;let s=Math.min(1,e/Math.max(n.width,n.height,1)),r=document.createElement("canvas");return r.width=Math.max(1,Math.round(n.width*s)),r.height=Math.max(1,Math.round(n.height*s)),r.getContext("2d").drawImage(n,0,0,r.width,r.height),await bs(r,"image/webp",t)}finally{n?.close()}}var xa=[{key:"aurora",label:"\u6781\u5149\u7D2B",grad:"linear-gradient(135deg, #6849da 0%, #8f7bff 50%, #64c2ff 100%)"},{key:"sunset",label:"\u6696\u65E5\u73AB\u7470",grad:"linear-gradient(135deg, #e86f8c 0%, #f59f7f 55%, #ffd39b 100%)"},{key:"glacier",label:"\u6DF1\u6D77\u51B0\u6676",grad:"linear-gradient(135deg, #275d8c 0%, #4d9cd6 55%, #8ce2ec 100%)"},{key:"obsidian",label:"\u9ED1\u91D1\u5178\u85CF",grad:"linear-gradient(135deg, #161621 0%, #2f2a36 55%, #8c6628 100%)"}];function bd(i){return xa.find(e=>e.key===i)||xa[0]}function _a(i,e={}){let t=i.items||[],n=i.spaces||[],s=i.notes||[],r=t.filter(f=>!f.demo),o=t.some(f=>f.hasPhoto),a=n.some(f=>f.hasPhoto&&(f.pins||[]).length>0),l=t.some(f=>f.opened&&f.paoMonths>0),c=t.some(f=>bt(f).date)&&s.length>0,u=(e.meshCount||0)>0,h=[{id:"first-card",icon:"\u2726",title:"\u521D\u5165\u85CF\u9986",desc:"\u62E5\u6709\u81F3\u5C11 1 \u4EF6\u6536\u85CF\u7269\u54C1",unlocked:t.length>=1,progress:`${Math.min(t.length,1)}/1`},{id:"collector-10",icon:"\u{1F48E}",title:"\u95EA\u5361\u85CF\u5BB6",desc:"\u6536\u85CF\u7269\u54C1\u8FBE\u5230 10 \u4EF6",unlocked:t.length>=10,progress:`${Math.min(t.length,10)}/10`},{id:"photo-maker",icon:"\u{1F4F8}",title:"\u5B9E\u62CD\u5236\u5361\u5E08",desc:"\u4F7F\u7528\u771F\u5B9E\u7167\u7247\u5236\u4F5C\u6536\u85CF\u5361",unlocked:o,progress:o?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210"},{id:"space-architect",icon:"\u{1F3E0}",title:"\u7A7A\u95F4\u89C4\u5212\u5E08",desc:"\u5EFA\u7ACB 5 \u4E2A\u4EE5\u4E0A\u7A7A\u95F4\u5E76\u4E0A\u4F20\u5B9E\u666F\u6807\u6CE8",unlocked:n.length>=5&&a,progress:a?"\u5DF2\u8FBE\u6210":`${n.length} \u7A7A\u95F4`},{id:"pao-keeper",icon:"\u{1F9F4}",title:"\u5F00\u5C01\u671F\u9650\u7BA1\u5BB6",desc:"\u4E3A\u7269\u54C1\u542F\u7528 PAO \u5F00\u5C01\u671F\u9650\u7BA1\u7406",unlocked:l,progress:l?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210"},{id:"time-master",icon:"\u23F0",title:"\u672A\u96E8\u7EF8\u7F2A",desc:"\u540C\u65F6\u7BA1\u7406\u5230\u671F\u7269\u54C1\u4E0E\u5907\u5FD8\u63D0\u9192",unlocked:c,progress:c?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210"},{id:"mesh-creator",icon:"\u{1F9CA}",title:"3D \u9020\u7269\u5E08",desc:"\u901A\u8FC7\u672C\u673A TripoSR \u751F\u6210 3D \u6A21\u578B",unlocked:u,progress:u?`${e.meshCount} \u4E2A`:"\u672A\u8FBE\u6210"},{id:"real-collection",icon:"\u{1F31F}",title:"\u751F\u6D3B\u56FE\u9274",desc:"\u4EB2\u624B\u5F55\u5165 5 \u4EF6\u81EA\u5DF1\u7684\u771F\u5B9E\u7269\u54C1",unlocked:r.length>=5,progress:`${Math.min(r.length,5)}/5`}],d=h.filter(f=>f.unlocked).length;return{list:h,unlockedCount:d,totalCount:h.length}}var ji={mode:"local",endpoint:"https://api.openai.com/v1/chat/completions",model:"gpt-4o-mini",apiKey:""};function Sd(i){return!i||typeof i!="object"?{...ji}:{mode:i.mode==="cloud"?"cloud":"local",endpoint:String(i.endpoint||ji.endpoint),model:String(i.model||ji.model),apiKey:""}}function ug(i){let e=String(i||"").trim(),t=e.match(/```(?:json)?\s*([\s\S]*?)```/i),n=t?t[1].trim():e,s=n.indexOf("{"),r=n.lastIndexOf("}");if(s<0||r<=s)throw Error("\u4E91\u7AEF\u8FD4\u56DE\u672A\u5305\u542B JSON \u5BF9\u8C61");return JSON.parse(n.slice(s,r+1))}function hg(i){let t=i.naturalWidth||i.width||1,n=i.naturalHeight||i.height||1,s=Math.min(1,1024/Math.max(t,n)),r=document.createElement("canvas");return r.width=Math.max(1,Math.round(t*s)),r.height=Math.max(1,Math.round(n*s)),r.getContext("2d").drawImage(i,0,0,r.width,r.height),r.toDataURL("image/jpeg",.85)}function dg(i,e=[]){if(!i||typeof i!="object")return{};let t={};if(typeof i.item=="string"&&i.item.trim()&&(t.item=i.item.trim().slice(0,60)),typeof i.cat=="string"&&e.includes(i.cat.trim())&&(t.cat=i.cat.trim()),typeof i.loc=="string"&&i.loc.trim()&&(t.loc=i.loc.trim().slice(0,100)),typeof i.buy=="string"){let s=to(i.buy,{allowYearMonth:!1});s&&(t.buy=s)}if(typeof i.end=="string"){let s=to(i.end,{allowYearMonth:!0});s&&(t.end=s)}let n=Number(i.paoMonths);return Number.isFinite(n)&&n>0&&n<=60&&(t.paoMonths=Math.round(n)),typeof i.memo=="string"&&i.memo.trim()&&(t.memo=i.memo.trim().slice(0,200)),t}async function Md(i,e,t,n){if(!e||e.mode!=="cloud"||!e.endpoint||!e.apiKey)throw Error("\u4E91\u7AEF AI \u672A\u914D\u7F6E");let s=hg(i),r=["\u4F60\u662F\u4E2A\u4EBA\u7269\u54C1\u6536\u7EB3\u52A9\u624B\u3002\u8BF7\u8BC6\u522B\u56FE\u7247\u4E2D\u7684\u7269\u54C1\u548C\u5305\u88C5\u4FE1\u606F\uFF0C\u4EC5\u8FD4\u56DE JSON \u5BF9\u8C61\uFF0C\u4E0D\u8981\u5305\u542B\u989D\u5916\u89E3\u91CA\u3002","\u5B57\u6BB5\u8BF4\u660E\uFF1A",'- item: \u7269\u54C1\u540D\u79F0\uFF08\u5C3D\u91CF\u5305\u542B\u54C1\u724C\u548C\u5177\u4F53\u578B\u53F7/\u54C1\u540D\uFF0C\u5982 "Sony WH-1000XM5 \u8033\u673A" \u6216 "\u7406\u80A4\u6CC9 B5 \u4FEE\u62A4\u971C"\uFF09',`- cat: \u5FC5\u987B\u4ECE\u4EE5\u4E0B\u5206\u7C7B\u4E2D\u9009\u4E00\u4E2A\uFF1A${t.join("\u3001")}`,"- loc: \u82E5\u56FE\u4E2D\u53EF\u89C1\u5B58\u653E\u4F4D\u7F6E\u6216\u660E\u663E\u573A\u666F\uFF08\u5982\u4E66\u684C/\u8863\u67DC/\u51B0\u7BB1/\u836F\u7BB1\uFF09\u5219\u586B\u5199\uFF0C\u5426\u5219\u7559\u7A7A\u5B57\u7B26\u4E32","- buy: \u4EC5\u5728\u660E\u786E\u6807\u6709\u8D2D\u4E70\u65E5\u671F\u65F6\u586B\u5199 YYYY-MM-DD\uFF08\u4E0D\u8981\u628A\u751F\u4EA7\u65E5\u671F\u586B\u6210\u8D2D\u4E70\u65E5\u671F\uFF09\uFF0C\u5426\u5219\u7559\u7A7A","- end: \u5305\u88C5\u5230\u671F/\u6709\u6548\u671F\u81F3\uFF08YYYY-MM-DD \u6216 YYYY-MM\uFF09\uFF0C\u672A\u770B\u5230\u7559\u7A7A","- paoMonths: \u82E5\u5305\u88C5\u4E0A\u6709 6M/12M/24M \u5F00\u5C01\u56FE\u6807\u5219\u586B\u6570\u5B57\uFF0C\u5426\u5219 0","- memo: \u7B80\u77ED\u89C4\u683C\u6216\u8865\u5145\u8BF4\u660E\uFF08\u5982\u5BB9\u91CF/\u8272\u53F7\uFF09\uFF0C\u672A\u770B\u5230\u7559\u7A7A"].join(`
`),o=n?AbortSignal.any([n,AbortSignal.timeout(25e3)]):AbortSignal.timeout(25e3),a=await fetch(e.endpoint,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e.apiKey}`},body:JSON.stringify({model:e.model||ji.model,temperature:.1,messages:[{role:"user",content:[{type:"text",text:r},{type:"image_url",image_url:{url:s}}]}]}),signal:o});if(!a.ok)throw Error(`\u4E91\u7AEF\u8BC6\u522B\u63A5\u53E3\u8FD4\u56DE HTTP ${a.status}`);let c=(await a.json())?.choices?.[0]?.message?.content||"",u=ug(c);return dg(u,t)}var fg=[["\u7F8E\u5986",/化妆品|护肤品?|彩妆|美妆|面霜|精华|口红|防晒|香水/],["\u836F\u54C1",/药品?|吃药|保健品|维生素|药箱/],["\u6570\u7801",/数码|电子产品?|电器|充电|耳机|相机|手机|电脑/],["\u65E5\u7528",/日用品?|生活用品?|日用|厨具|清洁/]],pg=/我的|家里|屋里|有没有|还有没有|还有|放在哪里|在哪里|在哪儿|在哪|放哪了?|放哪儿了?|在什么地方|什么位置|什么东西|哪些东西|哪些|有没有买|还回来了吗|还了吗|归还了吗|借给朋友的|借给别人的|借出去的?|上次|请问|帮我查一下|帮我找一下|查一下|找一下|看看|一下|一共|总共|多少|多少钱|总价|花了|过期了?|要过期|快过期|即将过期|已过期|下个月|下月|这个月|本月|本周|这周|今天|明天|未完成|待办|备忘|提醒|闲置的?|已用完的?|用完的?|已归档的?|归档的?|找不到的?|丢失的?|遗失的?|里有什么|里面有什么|有什么|的|了|吗|呢|啊|[？?！!，,。.\s]/g,Ed=["\u54EA\u4E9B\u5316\u5986\u54C1\u4E0B\u4E2A\u6708\u8981\u8FC7\u671F\uFF1F","\u501F\u51FA\u53BB\u7684\u4E1C\u897F\u6709\u54EA\u4E9B\uFF1F","\u5367\u5BA4\u91CC\u6709\u4EC0\u4E48\uFF1F","\u5BB6\u91CC\u4E00\u5171\u6709\u591A\u5C11\u4E1C\u897F\uFF1F","\u4ECA\u5929\u6709\u4EC0\u4E48\u5F85\u529E\uFF1F"];function mg(i,e=[]){for(let t of e)if(t&&i.includes(t))return t;for(let[t,n]of fg)if(n.test(i))return t;return""}function wd(i,e=[],t=""){let n=String(i||"").toLowerCase();for(let s of e)s&&(n=n.replaceAll(s.toLowerCase()," "));return t&&(n=n.replaceAll(t.toLowerCase()," ")),n=n.replace(pg," ").trim(),n.split(/\s+/).map(s=>s.trim()).filter(s=>s.length>=1)}function Td(i,e=0){let[t,n]=i.split("-").map(Number),s=t*12+(n-1)+e,r=Math.floor(s/12),o=s%12,a=`${r}-${String(o+1).padStart(2,"0")}-01`,l=new Date(Date.UTC(r,o+1,0)).getUTCDate(),c=`${r}-${String(o+1).padStart(2,"0")}-${String(l).padStart(2,"0")}`;return{start:a,end:c,label:`${r}\u5E74${o+1}\u6708`}}function Pl(i,e,t=[]){if(!e.length)return 0;let n=t.filter(o=>o.link===i.id).map(o=>o.text).join(" "),s=[i.name,i.loc,i.cat,i.memo||"",i.lentTo||"",n].join(" ").toLowerCase(),r=0;for(let o of e)if(i.name.toLowerCase().includes(o))r+=4;else if(s.includes(o))r+=2;else{let a=0;for(let l of o)l.trim()&&s.includes(l)&&a++;o.length>=2&&a>=Math.ceil(o.length*.6)&&(r+=1)}return r}function Ad(i){let e=String(i||"").trim();return e?/[？?]|在哪|放哪|有没有|还有|过期|借出|借给|还回来|找不到|闲置|用完|归档|有什么|多少|多少钱|待办|备忘/.test(e):!1}function Cd(i,e,t=ht()){let n=String(i||"").trim();if(!n)return null;let s=e.items||[],r=e.notes||[],o=e.spaces||[],a=e.dueThreshold||30;if(/待办|备忘|提醒事项|记得做/.test(n)&&!/过期/.test(n)){let m=!/全部|已完成/.test(n),p=r.filter(w=>m?!w.done:!0);return{intent:"notes",answer:p.length?`\u5171\u6709 ${p.length} \u6761${m?"\u672A\u5B8C\u6210\u5F85\u529E":"\u5907\u5FD8"}\uFF1A${p.slice(0,3).map(w=>`\u300C${w.text}\u300D`).join("\u3001")}${p.length>3?" \u7B49":""}`:"\u76EE\u524D\u6CA1\u6709\u672A\u5B8C\u6210\u7684\u5F85\u529E\u5907\u5FD8\u3002",items:[],notes:p}}if(/(一共|总共).*(多少|几件)|花了多少钱|总价值|总金额/.test(n)){let m=s.reduce((w,x)=>w+(Number(x.qty)||1),0),p=s.reduce((w,x)=>{let S=Number(x.price);return Number.isFinite(S)&&S>0?w+S*(Number(x.qty)||1):w},0);return{intent:"summary",answer:`\u5F53\u524D\u5171\u6536\u5F55 ${s.length} \u79CD\u7269\u54C1\uFF08\u5408\u8BA1 ${m} \u4EF6\uFF09\uFF0C\u5206\u5E03\u4E8E ${o.length} \u4E2A\u7A7A\u95F4${p>0?`\uFF0C\u5DF2\u8BB0\u5F55\u603B\u4F30\u503C \xA5${p.toFixed(2)}`:""}\u3002`,items:s.slice(0,4),notes:[]}}let l=mg(n,e.categories||[]);if(/过期|临期|到期|保质期/.test(n)){let m=`${a} \u5929\u5185\u5373\u5C06\u8FC7\u671F\u6216\u5DF2\u8FC7\u671F`,p=(S,M)=>M<=S.threshold;if(/已过期/.test(n))m="\u5DF2\u8FC7\u671F",p=(S,M)=>M<0;else if(/下个月|下月/.test(n)){let S=Td(t,1);m=`${S.label}\uFF08\u4E0B\u4E2A\u6708\uFF09\u5230\u671F`,p=M=>M.date>=S.start&&M.date<=S.end}else if(/这个月|本月/.test(n)){let S=Td(t,0);m=`${S.label}\uFF08\u672C\u6708\uFF09\u5230\u671F`,p=M=>M.date>=S.start&&M.date<=S.end}else/本周|这周|7天|七天/.test(n)&&(m="7 \u5929\u5185\u5230\u671F",p=(S,M)=>M>=0&&M<=7);let v=s.filter(S=>{let M=S.status||"normal";if(M==="used"||M==="archived"||l&&S.cat!==l)return!1;let C=bt(S,a);return C.date?p(C,Ft(C.date,t)):!1}).sort((S,M)=>Ft(bt(S,a).date,t)-Ft(bt(M,a).date,t)),w=l?`\u300C${l}\u300D\u5206\u7C7B\u4E2D`:"";return{intent:"expiry",answer:v.length?`${w}\u5171\u6709 ${v.length} \u4EF6\u7269\u54C1${m}\uFF1A${v.slice(0,4).map(S=>{let M=bt(S,a);return`${S.name}\uFF08${M.date}\uFF0C${Wt(M.date,t)}\uFF09`}).join("\uFF1B")}`:`${w}\u6682\u672A\u53D1\u73B0${m}\u7684\u7269\u54C1\u3002`,items:v,notes:[]}}let c=/借出|借给|还回来|归还/.test(n)?"lent":/找不到|丢了|遗失/.test(n)?"lost":/闲置/.test(n)?"idle":/已用完|用完了/.test(n)?"used":/已归档|归档/.test(n)?"archived":"";if(c){let m=wd(n,[],l),p=s.filter(x=>(x.status||"normal")===c);if(m.length){let x=p.filter(S=>Pl(S,m,r)>0);x.length&&(p=x)}let v=Yi(c);if(c==="lent"){if(p.length)return{intent:"status",answer:`\u5F53\u524D\u6709 ${p.length} \u4EF6\u501F\u51FA\u672A\u8FD8\uFF1A${p.slice(0,4).map(M=>`${M.name}\uFF08${M.lentTo?`\u501F\u7ED9 ${M.lentTo}`:"\u5DF2\u501F\u51FA"}${M.returnBy?`\uFF0C\u9884\u8BA1 ${M.returnBy} \u5F52\u8FD8`:""}\uFF09`).join("\uFF1B")}\u3002`,items:p,notes:[]};let x=m.length?s.filter(S=>Pl(S,m,r)>0):[];if(x.length){let S=x[0];return{intent:"status",answer:`\u300C${S.name}\u300D\u76EE\u524D\u72B6\u6001\u4E3A\u300C${Yi(S.status||"normal").label}\u300D\uFF0C\u5B58\u653E\u5728\u300C${S.loc}\u300D\uFF08\u672A\u6807\u8BB0\u4E3A\u501F\u51FA\uFF09\u3002`,items:x,notes:[]}}return{intent:"status",answer:"\u76EE\u524D\u6CA1\u6709\u6807\u8BB0\u4E3A\u300C\u501F\u51FA\u300D\u7684\u7269\u54C1\u3002",items:[],notes:[]}}return{intent:"status",answer:p.length?`\u72B6\u6001\u4E3A\u300C${v.badge} ${v.label}\u300D\u7684\u7269\u54C1\u5171 ${p.length} \u4EF6\uFF1A${p.slice(0,4).map(x=>x.name).join("\u3001")}`:`\u76EE\u524D\u6CA1\u6709\u72B6\u6001\u4E3A\u300C${v.label}\u300D\u7684\u7269\u54C1\u3002`,items:p,notes:[]}}let u=o.filter(m=>m.name&&n.includes(m.name));if(u.length&&/有什么|放了什么|里面|物品/.test(n)){u.sort((x,S)=>xn(o,S.id).length-xn(o,x.id).length);let m=u[0],p=xn(o,m.id),v=s.filter(x=>ti(x,o,m.id));return{intent:"space",answer:v.length?`\u300C${p}\u300D\u5171\u6709 ${v.length} \u4EF6\u7269\u54C1\uFF1A${v.slice(0,5).map(x=>x.name).join("\u3001")}${v.length>5?" \u7B49":""}\u3002`:`\u300C${p}\u300D\u76EE\u524D\u8FD8\u6CA1\u6709\u6536\u5F55\u7269\u54C1\u3002`,items:v,notes:[]}}let h=wd(n,u.map(m=>m.name),l),f=s.map(m=>({item:m,score:Pl(m,h,r)+(l&&m.cat===l?2:0)+(u.some(p=>ti(m,o,p.id))?2:0)})).filter(m=>m.score>0).sort((m,p)=>p.score-m.score).map(m=>m.item);if(!f.length)return{intent:"lookup",answer:`\u5728\u4F60\u7684\u6536\u85CF\u4E2D\u6CA1\u6709\u627E\u5230\u4E0E\u300C${h.join(" ")||n}\u300D\u5339\u914D\u7684\u7269\u54C1\u3002`,items:[],notes:[]};if(/有没有|还有没有|还有/.test(n)){let m=f.filter(v=>v.status!=="used"&&v.status!=="lost");return{intent:"stock",answer:m.length?`\u6709\uFF01\u627E\u5230 ${m.length} \u4EF6\u53EF\u7528\u7269\u54C1\uFF1A${m.slice(0,3).map(v=>`${v.name}\uFF08\u6570\u91CF ${v.qty||1}\uFF0C\u4F4D\u4E8E\u300C${v.loc}\u300D\uFF09`).join("\uFF1B")}\u3002`:`\u627E\u5230 ${f.length} \u6761\u76F8\u5173\u8BB0\u5F55\uFF0C\u4F46\u72B6\u6001\u5747\u4E3A\u300C\u5DF2\u7528\u5B8C\u300D\u6216\u300C\u627E\u4E0D\u5230\u300D\u3002`,items:f,notes:[]}}let g=f[0];return{intent:"lookup",answer:f.length===1?`\u300C${g.name}\u300D\u5B58\u653E\u5728\u300C${g.loc}\u300D\uFF08\u72B6\u6001\uFF1A${Yi(g.status||"normal").label}\uFF09\u3002`:`\u627E\u5230 ${f.length} \u4EF6\u76F8\u5173\u7269\u54C1\uFF1A${f.slice(0,3).map(m=>`${m.name} \u2192 ${m.loc}`).join("\uFF1B")}${f.length>3?" \u7B49":""}\u3002`,items:f,notes:[]}}function Rd(){return typeof window<"u"&&!!(window.SpeechRecognition||window.webkitSpeechRecognition)}function Id({onInterim:i,onResult:e,onError:t,onEnd:n}={}){let s=window.SpeechRecognition||window.webkitSpeechRecognition;if(!s)return t?.("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u8BED\u97F3\u8F93\u5165"),null;let r=new s;r.lang="zh-CN",r.interimResults=!0,r.maxAlternatives=1;let o="";r.onresult=a=>{let l="";for(let u=a.resultIndex;u<a.results.length;u++){let h=a.results[u][0]?.transcript||"";a.results[u].isFinal?o+=h:l+=h}let c=(o+l).trim();c&&i?.(c),o.trim()&&e?.(o.trim())},r.onerror=a=>{let l=a?.error||"unknown",c={"not-allowed":"\u672A\u83B7\u5F97\u9EA6\u514B\u98CE\u6743\u9650","no-speech":"\u6CA1\u6709\u68C0\u6D4B\u5230\u8BED\u97F3\u8F93\u5165",network:"\u8BED\u97F3\u8BC6\u522B\u9700\u8981\u7F51\u7EDC\u8FDE\u63A5",aborted:""},u=l in c?c[l]:`\u8BED\u97F3\u8BC6\u522B\u5931\u8D25 (${l})`;u&&t?.(u)},r.onend=()=>{n?.(o.trim())};try{r.start()}catch(a){return t?.(a?.message||"\u65E0\u6CD5\u542F\u52A8\u8BED\u97F3\u8BC6\u522B"),null}return()=>{try{r.stop()}catch{}}}var gg="mythings-v1",mt="data",Ss="rollback:last",yg="mythings-sync-v1",va=null,er=null,Pd=`${Date.now()}-${Math.random().toString(36).slice(2,8)}`,Ln=new Map,Ll=new Set,xg=new Set(vs.map(i=>i.key)),_g=new Set(js.map(i=>i.key));function Xt(i){return new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)})}function ro(i){return new Promise((e,t)=>{i.oncomplete=()=>e(),i.onabort=()=>t(i.error||Error("Transaction aborted")),i.onerror=()=>t(i.error||Error("Transaction failed"))})}function Ld(){if(er||typeof BroadcastChannel>"u")return er;try{er=new BroadcastChannel(yg),er.onmessage=({data:i})=>{if(!(!i||i.sender===Pd))for(let e of Ll)e(i)}}catch{er=null}return er}function bi(i){let e=Ld();try{e?.postMessage({sender:Pd,rev:i,at:Date.now()})}catch{}}function Dd(i){return Ld(),Ll.add(i),()=>Ll.delete(i)}async function Bt(){if(va)return va;let i=indexedDB.open(gg,1);return i.onupgradeneeded=()=>{i.result.objectStoreNames.contains(mt)||i.result.createObjectStore(mt)},va=await Xt(i),va}function be(i,e){return`${i}:${e}`}function zn(i,e){return Ln.get(be(i,e))||""}function _n(i,e,t){let n=be(i,e),s=Ln.get(n);if(s&&URL.revokeObjectURL(s),t instanceof Blob){let r=URL.createObjectURL(t);return Ln.set(n,r),r}return Ln.delete(n),""}function vg(i){for(let e of["photo","cut","thumb","extra"]){let t=be(e,i),n=Ln.get(t);n&&(URL.revokeObjectURL(n),Ln.delete(t))}}function bg(i){let e=be("space-photo",i),t=Ln.get(e);t&&(URL.revokeObjectURL(t),Ln.delete(e))}function Sg(){for(let i of Ln.values())URL.revokeObjectURL(i);Ln.clear()}async function wt(i){let t=(await Bt()).transaction(mt,"readonly");return Xt(t.objectStore(mt).get(i))}async function Nd(i,e){let n=(await Bt()).transaction(mt,"readwrite");n.objectStore(mt).put(e,i),await ro(n)}async function ii(i,e=[]){let s=(await Bt()).transaction(mt,"readonly").objectStore(mt),r=[];for(let o of i)if(!(!o.hasPhoto&&!o.hasCut))for(let a of["thumb","cut","photo"]){if(a==="cut"&&!o.hasCut)continue;let l=be(a,o.id);Ln.has(l)||r.push(Xt(s.get(l)).then(c=>{c instanceof Blob&&_n(a,o.id,c)}).catch(()=>{}))}for(let o of e){if(!o.hasPhoto)continue;let a=be("space-photo",o.id);Ln.has(a)||r.push(Xt(s.get(a)).then(l=>{l instanceof Blob&&_n("space-photo",o.id,l)}).catch(()=>{}))}await Promise.all(r)}async function Ji(i,e){let t=zn(i,e);if(t)return t;let n=await wt(be(i,e));return n instanceof Blob?_n(i,e,n):""}function qt(i){let e=Array.isArray(i.categories)&&i.categories.length?[...new Set(i.categories.map(g=>String(g).trim()).filter(Boolean))]:[...Pn],t=Number.isFinite(Number(i.dueThreshold))&&Number(i.dueThreshold)>0?Math.min(365,Math.max(1,Math.round(Number(i.dueThreshold)))):30,n=Array.isArray(i.spaces)&&i.spaces.length?i.spaces.map(g=>({id:String(g.id),name:String(g.name||"\u672A\u547D\u540D\u7A7A\u95F4"),icon:String(g.icon||"\u{1F4E6}"),parentId:g.parentId?String(g.parentId):null,hasPhoto:!!g.hasPhoto,updatedAt:String(g.updatedAt||"2026-01-01T00:00:00.000Z"),pins:Array.isArray(g.pins)?g.pins.map(y=>({id:String(y.id),x:Math.max(0,Math.min(1,Number(y.x)||.5)),y:Math.max(0,Math.min(1,Number(y.y)||.5)),label:String(y.label||""),childSpaceId:y.childSpaceId?String(y.childSpaceId):"",itemId:Number(y.itemId)||0})):[]})):vi(),s=Array.isArray(i.items)?i.items.map(g=>({...g,uid:String(g.uid||`item-${g.id}`),updatedAt:String(g.updatedAt||"2026-01-01T00:00:00.000Z"),owner:String(g.owner||"\u6211"),shared:g.shared!==!1,finish:g.finish||"prism",status:xg.has(g.status)?g.status:"normal",lentTo:String(g.lentTo||""),returnBy:String(g.returnBy||""),spaceId:g.spaceId?String(g.spaceId):"",locHistory:Array.isArray(g.locHistory)?g.locHistory.slice(-30):[],qty:Number.isFinite(Number(g.qty))&&Number(g.qty)>=0?Number(g.qty):1,unit:String(g.unit||""),minQty:Math.max(0,Math.min(9999,Math.round(Number(g.minQty)||0))),price:g.price??"",memo:g.memo??"",buy:g.buy||"",end:g.end||"",opened:!!g.opened,openedAt:String(g.openedAt||""),paoMonths:Math.max(0,Math.min(120,Math.round(Number(g.paoMonths)||0))),remindDays:Math.max(0,Math.min(365,Math.round(Number(g.remindDays)||0))),hasPhoto:!!(g.hasPhoto||g.photo),hasCut:!!(g.hasCut||g.cut),hasExtra:!!g.hasExtra,useCut:!!(g.useCut&&(g.hasCut||g.cut)),photoRev:Number(g.photoRev)||0})):[],r=Array.isArray(i.notes)?i.notes.map(g=>({...g,uid:String(g.uid||`note-${g.id}`),updatedAt:String(g.updatedAt||"2026-01-01T00:00:00.000Z"),repeat:_g.has(g.repeat)?g.repeat:"none",visibility:["private","family","member"].includes(g.visibility)?g.visibility:"private",visibleTo:String(g.visibleTo||"")})):[],o=i.theme==="dark"||i.theme==="light"?i.theme:"auto",a={title:String(i.album?.title||"\u6211\u7684\u6536\u85CF"),subtitle:String(i.album?.subtitle||"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361"),cover:String(i.album?.cover||"aurora")},l={mode:i.aiConfig?.mode==="cloud"?"cloud":"local",endpoint:String(i.aiConfig?.endpoint||"https://api.openai.com/v1/chat/completions"),model:String(i.aiConfig?.model||"gpt-4o-mini"),apiKey:String(i.aiConfig?.apiKey||"")},c={mode:["lan","webdav","custom"].includes(i.syncConfig?.mode)?i.syncConfig.mode:"lan",url:String(i.syncConfig?.url||"http://127.0.0.1:47831/sync/snapshot"),username:String(i.syncConfig?.username||""),password:String(i.syncConfig?.password||""),token:String(i.syncConfig?.token||""),lastSyncAt:String(i.syncConfig?.lastSyncAt||"")},u=Array.isArray(i.family?.members)&&i.family.members.length?[...new Set(i.family.members.map(g=>String(g).trim()).filter(Boolean))]:["\u6211","\u5BB6\u4EBA"],h={name:String(i.family?.name||"\u6211\u7684\u5BB6"),activeMember:String(i.family?.activeMember||u[0]||"\u6211"),members:u},d={items:i.tombstones?.items&&typeof i.tombstones.items=="object"?{...i.tombstones.items}:{},notes:i.tombstones?.notes&&typeof i.tombstones.notes=="object"?{...i.tombstones.notes}:{},spaces:i.tombstones?.spaces&&typeof i.tombstones.spaces=="object"?{...i.tombstones.spaces}:{}},f=s.reduce((g,y)=>Math.max(g,Number(y.id)||0),0);return{version:3,rev:Math.max(1,Number(i.rev)||1),next:Math.max(Number(i.next)||1,f+1),categories:e,dueThreshold:t,notificationsEnabled:!!i.notificationsEnabled,theme:o,album:a,aiConfig:l,syncConfig:c,family:h,tombstones:d,spaces:n,items:s,notes:r}}async function Ud(){let i=await Bt(),e=await wt(1);if(!e){let o=ya();return await Nd(1,o),o}let t=e.version!==3,n=[],s=[];for(let o of e.items||[]){let a={...o};if(typeof a.photo=="string"&&a.photo.startsWith("data:")){t=!0;let l=tn(a.photo);if(l){n.push([be("photo",a.id),l]);let c=await ni(l).catch(()=>null);c&&n.push([be("thumb",a.id),c]),a.hasPhoto=!0}delete a.photo}else"photo"in a&&(t=!0,delete a.photo);if(typeof a.cut=="string"&&a.cut.startsWith("data:")){t=!0;let l=tn(a.cut);l&&(n.push([be("cut",a.id),l]),a.hasCut=!0),delete a.cut}else"cut"in a&&(t=!0,delete a.cut);s.push(a)}let r=qt({...e,items:s});if(t){let o=i.transaction(mt,"readwrite"),a=o.objectStore(mt);for(let[l,c]of n)a.put(c,l);a.put(r,1),await ro(o);for(let[l,c]of n){let[u,h]=l.split(":");_n(u,Number(h),c)}}return await ii(r.items,r.spaces),r}async function Dl(i){let e=await wt(1);if(!e)return null;let t=qt(e);return t.rev<=i?null:(await ii(t.items,t.spaces),t)}async function Fd(i,e={}){let{mediaChanges:t=null,spaceMediaChange:n=null}=e,s=await Bt(),r=await new Promise((o,a)=>{let l=s.transaction(mt,"readwrite"),c=l.objectStore(mt),u=null,h=[],d=[];l.oncomplete=()=>o({state:u,removedItemIds:h,removedSpaceIds:d}),l.onabort=()=>a(l.error||Error("Transaction aborted")),l.onerror=()=>a(l.error||Error("Transaction failed"));let f=c.get(1);f.onsuccess=()=>{try{let g=f.result?qt(f.result):ya(),y=i(g),m=qt({...y,rev:(g.rev||0)+1}),p=new Date().toISOString(),v=new Map(m.items.map(S=>[S.id,S])),w=new Set(m.notes.map(S=>S.id)),x=new Set(m.spaces.map(S=>S.id));for(let S of g.items){let M=v.get(S.id);M?(S.photoRev!==M.photoRev||S.hasPhoto!==M.hasPhoto||S.hasCut!==M.hasCut)&&c.delete(be("mesh",S.id)):(h.push(S.id),S.uid&&(m.tombstones.items[S.uid]=p),c.delete(be("photo",S.id)),c.delete(be("cut",S.id)),c.delete(be("thumb",S.id)),c.delete(be("extra",S.id)),c.delete(be("mesh",S.id)))}for(let S of g.notes)!w.has(S.id)&&S.uid&&(m.tombstones.notes[S.uid]=p);for(let S of g.spaces)x.has(S.id)||(d.push(S.id),m.tombstones.spaces[S.id]=p,c.delete(be("space-photo",S.id)));if(t&&t.id!=null){let{id:S,photo:M,cut:C,thumb:P,extra:_}=t;M===null?c.delete(be("photo",S)):M instanceof Blob&&c.put(M,be("photo",S)),C===null?c.delete(be("cut",S)):C instanceof Blob&&c.put(C,be("cut",S)),P===null?c.delete(be("thumb",S)):P instanceof Blob&&c.put(P,be("thumb",S)),_===null?c.delete(be("extra",S)):_ instanceof Blob&&c.put(_,be("extra",S))}if(n&&n.spaceId){let{spaceId:S,photo:M}=n;M===null?c.delete(be("space-photo",S)):M instanceof Blob&&c.put(M,be("space-photo",S))}c.put(m,1),u=m}catch(g){l.abort(),a(g)}}});for(let o of r.removedItemIds)vg(o);for(let o of r.removedSpaceIds)bg(o);if(t&&t.id!=null){let{id:o,photo:a,cut:l,thumb:c,extra:u}=t;a!==void 0&&_n("photo",o,a),l!==void 0&&_n("cut",o,l),c!==void 0&&_n("thumb",o,c),u!==void 0&&_n("extra",o,u)}if(n&&n.spaceId){let{spaceId:o,photo:a}=n;a!==void 0&&_n("space-photo",o,a)}return await ii(r.state.items,r.state.spaces),bi(r.state.rev),r.state}async function Bd(i){let n=(await Bt()).transaction(mt,"readonly").objectStore(mt),[s,r,o,a,l]=await Promise.all([Xt(n.get(be("photo",i))),Xt(n.get(be("cut",i))),Xt(n.get(be("thumb",i))),Xt(n.get(be("extra",i))),Xt(n.get(be("mesh",i)))]);return{photo:s,cut:r,thumb:o,extra:a,mesh:l}}async function Od(i,e,t){let n=await Bt(),s=await new Promise((r,o)=>{let a=n.transaction(mt,"readwrite"),l=a.objectStore(mt),c=null;a.oncomplete=()=>r(c),a.onabort=()=>o(a.error||Error("Restore aborted")),a.onerror=()=>o(a.error||Error("Restore failed"));let u=l.get(1);u.onsuccess=()=>{let h=u.result?qt(u.result):ya(),d=new Set(h.items.map(y=>y.id)),f=i.filter(y=>!d.has(y.id)),g=h.notes.map(y=>e.has(y.id)&&y.link===0?{...y,link:e.get(y.id)}:y);c=qt({...h,rev:(h.rev||0)+1,items:[...f,...h.items],notes:g});for(let[y,m]of t)m.photo instanceof Blob&&l.put(m.photo,be("photo",y)),m.cut instanceof Blob&&l.put(m.cut,be("cut",y)),m.thumb instanceof Blob&&l.put(m.thumb,be("thumb",y)),m.extra instanceof Blob&&l.put(m.extra,be("extra",y)),m.mesh instanceof ArrayBuffer&&l.put(m.mesh,be("mesh",y));l.put(c,1)}});for(let[r,o]of t)o.photo instanceof Blob&&_n("photo",r,o.photo),o.cut instanceof Blob&&_n("cut",r,o.cut),o.thumb instanceof Blob&&_n("thumb",r,o.thumb),o.extra instanceof Blob&&_n("extra",r,o.extra);return bi(s.rev),s}async function kd(i){return wt(be("mesh",i))}async function zd(i,e){let n=(await Bt()).transaction(mt,"readwrite"),s=n.objectStore(mt),o=(await Xt(s.get(1)))?.items?.find(a=>a.id===i.id);if(!o||o.photoRev!==i.photoRev||!o.hasPhoto)throw n.abort(),Error("\u7167\u7247\u5DF2\u66F4\u6362\u6216\u7269\u54C1\u5DF2\u5220\u9664");s.put(e,be("mesh",i.id)),await ro(n)}async function Hd(){let t=(await Bt()).transaction(mt,"readonly").objectStore(mt),n=await Xt(t.getAllKeys()),s=0,r=0,o=0,a=0;for(let l of n){if(typeof l!="string"||l===Ss)continue;let c=await Xt(t.get(l));l.startsWith("mesh:")&&c instanceof ArrayBuffer?(a++,o+=c.byteLength):c instanceof Blob&&(r++,s+=c.size)}return{photoCount:r,photoBytes:s,meshCount:a,meshBytes:o}}async function Vd(){let e=(await Bt()).transaction(mt,"readwrite"),t=e.objectStore(mt),n=await Xt(t.getAllKeys()),s=0;for(let r of n)typeof r=="string"&&r.startsWith("mesh:")&&(t.delete(r),s++);return await ro(e),s}async function Gd(){let t=(await Bt()).transaction(mt,"readonly").objectStore(mt),n=await Xt(t.getAllKeys()),s=[],r=null;for(let o of n){if(o===Ss)continue;let a=await Xt(t.get(o));o===1?r=a:typeof o=="string"&&s.push([o,a])}return{savedAt:new Date().toISOString(),state:r,media:s}}async function $d(){let i=await Gd();return i&&i.state&&await Nd(Ss,i),i}async function Wd(){let i=await wt(Ss);return!i||!i.state?null:{savedAt:i.savedAt,itemCount:i.state.items?.length||0,noteCount:i.state.notes?.length||0}}async function Nl(i,e,{saveRollback:t=!0}={}){let n=t?await Gd():null,s=await Bt(),r=await wt(1),o=Math.max(Number(r?.rev)||1,Number(i.rev)||1)+1,a=qt({...i,rev:o}),l=s.transaction(mt,"readwrite"),c=l.objectStore(mt),u=await Xt(c.getAllKeys());for(let h of u)h!==Ss&&c.delete(h);n&&n.state&&c.put(n,Ss);for(let[h,d]of e)c.put(d,h);return c.put(a,1),await ro(l),Sg(),await ii(a.items,a.spaces),bi(a.rev),a}async function Xd(){let i=await wt(Ss);if(!i||!i.state)throw Error("\u6CA1\u6709\u53EF\u56DE\u6EDA\u7684\u81EA\u52A8\u5907\u4EFD");return Nl(i.state,i.media||[],{saveRollback:!1})}var ba="http://127.0.0.1:47831",Mg={idle:"\u5C31\u7EEA",starting:"\u6B63\u5728\u542F\u52A8\u5EFA\u6A21\u8FDB\u7A0B\u2026",loading_model:"\u6B63\u5728\u52A0\u8F7D TripoSR \u6743\u91CD\u2026",reconstructing:"\u6B63\u5728\u8FDB\u884C\u5355\u56FE 3D \u91CD\u5EFA\u2026",extracting_mesh:"\u6B63\u5728\u63D0\u53D6\u4E09\u7EF4\u7F51\u683C\u4E0E\u5E73\u6ED1\u2026",exporting:"\u6B63\u5728\u5BFC\u51FA GLB \u6A21\u578B\u2026",cancelling:"\u6B63\u5728\u53D6\u6D88\u2026"};function qd(i,e){let t=Mg[i]||"\u6B63\u5728\u672C\u673A\u5EFA\u6A21\u2026";return e>0?`${t} (${Math.round(e)}s)`:t}function oo(){return new Promise((i,e)=>{let t=document.createElement("script");t.onload=()=>{t.remove(),window.localModelKey?i(window.localModelKey):e(Error("\u542F\u52A8\u670D\u52A1"))},t.onerror=()=>{t.remove(),e(Error("\u542F\u52A8\u670D\u52A1"))},t.src="local3d/session.js?v="+Date.now(),document.head.append(t)})}async function Ul(){try{let i=await fetch(`${ba}/health`,{signal:AbortSignal.timeout(1500)});return i.ok?await i.json():{ok:!1}}catch{return{ok:!1}}}async function Yd(){let i=await oo();return(await fetch(`${ba}/cancel`,{method:"POST",headers:{"X-Mythings":i},signal:AbortSignal.timeout(5e3)})).ok}async function Kd(){let i=await oo();return(await fetch(`${ba}/shutdown`,{method:"POST",headers:{"X-Mythings":i},signal:AbortSignal.timeout(5e3)})).ok}async function Zd(i,{onProgress:e,signal:t}={}){let n=await oo(),s=(i.hasCut?await wt(be("cut",i.id)):null)||await wt(be("photo",i.id));if(!(s instanceof Blob))throw Error("\u627E\u4E0D\u5230\u7269\u54C1\u7167\u7247\u6570\u636E");let r=null;typeof e=="function"&&(r=setInterval(async()=>{let l=await Ul();l.ok&&l.busy&&e(l.stage,l.elapsed)},1200));let o=t?AbortSignal.any([t,AbortSignal.timeout(25e4)]):AbortSignal.timeout(25e4);try{let a=await fetch(`${ba}/generate`,{method:"POST",headers:{"X-Mythings":n},body:s,signal:o});if(!a.ok)throw a.status===499?Error("\u5DF2\u53D6\u6D88\u5EFA\u6A21"):a.status===409?Error("\u6B63\u5728\u751F\u6210\u5176\u4ED6\u6A21\u578B\uFF0C\u8BF7\u7A0D\u5019"):a.status===403?Error("\u542F\u52A8\u670D\u52A1"):a.status===504?Error("\u5EFA\u6A21\u8D85\u65F6\uFF0C\u8BF7\u68C0\u67E5\u663E\u5B58\u6216\u91CD\u8BD5"):Error("\u5EFA\u6A21\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7167\u7247\u548C\u663E\u5B58\u540E\u91CD\u8BD5");let l=await a.arrayBuffer();if(l.byteLength<12||new DataView(l).getUint32(0)!==1735152710)throw Error("\u6A21\u578B\u6570\u636E\u5F02\u5E38");return await zd(i,l),l}finally{r&&clearInterval(r)}}var Ma={mode:"lan",url:"http://127.0.0.1:47831/sync/snapshot",username:"",password:"",token:"",includeMeshes:!1,lastSyncAt:""};function Jd(i){return!i||typeof i!="object"?{...Ma}:{mode:["lan","webdav","custom"].includes(i.mode)?i.mode:"lan",url:String(i.url||Ma.url),username:String(i.username||""),password:"",token:"",includeMeshes:!!i.includeMeshes,lastSyncAt:String(i.lastSyncAt||"")}}function un(i){let e=Date.parse(i||"");return Number.isFinite(e)?e:0}function Sa(i,e){return un(i)>=un(e)?i:e}function Si(i,e,t){let n=i?.[e];return n?un(n)>=un(t):!1}function Fl(i,e,t=90){let n=Date.now()-t*864e5,s={},r=new Set([...Object.keys(i||{}),...Object.keys(e||{})]);for(let o of r){let a=i?.[o],l=e?.[o],c=a&&l?Sa(a,l):a||l;c&&un(c)>=n&&(s[o]=c)}return s}function wg(i){if(typeof i!="string"||!i.length)return null;let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.byteLength<12||new DataView(t.buffer).getUint32(0)!==1735152710?null:t.buffer}function jd(i,e){let t=Fl(i.tombstones?.items,e.tombstones?.items),n=Fl(i.tombstones?.notes,e.tombstones?.notes),s=Fl(i.tombstones?.spaces,e.tombstones?.spaces),r=un(i.syncConfig?.lastSyncAt),o=Math.max(Number(i.next)||1,...(i.items||[]).map(A=>Number(A.id)||0),0)+1,a=new Map((i.items||[]).map(A=>[A.uid||`legacy-${A.id}`,A])),l=new Map((e.items||[]).map(A=>[A.uid||`legacy-${A.id}`,A])),c=new Set([...a.keys(),...l.keys()]),u=[],h=new Map,d=[],f=[],g={addedItems:0,updatedItems:0,deletedItems:0,addedNotes:0,updatedNotes:0,updatedSpaces:0,deletedSpaces:0,conflicts:0};for(let A of c){let L=a.get(A),D=l.get(A);if(L&&D){let F=Sa(L.updatedAt,D.updatedAt);if(Si(t,A,F)){g.deletedItems++;continue}let $=un(L.updatedAt),V=un(D.updatedAt);r>0&&$>r&&V>r&&(L.name!==D.name||L.loc!==D.loc||L.status!==D.status)&&f.push({uid:A,localName:L.name,remoteName:D.name,winner:V>$?"remote":"local"}),V>$||V===$&&`${D.name}|${D.loc}`>`${L.name}|${L.loc}`?(u.push({...D,id:L.id,uid:A}),h.set(D.id,L.id),d.push({remoteId:D.id,targetId:L.id}),g.updatedItems++):(u.push({...L,uid:A}),h.set(D.id,L.id))}else if(L){if(Si(t,A,L.updatedAt)){g.deletedItems++;continue}u.push({...L,uid:A})}else if(D){if(Si(t,A,D.updatedAt))continue;let F=o++;u.push({...D,id:F,uid:A,demo:!1}),h.set(D.id,F),d.push({remoteId:D.id,targetId:F}),g.addedItems++}}u.sort((A,L)=>un(L.updatedAt)-un(A.updatedAt)||L.id-A.id);let y=new Map((i.notes||[]).map(A=>[A.uid||`note-${A.id}`,A])),m=new Map((e.notes||[]).map(A=>[A.uid||`note-${A.id}`,A])),p=new Set([...y.keys(),...m.keys()]),v=[],w=Date.now(),x=new Set;for(let A of p){let L=y.get(A),D=m.get(A),F=null;if(L&&D){let $=Sa(L.updatedAt,D.updatedAt);if(Si(n,A,$))continue;un(D.updatedAt)>un(L.updatedAt)?(F={...D,id:L.id,uid:A,link:h.get(D.link)||L.link||0},g.updatedNotes++):F={...L,uid:A}}else if(L){if(Si(n,A,L.updatedAt))continue;F={...L,uid:A}}else if(D){if(Si(n,A,D.updatedAt))continue;let $=D.id;(!$||x.has($))&&($=w++),F={...D,id:$,uid:A,link:h.get(D.link)||0},g.addedNotes++}F&&(x.has(F.id)&&(F.id=w++),x.add(F.id),v.push(F))}let S=new Map((i.spaces||vi()).map(A=>[A.id,A])),M=new Map((e.spaces||[]).map(A=>[A.id,A])),C=new Set([...S.keys(),...M.keys()]),P=[],_=[];for(let A of C){let L=S.get(A),D=M.get(A);if(L&&D){let F=Sa(L.updatedAt,D.updatedAt);if(Si(s,A,F)){g.deletedSpaces++;continue}let $=un(L.updatedAt),V=un(D.updatedAt);V>$||V===$&&D.name>L.name?(P.push({...D}),D.hasPhoto&&_.push(A),g.updatedSpaces++):P.push({...L})}else if(L){if(Si(s,A,L.updatedAt)){g.deletedSpaces++;continue}P.push({...L})}else if(D){if(Si(s,A,D.updatedAt))continue;P.push({...D}),D.hasPhoto&&_.push(A),g.updatedSpaces++}}g.conflicts=f.length;let T=[...new Set([...i.categories||[],...e.categories||[]])],N=[...new Set([...i.family?.members||["\u6211","\u5BB6\u4EBA"],...e.family?.members||[]])];return{state:{...i,version:3,next:o,categories:T,spaces:P.length?P:vi(),family:{...i.family||{name:"\u6211\u7684\u5BB6",activeMember:"\u6211"},members:N},tombstones:{items:t,notes:n,spaces:s},items:u,notes:v},remoteMediaToCopy:d,remoteSpacePhotosToCopy:_,conflicts:f,stats:g}}async function Tg(i){let e={"Content-Type":"application/json"};if(i.mode==="lan")if(i.token)e.Authorization=`Bearer ${i.token}`;else{let t=await oo().catch(()=>"");t&&(e["X-Mythings"]=t)}else i.mode==="webdav"?(i.username||i.password)&&(e.Authorization="Basic "+btoa(unescape(encodeURIComponent(`${i.username}:${i.password}`)))):i.mode==="custom"&&i.token&&(e.Authorization=`Bearer ${i.token}`);return e}async function Qd(i,e,{includeMeshes:t}={}){let n=String(e?.url||"").trim();if(!n)throw Error("\u8BF7\u5148\u914D\u7F6E\u540C\u6B65\u5730\u5740");let s=t!==void 0?!!t:!!e.includeMeshes,r=await Tg(e),o=null,a=await fetch(n,{method:"GET",headers:r,signal:AbortSignal.timeout(25e3)});if(a.status===200){let x=await a.text();if(x.trim()){let S=JSON.parse(x);o=Bl(S)}}else if(a.status!==404)throw Error(`\u62C9\u53D6\u8FDC\u7AEF\u540C\u6B65\u6570\u636E\u5931\u8D25\uFF08HTTP ${a.status}\uFF09`);let l=await wt(1),c=l?qt(l):i;o&&await $d();let u=c,h={addedItems:0,updatedItems:0,deletedItems:0,addedNotes:0,updatedNotes:0,updatedSpaces:0,deletedSpaces:0,conflicts:0},d=[];if(o){let x=jd(c,{...o,items:o.items,notes:o.notes,spaces:o.spaces||[],tombstones:o.tombstones||{items:{},notes:{},spaces:{}}});u=x.state,h=x.stats;for(let{remoteId:S,targetId:M}of x.remoteMediaToCopy){let C=o.media?.[String(S)];if(C){if(C.photo){let P=tn(C.photo);if(P){d.push([be("photo",M),P]);let _=await ni(P).catch(()=>null);_&&d.push([be("thumb",M),_])}}if(C.cut){let P=tn(C.cut);P&&d.push([be("cut",M),P])}if(C.extra){let P=tn(C.extra);P&&d.push([be("extra",M),P])}if(s&&C.mesh){let P=wg(C.mesh);P&&d.push([be("mesh",M),P])}}}for(let S of x.remoteSpacePhotosToCopy){let M=o.spaceMedia?.[S];if(M){let C=tn(M);C&&d.push([be("space-photo",S),C])}}}let f=qt({...u,rev:(c.rev||1)+1,syncConfig:{...e,includeMeshes:s}}),g=await tr(f,{includeMeshes:s});if(o)for(let{remoteId:x,targetId:S}of jd(c,{...o,items:o.items,notes:o.notes,spaces:o.spaces||[],tombstones:o.tombstones||{items:{},notes:{},spaces:{}}}).remoteMediaToCopy){let M=o.media?.[String(x)];M&&!g.media[String(S)]&&(g.media[String(S)]=s?M:{photo:M.photo,cut:M.cut,extra:M.extra})}let y=await fetch(n,{method:"PUT",headers:r,body:JSON.stringify(g),signal:AbortSignal.timeout(45e3)});if(!y.ok)throw Error(`\u4E0A\u4F20\u540C\u6B65\u5FEB\u7167\u5931\u8D25\uFF08HTTP ${y.status}\uFF09\uFF0C\u672C\u5730\u540C\u6B65\u65F6\u95F4\u672A\u66F4\u65B0`);let m=qt({...f,syncConfig:{...e,includeMeshes:s,lastSyncAt:new Date().toISOString()}}),v=(await Bt()).transaction("data","readwrite"),w=v.objectStore("data");for(let[x,S]of d)w.put(S,x);return w.put(m,1),await new Promise((x,S)=>{v.oncomplete=x,v.onabort=()=>S(v.error||Error("\u540C\u6B65\u5199\u5165\u672C\u5730\u5931\u8D25")),v.onerror=()=>S(v.error||Error("\u540C\u6B65\u5199\u5165\u672C\u5730\u5931\u8D25"))}),await ii(m.items,m.spaces),bi(m.rev),{state:m,stats:h,createdRemote:!o}}var Eg=new Set([1,2,3]);function Ag(i){let e=new Uint8Array(i),t=[],n=32768;for(let s=0;s<e.length;s+=n)t.push(String.fromCharCode(...e.subarray(s,s+n)));return btoa(t.join(""))}function ef(i){if(typeof i!="string"||!i.length)throw Error("3D \u6A21\u578B\u7F16\u7801\u6570\u636E\u4E3A\u7A7A");let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);if(t.byteLength<12||new DataView(t.buffer).getUint32(0)!==1735152710)throw Error("3D \u6A21\u578B\u4E8C\u8FDB\u5236\u5934\u6821\u9A8C\u5931\u8D25");return t.buffer}function Mi(i,e){if(typeof i!="string"||!/^data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+$/.test(i))throw Error(`\u5907\u4EFD\u5A92\u4F53\u6587\u4EF6\u635F\u574F\uFF08${e}\uFF09`);let t=tn(i);if(!t||t.size===0)throw Error(`\u65E0\u6CD5\u89E3\u7801\u5907\u4EFD\u56FE\u7247\uFF08${e}\uFF09`);return t}async function tr(i,{includeMeshes:e=!1}={}){let t={},n={},s=0,r=0;for(let a of i.items){let l={};if(a.hasPhoto){let c=await wt(be("photo",a.id));c instanceof Blob&&(l.photo=await Zi(c),s++)}if(a.hasCut){let c=await wt(be("cut",a.id));c instanceof Blob&&(l.cut=await Zi(c),s++)}if(a.hasExtra){let c=await wt(be("extra",a.id));c instanceof Blob&&(l.extra=await Zi(c),s++)}if(e){let c=await wt(be("mesh",a.id));c instanceof ArrayBuffer&&(l.mesh=Ag(c),r++)}Object.keys(l).length&&(t[String(a.id)]=l)}for(let a of i.spaces||[]){if(!a.hasPhoto)continue;let l=await wt(be("space-photo",a.id));l instanceof Blob&&(n[String(a.id)]=await Zi(l),s++)}let o={...i,aiConfig:Sd(i.aiConfig),syncConfig:Jd(i.syncConfig)};return{format:"mythings-backup",version:3,exportedAt:new Date().toISOString(),meta:{itemCount:i.items.length,noteCount:i.notes.length,spaceCount:(i.spaces||[]).length,mediaCount:s,meshCount:r},state:o,media:t,spaceMedia:n}}function Bl(i){if(!i||typeof i!="object"||Array.isArray(i))throw Error("\u5907\u4EFD\u6587\u4EF6\u683C\u5F0F\u65E0\u6548\uFF08\u975E JSON \u5BF9\u8C61\uFF09");if(i.format!=="mythings-backup")throw Error("\u4E0D\u662F\u6709\u6548\u7684 mythings \u5907\u4EFD\u6587\u4EF6\uFF08format \u4E0D\u5339\u914D\uFF09");if(typeof i.version!="number"||!Eg.has(i.version))throw Error(`\u4E0D\u652F\u6301\u7684\u5907\u4EFD\u7248\u672C\uFF1A${String(i.version??"\u7F3A\u5931")}\uFF08\u4EC5\u652F\u6301 v1\uFF5Ev3\uFF09`);if(!i.state||typeof i.state!="object"||Array.isArray(i.state))throw Error("\u5907\u4EFD\u4E2D\u7F3A\u5C11 state \u6570\u636E");if(!Array.isArray(i.state.items))throw Error("\u5907\u4EFD\u4E2D\u7F3A\u5C11\u7269\u54C1\u5217\u8868 items");let e=i.state.items.map((c,u)=>{if(!c||typeof c!="object"||Array.isArray(c))throw Error(`\u5907\u4EFD\u6570\u636E\u635F\u574F\uFF1A\u7B2C ${u+1} \u6761\u7269\u54C1\u4E0D\u662F\u6709\u6548\u5BF9\u8C61`);let h=Number(c.id);if(!Number.isInteger(h)||h<=0)throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u6761\u7269\u54C1\u7F3A\u5C11\u6709\u6548 id`);if(typeof c.name!="string"||!c.name.trim())throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u6761\u7269\u54C1\u7F3A\u5C11\u540D\u79F0`);if(typeof c.loc!="string")throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u6761\u7269\u54C1\u7F3A\u5C11\u4F4D\u7F6E\u5B57\u6BB5`);return{...c,id:h}});if(i.state.notes!==void 0&&!Array.isArray(i.state.notes))throw Error("\u5907\u4EFD\u4E2D notes \u5B57\u6BB5\u683C\u5F0F\u65E0\u6548");let t=(i.state.notes||[]).map((c,u)=>{if(!c||typeof c!="object"||typeof c.text!="string")throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u6761\u5907\u5FD8\u683C\u5F0F\u9519\u8BEF`);return{...c}});if(i.state.spaces!==void 0&&!Array.isArray(i.state.spaces))throw Error("\u5907\u4EFD\u4E2D spaces \u5B57\u6BB5\u683C\u5F0F\u65E0\u6548");let n=Array.isArray(i.state.spaces)?i.state.spaces.map((c,u)=>{if(!c||typeof c!="object"||!c.id||typeof c.name!="string")throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u4E2A\u7A7A\u95F4\u683C\u5F0F\u9519\u8BEF`);return{...c}}):null;if(i.meta&&typeof i.meta=="object"){if(typeof i.meta.itemCount=="number"&&i.meta.itemCount!==e.length)throw Error(`\u5907\u4EFD\u5B8C\u6574\u6027\u6821\u9A8C\u5931\u8D25\uFF1A\u58F0\u660E ${i.meta.itemCount} \u4EF6\u7269\u54C1\uFF0C\u5B9E\u9645\u4E3A ${e.length} \u4EF6`);if(typeof i.meta.noteCount=="number"&&i.meta.noteCount!==t.length)throw Error(`\u5907\u4EFD\u5B8C\u6574\u6027\u6821\u9A8C\u5931\u8D25\uFF1A\u58F0\u660E ${i.meta.noteCount} \u6761\u5907\u5FD8\uFF0C\u5B9E\u9645\u4E3A ${t.length} \u6761`)}if(i.media!==void 0&&(typeof i.media!="object"||Array.isArray(i.media)))throw Error("\u5907\u4EFD\u4E2D media \u5B57\u6BB5\u683C\u5F0F\u65E0\u6548");let s=i.media||{},r=0,o=0;for(let[c,u]of Object.entries(s)){if(!u||typeof u!="object")throw Error(`\u5907\u4EFD\u5A92\u4F53\u7D22\u5F15 #${c} \u635F\u574F`);u.photo!==void 0&&(Mi(u.photo,`\u7269\u54C1#${c}\u539F\u56FE`),r++),u.cut!==void 0&&(Mi(u.cut,`\u7269\u54C1#${c}\u62A0\u56FE`),r++),u.extra!==void 0&&(Mi(u.extra,`\u7269\u54C1#${c}\u9644\u56FE`),r++),u.mesh!==void 0&&(ef(u.mesh),o++)}let a=i.spaceMedia&&typeof i.spaceMedia=="object"?i.spaceMedia:{};for(let[c,u]of Object.entries(a))Mi(u,`\u7A7A\u95F4#${c}\u7167\u7247`),r++;let l=Array.isArray(i.state.categories)&&i.state.categories.length?[...new Set(i.state.categories.map(c=>String(c).trim()).filter(Boolean))]:[...Pn];return{version:i.version,exportedAt:typeof i.exportedAt=="string"?i.exportedAt:"",items:e,notes:t,spaces:n,family:i.state.family||null,tombstones:i.state.tombstones||{items:{},notes:{}},categories:l,dueThreshold:Number(i.state.dueThreshold)||30,media:s,spaceMedia:a,summary:{itemCount:e.length,noteCount:t.length,spaceCount:n?n.length:0,imageCount:r,meshCount:o,sampleNames:e.slice(0,5).map(c=>c.name)}}}function tf(i){let e;try{e=JSON.parse(i)}catch{throw Error("\u5907\u4EFD\u6587\u4EF6\u4E0D\u662F\u5408\u6CD5\u7684 JSON \u6587\u672C")}return Bl(e)}function Cg(i,e){let t=Math.max(i.next||1,...i.items.map(f=>Number(f.id)||0),0)+1,n=new Map,s=[];for(let f of e.items){let g=t++;n.set(f.id,g),s.push({...f,id:g,demo:!1})}let r=new Set(i.notes.map(f=>f.id)),o=Date.now(),a=e.notes.map(f=>{let g=f.id;return(!g||r.has(g))&&(g=o++),r.add(g),{...f,id:g,link:f.link&&n.has(f.link)?n.get(f.link):0}}),l=i.spaces||vi(),c=new Set(l.map(f=>f.id)),u=[...l],h=[];for(let f of e.spaces||[])c.has(f.id)||(u.push({...f}),c.add(f.id),h.push(f.id));let d=[...new Set([...i.categories,...e.categories])];return{state:{...i,version:3,next:t,categories:d,spaces:u,items:[...s,...i.items],notes:[...a,...i.notes]},idMap:n,addedSpaceIds:h}}async function nf(i,e,t="merge"){let n=[],s=async(g,y)=>{let m=e.media[String(g)];if(m){if(m.photo){let p=Mi(m.photo,`\u7269\u54C1#${g}\u539F\u56FE`);n.push([be("photo",y),p]);let v=await ni(p).catch(()=>null);v&&n.push([be("thumb",y),v])}m.cut&&n.push([be("cut",y),Mi(m.cut,`\u7269\u54C1#${g}\u62A0\u56FE`)]),m.extra&&n.push([be("extra",y),Mi(m.extra,`\u7269\u54C1#${g}\u9644\u56FE`)]),m.mesh&&n.push([be("mesh",y),ef(m.mesh)])}};if(t==="replace"){if(e.items.length===0&&i.items.length>0)throw Error("\u62D2\u7EDD\u7528\u7A7A\u7269\u54C1\u5907\u4EFD\u8986\u76D6\u73B0\u6709\u6570\u636E\uFF0C\u8BF7\u68C0\u67E5\u5907\u4EFD\u6587\u4EF6");for(let p of e.items)await s(p.id,p.id);for(let[p,v]of Object.entries(e.spaceMedia||{}))n.push([be("space-photo",p),Mi(v,`\u7A7A\u95F4#${p}`)]);let y={version:3,next:e.items.reduce((p,v)=>Math.max(p,Number(v.id)||0),0)+1,categories:e.categories,dueThreshold:e.dueThreshold,spaces:e.spaces||vi(),items:e.items,notes:e.notes};return{state:await Nl(y,n,{saveRollback:!0}),importedItems:e.items.length,importedNotes:e.notes.length}}let r=await wt(1),o=r?qt(r):i,{state:a,idMap:l,addedSpaceIds:c}=Cg(o,e);for(let[g,y]of l.entries())await s(g,y);for(let g of c){let y=e.spaceMedia?.[g];y&&n.push([be("space-photo",g),Mi(y,`\u7A7A\u95F4#${g}`)])}let u=qt({...a,rev:(o.rev||1)+1}),d=(await Bt()).transaction("data","readwrite"),f=d.objectStore("data");for(let[g,y]of n)f.put(y,g);return f.put(u,1),await new Promise((g,y)=>{d.oncomplete=g,d.onabort=()=>y(d.error||Error("\u5BFC\u5165\u5931\u8D25\uFF0C\u5B58\u50A8\u7A7A\u95F4\u53EF\u80FD\u4E0D\u8DB3")),d.onerror=()=>y(d.error||Error("\u5BFC\u5165\u5931\u8D25"))}),await ii(u.items,u.spaces),bi(u.rev),{state:u,importedItems:e.items.length,importedNotes:e.notes.length}}function nr(i){return String(i??"").replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n")}function wa(i){let e=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//mythings//Local Inventory//ZH","CALSCALE:GREGORIAN"],t=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z");for(let n of i.items){let s=n.status||"normal";if(s==="used"||s==="archived")continue;let r=bt(n,i.dueThreshold||30);if(!r.date)continue;let o=r.date.replace(/-/g,""),a=r.source==="pao"?"[\u5F00\u5C01\u5230\u671F]":"[\u5230\u671F]";e.push("BEGIN:VEVENT",`UID:mythings-item-${n.id}@local`,`DTSTAMP:${t}`,`DTSTART;VALUE=DATE:${o}`,`SUMMARY:${nr(`${a} ${n.name}`)}`,`LOCATION:${nr(n.loc)}`,`DESCRIPTION:${nr(`\u5206\u7C7B\uFF1A${n.cat}${r.source==="pao"?`
\u5F00\u5C01\u65E5\u671F\uFF1A${n.openedAt}\uFF08${n.paoMonths}\u4E2A\u6708\uFF09`:""}${n.memo?`
\u5907\u6CE8\uFF1A`+n.memo:""}`)}`,"END:VEVENT")}for(let n of i.notes){if(n.done||!n.when)continue;let s=n.when.replace(/[-:]/g,"")+"00",r=i.items.find(a=>a.id===n.link),o=so(n.repeat);e.push("BEGIN:VEVENT",`UID:mythings-note-${n.id}@local`,`DTSTAMP:${t}`,`DTSTART:${s}`,...o.rrule?[`RRULE:${o.rrule}`]:[],`SUMMARY:${nr(`[\u5907\u5FD8] ${n.text}`)}`,...r?[`LOCATION:${nr(r.loc)}`]:[],`DESCRIPTION:${nr(r?`\u5173\u8054\u7269\u54C1\uFF1A${r.name}`:"mythings \u5907\u5FD8")}`,"END:VEVENT")}return e.push("END:VCALENDAR"),e.join(`\r
`)+`\r
`}function Ms(i,e){let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}function Ta(){return`mythings-backup-${ht()}.json`}var sf=[{key:"private",label:"\u{1F512} \u4EC5\u81EA\u5DF1\u53EF\u89C1"},{key:"family",label:"\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5BB6\u5EAD\u5171\u4EAB"},{key:"member",label:"\u{1F464} \u6307\u5B9A\u6210\u5458\u53EF\u89C1"}];function Ol(i,{targetMember:e=""}={}){let t=i.items||[],n=i.notes||[],s=t.filter(c=>c.shared!==!1),r=t.length-s.length,o=new Set(s.map(c=>c.id)),a=n.filter(c=>{let u=c.visibility||"private";return!(u==="private"||u==="member"&&e&&c.visibleTo&&c.visibleTo!==e||c.link&&!o.has(c.link))}),l=n.length-a.length;return{sharedItems:s,sharedNotes:a,excludedPrivateItems:r,excludedPrivateNotes:l}}async function rf(i,{sharedBy:e="",targetMember:t=""}={}){let n=i.family?.name||"\u6211\u7684\u5BB6",s=e||i.family?.activeMember||"\u6211",{sharedItems:r,sharedNotes:o}=Ol(i,{targetMember:t}),a={};for(let l of r){let c={};if(l.hasPhoto){let u=await wt(be("photo",l.id));u instanceof Blob&&(c.photo=await Zi(u))}if(l.hasCut){let u=await wt(be("cut",l.id));u instanceof Blob&&(c.cut=await Zi(u))}Object.keys(c).length&&(a[String(l.id)]=c)}return{format:"mythings-family-share",version:1,exportedAt:new Date().toISOString(),familyName:n,sharedBy:s,targetMember:t||"",members:i.family?.members||["\u6211","\u5BB6\u4EBA"],spaces:i.spaces||[],categories:i.categories||[],items:r,notes:o,media:a}}function of(i){if(!i||typeof i!="object"||i.format!=="mythings-family-share")throw Error("\u4E0D\u662F\u6709\u6548\u7684 mythings \u5BB6\u5EAD\u5171\u4EAB\u5305");if(i.version!==1)throw Error(`\u4E0D\u652F\u6301\u7684\u5BB6\u5EAD\u5171\u4EAB\u5305\u7248\u672C\uFF1A${i.version}`);if(!Array.isArray(i.items))throw Error("\u5BB6\u5EAD\u5171\u4EAB\u5305\u7F3A\u5C11\u7269\u54C1\u5217\u8868");for(let[e,t]of i.items.entries())if(!t||typeof t!="object"||!t.name||typeof t.loc!="string")throw Error(`\u5BB6\u5EAD\u5171\u4EAB\u5305\u7B2C ${e+1} \u4EF6\u7269\u54C1\u6570\u636E\u4E0D\u5B8C\u6574`);return i}function Rg(i,e){let t=of(e),n=Math.max(Number(i.next)||1,...(i.items||[]).map(y=>Number(y.id)||0),0)+1,s=[...i.items||[]],r=new Map(s.map((y,m)=>[y.uid||`legacy-${y.id}`,m])),o=new Map,a=[],l=0,c=0;for(let y of t.items){let m=y.uid||`family-${t.sharedBy}-${y.id}`,p=r.get(m),v=y.owner||t.sharedBy||"\u5BB6\u4EBA";if(p!==void 0){let w=s[p];if(w.shared===!1)continue;let x=Date.parse(y.updatedAt||"")||0,S=Date.parse(w.updatedAt||"")||0;o.set(y.id,w.id),x>=S&&(s[p]={...y,id:w.id,uid:m,owner:v,shared:!0,demo:!1},a.push({remoteId:y.id,targetId:w.id}),c++)}else{let w=n++;s.unshift({...y,id:w,uid:m,owner:v,shared:!0,demo:!1}),r.clear(),s.forEach((x,S)=>r.set(x.uid||`legacy-${x.id}`,S)),o.set(y.id,w),a.push({remoteId:y.id,targetId:w}),l++}}let u=new Map((i.spaces||[]).map(y=>[y.id,y]));for(let y of t.spaces||[])y?.id&&!u.has(y.id)&&u.set(y.id,y);let h=new Set((i.notes||[]).map(y=>y.uid||`note-${y.id}`)),d=[...i.notes||[]],f=Date.now();for(let y of t.notes||[]){let m=y.uid||`fnote-${y.id}`;h.has(m)||(h.add(m),d.unshift({...y,id:f++,uid:m,visibility:y.visibility==="member"?"member":"family",link:y.link&&o.has(y.link)?o.get(y.link):0}))}let g=[...new Set([...i.family?.members||["\u6211","\u5BB6\u4EBA"],...t.members||[],t.sharedBy].filter(Boolean))];return{state:{...i,version:3,next:n,categories:[...new Set([...i.categories||[],...t.categories||[]])],spaces:[...u.values()],family:{name:i.family?.name||t.familyName||"\u6211\u7684\u5BB6",activeMember:i.family?.activeMember||"\u6211",members:g},items:s,notes:d},mediaJobs:a,stats:{added:l,updated:c,sharedBy:t.sharedBy||"\u5BB6\u4EBA"}}}async function af(i,e){let t=JSON.parse(e),n=of(t),{state:s,mediaJobs:r,stats:o}=Rg(i,n),a=[];for(let{remoteId:d,targetId:f}of r){let g=n.media?.[String(d)];if(g){if(g.photo){let y=tn(g.photo);if(y){a.push([be("photo",f),y]);let m=await ni(y).catch(()=>null);m&&a.push([be("thumb",f),m])}}if(g.cut){let y=tn(g.cut);y&&a.push([be("cut",f),y])}}}let l=qt({...s,rev:(i.rev||1)+1}),u=(await Bt()).transaction("data","readwrite"),h=u.objectStore("data");for(let[d,f]of a)h.put(f,d);return h.put(l,1),await new Promise((d,f)=>{u.oncomplete=d,u.onabort=()=>f(u.error||Error("\u5BFC\u5165\u5BB6\u5EAD\u5171\u4EAB\u5305\u5931\u8D25")),u.onerror=()=>f(u.error||Error("\u5BFC\u5165\u5BB6\u5EAD\u5171\u4EAB\u5305\u5931\u8D25"))}),await ii(l.items,l.spaces),bi(l.rev),{state:l,stats:o}}function cf(){return`mythings-family-${ht()}.json`}var Ig=60,ws=null,zl=new Set;typeof window<"u"&&(window.addEventListener("beforeinstallprompt",i=>{i.preventDefault(),ws=i;for(let e of zl)e(!0)}),window.addEventListener("appinstalled",()=>{ws=null;for(let i of zl)i(!1)}));function ir(){if(typeof window>"u")return"node";let i=window.Capacitor;if(i&&typeof i.getPlatform=="function"){let e=i.getPlatform();if(e==="android"||e==="ios")return e}return typeof matchMedia=="function"&&(matchMedia("(display-mode: standalone)").matches||window.navigator?.standalone)?"pwa":location.protocol==="file:"?"file":"web"}function sr(){let i=ir();return i==="android"||i==="ios"}function lf(){return!!ws}async function uf(){if(!ws)return"unavailable";ws.prompt();let i=await ws.userChoice;ws=null;for(let e of zl)e(!1);return i?.outcome||"dismissed"}function Ea(i="light"){try{let e=window.Capacitor?.Plugins?.Haptics;if(e?.impact){e.impact({style:i==="medium"?"MEDIUM":"LIGHT"});return}typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(i==="medium"?18:10)}catch{}}function hf(i){try{let e=window.Capacitor?.Plugins?.App;if(e?.addListener)return e.addListener("backButton",i)}catch{}return null}async function df(){if(typeof navigator>"u"||!("serviceWorker"in navigator)||location.protocol!=="http:"&&location.protocol!=="https:"||sr())return null;try{return await navigator.serviceWorker.register("./sw.js",{scope:"./"})}catch{return null}}function kl(i,e){let t=2166136261,n=String(i);for(let r=0;r<n.length;r++)t^=n.charCodeAt(r),t=Math.imul(t,16777619);let s=(t>>>0)%2147483e3+1;for(;e.has(s);)s=s>=2147483e3?1:s+1;return e.add(s),s}function ao(i,e=ht(),t=Date.parse(`${e}T09:00:00`)){let n=[],s=new Set,r=new Map((i.items||[]).map(a=>[a.id,a]));for(let a of i.items||[]){let l=a.status||"normal";if(l==="used"||l==="archived")continue;let c=a.uid||`item-${a.id}`,u=bt(a,i.dueThreshold||30);if(u.date){let h=Ft(u.date,e),d=a.cat==="\u836F\u54C1"?"\u{1F48A}":a.cat==="\u7F8E\u5986"?"\u{1F9F4}":"\u23F3",f=u.source==="pao"?"\u5F00\u5C01\u4F7F\u7528\u671F":"\u6709\u6548\u671F",y=`${h<=u.threshold?e:u.remindDate||u.date}T09:00`,m=h<0;n.push({id:kl(`expiry:${c}:${u.date}`,s),key:`expiry:${c}:${u.date}`,kind:"expiry",at:y,title:m?`${d} \u7269\u54C1\u5DF2\u8FC7\u671F`:`${d} \u7269\u54C1\u5373\u5C06\u8FC7\u671F`,body:`${a.name}\uFF08${f}\uFF09${Wt(u.date,e)}
\u5B58\u653E\u4F4D\u7F6E\uFF1A${a.loc}`,itemId:a.id,urgent:h<=7,isPast:m})}if(l==="lent"&&a.returnBy){let h=Ft(a.returnBy,e),d=io(a.returnBy,-3),f=h>3&&d>=e?d:a.returnBy>=e?a.returnBy:e;n.push({id:kl(`lent:${c}:${a.returnBy}`,s),key:`lent:${c}:${a.returnBy}`,kind:"lent",at:`${f}T10:00`,title:"\u{1F7E1} \u501F\u51FA\u5F52\u8FD8\u63D0\u9192",body:`${a.name}\uFF08\u501F\u7ED9 ${a.lentTo||"\u670B\u53CB"}\uFF09\u9884\u8BA1 ${a.returnBy} \u5F52\u8FD8`,itemId:a.id,urgent:h<=3,isPast:h<0})}}for(let a of i.notes||[]){if(a.done||!a.when)continue;let l=Date.parse(a.when);if(!Number.isFinite(l))continue;let c=a.uid||`note-${a.id}`,u=a.link?r.get(a.link):null,h=l<t&&(!a.repeat||a.repeat==="none");n.push({id:kl(`note:${c}:${a.when}`,s),key:`note:${c}:${a.when}`,kind:"note",at:a.when,repeat:a.repeat||"none",title:"\u{1F4DD} mythings \u5907\u5FD8\u63D0\u9192",body:u?`${a.text}
\u5173\u8054\u7269\u54C1\uFF1A${u.name}\uFF08${u.loc}\uFF09`:a.text,noteId:a.id,urgent:l<=t+864e5,isPast:h})}n.sort((a,l)=>Number(a.isPast)-Number(l.isPast)||a.at.localeCompare(l.at));let o=0;for(let a of n)a.isPast?a.scheduleState="past":o<Ig?(a.scheduleState="scheduled",o++):a.scheduleState="deferred";return n}async function ff(i){let e=window.Capacitor?.Plugins?.LocalNotifications,t=ao(i,ht(),Date.now()),n=t.filter(r=>r.scheduleState==="scheduled"),s=t.filter(r=>r.scheduleState==="deferred").length;if(!e)return{mode:ir(),scheduled:n.length,deferred:s,total:t.length};try{let r=await e.getPending();if(r?.notifications?.length&&await e.cancel({notifications:r.notifications.map(c=>({id:c.id}))}),!i.notificationsEnabled)return{mode:"native",scheduled:0,deferred:0,total:t.length};if((await e.requestPermissions())?.display!=="granted")return{mode:"native",scheduled:0,deferred:s,total:t.length,denied:!0};let a=Date.now(),l=n.map(c=>{let u=new Date(c.at);if(!Number.isFinite(u.getTime())||u.getTime()<=a&&(!c.repeat||c.repeat==="none"))return null;let h=u.getTime()<=a?new Date(a+6e4):u,d=c.repeat==="daily"?{every:"day"}:c.repeat==="weekly"?{every:"week"}:c.repeat==="monthly"?{every:"month"}:c.repeat==="yearly"?{every:"year"}:{};return{id:c.id,title:c.title,body:c.body,schedule:{at:h,allowWhileIdle:!0,...d}}}).filter(Boolean);return l.length&&await e.schedule({notifications:l}),{mode:"native",scheduled:l.length,deferred:s,total:t.length}}catch{return{mode:"native",scheduled:0,deferred:s,total:t.length,error:!0}}}var pf="mythings-notified-v1";function Qi(){return sr()?!!window.Capacitor?.Plugins?.LocalNotifications:typeof Notification<"u"&&location.protocol!=="file:"}function Hl(){return sr()?"native":Qi()?Notification.permission:"unsupported"}async function Vl(){return sr()?(await window.Capacitor?.Plugins?.LocalNotifications?.requestPermissions?.())?.display==="granted"?"granted":"denied":Qi()?Notification.permission==="granted"?"granted":Notification.requestPermission():"unsupported"}async function rr(i){if(sr())return ff(i);let e=Gl(i);return{mode:ir(),dispatched:e}}function Pg(){try{let i=JSON.parse(localStorage.getItem(pf)||"{}");return i.day!==ht()?new Set:new Set(Array.isArray(i.ids)?i.ids:[])}catch{return new Set}}function Lg(i){try{localStorage.setItem(pf,JSON.stringify({day:ht(),ids:[...i]}))}catch{}}function Aa(){return!Qi()||Notification.permission!=="granted"?!1:(new Notification("mythings \u63D0\u9192\u6D4B\u8BD5",{body:"\u684C\u9762\u63D0\u9192\u5DF2\u5F00\u542F\uFF01\u9875\u9762\u8FD0\u884C\u65F6\u5C06\u81EA\u52A8\u63A8\u9001\u7269\u54C1\u5230\u671F\u4E0E\u5907\u5FD8\u63D0\u9192\u3002"}),!0)}function Gl(i){if(!i?.notificationsEnabled||!Qi()||Notification.permission!=="granted")return 0;let e=Pg(),t=new Date,n=0;for(let s of i.items||[]){let r=s.status||"normal";if(r==="used"||r==="archived")continue;let o=bt(s,i.dueThreshold||30);if(!o.date)continue;let a=Ft(o.date);if(a>o.threshold)continue;let l=`item:${s.id}:${o.date}`;if(e.has(l))continue;e.add(l);let c=s.cat==="\u836F\u54C1"?"\u{1F48A}":s.cat==="\u7F8E\u5986"?"\u{1F9F4}":"\u23F3",u=a<0?`${c} \u7269\u54C1\u5DF2\u8FC7\u671F`:`${c} \u7269\u54C1\u5373\u5C06\u8FC7\u671F`,h=o.source==="pao"?"\u5F00\u5C01\u4F7F\u7528\u671F":"\u6709\u6548\u671F";new Notification(u,{body:`${s.name}\uFF08${h}\uFF09${Wt(o.date)}
\u5B58\u653E\u4F4D\u7F6E\uFF1A${s.loc}`}),n++}for(let s of i.notes||[]){if(s.done||!s.when)continue;let r=Date.parse(s.when);if(!Number.isFinite(r)||r>t.getTime())continue;let o=`note:${s.id}:${s.when}`;if(e.has(o))continue;e.add(o);let a=(i.items||[]).find(l=>l.id===s.link);new Notification("\u{1F4DD} mythings \u5907\u5FD8\u63D0\u9192",{body:a?`${s.text}
\u5173\u8054\u7269\u54C1\uFF1A${a.name}\uFF08${a.loc}\uFF09`:s.text}),n++}return n>0&&Lg(e),n}function Dg(i){let{modal:e,getState:t,openModal:n,toast:s}=i,r=t(),o=r.family?.members||["\u6211","\u5BB6\u4EBA"],a=l=>{let c=Ol(r,{targetMember:l});n("\u786E\u8BA4\u5BFC\u51FA\u5BB6\u5EAD\u5171\u4EAB\u5305",`<div class="settings">
        <section class="settingGroup">
          <h3>\u9690\u79C1\u4FDD\u62A4\u6838\u5BF9</h3>
          <label>\u63A5\u6536\u6210\u5458\u7B5B\u9009\uFF08\u9009\u586B\uFF09
            <select id="shareTargetMember">
              <option value="">\u5168\u90E8\u5BB6\u5EAD\u6210\u5458</option>
              ${o.map(u=>`<option value="${j(u)}" ${l===u?"selected":""}>\u53D1\u9001\u7ED9\uFF1A${j(u)}</option>`).join("")}
            </select>
          </label>
          <div class="field"><span>\u5C06\u5171\u4EAB\u7684\u7269\u54C1</span><b>${c.sharedItems.length} \u4EF6\uFF08\u5DF2\u81EA\u52A8\u6392\u9664 ${c.excludedPrivateItems} \u4EF6\u79C1\u5BC6\u7269\u54C1\uFF09</b></div>
          <div class="field"><span>\u5C06\u5171\u4EAB\u7684\u5907\u5FD8</span><b>${c.sharedNotes.length} \u6761\uFF08\u5DF2\u81EA\u52A8\u6392\u9664 ${c.excludedPrivateNotes} \u6761\u79C1\u4EBA\u5907\u5FD8\uFF09</b></div>
          ${c.sharedItems.length?`<p class="scanHelp" style="margin-top:8px">\u5171\u4EAB\u7269\u54C1\u9884\u89C8\uFF1A${j(c.sharedItems.slice(0,6).map(u=>u.name).join("\u3001"))}${c.sharedItems.length>6?" \u7B49":""}</p>`:""}
          ${c.sharedNotes.length?`<p class="scanHelp">\u5171\u4EAB\u5907\u5FD8\u9884\u89C8\uFF1A${j(c.sharedNotes.slice(0,5).map(u=>u.text).join("\u3001"))}${c.sharedNotes.length>5?" \u7B49":""}</p>`:'<p class="scanHelp">\u672C\u6B21\u4E0D\u5305\u542B\u4EFB\u4F55\u79C1\u4EBA\u5907\u5FD8\uFF08\u4EC5\u6807\u6CE8\u4E3A\u300C\u5BB6\u5EAD\u5171\u4EAB\u300D\u6216\u300C\u6307\u5B9A\u6210\u5458\u53EF\u89C1\u300D\u7684\u5907\u5FD8\u624D\u4F1A\u88AB\u5BFC\u51FA\uFF09\u3002</p>'}
        </section>
        <div class="row wrapRow">
          <button type="button" class="soft" id="backToSettings">\u8FD4\u56DE</button>
          <button type="button" class="primary" id="confirmFamilyExport">\u786E\u8BA4\u5BFC\u51FA\u5BB6\u5EAD\u5171\u4EAB\u5305</button>
        </div>
      </div>`),e.querySelector("#shareTargetMember").onchange=u=>a(u.target.value),e.querySelector("#backToSettings").onclick=()=>co(i),e.querySelector("#confirmFamilyExport").onclick=async()=>{let u=e.querySelector("#confirmFamilyExport");u.disabled=!0,u.textContent="\u6253\u5305\u4E2D\u2026";try{let h=await rf(t(),{targetMember:l});Ms(new Blob([JSON.stringify(h)],{type:"application/json"}),cf()),s(`\u5DF2\u5BFC\u51FA\u5BB6\u5EAD\u5171\u4EAB\u5305\uFF08${h.items.length} \u4EF6\u7269\u54C1\u3001${h.notes.length} \u6761\u5171\u4EAB\u5907\u5FD8\uFF09`),co(i)}catch(h){s("\u5BFC\u51FA\u5931\u8D25\uFF1A"+h.message),u.disabled=!1,u.textContent="\u786E\u8BA4\u5BFC\u51FA\u5BB6\u5EAD\u5171\u4EAB\u5305"}}};a("")}function Ng(i,e,t){let{modal:n,getState:s,openModal:r,toast:o,onStateReplaced:a}=t,l=i.summary,c=i.exportedAt?new Date(i.exportedAt).toLocaleString("zh-CN"):"\u672A\u77E5\u65F6\u95F4";r(e==="replace"?"\u786E\u8BA4\u8986\u76D6\u6062\u590D":"\u786E\u8BA4\u5408\u5E76\u5BFC\u5165",`<div class="settings">
      <div class="settingGroup">
        <h3>\u5907\u4EFD\u6587\u4EF6\u6821\u9A8C\u901A\u8FC7 \u2713</h3>
        <div class="field"><span>\u5907\u4EFD\u7248\u672C</span><b>v${i.version}</b></div>
        <div class="field"><span>\u5BFC\u51FA\u65F6\u95F4</span><b>${j(c)}</b></div>
        <div class="field"><span>\u7269\u54C1 / \u5907\u5FD8 / \u7A7A\u95F4</span><b>${l.itemCount} \u4EF6 \xB7 ${l.noteCount} \u6761 \xB7 ${l.spaceCount} \u4E2A</b></div>
        <div class="field"><span>\u56FE\u7247 / 3D \u6A21\u578B</span><b>${l.imageCount} \u4EFD \xB7 ${l.meshCount} \u4E2A</b></div>
        ${l.sampleNames.length?`<p class="scanHelp" style="margin-top:10px">\u793A\u4F8B\u7269\u54C1\uFF1A${j(l.sampleNames.join("\u3001"))}${l.itemCount>5?" \u7B49":""}</p>`:""}
      </div>
      <p class="scanHelp">${e==="replace"?"\u26A0\uFE0F \u8986\u76D6\u6062\u590D\u5C06\u66FF\u6362\u5F53\u524D\u6570\u636E\u3002\u7CFB\u7EDF\u4F1A\u5148\u81EA\u52A8\u4FDD\u5B58\u4E00\u4EFD\u56DE\u6EDA\u5FEB\u7167\uFF0C\u5982\u53D1\u73B0\u8BEF\u64CD\u4F5C\u53EF\u5728\u300C\u6570\u636E\u4E0E\u8BBE\u7F6E\u300D\u4E2D\u4E00\u952E\u56DE\u6EDA\u3002":"\u5408\u5E76\u5BFC\u5165\u4F1A\u628A\u5907\u4EFD\u4E2D\u7684\u7269\u54C1\u3001\u7A7A\u95F4\u4E0E\u5907\u5FD8\u8FFD\u52A0\u5230\u5F53\u524D\u6536\u85CF\u4E2D\uFF0C\u4E0D\u4F1A\u5220\u9664\u73B0\u6709\u5185\u5BB9\u3002"}</p>
      <div class="row wrapRow">
        <button type="button" class="soft" id="cancelImport">\u53D6\u6D88</button>
        <button type="button" class="${e==="replace"?"primary dangerBg":"primary"}" id="confirmImport">${e==="replace"?"\u786E\u8BA4\u8986\u76D6\u6062\u590D":"\u786E\u8BA4\u5408\u5E76\u5BFC\u5165"}</button>
      </div>
    </div>`),n.querySelector("#cancelImport").onclick=()=>co(t),n.querySelector("#confirmImport").onclick=async()=>{let u=n.querySelector("#confirmImport");u.disabled=!0,u.textContent="\u5BFC\u5165\u4E2D\u2026";try{let h=await nf(s(),i,e);a(h.state,`\u5DF2${e==="replace"?"\u6062\u590D":"\u5BFC\u5165"} ${h.importedItems} \u4EF6\u7269\u54C1\u548C ${h.importedNotes} \u6761\u5907\u5FD8`)}catch(h){o("\u5BFC\u5165\u5931\u8D25\uFF1A"+h.message),u.disabled=!1,u.textContent=e==="replace"?"\u786E\u8BA4\u8986\u76D6\u6062\u590D":"\u786E\u8BA4\u5408\u5E76\u5BFC\u5165"}}}function co(i){let{modal:e,getState:t,openModal:n,toast:s,onStateReplaced:r,onMutate:o}=i,a=t(),l=location.protocol==="file:",c=a.album||{title:"\u6211\u7684\u6536\u85CF",subtitle:"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361",cover:"aurora"},u={...ji,...a.aiConfig||{}},h={...Ma,...a.syncConfig||{}},d=a.family||{name:"\u6211\u7684\u5BB6",activeMember:"\u6211",members:["\u6211","\u5BB6\u4EBA"]},f=a.items.filter(A=>A.shared!==!1).length,g=a.items.length-f;n("\u6570\u636E\u4E0E\u8BBE\u7F6E",`<div class="settings">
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
              ${xa.map(A=>`<option value="${A.key}" ${c.cover===A.key?"selected":""}>${A.label}</option>`).join("")}
            </select>
          </label>
        </div>
        <div class="row wrapRow">
          <label>\u6536\u85CF\u518C\u6807\u9898<input id="albumTitleInput" maxlength="24" value="${j(c.title)}"></label>
          <label>\u526F\u6807\u9898<input id="albumSubInput" maxlength="50" value="${j(c.subtitle)}"></label>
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
          <input type="checkbox" id="toggleNotify" ${a.notificationsEnabled?"checked":""} ${Qi()?"":"disabled"}>
          \u5F00\u542F\u6D4F\u89C8\u5668\u684C\u9762\u63D0\u9192\u901A\u77E5\uFF08\u5E94\u7528\u6253\u5F00\u671F\u95F4\u81EA\u52A8\u63A8\u9001\u4E34\u671F\u4E0E\u5230\u671F\u5907\u5FD8\uFF09
        </label>
        <p class="scanHelp" id="notifyStatus">${Qi()?Hl()==="denied"?"\u6D4F\u89C8\u5668\u5DF2\u62D2\u7EDD\u901A\u77E5\u6743\u9650\uFF0C\u8BF7\u5728\u5730\u5740\u680F\u5DE6\u4FA7\u7AD9\u70B9\u8BBE\u7F6E\u4E2D\u624B\u52A8\u5141\u8BB8\u3002":a.notificationsEnabled&&Hl()==="granted"?"\u684C\u9762\u63D0\u9192\u5DF2\u5F00\u542F \u2713\uFF08\u5173\u95ED\u6D4F\u89C8\u5668\u540E\u6682\u4E0D\u63A8\u9001\uFF0C\u79FB\u52A8\u7AEF\u79BB\u7EBF\u63A8\u9001\u5C06\u5728\u72EC\u7ACB App \u7248\u63D0\u4F9B\uFF09":"\u5F00\u542F\u540E\u53EF\u5728\u9875\u9762\u8FD0\u884C\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5\u3002":"\u5F53\u524D\u4EE5 file:// \u6253\u5F00\uFF0C\u6D4F\u89C8\u5668\u9650\u5236\u901A\u77E5 API\uFF1B\u901A\u8FC7\u300C\u542F\u52A8mythings.cmd\u300D\u6253\u5F00 127.0.0.1 \u540E\u5373\u53EF\u5F00\u542F\u3002"}</p>
        ${Qi()?'<div class="row wrapRow"><button type="button" class="soft slim" id="testNotify">\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5</button></div>':""}
        <details id="schedulePreview" style="margin-top:8px">
          <summary style="cursor:pointer;font-size:13px;color:var(--muted)">\u67E5\u770B\u5373\u5C06\u89E6\u53D1\u7684\u63D0\u9192\u8BA1\u5212\u961F\u5217</summary>
          <div id="scheduleList" class="scanHelp" style="margin-top:6px"></div>
        </details>
      </section>

      <section class="settingGroup">
        <h3>\u{1F4F1} \u79FB\u52A8\u7AEF\u5B89\u88C5\u4E0E\u72EC\u7ACB App\uFF08PWA / Capacitor\uFF09</h3>
        <p class="scanHelp">\u5F53\u524D\u8FD0\u884C\u73AF\u5883\uFF1A<b>${j(ir().toUpperCase())}</b>\u3002\u5728\u624B\u673A\u6D4F\u89C8\u5668\u4E2D\u53EF\u5C06 mythings \u5B89\u88C5\u5230\u4E3B\u5C4F\u5E55\u79BB\u7EBF\u4F7F\u7528\uFF1B\u539F\u751F Android/iOS \u5B89\u88C5\u5305\u652F\u6301\u79BB\u7EBF\u7CFB\u7EDF\u7EA7\u672C\u5730\u901A\u77E5\uFF08\u8BE6\u89C1 MOBILE.md\uFF09\u3002</p>
        <div class="row wrapRow">
          <button type="button" class="primary slim" id="installPwaBtn" ${lf()?"":"hidden"}>\u{1F4F2} \u5B89\u88C5\u5230\u4E3B\u5C4F\u5E55 / \u684C\u9762</button>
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
          <input id="syncUrl" type="url" placeholder="http://127.0.0.1:47831/sync/snapshot" value="${j(h.url)}">
        </label>
        <div id="webdavFields" class="row wrapRow" ${h.mode==="webdav"?"":"hidden"}>
          <label>\u8D26\u53F7<input id="syncUser" value="${j(h.username)}"></label>
          <label>\u5E94\u7528\u5BC6\u7801<input id="syncPass" type="password" value="${j(h.password)}"></label>
        </div>
        <div id="tokenField" ${h.mode==="webdav"?"hidden":""}>
          <label>\u8BBF\u95EE\u4EE4\u724C Token\uFF08\u5C40\u57DF\u7F51\u7559\u7A7A\u81EA\u52A8\u8BFB\u53D6\u672C\u673A\u5BC6\u94A5\uFF09
            <input id="syncToken" type="password" placeholder="\u9009\u586B Bearer Token" value="${j(h.token)}">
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
          <label>\u5BB6\u5EAD\u540D\u79F0<input id="familyNameInput" maxlength="24" value="${j(d.name)}"></label>
          <label>\u5F53\u524D\u9ED8\u8BA4\u5F52\u5C5E\u6210\u5458
            <select id="activeMemberSelect">
              ${d.members.map(A=>`<option value="${j(A)}" ${d.activeMember===A?"selected":""}>${j(A)}</option>`).join("")}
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
            <input id="aiEndpoint" type="url" placeholder="https://api.openai.com/v1/chat/completions" value="${j(u.endpoint)}">
          </label>
          <div class="row wrapRow">
            <label>\u89C6\u89C9\u6A21\u578B\u540D
              <input id="aiModel" placeholder="gpt-4o-mini" value="${j(u.model)}">
            </label>
            <label>API Key\uFF08\u4EC5\u5B58\u672C\u673A\u6D4F\u89C8\u5668\uFF0C\u4E0D\u968F\u5907\u4EFD\u5BFC\u51FA\uFF09
              <input id="aiKey" type="password" placeholder="sk-..." value="${j(u.apiKey)}">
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
    </div>`);let y=()=>{let A=t(),L=e.querySelector("#catList");L&&(L.innerHTML=A.categories.map(D=>`<span class="tag">${j(D)}${D!=="\u5176\u4ED6"?`<button type="button" class="tagDel" data-del-cat="${j(D)}" aria-label="\u5220\u9664\u5206\u7C7B ${j(D)}">\xD7</button>`:""}</span>`).join(""),L.querySelectorAll("[data-del-cat]").forEach(D=>{D.onclick=async()=>{let F=D.dataset.delCat;await o($=>{let V=$.categories.filter(G=>G!==F);return V.length||V.push(...Pn),{...$,categories:V,items:$.items.map(G=>G.cat===F?{...G,cat:"\u5176\u4ED6"}:G)}},`\u5DF2\u5220\u9664\u5206\u7C7B\u300C${F}\u300D`,{keepModal:!0}),y()}}))};y(),e.querySelector("#addCatBtn").onclick=async()=>{let A=e.querySelector("#newCatInput"),L=A.value.trim();if(L){if(t().categories.includes(L)){s("\u8BE5\u5206\u7C7B\u5DF2\u5B58\u5728");return}await o(D=>({...D,categories:[...new Set([...D.categories,L])]}),`\u5DF2\u6DFB\u52A0\u5206\u7C7B\u300C${L}\u300D`,{keepModal:!0}),A.value="",y()}},e.querySelector("#saveDueDays").onclick=async()=>{let A=Math.min(365,Math.max(1,Math.round(Number(e.querySelector("#dueDays").value)||30)));await o(L=>({...L,dueThreshold:A}),`\u5DF2\u8BBE\u7F6E\u63D0\u524D ${A} \u5929\u63D0\u9192`,{keepModal:!0})};let m=e.querySelector("#toggleNotify");m&&(m.onchange=async()=>{let A=m.checked;if(A&&await Vl()!=="granted"){m.checked=!1,s("\u672A\u83B7\u5F97\u6D4F\u89C8\u5668\u901A\u77E5\u6743\u9650");return}await o(L=>({...L,notificationsEnabled:A}),A?"\u5DF2\u5F00\u542F\u63D0\u9192\u901A\u77E5\u5E76\u66F4\u65B0\u8BA1\u5212\u961F\u5217":"\u5DF2\u5173\u95ED\u63D0\u9192\u901A\u77E5",{keepModal:!0}),rr(t())});let p=e.querySelector("#scheduleList");if(p){let A=ao(t()),L=A.filter($=>$.scheduleState==="scheduled"),D=A.filter($=>$.scheduleState==="deferred"),F=`<p style="margin-bottom:6px">\u5171 ${A.length} \u6761\u63D0\u9192 \xB7 \u5DF2\u6392\u7A0B <b>${L.length}</b> \u6761${D.length?` \xB7 \u8D85\u7CFB\u7EDF 60 \u6761\u4E0A\u9650\u987A\u5EF6 <b>${D.length}</b> \u6761`:""}</p>`;p.innerHTML=A.length?F+A.slice(0,10).map($=>{let V=$.scheduleState==="scheduled"?"\u2713 \u5DF2\u6392\u7A0B":$.scheduleState==="deferred"?"\u23F3 \u987A\u5EF6":"\u5DF2\u8FC7\u70B9";return`<div class="field" style="padding:6px 0"><span>${j($.title)} <small>[${V}]</small></span><b>${j($.at.replace("T"," "))}</b></div>`}).join(""):"\u6682\u65E0\u5F85\u89E6\u53D1\u7684\u63D0\u9192\u8BA1\u5212\u3002"}let v=e.querySelector("#installPwaBtn");v&&(v.onclick=async()=>{await uf()==="accepted"&&(v.hidden=!0,s("\u5DF2\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55"))});let w=e.querySelector("#testNotify");w&&(w.onclick=async()=>{if(await Vl()!=="granted"){s("\u8BF7\u5148\u5141\u8BB8\u6D4F\u89C8\u5668\u901A\u77E5\u6743\u9650");return}Aa(),s("\u5DF2\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5")}),e.querySelector("#exportBackup").onclick=async()=>{let A=e.querySelector("#exportBackup");A.disabled=!0,A.textContent="\u6253\u5305\u4E2D\u2026";try{let L=e.querySelector("#includeMeshes").checked,D=await tr(t(),{includeMeshes:L}),F=new Blob([JSON.stringify(D)],{type:"application/json"});Ms(F,Ta()),s("\u5907\u4EFD\u6587\u4EF6\u5DF2\u5BFC\u51FA")}catch(L){s("\u5BFC\u51FA\u5931\u8D25\uFF1A"+L.message)}finally{A.disabled=!1,A.textContent="\u5BFC\u51FA\u5907\u4EFD (.json)"}};let x=A=>{let L=document.createElement("input");L.type="file",L.accept=".json,application/json",L.onchange=async()=>{if(L.files?.length)try{let D=await L.files[0].text(),F=tf(D);Ng(F,A,i)}catch(D){s("\u5907\u4EFD\u6821\u9A8C\u5931\u8D25\uFF1A"+D.message)}},L.click()};e.querySelector("#importMerge").onclick=()=>x("merge"),e.querySelector("#importReplace").onclick=()=>x("replace"),Wd().then(A=>{let L=e.querySelector("#rollbackRow"),D=e.querySelector("#rollbackBtn");if(!A||!L||!D)return;let F=new Date(A.savedAt).toLocaleString("zh-CN");D.textContent=`\u21A9 \u56DE\u6EDA\u81F3\u8986\u76D6\u524D\u81EA\u52A8\u5907\u4EFD\uFF08${F} \xB7 ${A.itemCount} \u4EF6\u7269\u54C1\uFF09`,L.hidden=!1,D.onclick=async()=>{D.disabled=!0;try{let $=await Xd();r($,"\u5DF2\u56DE\u6EDA\u81F3\u8986\u76D6\u524D\u7684\u81EA\u52A8\u5907\u4EFD")}catch($){s("\u56DE\u6EDA\u5931\u8D25\uFF1A"+$.message),D.disabled=!1}}}).catch(()=>{}),e.querySelector("#exportIcs").onclick=()=>{let A=wa(t());Ms(new Blob([A],{type:"text/calendar;charset=utf-8"}),`mythings-reminders-${ht()}.ics`),s("\u65E5\u5386\u6587\u4EF6\u5DF2\u5BFC\u51FA")},e.querySelector("#saveAppearance").onclick=async()=>{let A=e.querySelector("#themeSelect").value,L=e.querySelector("#albumCoverSelect").value,D=e.querySelector("#albumTitleInput").value.trim()||"\u6211\u7684\u6536\u85CF",F=e.querySelector("#albumSubInput").value.trim()||"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361";await o($=>({...$,theme:A,album:{title:D,subtitle:F,cover:L}}),"\u5916\u89C2\u4E0E\u6536\u85CF\u518C\u5C01\u9762\u5DF2\u66F4\u65B0",{keepModal:!0})};let S=e.querySelector("#syncModeSelect"),M=e.querySelector("#webdavFields"),C=e.querySelector("#tokenField");S.onchange=()=>{M.hidden=S.value!=="webdav",C.hidden=S.value==="webdav"};let P=()=>({mode:S.value,url:e.querySelector("#syncUrl").value.trim(),username:e.querySelector("#syncUser").value.trim(),password:e.querySelector("#syncPass").value,token:e.querySelector("#syncToken").value.trim(),includeMeshes:e.querySelector("#syncIncludeMeshes").checked,lastSyncAt:t().syncConfig?.lastSyncAt||""});e.querySelector("#saveSyncConfig").onclick=async()=>{let A=P();await o(L=>({...L,syncConfig:A}),"\u540C\u6B65\u914D\u7F6E\u5DF2\u4FDD\u5B58",{keepModal:!0})},e.querySelector("#runSyncNow").onclick=async()=>{let A=e.querySelector("#runSyncNow"),L=P();A.disabled=!0,A.textContent="\u540C\u6B65\u4E2D\u2026";try{let D=await Qd(t(),L,{includeMeshes:L.includeMeshes}),F=D.stats,$=F.conflicts?`\uFF08\u68C0\u6D4B\u5230 ${F.conflicts} \u5904\u5E76\u53D1\u7F16\u8F91\u5DF2\u6309\u6700\u65B0\u65F6\u95F4\u81EA\u52A8\u5408\u5E76\uFF09`:"";r(D.state,D.createdRemote?"\u9996\u6B21\u540C\u6B65\u5B8C\u6210\uFF0C\u5DF2\u4E0A\u4F20\u672C\u673A\u5FEB\u7167":`\u540C\u6B65\u5B8C\u6210\uFF1A\u7269\u54C1 +${F.addedItems}/\u66F4\u65B0${F.updatedItems}/\u5220${F.deletedItems} \xB7 \u7A7A\u95F4\u66F4\u65B0${F.updatedSpaces}${$}`)}catch(D){s("\u540C\u6B65\u5931\u8D25\uFF1A"+D.message),A.disabled=!1,A.textContent="\u{1F504} \u7ACB\u5373\u53CC\u5411\u540C\u6B65"}};let _=()=>{let A=t().family||{name:"\u6211\u7684\u5BB6",activeMember:"\u6211",members:["\u6211","\u5BB6\u4EBA"]},L=e.querySelector("#memberList"),D=e.querySelector("#activeMemberSelect");L&&(L.innerHTML=A.members.map(F=>`<span class="tag">${j(F)}${A.members.length>1?`<button type="button" class="tagDel" data-del-member="${j(F)}" aria-label="\u79FB\u9664\u6210\u5458 ${j(F)}">\xD7</button>`:""}</span>`).join(""),L.querySelectorAll("[data-del-member]").forEach(F=>{F.onclick=async()=>{let $=F.dataset.delMember;await o(V=>{let G=V.family.members.filter(ie=>ie!==$);return{...V,family:{...V.family,members:G.length?G:["\u6211"],activeMember:V.family.activeMember===$?G[0]||"\u6211":V.family.activeMember}}},`\u5DF2\u79FB\u9664\u6210\u5458\u300C${$}\u300D`,{keepModal:!0}),_()}})),D&&(D.innerHTML=A.members.map(F=>`<option value="${j(F)}" ${A.activeMember===F?"selected":""}>${j(F)}</option>`).join(""))};_(),e.querySelector("#familyNameInput").onchange=async A=>{let L=A.target.value.trim()||"\u6211\u7684\u5BB6";await o(D=>({...D,family:{...D.family,name:L}}),"\u5BB6\u5EAD\u540D\u79F0\u5DF2\u66F4\u65B0",{keepModal:!0})},e.querySelector("#activeMemberSelect").onchange=async A=>{let L=A.target.value;await o(D=>({...D,family:{...D.family,activeMember:L}}),"",{keepModal:!0})},e.querySelector("#addMemberBtn").onclick=async()=>{let A=e.querySelector("#newMemberInput"),L=A.value.trim();L&&(await o(D=>({...D,family:{...D.family,members:[...new Set([...D.family.members,L])]}}),`\u5DF2\u6DFB\u52A0\u6210\u5458\u300C${L}\u300D`,{keepModal:!0}),A.value="",_())},e.querySelector("#exportFamilyShare").onclick=()=>{Dg(i)},e.querySelector("#importFamilyShare").onclick=()=>{let A=document.createElement("input");A.type="file",A.accept=".json,application/json",A.onchange=async()=>{if(A.files?.length)try{let L=await A.files[0].text(),D=await af(t(),L);r(D.state,`\u5DF2\u5408\u5E76\u6765\u81EA\u300C${D.stats.sharedBy}\u300D\u7684\u5171\u4EAB\uFF1A\u65B0\u589E ${D.stats.added} \u4EF6\u3001\u66F4\u65B0 ${D.stats.updated} \u4EF6`)}catch(L){s("\u5BB6\u5EAD\u5171\u4EAB\u5305\u5BFC\u5165\u5931\u8D25\uFF1A"+L.message)}},A.click()};let T=e.querySelector("#aiModeSelect"),N=e.querySelector("#cloudAiFields");T.onchange=()=>{N.hidden=T.value!=="cloud"},e.querySelector("#saveAiConfig").onclick=async()=>{let A=T.value==="cloud"?"cloud":"local",L=e.querySelector("#aiEndpoint").value.trim()||ji.endpoint,D=e.querySelector("#aiModel").value.trim()||ji.model,F=e.querySelector("#aiKey").value.trim();if(A==="cloud"&&!F){s("\u4E91\u7AEF\u6A21\u5F0F\u9700\u8981\u586B\u5199 API Key");return}await o($=>({...$,aiConfig:{mode:A,endpoint:L,model:D,apiKey:F}}),A==="cloud"?"\u5DF2\u5207\u6362\u81F3\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\u6A21\u5F0F":"\u5DF2\u5207\u6362\u81F3\u672C\u5730\u79BB\u7EBF\u8BC6\u522B\u6A21\u5F0F",{keepModal:!0})};let O=()=>{Hd().then(A=>{let L=e.querySelector("#storageInfo");L&&(L.textContent=`\u5171 ${t().items.length} \u4EF6\u7269\u54C1 \xB7 \u56FE\u7247\u7F13\u5B58 ${A.photoCount} \u4EFD (${Il(A.photoBytes)}) \xB7 3D \u6A21\u578B ${A.meshCount} \u4E2A (${Il(A.meshBytes)})`);let D=_a(t(),A),F=e.querySelector("#achieveSummary"),$=e.querySelector("#achieveGrid");F&&(F.textContent=`\u5DF2\u89E3\u9501 ${D.unlockedCount} / ${D.totalCount}`),$&&($.innerHTML=D.list.map(V=>`<div class="achieveCard ${V.unlocked?"unlocked":"locked"}">
                <span class="achieveIcon">${V.icon}</span>
                <div><b>${j(V.title)}</b><small>${j(V.desc)} \xB7 ${j(V.progress)}</small></div>
              </div>`).join(""))}).catch(()=>{})};O(),e.querySelector("#clearMeshes").onclick=async()=>{let A=await Vd();s(A?`\u5DF2\u6E05\u7406 ${A} \u4E2A 3D \u6A21\u578B\u7F13\u5B58`:"\u5F53\u524D\u6CA1\u6709 3D \u6A21\u578B\u7F13\u5B58"),O()},Ul().then(A=>{let L=e.querySelector("#serviceInfo"),D=e.querySelector("#stopLocal3d");L&&(A.ok?(L.textContent=`\u672C\u5730 3D \u670D\u52A1\u8FD0\u884C\u4E2D\uFF08PID ${A.pid}\uFF0C\u72B6\u6001\uFF1A${A.busy?"\u5EFA\u6A21\u4E2D":"\u7A7A\u95F2"}\uFF09`,D.hidden=!1,D.onclick=async()=>{try{await Kd(),L.textContent="\u672C\u5730 3D \u670D\u52A1\u5DF2\u5B89\u5168\u5173\u95ED",D.hidden=!0,s("\u672C\u5730 3D \u670D\u52A1\u5DF2\u5173\u95ED")}catch{s("\u5173\u95ED\u670D\u52A1\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6743\u9650\u6216\u4F7F\u7528\u505C\u6B62\u811A\u672C")}}):L.textContent="\u672C\u5730 3D \u670D\u52A1\u672A\u542F\u52A8\uFF08\u53CC\u51FB\u300C\u542F\u52A8mythings.cmd\u300D\u5373\u53EF\u542F\u7528\uFF09")})}var Qf=0,Ru=1,ep=2;var Iu=1,xc=2,fi=3,qn=0,Vt=1,pn=2,zi=0,Is=1,Pu=2,Lu=3,Du=4,tp=5,as=100,np=101,ip=102,sp=103,rp=104,op=200,ap=201,cp=202,lp=203,Qa=204,ec=205,up=206,hp=207,dp=208,fp=209,pp=210,mp=211,gp=212,yp=213,xp=214,_c=0,vc=1,bc=2,Ps=3,Sc=4,Mc=5,wc=6,Tc=7,Ec=0,_p=1,vp=2,Hi=0,bp=1,Sp=2,Mp=3,wp=4,Tp=5,Ep=6,Ap=7,yu="attached",Cp="detached",Nu=300,zs=301,Hs=302,Ac=303,Cc=304,Ko=306,cs=1e3,ri=1001,br=1002,zt=1003,Rc=1004;var Vs=1005;var sn=1006,Ur=1007;var Kn=1008;var Zn=1009,Uu=1010,Fu=1011,Fr=1012,Ic=1013,hs=1014,Un=1015,Br=1016,Pc=1017,Lc=1018,Or=1020,Bu=35902,Ou=35899,ku=1021,zu=1022,Sn=1023,Sr=1026,kr=1027,Dc=1028,Nc=1029,Hu=1030,Uc=1031;var Fc=1033,Zo=33776,jo=33777,Jo=33778,Qo=33779,Bc=35840,Oc=35841,kc=35842,zc=35843,Hc=36196,Vc=37492,Gc=37496,$c=37808,Wc=37809,Xc=37810,qc=37811,Yc=37812,Kc=37813,Zc=37814,jc=37815,Jc=37816,Qc=37817,el=37818,tl=37819,nl=37820,il=37821,sl=36492,rl=36494,ol=36495,al=36283,cl=36284,ll=36285,ul=36286;var Ls=2300,Ds=2301,Ja=2302,xu=2400,_u=2401,vu=2402,Rp=2500;var Vu=0,ea=1,zr=2,Ip=3200,Pp=3201;var hl=0,Lp=1,Vi="",Tt="srgb",Ht="srgb-linear",vo="linear",lt="srgb";var Rs=7680;var bu=519,Dp=512,Np=513,Up=514,Gu=515,Fp=516,Bp=517,Op=518,kp=519,tc=35044;var $u="300 es",Wn=2e3,bo=2001;var Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mf=1234567,xo=Math.PI/180,Ns=180/Math.PI;function Xn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Wu(i,e){return(i%e+e)%e}function Ug(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Fg(i,e,t){return i!==e?(t-i)/(e-i):0}function _o(i,e,t){return(1-t)*i+t*e}function Bg(i,e,t,n){return _o(i,e,1-Math.exp(-t*n))}function Og(i,e=1){return e-Math.abs(Wu(i,e*2)-e)}function kg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Hg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vg(i,e){return i+Math.random()*(e-i)}function Gg(i){return i*(.5-Math.random())}function $g(i){i!==void 0&&(mf=i);let e=mf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wg(i){return i*xo}function Xg(i){return i*Ns}function qg(i){return(i&i-1)===0&&i!==0}function Yg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xu={DEG2RAD:xo,RAD2DEG:Ns,generateUUID:Xn,clamp:Qe,euclideanModulo:Wu,mapLinear:Ug,inverseLerp:Fg,lerp:_o,damp:Bg,pingpong:Og,smoothstep:kg,smootherstep:zg,randInt:Hg,randFloat:Vg,randFloatSpread:Gg,seededRandom:$g,degToRad:Wg,radToDeg:Xg,isPowerOfTwo:qg,ceilPowerOfTwo:Yg,floorPowerOfTwo:Kg,setQuaternionFromProperEuler:Zg,normalize:ct,denormalize:$n},Ke=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(h!==y||l!==d||c!==f||u!==g){let m=1-a,p=l*d+c*f+u*g+h*y,v=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let S=Math.sqrt(w),M=Math.atan2(S,p*v);m=Math.sin(m*M)/S,a=Math.sin(a*M)/S}let x=a*v;if(l=l*m+d*x,c=c*m+f*x,u=u*m+g*x,h=h*m+y*x,m===1-a){let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $l.copy(this).projectOnVector(e),this.sub($l)}reflect(e){return this.sub($l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$l=new U,gf=new rn,qe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],v=s[1],w=s[4],x=s[7],S=s[2],M=s[5],C=s[8];return r[0]=o*y+a*v+l*S,r[3]=o*m+a*w+l*M,r[6]=o*p+a*x+l*C,r[1]=c*y+u*v+h*S,r[4]=c*m+u*w+h*M,r[7]=c*p+u*x+h*C,r[2]=d*y+f*v+g*S,r[5]=d*m+f*w+g*M,r[8]=d*p+f*x+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(s*c-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=d*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wl.makeScale(e,t)),this}rotate(e){return this.premultiply(Wl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wl=new qe;function qu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zp(){let i=Mr("canvas");return i.style.display="block",i}var yf={};function wr(i){i in yf||(yf[i]=!0,console.warn(i))}function Hp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var xf=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_f=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jg(){let i={enabled:!0,workingColorSpace:Ht,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===lt&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ht]:{primaries:e,whitePoint:n,transfer:vo,toXYZ:xf,fromXYZ:_f,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:xf,fromXYZ:_f,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}var it=jg();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var or,nc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{or===void 0&&(or=Mr("canvas")),or.width=e.width,or.height=e.height;let s=or.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jg=0,Tr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xl(s[o].image)):r.push(Xl(s[o]))}else r=Xl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qg=0,ql=new U,Dt=class i extends Pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ri,s=ri,r=sn,o=Kn,a=Sn,l=Zn,c=i.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Xn(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ql).x}get height(){return this.source.getSize(ql).y}get depth(){return this.source.getSize(ql).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cs:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cs:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Nu;Dt.DEFAULT_ANISOTROPY=1;var ot=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,x=(f+1)/2,S=(p+1)/2,M=(u+d)/4,C=(h+y)/4,P=(g+m)/4;return w>x&&w>S?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=C/n):x>S?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=P/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=C/r,s=P/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-y)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Dt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends ic{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},So=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sc=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zt=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)),Ca.applyMatrix4(e.matrixWorld),this.union(Ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lo),Ra.subVectors(this.max,lo),ar.subVectors(e.a,lo),cr.subVectors(e.b,lo),lr.subVectors(e.c,lo),es.subVectors(cr,ar),ts.subVectors(lr,cr),Ts.subVectors(ar,lr);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Ts.z,Ts.y,es.z,0,-es.x,ts.z,0,-ts.x,Ts.z,0,-Ts.x,-es.y,es.x,0,-ts.y,ts.x,0,-Ts.y,Ts.x,0];return!Yl(t,ar,cr,lr,Ra)||(t=[1,0,0,0,1,0,0,0,1],!Yl(t,ar,cr,lr,Ra))?!1:(Ia.crossVectors(es,ts),t=[Ia.x,Ia.y,Ia.z],Yl(t,ar,cr,lr,Ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wi=[new U,new U,new U,new U,new U,new U,new U,new U],Hn=new U,Ca=new Zt,ar=new U,cr=new U,lr=new U,es=new U,ts=new U,Ts=new U,lo=new U,Ra=new U,Ia=new U,Es=new U;function Yl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Es.fromArray(i,r);let a=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=e.dot(Es),c=t.dot(Es),u=n.dot(Es);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var e0=new Zt,uo=new U,Kl=new U,hn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):e0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(uo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(Kl)),this.expandByPoint(uo.copy(e.center).sub(Kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ti=new U,Zl=new U,Pa=new U,ns=new U,jl=new U,La=new U,Jl=new U,ls=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Zl.copy(e).add(t).multiplyScalar(.5),Pa.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(Zl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Pa),a=ns.dot(this.direction),l=-ns.dot(Pa),c=ns.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let y=1/u;h*=y,d*=y,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Zl).addScaledVector(Pa,d),f}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,s,r){jl.subVectors(t,e),La.subVectors(n,e),Jl.crossVectors(jl,La);let o=this.direction.dot(Jl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,e);let l=a*this.direction.dot(La.crossVectors(ns,La));if(l<0)return null;let c=a*this.direction.dot(jl.cross(ns));if(c<0||l+c>o)return null;let u=-a*ns.dot(Jl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,g,y,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ur.setFromMatrixColumn(e,0).length(),r=1/ur.setFromMatrixColumn(e,1).length(),o=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,y=c*h;t[0]=d+y*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,y=c*h;t[0]=d-y*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+y,t[1]=l*h,t[5]=y*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-y*h}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+y,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t0,e,n0)}lookAt(e,t,n){let s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),is.crossVectors(n,vn),is.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),is.crossVectors(n,vn)),is.normalize(),Da.crossVectors(vn,is),s[0]=is.x,s[4]=Da.x,s[8]=vn.x,s[1]=is.y,s[5]=Da.y,s[9]=vn.y,s[2]=is.z,s[6]=Da.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],v=n[3],w=n[7],x=n[11],S=n[15],M=s[0],C=s[4],P=s[8],_=s[12],T=s[1],N=s[5],O=s[9],A=s[13],L=s[2],D=s[6],F=s[10],$=s[14],V=s[3],G=s[7],ie=s[11],he=s[15];return r[0]=o*M+a*T+l*L+c*V,r[4]=o*C+a*N+l*D+c*G,r[8]=o*P+a*O+l*F+c*ie,r[12]=o*_+a*A+l*$+c*he,r[1]=u*M+h*T+d*L+f*V,r[5]=u*C+h*N+d*D+f*G,r[9]=u*P+h*O+d*F+f*ie,r[13]=u*_+h*A+d*$+f*he,r[2]=g*M+y*T+m*L+p*V,r[6]=g*C+y*N+m*D+p*G,r[10]=g*P+y*O+m*F+p*ie,r[14]=g*_+y*A+m*$+p*he,r[3]=v*M+w*T+x*L+S*V,r[7]=v*C+w*N+x*D+S*G,r[11]=v*P+w*O+x*F+S*ie,r[15]=v*_+w*A+x*$+S*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+y*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+m*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-t*l*h+t*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],v=h*m*c-y*d*c+y*l*f-a*m*f-h*l*p+a*d*p,w=g*d*c-u*m*c-g*l*f+o*m*f+u*l*p-o*d*p,x=u*y*c-g*h*c+g*a*f-o*y*f-u*a*p+o*h*p,S=g*h*l-u*y*l-g*a*d+o*y*d+u*a*m-o*h*m,M=t*v+n*w+s*x+r*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/M;return e[0]=v*C,e[1]=(y*d*r-h*m*r-y*s*f+n*m*f+h*s*p-n*d*p)*C,e[2]=(a*m*r-y*l*r+y*s*c-n*m*c-a*s*p+n*l*p)*C,e[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*C,e[4]=w*C,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*C,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*C,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*C,e[8]=x*C,e[9]=(g*h*r-u*y*r-g*n*f+t*y*f+u*n*p-t*h*p)*C,e[10]=(o*y*r-g*a*r+g*n*c-t*y*c-o*n*p+t*a*p)*C,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*C,e[12]=S*C,e[13]=(u*y*s-g*h*s+g*n*d-t*y*d-u*n*m+t*h*m)*C,e[14]=(g*a*s-o*y*s-g*n*l+t*y*l+o*n*m-t*a*m)*C,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*d+t*a*d)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,y=o*u,m=o*h,p=a*h,v=l*c,w=l*u,x=l*h,S=n.x,M=n.y,C=n.z;return s[0]=(1-(y+p))*S,s[1]=(f+x)*S,s[2]=(g-w)*S,s[3]=0,s[4]=(f-x)*M,s[5]=(1-(d+p))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(g+w)*C,s[9]=(m-v)*C,s[10]=(1-(d+y))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ur.set(s[0],s[1],s[2]).length(),o=ur.set(s[4],s[5],s[6]).length(),a=ur.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Vn.copy(this);let c=1/r,u=1/o,h=1/a;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=h,Vn.elements[9]*=h,Vn.elements[10]*=h,t.setFromRotationMatrix(Vn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Wn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===Wn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===bo)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Wn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===Wn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===bo)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new U,Vn=new Xe,t0=new U(0,0,0),n0=new U(1,1,1),is=new U,Da=new U,vn=new U,vf=new Xe,bf=new rn,Nn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bf.setFromEuler(this),this.setFromQuaternion(bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},i0=0,Sf=new U,hr=new rn,Ei=new Xe,Na=new U,ho=new U,s0=new U,r0=new rn,Mf=new U(1,0,0),wf=new U(0,1,0),Tf=new U(0,0,1),Ef={type:"added"},o0={type:"removed"},dr={type:"childadded",child:null},Ql={type:"childremoved",child:null},gt=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Nn,n=new rn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new qe}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(Mf,e)}rotateY(e){return this.rotateOnAxis(wf,e)}rotateZ(e){return this.rotateOnAxis(Tf,e)}translateOnAxis(e,t){return Sf.copy(e).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mf,e)}translateY(e){return this.translateOnAxis(wf,e)}translateZ(e){return this.translateOnAxis(Tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Na.copy(e):Na.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(ho,Na,this.up):Ei.lookAt(Na,ho,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Ei),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ef),dr.child=e,this.dispatchEvent(dr),dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(o0),Ql.child=e,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ef),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,e,s0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,r0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};gt.DEFAULT_UP=new U(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new U,Ai=new U,eu=new U,Ci=new U,fr=new U,pr=new U,Af=new U,tu=new U,nu=new U,iu=new U,su=new ot,ru=new ot,ou=new ot,os=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Gn.subVectors(s,t),Ai.subVectors(n,t),eu.subVectors(e,t);let o=Gn.dot(Gn),a=Gn.dot(Ai),l=Gn.dot(eu),c=Ai.dot(Ai),u=Ai.dot(eu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(o,Ci.y),l.addScaledVector(a,Ci.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return su.setScalar(0),ru.setScalar(0),ou.setScalar(0),su.fromBufferAttribute(e,t),ru.fromBufferAttribute(e,n),ou.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(su,r.x),o.addScaledVector(ru,r.y),o.addScaledVector(ou,r.z),o}static isFrontFacing(e,t,n,s){return Gn.subVectors(n,t),Ai.subVectors(e,t),Gn.cross(Ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Gn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;fr.subVectors(s,n),pr.subVectors(r,n),tu.subVectors(e,n);let l=fr.dot(tu),c=pr.dot(tu);if(l<=0&&c<=0)return t.copy(n);nu.subVectors(e,s);let u=fr.dot(nu),h=pr.dot(nu);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(fr,o);iu.subVectors(e,r);let f=fr.dot(iu),g=pr.dot(iu);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(pr,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Af.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Af,a);let p=1/(m+y+d);return o=y*p,a=d*p,t.copy(n).addScaledVector(fr,o).addScaledVector(pr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function au(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Wu(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=au(o,r,e+1/3),this.g=au(o,r,e),this.b=au(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=Vp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return it.workingToColorSpace(Kt.copy(this),e),Math.round(Qe(Kt.r*255,0,255))*65536+Math.round(Qe(Kt.g*255,0,255))*256+Math.round(Qe(Kt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Kt.copy(this),t);let n=Kt.r,s=Kt.g,r=Kt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Tt){it.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,s=Kt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(Ua);let n=_o(ss.h,Ua.h,t),s=_o(ss.s,Ua.s,t),r=_o(ss.l,Ua.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Be;Be.NAMES=Vp;var a0=0,on=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=Is,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qa,this.blendDst=ec,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qa&&(n.blendSrc=this.blendSrc),this.blendDst!==ec&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},jt=class extends on{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ct=new U,Fa=new Ke,c0=0,Pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tc,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fa.fromBufferAttribute(this,t),Fa.applyMatrix3(e),this.setXY(t,Fa.x,Fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$n(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$n(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$n(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tc&&(e.usage=this.usage),e}};var Mo=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wo=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Et=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},l0=0,Dn=new Xe,cu=new gt,mr=new U,bn=new Zt,fo=new Zt,Ot=new U,Jt=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qu(e)?wo:Mo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return cu.lookAt(e),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ot.addVectors(bn.min,fo.min),bn.expandByPoint(Ot),Ot.addVectors(bn.max,fo.max),bn.expandByPoint(Ot)):(bn.expandByPoint(fo.min),bn.expandByPoint(fo.max))}bn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ot));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ot.fromBufferAttribute(a,c),l&&(mr.fromBufferAttribute(e,c),Ot.add(mr)),s=Math.max(s,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new U,l[P]=new U;let c=new U,u=new U,h=new U,d=new Ke,f=new Ke,g=new Ke,y=new U,m=new U;function p(P,_,T){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,T),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,_),g.fromBufferAttribute(r,T),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let N=1/(f.x*g.y-g.x*f.y);isFinite(N)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(N),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(N),a[P].add(y),a[_].add(y),a[T].add(y),l[P].add(m),l[_].add(m),l[T].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,_=v.length;P<_;++P){let T=v[P],N=T.start,O=T.count;for(let A=N,L=N+O;A<L;A+=3)p(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let w=new U,x=new U,S=new U,M=new U;function C(P){S.fromBufferAttribute(s,P),M.copy(S);let _=a[P];w.copy(_),w.sub(S.multiplyScalar(S.dot(_))).normalize(),x.crossVectors(M,_);let N=x.dot(l[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,N)}for(let P=0,_=v.length;P<_;++P){let T=v[P],N=T.start,O=T.count;for(let A=N,L=N+O;A<L;A+=3)C(e.getX(A+0)),C(e.getX(A+1)),C(e.getX(A+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Pt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cf=new Xe,As=new ls,Ba=new hn,Rf=new U,Oa=new U,ka=new U,za=new U,lu=new U,Ha=new U,If=new U,Va=new U,Ze=class extends gt{constructor(e=new Jt,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ha.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(lu.fromBufferAttribute(h,e),o?Ha.addScaledVector(lu,u):Ha.addScaledVector(lu.sub(t),u))}t.add(Ha)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),As.copy(e.ray).recast(e.near),!(Ba.containsPoint(As.origin)===!1&&(As.intersectSphere(Ba,Rf)===null||As.origin.distanceToSquared(Rf)>(e.far-e.near)**2))&&(Cf.copy(r).invert(),As.copy(e.ray).applyMatrix4(Cf),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,S=w;x<S;x+=3){let M=a.getX(x),C=a.getX(x+1),P=a.getX(x+2);s=Ga(this,p,e,n,c,u,h,M,C,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let v=a.getX(m),w=a.getX(m+1),x=a.getX(m+2);s=Ga(this,o,e,n,c,u,h,v,w,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,S=w;x<S;x+=3){let M=x,C=x+1,P=x+2;s=Ga(this,p,e,n,c,u,h,M,C,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let v=m,w=m+1,x=m+2;s=Ga(this,o,e,n,c,u,h,v,w,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function u0(i,e,t,n,s,r,o,a){let l;if(e.side===Vt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===qn,a),l===null)return null;Va.copy(a),Va.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Va);return c<t.near||c>t.far?null:{distance:c,point:Va.clone(),object:i}}function Ga(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Oa),i.getVertexPosition(l,ka),i.getVertexPosition(c,za);let u=u0(i,e,t,n,Oa,ka,za,If);if(u){let h=new U;os.getBarycoord(If,Oa,ka,za,h),s&&(u.uv=os.getInterpolatedAttribute(s,a,l,c,h,new Ke)),r&&(u.uv1=os.getInterpolatedAttribute(r,a,l,c,h,new Ke)),o&&(u.normal=os.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};os.getNormal(Oa,ka,za,d.normal),u.face=d,u.barycoord=h}return u}var ci=class i extends Jt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(h,2));function g(y,m,p,v,w,x,S,M,C,P,_){let T=x/C,N=S/P,O=x/2,A=S/2,L=M/2,D=C+1,F=P+1,$=0,V=0,G=new U;for(let ie=0;ie<F;ie++){let he=ie*N-A;for(let Ae=0;Ae<D;Ae++){let Ce=Ae*T-O;G[y]=Ce*v,G[m]=he*w,G[p]=L,c.push(G.x,G.y,G.z),G[y]=0,G[m]=0,G[p]=M>0?1:-1,u.push(G.x,G.y,G.z),h.push(Ae/C),h.push(1-ie/P),$+=1}}for(let ie=0;ie<P;ie++)for(let he=0;he<C;he++){let Ae=d+he+D*ie,Ce=d+he+D*(ie+1),Oe=d+(he+1)+D*(ie+1),Pe=d+(he+1)+D*ie;l.push(Ae,Ce,Pe),l.push(Ce,Oe,Pe),V+=6}a.addGroup(f,V,_),f+=V,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Qt(i){let e={};for(let t=0;t<i.length;t++){let n=Gs(i[t]);for(let s in n)e[s]=n[s]}return e}function h0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Gp={clone:Gs,merge:Qt},d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends on{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=h0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},To=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new U,Pf=new Ke,Lf=new Ke,Rt=class extends To{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,Pf,Lf),t.subVectors(Lf,Pf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gr=-90,yr=1,rc=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rt(gr,yr,e,t);s.layers=this.layers,this.add(s);let r=new Rt(gr,yr,e,t);r.layers=this.layers,this.add(r);let o=new Rt(gr,yr,e,t);o.layers=this.layers,this.add(o);let a=new Rt(gr,yr,e,t);a.layers=this.layers,this.add(a);let l=new Rt(gr,yr,e,t);l.layers=this.layers,this.add(l);let c=new Rt(gr,yr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Eo=class extends Dt{constructor(e=[],t=zs,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oc=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ci(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:zi});r.uniforms.tEquirect.value=t;let o=new Ze(s,r),a=t.minFilter;return t.minFilter===Kn&&(t.minFilter=sn),new rc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},It=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},p0={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(p0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ao=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Li=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tc,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new U,Rr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Df=new U,Nf=new ot,Uf=new ot,m0=new U,Ff=new Xe,$a=new U,uu=new hn,Bf=new Xe,hu=new ls,Co=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yu,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$a),this.boundingBox.expandByPoint($a)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$a),this.boundingSphere.expandByPoint($a)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uu.copy(this.boundingSphere),uu.applyMatrix4(s),e.ray.intersectsSphere(uu)!==!1&&(Bf.copy(s).invert(),hu.copy(e.ray).applyMatrix4(Bf),!(this.boundingBox!==null&&hu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Nf.fromBufferAttribute(s.attributes.skinIndex,e),Uf.fromBufferAttribute(s.attributes.skinWeight,e),Df.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Uf.getComponent(r);if(o!==0){let a=Nf.getComponent(r);Ff.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(m0.copy(Df).applyMatrix4(Ff),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ir=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ro=class extends Dt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=zt,u=zt,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Of=new Xe,g0=new Xe,Io=class i{constructor(e=[],t=[]){this.uuid=Xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:g0;Of.multiplyMatrices(a,t[r]),Of.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ro(t,e,e,Sn,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ir),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},us=class extends Pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new Xe,kf=new Xe,Wa=[],zf=new Zt,y0=new Xe,po=new Ze,mo=new hn,Us=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,y0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),zf.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(zf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),mo.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(n),e.ray.intersectsSphere(mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),kf.multiplyMatrices(n,xr),po.matrixWorld=kf,po.raycast(e,Wa);for(let o=0,a=Wa.length;o<a;o++){let l=Wa[o];l.instanceId=r,l.object=this,t.push(l)}Wa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ro(new Float32Array(s*this.count),s,this.count,Dc,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},du=new U,x0=new U,_0=new qe,si=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=du.subVectors(n,t).cross(x0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(du),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_0.getNormalMatrix(e),s=this.coplanarPoint(du).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new hn,v0=new Ke(.5,.5),Xa=new U,Pr=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],v=r[12],w=r[13],x=r[14],S=r[15];if(s[0].setComponents(c-o,f-u,p-g,S-v).normalize(),s[1].setComponents(c+o,f+u,p+g,S+v).normalize(),s[2].setComponents(c+a,f+h,p+y,S+w).normalize(),s[3].setComponents(c-a,f-h,p-y,S-w).normalize(),n)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,f-d,p-m,S-x).normalize();else if(s[4].setComponents(c-l,f-d,p-m,S-x).normalize(),t===Wn)s[5].setComponents(c+l,f+d,p+m,S+x).normalize();else if(t===bo)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=v0.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xa.x=s.normal.x>0?e.max.x:e.min.x,Xa.y=s.normal.y>0?e.max.y:e.min.y,Xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Lr=class extends on{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ac=new U,cc=new U,Hf=new Xe,go=new ls,qa=new hn,fu=new U,Vf=new U,Fs=class extends gt{constructor(e=new Jt,t=new Lr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ac.fromBufferAttribute(t,s-1),cc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ac.distanceTo(cc);e.setAttribute("lineDistance",new Et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(s),qa.radius+=r,e.ray.intersectsSphere(qa)===!1)return;Hf.copy(s).invert(),go.copy(e.ray).applyMatrix4(Hf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=c){let p=u.getX(y),v=u.getX(y+1),w=Ya(this,e,go,l,p,v,y);w&&t.push(w)}if(this.isLineLoop){let y=u.getX(g-1),m=u.getX(f),p=Ya(this,e,go,l,y,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=c){let p=Ya(this,e,go,l,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=Ya(this,e,go,l,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ya(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ac.fromBufferAttribute(a,s),cc.fromBufferAttribute(a,r),t.distanceSqToSegment(ac,cc,fu,Vf)>n)return;fu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fu);if(!(c<e.near||c>e.far))return{distance:c,point:Vf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Gf=new U,$f=new U,Po=class extends Fs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Gf.fromBufferAttribute(t,s),$f.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gf.distanceTo($f);e.setAttribute("lineDistance",new Et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Lo=class extends Fs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Dr=class extends on{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wf=new Xe,Su=new ls,Ka=new hn,Za=new U,Do=class extends gt{constructor(e=new Jt,t=new Dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;Wf.copy(s).invert(),Su.copy(e.ray).applyMatrix4(Wf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,y=f;g<y;g++){let m=c.getX(g);Za.fromBufferAttribute(h,m),Xf(Za,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,y=f;g<y;g++)Za.fromBufferAttribute(h,g),Xf(Za,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xf(i,e,t,n,s,r,o){let a=Su.distanceSqToPoint(i);if(a<t){let l=new U;Su.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var No=class extends Dt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Uo=class extends Dt{constructor(e,t,n=hs,s,r,o,a=zt,l=zt,c,u=Sr,h=1){if(u!==Sr&&u!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fo=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Bo=class i extends Jt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,y=[],m=n/2,p=0;v(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Et(h,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(f,2));function v(){let x=new U,S=new U,M=0,C=(t-e)/n;for(let P=0;P<=r;P++){let _=[],T=P/r,N=T*(t-e)+e;for(let O=0;O<=s;O++){let A=O/s,L=A*l+a,D=Math.sin(L),F=Math.cos(L);S.x=N*D,S.y=-T*n+m,S.z=N*F,h.push(S.x,S.y,S.z),x.set(D,C,F).normalize(),d.push(x.x,x.y,x.z),f.push(A,1-T),_.push(g++)}y.push(_)}for(let P=0;P<s;P++)for(let _=0;_<r;_++){let T=y[_][P],N=y[_+1][P],O=y[_+1][P+1],A=y[_][P+1];(e>0||_!==0)&&(u.push(T,N,A),M+=3),(t>0||_!==r-1)&&(u.push(N,O,A),M+=3)}c.addGroup(p,M,0),p+=M}function w(x){let S=g,M=new Ke,C=new U,P=0,_=x===!0?e:t,T=x===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*T,0),d.push(0,T,0),f.push(.5,.5),g++;let N=g;for(let O=0;O<=s;O++){let L=O/s*l+a,D=Math.cos(L),F=Math.sin(L);C.x=_*F,C.y=m*T,C.z=_*D,h.push(C.x,C.y,C.z),d.push(0,T,0),M.x=D*.5+.5,M.y=F*.5*T+.5,f.push(M.x,M.y),g++}for(let O=0;O<s;O++){let A=S+O,L=N+O;x===!0?u.push(L,L+1,A):u.push(L+1,L,A),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Di=class i extends Jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let v=p*d-o;for(let w=0;w<c;w++){let x=w*h-r;g.push(x,-v,0),y.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let w=v+c*p,x=v+c*(p+1),S=v+1+c*(p+1),M=v+1+c*p;f.push(w,x,M),f.push(x,S,M)}this.setIndex(f),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(y,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Oo=class i extends Jt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new U,d=new U,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let v=[],w=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let M=S/t;h.x=-e*Math.cos(s+M*r)*Math.sin(o+w*a),h.y=e*Math.cos(o+w*a),h.z=e*Math.sin(s+M*r)*Math.sin(o+w*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),m.push(M+x,1-w),v.push(c++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let w=u[p][v+1],x=u[p][v],S=u[p+1][v],M=u[p+1][v+1];(p!==0||o>0)&&f.push(w,x,M),(p!==n-1||l<Math.PI)&&f.push(x,S,M)}this.setIndex(f),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(y,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ko=class i extends Jt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new U,h=new U,d=new U;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let y=g/s*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let y=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,v=(s+1)*f+g;o.push(y,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(l,3)),this.setAttribute("uv",new Et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var At=class extends on{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dn=class extends At{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var zo=class extends on{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lc=class extends on{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uc=class extends on{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ja(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function b0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function S0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function qf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function $p(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _u:r=e,a=2*t-n;break;case vu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _u:o=e,l=2*n-t;break;case vu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-d*m+2*d*y-d*g,v=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,w=(-1-f)*m+(1.5+f)*y+.5*g,x=f*m-f*y;for(let S=0;S!==a;++S)r[S]=p*o[u+S]+v*o[c+S]+w*o[l+S]+x*o[h+S];return r}},dc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},fc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ja(t,this.TimeBufferType),this.values=ja(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ja(e.times,Array),values:ja(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Ds:t=this.InterpolantFactoryMethodLinear;break;case Ja:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Ds;case this.InterpolantFactoryMethodSmooth:return Ja}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&b0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ja,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let y=t[h+g];if(y!==t[d+g]||y!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=Ds;var Ui=class extends fn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Ls;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};Ho.prototype.ValueTypeName="color";var li=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};li.prototype.ValueTypeName="number";var pc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ui=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}};ui.prototype.ValueTypeName="quaternion";ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends fn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Ls;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};hi.prototype.ValueTypeName="vector";var Vo=class{constructor(e="",t=-1,n=[],s=Rp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Xn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(w0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(fn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=S0(l);l=qf(l,1,u),c=qf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new li(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,y){if(f.length!==0){let m=[],p=[];$p(f,m,p,g),m.length!==0&&y.push(new h(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let y=0;y<d[g].morphTargets.length;y++)f[d[g].morphTargets[y]]=-1;for(let y in f){let m=[],p=[];for(let v=0;v!==d[g].morphTargets.length;++v){let w=d[g];m.push(w.time),p.push(w.morphTarget===y?1:0)}s.push(new li(".morphTargetInfluence["+y+"]",m,p))}l=f.length*o}else{let f=".bones["+t[h].name+"]";n(hi,f+".position",d,"pos",s),n(ui,f+".quaternion",d,"rot",s),n(hi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function M0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return li;case"vector":case"vector2":case"vector3":case"vector4":return hi;case"color":return Ho;case"quaternion":return ui;case"bool":case"boolean":return Ui;case"string":return Fi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function w0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=M0(i.type);if(i.times===void 0){let t=[],n=[];$p(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var oi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},mc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Wp=new mc,di=class{constructor(e){this.manager=e!==void 0?e:Wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};di.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ri={},Mu=class extends Error{constructor(e,t){super(e),this.response=t}},Nr=class extends di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=oi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:n,onError:s});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ri[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,y=0,m=new ReadableStream({start(p){v();function v(){h.read().then(({done:w,value:x})=>{if(w)p.close();else{y+=x.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let M=0,C=u.length;M<C;M++){let P=u[M];P.onProgress&&P.onProgress(S)}p.enqueue(x),v()}},w=>{p.error(w)})}}});return new Response(m)}else throw new Mu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{oi.add(`file:${e}`,c);let u=Ri[e];delete Ri[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Ri[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ri[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _r=new WeakMap,gc=class extends di{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=oi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=_r.get(o);h===void 0&&(h=[],_r.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Mr("img");function l(){u(),t&&t(this);let h=_r.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}_r.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),oi.remove(`image:${e}`);let d=_r.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}_r.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),oi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Bs=class extends di{constructor(e){super(e)}load(e,t,n,s){let r=new Dt,o=new gc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Os=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Go=class extends Os{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},pu=new Xe,Yf=new U,Kf=new U,$o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yf),Kf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kf),t.updateMatrixWorld(),pu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wu=class extends $o{constructor(){super(new Rt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ns*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Wo=class extends Os{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new wu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Zf=new Xe,yo=new U,mu=new U,Tu=class extends $o{constructor(){super(new Rt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ke(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),yo.setFromMatrixPosition(e.matrixWorld),n.position.copy(yo),mu.copy(n.position),mu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(mu),n.updateMatrixWorld(),s.makeTranslation(-yo.x,-yo.y,-yo.z),Zf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zf,n.coordinateSystem,n.reversedDepth)}},ks=class extends Os{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Bi=class extends To{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eu=class extends $o{constructor(){super(new Bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oi=class extends Os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new Eu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var gu=new WeakMap,Xo=class extends di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=oi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(gu.has(o)===!0)s&&s(gu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return oi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),gu.set(l,c),oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});oi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var yc=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},qo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Ku="\\[\\]\\.:\\/",T0=new RegExp("["+Ku+"]","g"),Zu="[^"+Ku+"]",E0="[^"+Ku.replace("\\.","")+"]",A0=/((?:WC+[\/:])*)/.source.replace("WC",Zu),C0=/(WCOD+)?/.source.replace("WCOD",E0),R0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zu),I0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zu),P0=new RegExp("^"+A0+C0+R0+I0+"$"),L0=["material","materials","bones","map"],Au=class{constructor(e,t,n){let s=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T0,"")}static parseTrackName(e){let t=P0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);L0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=Au;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var AS=new Float32Array(1);var jf=new Xe,Yo=class{constructor(e,t,n=0,s=1/0){this.ray=new ls(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jf),this}intersectObject(e,t=!0,n=[]){return Cu(e,this,n,t),n.sort(Jf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Cu(e[s],this,n,t);return n.sort(Jf),n}};function Jf(i,e){return i.distance-e.distance}function Cu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Cu(r[o],e,t,!0)}}function ju(i,e,t,n){let s=D0(n);switch(t){case ku:return i*e;case Dc:return i*e/s.components*s.byteLength;case Nc:return i*e/s.components*s.byteLength;case Hu:return i*e*2/s.components*s.byteLength;case Uc:return i*e*2/s.components*s.byteLength;case zu:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case Fc:return i*e*4/s.components*s.byteLength;case Zo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jo:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oc:case zc:return Math.max(i,16)*Math.max(e,8)/4;case Bc:case kc:return Math.max(i,8)*Math.max(e,8)/2;case Hc:case Vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sl:case rl:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*16;case al:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ll:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D0(i){switch(i){case Zn:case Uu:return{byteLength:1,components:1};case Fr:case Fu:case Br:return{byteLength:2,components:1};case Pc:case Lc:return{byteLength:2,components:4};case hs:case Ic:case Un:return{byteLength:4,components:1};case Bu:case Ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function mm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function U0(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],y=h[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,h[d]=y)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let y=h[f];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var F0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B0=`#ifdef USE_ALPHAHASH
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
#endif`,X0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q0=`vec3 objectNormal = vec3( normal );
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
#endif`,_y=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vy=`#ifdef USE_FOG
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
#endif`,Fy=`#if defined( RE_IndirectDiffuse )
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
#endif`,By=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qy=`#ifdef USE_METALNESSMAP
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
#endif`,_x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vx=`float getShadowMask() {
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
}`,Fx=`uniform sampler2D t2D;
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
}`,Bx=`varying vec3 vWorldDirection;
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
}`,Xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`uniform float scale;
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
}`,e_=`#define MATCAP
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
}`,t_=`#define NORMAL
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
}`,n_=`#define NORMAL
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
}`,i_=`#define PHONG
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
}`,s_=`#define PHONG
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
}`,r_=`#define STANDARD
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
}`,o_=`#define STANDARD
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
}`,a_=`#define TOON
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
}`,c_=`#define TOON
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
}`,l_=`uniform float size;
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
}`,u_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,d_=`uniform vec3 color;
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
}`,f_=`uniform float rotation;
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
}`,p_=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:F0,alphahash_pars_fragment:B0,alphamap_fragment:O0,alphamap_pars_fragment:k0,alphatest_fragment:z0,alphatest_pars_fragment:H0,aomap_fragment:V0,aomap_pars_fragment:G0,batching_pars_vertex:$0,batching_vertex:W0,begin_vertex:X0,beginnormal_vertex:q0,bsdfs:Y0,iridescence_fragment:K0,bumpmap_pars_fragment:Z0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:Q0,clipping_planes_vertex:ey,color_fragment:ty,color_pars_fragment:ny,color_pars_vertex:iy,color_vertex:sy,common:ry,cube_uv_reflection_fragment:oy,defaultnormal_vertex:ay,displacementmap_pars_vertex:cy,displacementmap_vertex:ly,emissivemap_fragment:uy,emissivemap_pars_fragment:hy,colorspace_fragment:dy,colorspace_pars_fragment:fy,envmap_fragment:py,envmap_common_pars_fragment:my,envmap_pars_fragment:gy,envmap_pars_vertex:yy,envmap_physical_pars_fragment:Cy,envmap_vertex:xy,fog_vertex:_y,fog_pars_vertex:vy,fog_fragment:by,fog_pars_fragment:Sy,gradientmap_pars_fragment:My,lightmap_pars_fragment:wy,lights_lambert_fragment:Ty,lights_lambert_pars_fragment:Ey,lights_pars_begin:Ay,lights_toon_fragment:Ry,lights_toon_pars_fragment:Iy,lights_phong_fragment:Py,lights_phong_pars_fragment:Ly,lights_physical_fragment:Dy,lights_physical_pars_fragment:Ny,lights_fragment_begin:Uy,lights_fragment_maps:Fy,lights_fragment_end:By,logdepthbuf_fragment:Oy,logdepthbuf_pars_fragment:ky,logdepthbuf_pars_vertex:zy,logdepthbuf_vertex:Hy,map_fragment:Vy,map_pars_fragment:Gy,map_particle_fragment:$y,map_particle_pars_fragment:Wy,metalnessmap_fragment:Xy,metalnessmap_pars_fragment:qy,morphinstance_vertex:Yy,morphcolor_vertex:Ky,morphnormal_vertex:Zy,morphtarget_pars_vertex:jy,morphtarget_vertex:Jy,normal_fragment_begin:Qy,normal_fragment_maps:ex,normal_pars_fragment:tx,normal_pars_vertex:nx,normal_vertex:ix,normalmap_pars_fragment:sx,clearcoat_normal_fragment_begin:rx,clearcoat_normal_fragment_maps:ox,clearcoat_pars_fragment:ax,iridescence_pars_fragment:cx,opaque_fragment:lx,packing:ux,premultiplied_alpha_fragment:hx,project_vertex:dx,dithering_fragment:fx,dithering_pars_fragment:px,roughnessmap_fragment:mx,roughnessmap_pars_fragment:gx,shadowmap_pars_fragment:yx,shadowmap_pars_vertex:xx,shadowmap_vertex:_x,shadowmask_pars_fragment:vx,skinbase_vertex:bx,skinning_pars_vertex:Sx,skinning_vertex:Mx,skinnormal_vertex:wx,specularmap_fragment:Tx,specularmap_pars_fragment:Ex,tonemapping_fragment:Ax,tonemapping_pars_fragment:Cx,transmission_fragment:Rx,transmission_pars_fragment:Ix,uv_pars_fragment:Px,uv_pars_vertex:Lx,uv_vertex:Dx,worldpos_vertex:Nx,background_vert:Ux,background_frag:Fx,backgroundCube_vert:Bx,backgroundCube_frag:Ox,cube_vert:kx,cube_frag:zx,depth_vert:Hx,depth_frag:Vx,distanceRGBA_vert:Gx,distanceRGBA_frag:$x,equirect_vert:Wx,equirect_frag:Xx,linedashed_vert:qx,linedashed_frag:Yx,meshbasic_vert:Kx,meshbasic_frag:Zx,meshlambert_vert:jx,meshlambert_frag:Jx,meshmatcap_vert:Qx,meshmatcap_frag:e_,meshnormal_vert:t_,meshnormal_frag:n_,meshphong_vert:i_,meshphong_frag:s_,meshphysical_vert:r_,meshphysical_frag:o_,meshtoon_vert:a_,meshtoon_frag:c_,points_vert:l_,points_frag:u_,shadow_vert:h_,shadow_frag:d_,sprite_vert:f_,sprite_frag:p_},ge={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},pi={basic:{uniforms:Qt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Qt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Be(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Qt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Qt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Qt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Be(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Qt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Qt([ge.points,ge.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Qt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Qt([ge.common,ge.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Qt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Qt([ge.sprite,ge.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Qt([ge.common,ge.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Qt([ge.lights,ge.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};pi.physical={uniforms:Qt([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var dl={r:0,b:0,g:0},$s=new Nn,m_=new Xe;function g_(i,e,t,n,s,r,o){let a=new Be(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?t:e).get(x)),x}function y(w){let x=!1,S=g(w);S===null?p(a,l):S&&S.isColor&&(p(S,1),x=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,x){let S=g(x);S&&(S.isCubeTexture||S.mapping===Ko)?(u===void 0&&(u=new Ze(new ci(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Gs(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),$s.copy(x.backgroundRotation),$s.x*=-1,$s.y*=-1,$s.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(m_.makeRotationFromEuler($s)),u.material.toneMapped=it.getTransfer(S.colorSpace)!==lt,(h!==S||d!==S.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ze(new Di(2,2),new Yn({name:"BackgroundMaterial",uniforms:Gs(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=it.getTransfer(S.colorSpace)!==lt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,x){w.getRGB(dl,Yu(i)),n.buffers.color.setClear(dl.r,dl.g,dl.b,x,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:y,addToRenderList:m,dispose:v}}function y_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(T,N,O,A,L){let D=!1,F=h(A,O,N);r!==F&&(r=F,c(r.object)),D=f(T,A,O,L),D&&g(T,A,O,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,x(T,N,O,A),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function h(T,N,O){let A=O.wireframe===!0,L=n[T.id];L===void 0&&(L={},n[T.id]=L);let D=L[N.id];D===void 0&&(D={},L[N.id]=D);let F=D[A];return F===void 0&&(F=d(l()),D[A]=F),F}function d(T){let N=[],O=[],A=[];for(let L=0;L<t;L++)N[L]=0,O[L]=0,A[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:A,object:T,attributes:{},index:null}}function f(T,N,O,A){let L=r.attributes,D=N.attributes,F=0,$=O.getAttributes();for(let V in $)if($[V].location>=0){let ie=L[V],he=D[V];if(he===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(he=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(he=T.instanceColor)),ie===void 0||ie.attribute!==he||he&&ie.data!==he.data)return!0;F++}return r.attributesNum!==F||r.index!==A}function g(T,N,O,A){let L={},D=N.attributes,F=0,$=O.getAttributes();for(let V in $)if($[V].location>=0){let ie=D[V];ie===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(ie=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(ie=T.instanceColor));let he={};he.attribute=ie,ie&&ie.data&&(he.data=ie.data),L[V]=he,F++}r.attributes=L,r.attributesNum=F,r.index=A}function y(){let T=r.newAttributes;for(let N=0,O=T.length;N<O;N++)T[N]=0}function m(T){p(T,0)}function p(T,N){let O=r.newAttributes,A=r.enabledAttributes,L=r.attributeDivisors;O[T]=1,A[T]===0&&(i.enableVertexAttribArray(T),A[T]=1),L[T]!==N&&(i.vertexAttribDivisor(T,N),L[T]=N)}function v(){let T=r.newAttributes,N=r.enabledAttributes;for(let O=0,A=N.length;O<A;O++)N[O]!==T[O]&&(i.disableVertexAttribArray(O),N[O]=0)}function w(T,N,O,A,L,D,F){F===!0?i.vertexAttribIPointer(T,N,O,L,D):i.vertexAttribPointer(T,N,O,A,L,D)}function x(T,N,O,A){y();let L=A.attributes,D=O.getAttributes(),F=N.defaultAttributeValues;for(let $ in D){let V=D[$];if(V.location>=0){let G=L[$];if(G===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(G=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(G=T.instanceColor)),G!==void 0){let ie=G.normalized,he=G.itemSize,Ae=e.get(G);if(Ae===void 0)continue;let Ce=Ae.buffer,Oe=Ae.type,Pe=Ae.bytesPerElement,X=Oe===i.INT||Oe===i.UNSIGNED_INT||G.gpuType===Ic;if(G.isInterleavedBufferAttribute){let Q=G.data,fe=Q.stride,ee=G.offset;if(Q.isInstancedInterleavedBuffer){for(let pe=0;pe<V.locationSize;pe++)p(V.location+pe,Q.meshPerAttribute);T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pe=0;pe<V.locationSize;pe++)m(V.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let pe=0;pe<V.locationSize;pe++)w(V.location+pe,he/V.locationSize,Oe,ie,fe*Pe,(ee+he/V.locationSize*pe)*Pe,X)}else{if(G.isInstancedBufferAttribute){for(let Q=0;Q<V.locationSize;Q++)p(V.location+Q,G.meshPerAttribute);T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Q=0;Q<V.locationSize;Q++)m(V.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let Q=0;Q<V.locationSize;Q++)w(V.location+Q,he/V.locationSize,Oe,ie,he*Pe,he/V.locationSize*Q*Pe,X)}}else if(F!==void 0){let ie=F[$];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(V.location,ie);break;case 3:i.vertexAttrib3fv(V.location,ie);break;case 4:i.vertexAttrib4fv(V.location,ie);break;default:i.vertexAttrib1fv(V.location,ie)}}}}v()}function S(){P();for(let T in n){let N=n[T];for(let O in N){let A=N[O];for(let L in A)u(A[L].object),delete A[L];delete N[O]}delete n[T]}}function M(T){if(n[T.id]===void 0)return;let N=n[T.id];for(let O in N){let A=N[O];for(let L in A)u(A[L].object),delete A[L];delete N[O]}delete n[T.id]}function C(T){for(let N in n){let O=n[N];if(O[T.id]===void 0)continue;let A=O[T.id];for(let L in A)u(A[L].object),delete A[L];delete O[T.id]}}function P(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:_,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function x_(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y]*d[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function __(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Sn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let P=C===Br&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Zn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Un&&!P)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:S,maxSamples:M}}function v_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new si,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,w=v*4,x=p.clippingState||null;l.value=x,x=u(g,d,w,f);for(let S=0;S!==w;++S)x[S]=t[S];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,x=f;w!==y;++w,x+=4)o.copy(h[w]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function b_(i){let e=new WeakMap;function t(o,a){return a===Ac?o.mapping=zs:a===Cc&&(o.mapping=Hs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ac||a===Cc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new oc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Vr=4,Xp=[.125,.215,.35,.446,.526,.582],qs=20,Ju=new Bi,qp=new Be,Qu=null,eh=0,th=0,nh=!1,Xs=(1+Math.sqrt(5))/2,Hr=1/Xs,Yp=[new U(-Xs,Hr,0),new U(Xs,Hr,0),new U(-Hr,0,Xs),new U(Hr,0,Xs),new U(0,Xs,-Hr),new U(0,Xs,Hr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],S_=new U,ds=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=S_}=r;Qu=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qu,eh,th),this._renderer.xr.enabled=nh,e.scissorTest=!1,fl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zs||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qu=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Br,format:Sn,colorSpace:Ht,depthBuffer:!1},s=Kp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M_(r)),this._blurMaterial=w_(r,e,t)}return s}_compileMaterial(e){let t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,Ju)}_sceneToCubeUV(e,t,n,s,r){let l=new Rt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(qp),h.toneMapping=Hi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let y=new jt({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),m=new Ze(new ci,y),p=!1,v=e.background;v?v.isColor&&(y.color.copy(v),e.background=null,p=!0):(y.color.copy(qp),p=!0);for(let w=0;w<6;w++){let x=w%3;x===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[w],r.y,r.z)):x===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[w]));let S=this._cubeSize;fl(s,x*S,w>2?S:0,S,S),h.setRenderTarget(s),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===zs||e.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;fl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ju)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yp[(s-r-1)%Yp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ze(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*qs-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):qs;m>qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qs}`);let p=[],v=0;for(let C=0;C<qs;++C){let P=C/y,_=Math.exp(-P*P/2);p.push(_),C===0?v+=_:C<m&&(v+=2*_)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let x=this._sizeLods[s],S=3*x*(s>w-Vr?s-w+Vr:0),M=4*(this._cubeSize-x);fl(t,S,M,3*x,2*x),l.setRenderTarget(t),l.render(h,Ju)}};function M_(i){let e=[],t=[],n=[],s=i,r=i-Vr+1+Xp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Vr?l=Xp[o-i+Vr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,y=3,m=2,p=1,v=new Float32Array(y*g*f),w=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let M=0;M<f;M++){let C=M%3*2/3-1,P=M>2?0:-1,_=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];v.set(_,y*g*M),w.set(d,m*g*M);let T=[M,M,M,M,M,M];x.set(T,p*g*M)}let S=new Jt;S.setAttribute("position",new Pt(v,y)),S.setAttribute("uv",new Pt(w,m)),S.setAttribute("faceIndex",new Pt(x,p)),e.push(S),s>Vr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Kp(i,e,t){let n=new ai(i,e,t);return n.texture.mapping=Ko,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function w_(i,e,t){let n=new Float32Array(qs),s=new U(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dh(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Zp(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dh(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function jp(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function dh(){return`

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
	`}function T_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ac||l===Cc,u=l===zs||l===Hs;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ds(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new ds(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function E_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function A_(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,g=h.attributes.position,y=0;if(f!==null){let v=f.array;y=f.version;for(let w=0,x=v.length;w<x;w+=3){let S=v[w+0],M=v[w+1],C=v[w+2];d.push(S,M,M,C,C,S)}}else if(g!==void 0){let v=g.array;y=g.version;for(let w=0,x=v.length/3-1;w<x;w+=3){let S=w+0,M=w+1,C=w+2;d.push(S,M,M,C,C,S)}}else return;let m=new(qu(d)?wo:Mo)(d,1);m.version=y;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function C_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*y[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function R_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function I_(i,e,t){let n=new WeakMap,s=new ot;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let _=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let x=a.attributes.position.count*w,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*S*4*h),C=new So(M,x,S,h);C.type=Un,C.needsUpdate=!0;let P=w*4;for(let T=0;T<h;T++){let N=m[T],O=p[T],A=v[T],L=x*S*4*T;for(let D=0;D<N.count;D++){let F=D*P;f===!0&&(s.fromBufferAttribute(N,D),M[L+F+0]=s.x,M[L+F+1]=s.y,M[L+F+2]=s.z,M[L+F+3]=0),g===!0&&(s.fromBufferAttribute(O,D),M[L+F+4]=s.x,M[L+F+5]=s.y,M[L+F+6]=s.z,M[L+F+7]=0),y===!0&&(s.fromBufferAttribute(A,D),M[L+F+8]=s.x,M[L+F+9]=s.y,M[L+F+10]=s.z,M[L+F+11]=A.itemSize===4?s.w:1)}}d={count:h,texture:C,size:new Ke(x,S)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function P_(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var gm=new Dt,Jp=new Uo(1,1),ym=new So,xm=new sc,_m=new Eo,Qp=[],em=[],tm=new Float32Array(16),nm=new Float32Array(9),im=new Float32Array(4);function Wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qp[s];if(r===void 0&&(r=new Float32Array(s),Qp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ml(i,e){let t=em[e];t===void 0&&(t=new Int32Array(e),em[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function F_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;im.set(n),i.uniformMatrix2fv(this.addr,!1,im),Ut(t,n)}}function B_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;nm.set(n),i.uniformMatrix3fv(this.addr,!1,nm),Ut(t,n)}}function O_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;tm.set(n),i.uniformMatrix4fv(this.addr,!1,tm),Ut(t,n)}}function k_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function G_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function W_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function X_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function q_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jp.compareFunction=Gu,r=Jp):r=gm,t.setTexture2D(e||r,s)}function Y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xm,s)}function K_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||_m,s)}function Z_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ym,s)}function j_(i){switch(i){case 5126:return L_;case 35664:return D_;case 35665:return N_;case 35666:return U_;case 35674:return F_;case 35675:return B_;case 35676:return O_;case 5124:case 35670:return k_;case 35667:case 35671:return z_;case 35668:case 35672:return H_;case 35669:case 35673:return V_;case 5125:return G_;case 36294:return $_;case 36295:return W_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return Z_}}function J_(i,e){i.uniform1fv(this.addr,e)}function Q_(i,e){let t=Wr(e,this.size,2);i.uniform2fv(this.addr,t)}function ev(i,e){let t=Wr(e,this.size,3);i.uniform3fv(this.addr,t)}function tv(i,e){let t=Wr(e,this.size,4);i.uniform4fv(this.addr,t)}function nv(i,e){let t=Wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function iv(i,e){let t=Wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sv(i,e){let t=Wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rv(i,e){i.uniform1iv(this.addr,e)}function ov(i,e){i.uniform2iv(this.addr,e)}function av(i,e){i.uniform3iv(this.addr,e)}function cv(i,e){i.uniform4iv(this.addr,e)}function lv(i,e){i.uniform1uiv(this.addr,e)}function uv(i,e){i.uniform2uiv(this.addr,e)}function hv(i,e){i.uniform3uiv(this.addr,e)}function dv(i,e){i.uniform4uiv(this.addr,e)}function fv(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||gm,r[o])}function pv(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xm,r[o])}function mv(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||_m,r[o])}function gv(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ym,r[o])}function yv(i){switch(i){case 5126:return J_;case 35664:return Q_;case 35665:return ev;case 35666:return tv;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return ov;case 35668:case 35672:return av;case 35669:case 35673:return cv;case 5125:return lv;case 36294:return uv;case 36295:return hv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}var sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=j_(t.type)}},rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yv(t.type)}},oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ih=/(\w+)(\])?(\[|\.)?/g;function sm(i,e){i.seq.push(e),i.map[e.id]=e}function xv(i,e,t){let n=i.name,s=n.length;for(ih.lastIndex=0;;){let r=ih.exec(n),o=ih.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){sm(t,c===void 0?new sh(a,i,e):new rh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new oh(a),sm(t,h)),t=h}}}var Gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);xv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function rm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _v=37297,vv=0;function bv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var om=new qe;function Sv(i){it._getMatrix(om,it.workingColorSpace,i);let e=`mat3( ${om.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case vo:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function am(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+bv(i.getShaderSource(e),a)}else return r}function Mv(i,e){let t=Sv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wv(i,e){let t;switch(e){case bp:t="Linear";break;case Sp:t="Reinhard";break;case Mp:t="Cineon";break;case wp:t="ACESFilmic";break;case Ep:t="AgX";break;case Ap:t="Neutral";break;case Tp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pl=new U;function Tv(){it.getLuminanceCoefficients(pl);let i=pl.x.toFixed(4),e=pl.y.toFixed(4),t=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ev(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function Av(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ta(i){return i!==""}function cm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(i){return i.replace(Rv,Pv)}var Iv=new Map;function Pv(i,e){let t=je[e];if(t===void 0){let n=Iv.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ah(t)}var Lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function um(i){return i.replace(Lv,Dv)}function Dv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Nv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Iu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===xc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fi&&(e="SHADOWMAP_TYPE_VSM"),e}function Uv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zs:case Hs:e="ENVMAP_TYPE_CUBE";break;case Ko:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Fv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Hs:e="ENVMAP_MODE_REFRACTION";break}return e}function Bv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ec:e="ENVMAP_BLENDING_MULTIPLY";break;case _p:e="ENVMAP_BLENDING_MIX";break;case vp:e="ENVMAP_BLENDING_ADD";break}return e}function Ov(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function kv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Nv(t),c=Uv(t),u=Fv(t),h=Bv(t),d=Ov(t),f=Ev(t),g=Av(r),y=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ta).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ta).join(`
`),p.length>0&&(p+=`
`)):(m=[hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),p=[hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?je.tonemapping_pars_fragment:"",t.toneMapping!==Hi?wv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Mv("linearToOutputTexel",t.outputColorSpace),Tv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),o=ah(o),o=cm(o,t),o=lm(o,t),a=ah(a),a=cm(a,t),a=lm(a,t),o=um(o),a=um(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===$u?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=v+m+o,x=v+p+a,S=rm(s,s.VERTEX_SHADER,w),M=rm(s,s.FRAGMENT_SHADER,x);s.attachShader(y,S),s.attachShader(y,M),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(N){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(y)||"",A=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(M)||"",D=O.trim(),F=A.trim(),$=L.trim(),V=!0,G=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,S,M);else{let ie=am(s,S,"vertex"),he=am(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+D+`
`+ie+`
`+he)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(F===""||$==="")&&(G=!1);G&&(N.diagnostics={runnable:V,programLog:D,vertexShader:{log:F,prefix:m},fragmentShader:{log:$,prefix:p}})}s.deleteShader(S),s.deleteShader(M),P=new Gr(s,y),_=Cv(s,y)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(y,_v)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vv++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=M,this}var zv=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lh(e),t.set(e,n)),n}},lh=class{constructor(e){this.id=zv++,this.code=e,this.usedTimes=0}};function Hv(i,e,t,n,s,r,o){let a=new Er,l=new ch,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,T,N,O,A){let L=O.fog,D=A.geometry,F=_.isMeshStandardMaterial?O.environment:null,$=(_.isMeshStandardMaterial?t:e).get(_.envMap||F),V=$&&$.mapping===Ko?$.image.height:null,G=g[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let ie=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,he=ie!==void 0?ie.length:0,Ae=0;D.morphAttributes.position!==void 0&&(Ae=1),D.morphAttributes.normal!==void 0&&(Ae=2),D.morphAttributes.color!==void 0&&(Ae=3);let Ce,Oe,Pe,X;if(G){let at=pi[G];Ce=at.vertexShader,Oe=at.fragmentShader}else Ce=_.vertexShader,Oe=_.fragmentShader,l.update(_),Pe=l.getVertexShaderID(_),X=l.getFragmentShaderID(_);let Q=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),ee=A.isInstancedMesh===!0,pe=A.isBatchedMesh===!0,q=!!_.map,se=!!_.matcap,I=!!$,We=!!_.aoMap,Ue=!!_.lightMap,Ne=!!_.bumpMap,Se=!!_.normalMap,tt=!!_.displacementMap,W=!!_.emissiveMap,ue=!!_.metalnessMap,Ve=!!_.roughnessMap,Je=_.anisotropy>0,R=_.clearcoat>0,b=_.dispersion>0,k=_.iridescence>0,K=_.sheen>0,te=_.transmission>0,J=Je&&!!_.anisotropyMap,Te=R&&!!_.clearcoatMap,re=R&&!!_.clearcoatNormalMap,Me=R&&!!_.clearcoatRoughnessMap,Le=k&&!!_.iridescenceMap,oe=k&&!!_.iridescenceThicknessMap,de=K&&!!_.sheenColorMap,He=K&&!!_.sheenRoughnessMap,De=!!_.specularMap,xe=!!_.specularColorMap,Ye=!!_.specularIntensityMap,B=te&&!!_.transmissionMap,le=te&&!!_.thicknessMap,me=!!_.gradientMap,Ee=!!_.alphaMap,ae=_.alphaTest>0,ne=!!_.alphaHash,Ie=!!_.extensions,$e=Hi;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&($e=i.toneMapping);let pt={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:Ce,fragmentShader:Oe,defines:_.defines,customVertexShaderID:Pe,customFragmentShaderID:X,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:pe,batchingColor:pe&&A._colorsTexture!==null,instancing:ee,instancingColor:ee&&A.instanceColor!==null,instancingMorph:ee&&A.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ht,alphaToCoverage:!!_.alphaToCoverage,map:q,matcap:se,envMap:I,envMapMode:I&&$.mapping,envMapCubeUVHeight:V,aoMap:We,lightMap:Ue,bumpMap:Ne,normalMap:Se,displacementMap:d&&tt,emissiveMap:W,normalMapObjectSpace:Se&&_.normalMapType===Lp,normalMapTangentSpace:Se&&_.normalMapType===hl,metalnessMap:ue,roughnessMap:Ve,anisotropy:Je,anisotropyMap:J,clearcoat:R,clearcoatMap:Te,clearcoatNormalMap:re,clearcoatRoughnessMap:Me,dispersion:b,iridescence:k,iridescenceMap:Le,iridescenceThicknessMap:oe,sheen:K,sheenColorMap:de,sheenRoughnessMap:He,specularMap:De,specularColorMap:xe,specularIntensityMap:Ye,transmission:te,transmissionMap:B,thicknessMap:le,gradientMap:me,opaque:_.transparent===!1&&_.blending===Is&&_.alphaToCoverage===!1,alphaMap:Ee,alphaTest:ae,alphaHash:ne,combine:_.combine,mapUv:q&&y(_.map.channel),aoMapUv:We&&y(_.aoMap.channel),lightMapUv:Ue&&y(_.lightMap.channel),bumpMapUv:Ne&&y(_.bumpMap.channel),normalMapUv:Se&&y(_.normalMap.channel),displacementMapUv:tt&&y(_.displacementMap.channel),emissiveMapUv:W&&y(_.emissiveMap.channel),metalnessMapUv:ue&&y(_.metalnessMap.channel),roughnessMapUv:Ve&&y(_.roughnessMap.channel),anisotropyMapUv:J&&y(_.anisotropyMap.channel),clearcoatMapUv:Te&&y(_.clearcoatMap.channel),clearcoatNormalMapUv:re&&y(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&y(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&y(_.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&y(_.iridescenceThicknessMap.channel),sheenColorMapUv:de&&y(_.sheenColorMap.channel),sheenRoughnessMapUv:He&&y(_.sheenRoughnessMap.channel),specularMapUv:De&&y(_.specularMap.channel),specularColorMapUv:xe&&y(_.specularColorMap.channel),specularIntensityMapUv:Ye&&y(_.specularIntensityMap.channel),transmissionMapUv:B&&y(_.transmissionMap.channel),thicknessMapUv:le&&y(_.thicknessMap.channel),alphaMapUv:Ee&&y(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Se||Je),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!D.attributes.uv&&(q||Ee),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:A.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ae,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:q&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===lt,decodeVideoTextureEmissive:W&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===lt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===pn,flipSided:_.side===Vt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ie&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&_.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt}function p(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)T.push(N),T.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(v(T,_),w(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function v(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function w(_,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),_.push(a.mask)}function x(_){let T=g[_.type],N;if(T){let O=pi[T];N=Gp.clone(O.uniforms)}else N=_.uniforms;return N}function S(_,T){let N;for(let O=0,A=u.length;O<A;O++){let L=u[O];if(L.cacheKey===T){N=L,++N.usedTimes;break}}return N===void 0&&(N=new kv(i,T,_,r),u.push(N)),N}function M(_){if(--_.usedTimes===0){let T=u.indexOf(_);u[T]=u[u.length-1],u.pop(),_.destroy()}}function C(_){l.remove(_)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:S,releaseProgram:M,releaseShaderCache:C,programs:u,dispose:P}}function Vv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function dm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,g,y,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:y,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=y,p.group=m),e++,p}function a(h,d,f,g,y,m){let p=o(h,d,f,g,y,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,g,y,m){let p=o(h,d,f,g,y,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||Gv),n.length>1&&n.sort(d||dm),s.length>1&&s.sort(d||dm)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function $v(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new fm,i.set(n,[o])):s>=r.length?(o=new fm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Be};break;case"SpotLight":t={position:new U,direction:new U,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Xv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var qv=0;function Yv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Kv(i){let e=new Wv,t=Xv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new Xe,o=new Xe;function a(c){let u=0,h=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,v=0,w=0,x=0,S=0,M=0,C=0;c.sort(Yv);for(let _=0,T=c.length;_<T;_++){let N=c[_],O=N.color,A=N.intensity,L=N.distance,D=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=O.r*A,h+=O.g*A,d+=O.b*A;else if(N.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(N.sh.coefficients[F],A);C++}else if(N.isDirectionalLight){let F=e.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,V=t.get(N);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=D,n.directionalShadowMatrix[f]=N.shadow.matrix,v++}n.directional[f]=F,f++}else if(N.isSpotLight){let F=e.get(N);F.position.setFromMatrixPosition(N.matrixWorld),F.color.copy(O).multiplyScalar(A),F.distance=L,F.coneCos=Math.cos(N.angle),F.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),F.decay=N.decay,n.spot[y]=F;let $=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,$.updateMatrices(N),N.castShadow&&M++),n.spotLightMatrix[y]=$.matrix,N.castShadow){let V=t.get(N);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=D,x++}y++}else if(N.isRectAreaLight){let F=e.get(N);F.color.copy(O).multiplyScalar(A),F.halfWidth.set(N.width*.5,0,0),F.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=F,m++}else if(N.isPointLight){let F=e.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity),F.distance=N.distance,F.decay=N.decay,N.castShadow){let $=N.shadow,V=t.get(N);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=N.shadow.matrix,w++}n.point[g]=F,g++}else if(N.isHemisphereLight){let F=e.get(N);F.skyColor.copy(N.color).multiplyScalar(A),F.groundColor.copy(N.groundColor).multiplyScalar(A),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==v||P.numPointShadows!==w||P.numSpotShadows!==x||P.numSpotMaps!==S||P.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=x+S-M,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=C,P.directionalLength=f,P.pointLength=g,P.spotLength=y,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=v,P.numPointShadows=w,P.numSpotShadows=x,P.numSpotMaps=S,P.numLightProbes=C,n.version=qv++)}function l(c,u){let h=0,d=0,f=0,g=0,y=0,m=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let w=c[p];if(w.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(w.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function pm(i){let e=new Kv(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Zv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new pm(i),e.set(s,[a])):r>=o.length?(a=new pm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jv=`uniform sampler2D shadow_pass;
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
}`;function Qv(i,e,t){let n=new Pr,s=new Ke,r=new Ke,o=new ot,a=new lc({depthPacking:Pp}),l=new uc,c={},u=t.maxTextureSize,h={[qn]:Vt,[Vt]:qn,[pn]:pn},d=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:jv,fragmentShader:Jv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Jt;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ze(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Iu;let p=this.type;this.render=function(M,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let _=i.getRenderTarget(),T=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(zi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let A=p!==fi&&this.type===fi,L=p===fi&&this.type!==fi;for(let D=0,F=M.length;D<F;D++){let $=M[D],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let G=V.getFrameExtents();if(s.multiply(G),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,V.mapSize.y=r.y)),V.map===null||A===!0||L===!0){let he=this.type!==fi?{minFilter:zt,magFilter:zt}:{};V.map!==null&&V.map.dispose(),V.map=new ai(s.x,s.y,he),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ie=V.getViewportCount();for(let he=0;he<ie;he++){let Ae=V.getViewport(he);o.set(r.x*Ae.x,r.y*Ae.y,r.x*Ae.z,r.y*Ae.w),O.viewport(o),V.updateMatrices($,he),n=V.getFrustum(),x(C,P,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===fi&&v(V,P),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,T,N)};function v(M,C){let P=e.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ai(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(C,null,P,d,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(C,null,P,f,y,null)}function w(M,C,P,_){let T=null,N=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)T=N;else if(T=P.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let O=T.uuid,A=C.uuid,L=c[O];L===void 0&&(L={},c[O]=L);let D=L[A];D===void 0&&(D=T.clone(),L[A]=D,C.addEventListener("dispose",S)),T=D}if(T.visible=C.visible,T.wireframe=C.wireframe,_===fi?T.side=C.shadowSide!==null?C.shadowSide:C.side:T.side=C.shadowSide!==null?C.shadowSide:h[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,P.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let O=i.properties.get(T);O.light=P}return T}function x(M,C,P,_,T){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&T===fi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);let A=e.update(M),L=M.material;if(Array.isArray(L)){let D=A.groups;for(let F=0,$=D.length;F<$;F++){let V=D[F],G=L[V.materialIndex];if(G&&G.visible){let ie=w(M,G,_,T);M.onBeforeShadow(i,M,C,P,A,ie,V),i.renderBufferDirect(P,null,A,ie,M,V),M.onAfterShadow(i,M,C,P,A,ie,V)}}}else if(L.visible){let D=w(M,L,_,T);M.onBeforeShadow(i,M,C,P,A,D,null),i.renderBufferDirect(P,null,A,D,M,null),M.onAfterShadow(i,M,C,P,A,D,null)}}let O=M.children;for(let A=0,L=O.length;A<L;A++)x(O[A],C,P,_,T)}function S(M){M.target.removeEventListener("dispose",S);for(let P in c){let _=c[P],T=M.target.uuid;T in _&&(_[T].dispose(),delete _[T])}}}var eb={[_c]:vc,[bc]:wc,[Sc]:Tc,[Ps]:Mc,[vc]:_c,[wc]:bc,[Tc]:Sc,[Mc]:Ps};function tb(i,e){function t(){let B=!1,le=new ot,me=null,Ee=new ot(0,0,0,0);return{setMask:function(ae){me!==ae&&!B&&(i.colorMask(ae,ae,ae,ae),me=ae)},setLocked:function(ae){B=ae},setClear:function(ae,ne,Ie,$e,pt){pt===!0&&(ae*=$e,ne*=$e,Ie*=$e),le.set(ae,ne,Ie,$e),Ee.equals(le)===!1&&(i.clearColor(ae,ne,Ie,$e),Ee.copy(le))},reset:function(){B=!1,me=null,Ee.set(-1,0,0,0)}}}function n(){let B=!1,le=!1,me=null,Ee=null,ae=null;return{setReversed:function(ne){if(le!==ne){let Ie=e.get("EXT_clip_control");ne?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),le=ne;let $e=ae;ae=null,this.setClear($e)}},getReversed:function(){return le},setTest:function(ne){ne?Q(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(ne){me!==ne&&!B&&(i.depthMask(ne),me=ne)},setFunc:function(ne){if(le&&(ne=eb[ne]),Ee!==ne){switch(ne){case _c:i.depthFunc(i.NEVER);break;case vc:i.depthFunc(i.ALWAYS);break;case bc:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case Sc:i.depthFunc(i.EQUAL);break;case Mc:i.depthFunc(i.GEQUAL);break;case wc:i.depthFunc(i.GREATER);break;case Tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=ne}},setLocked:function(ne){B=ne},setClear:function(ne){ae!==ne&&(le&&(ne=1-ne),i.clearDepth(ne),ae=ne)},reset:function(){B=!1,me=null,Ee=null,ae=null,le=!1}}}function s(){let B=!1,le=null,me=null,Ee=null,ae=null,ne=null,Ie=null,$e=null,pt=null;return{setTest:function(at){B||(at?Q(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(at){le!==at&&!B&&(i.stencilMask(at),le=at)},setFunc:function(at,xi,Qn){(me!==at||Ee!==xi||ae!==Qn)&&(i.stencilFunc(at,xi,Qn),me=at,Ee=xi,ae=Qn)},setOp:function(at,xi,Qn){(ne!==at||Ie!==xi||$e!==Qn)&&(i.stencilOp(at,xi,Qn),ne=at,Ie=xi,$e=Qn)},setLocked:function(at){B=at},setClear:function(at){pt!==at&&(i.clearStencil(at),pt=at)},reset:function(){B=!1,le=null,me=null,Ee=null,ae=null,ne=null,Ie=null,$e=null,pt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,y=!1,m=null,p=null,v=null,w=null,x=null,S=null,M=null,C=new Be(0,0,0),P=0,_=!1,T=null,N=null,O=null,A=null,L=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,$=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=$>=2);let G=null,ie={},he=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),Ce=new ot().fromArray(he),Oe=new ot().fromArray(Ae);function Pe(B,le,me,Ee){let ae=new Uint8Array(4),ne=i.createTexture();i.bindTexture(B,ne),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<me;Ie++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(le+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return ne}let X={};X[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(Ps),Ne(!1),Se(Ru),Q(i.CULL_FACE),We(zi);function Q(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function fe(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function ee(B,le){return h[B]!==le?(i.bindFramebuffer(B,le),h[B]=le,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=le),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=le),!0):!1}function pe(B,le){let me=f,Ee=!1;if(B){me=d.get(le),me===void 0&&(me=[],d.set(le,me));let ae=B.textures;if(me.length!==ae.length||me[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,Ie=ae.length;ne<Ie;ne++)me[ne]=i.COLOR_ATTACHMENT0+ne;me.length=ae.length,Ee=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(me)}function q(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let se={[as]:i.FUNC_ADD,[np]:i.FUNC_SUBTRACT,[ip]:i.FUNC_REVERSE_SUBTRACT};se[sp]=i.MIN,se[rp]=i.MAX;let I={[op]:i.ZERO,[ap]:i.ONE,[cp]:i.SRC_COLOR,[Qa]:i.SRC_ALPHA,[pp]:i.SRC_ALPHA_SATURATE,[dp]:i.DST_COLOR,[up]:i.DST_ALPHA,[lp]:i.ONE_MINUS_SRC_COLOR,[ec]:i.ONE_MINUS_SRC_ALPHA,[fp]:i.ONE_MINUS_DST_COLOR,[hp]:i.ONE_MINUS_DST_ALPHA,[mp]:i.CONSTANT_COLOR,[gp]:i.ONE_MINUS_CONSTANT_COLOR,[yp]:i.CONSTANT_ALPHA,[xp]:i.ONE_MINUS_CONSTANT_ALPHA};function We(B,le,me,Ee,ae,ne,Ie,$e,pt,at){if(B===zi){y===!0&&(fe(i.BLEND),y=!1);return}if(y===!1&&(Q(i.BLEND),y=!0),B!==tp){if(B!==m||at!==_){if((p!==as||x!==as)&&(i.blendEquation(i.FUNC_ADD),p=as,x=as),at)switch(B){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pu:i.blendFunc(i.ONE,i.ONE);break;case Lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Du:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Du:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,w=null,S=null,M=null,C.set(0,0,0),P=0,m=B,_=at}return}ae=ae||le,ne=ne||me,Ie=Ie||Ee,(le!==p||ae!==x)&&(i.blendEquationSeparate(se[le],se[ae]),p=le,x=ae),(me!==v||Ee!==w||ne!==S||Ie!==M)&&(i.blendFuncSeparate(I[me],I[Ee],I[ne],I[Ie]),v=me,w=Ee,S=ne,M=Ie),($e.equals(C)===!1||pt!==P)&&(i.blendColor($e.r,$e.g,$e.b,pt),C.copy($e),P=pt),m=B,_=!1}function Ue(B,le){B.side===pn?fe(i.CULL_FACE):Q(i.CULL_FACE);let me=B.side===Vt;le&&(me=!me),Ne(me),B.blending===Is&&B.transparent===!1?We(zi):We(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ee=B.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),W(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(B){T!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),T=B)}function Se(B){B!==Qf?(Q(i.CULL_FACE),B!==N&&(B===Ru?i.cullFace(i.BACK):B===ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),N=B}function tt(B){B!==O&&(F&&i.lineWidth(B),O=B)}function W(B,le,me){B?(Q(i.POLYGON_OFFSET_FILL),(A!==le||L!==me)&&(i.polygonOffset(le,me),A=le,L=me)):fe(i.POLYGON_OFFSET_FILL)}function ue(B){B?Q(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function Ve(B){B===void 0&&(B=i.TEXTURE0+D-1),G!==B&&(i.activeTexture(B),G=B)}function Je(B,le,me){me===void 0&&(G===null?me=i.TEXTURE0+D-1:me=G);let Ee=ie[me];Ee===void 0&&(Ee={type:void 0,texture:void 0},ie[me]=Ee),(Ee.type!==B||Ee.texture!==le)&&(G!==me&&(i.activeTexture(me),G=me),i.bindTexture(B,le||X[B]),Ee.type=B,Ee.texture=le)}function R(){let B=ie[G];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function de(B){Ce.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Ce.copy(B))}function He(B){Oe.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Oe.copy(B))}function De(B,le){let me=c.get(le);me===void 0&&(me=new WeakMap,c.set(le,me));let Ee=me.get(B);Ee===void 0&&(Ee=i.getUniformBlockIndex(le,B.name),me.set(B,Ee))}function xe(B,le){let Ee=c.get(le).get(B);l.get(le)!==Ee&&(i.uniformBlockBinding(le,Ee,B.__bindingPointIndex),l.set(le,Ee))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},G=null,ie={},h={},d=new WeakMap,f=[],g=null,y=!1,m=null,p=null,v=null,w=null,x=null,S=null,M=null,C=new Be(0,0,0),P=0,_=!1,T=null,N=null,O=null,A=null,L=null,Ce.set(0,0,i.canvas.width,i.canvas.height),Oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:fe,bindFramebuffer:ee,drawBuffers:pe,useProgram:q,setBlending:We,setMaterial:Ue,setFlipSided:Ne,setCullFace:Se,setLineWidth:tt,setPolygonOffset:W,setScissorTest:ue,activeTexture:Ve,bindTexture:Je,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:k,texImage2D:Le,texImage3D:oe,updateUBOMapping:De,uniformBlockBinding:xe,texStorage2D:re,texStorage3D:Me,texSubImage2D:K,texSubImage3D:te,compressedTexSubImage2D:J,compressedTexSubImage3D:Te,scissor:de,viewport:He,reset:Ye}}function nb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return f?new OffscreenCanvas(R,b):Mr("canvas")}function y(R,b,k){let K=1,te=Je(R);if((te.width>k||te.height>k)&&(K=k/Math.max(te.width,te.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let J=Math.floor(K*te.width),Te=Math.floor(K*te.height);h===void 0&&(h=g(J,Te));let re=b?g(J,Te):h;return re.width=J,re.height=Te,re.getContext("2d").drawImage(R,0,0,J,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+J+"x"+Te+")."),re}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,b,k,K,te=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=b;if(b===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8)),b===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),b===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8)),b===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),b===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),b===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),b===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),b===i.RGBA){let Te=te?vo:it.getTransfer(K);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=Te===lt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(R,b){let k;return R?b===null||b===hs||b===Or?k=i.DEPTH24_STENCIL8:b===Un?k=i.DEPTH32F_STENCIL8:b===Fr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===hs||b===Or?k=i.DEPTH_COMPONENT24:b===Un?k=i.DEPTH_COMPONENT32F:b===Fr&&(k=i.DEPTH_COMPONENT16),k}function S(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==zt&&R.minFilter!==sn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function M(R){let b=R.target;b.removeEventListener("dispose",M),P(b),b.isVideoTexture&&u.delete(b)}function C(R){let b=R.target;b.removeEventListener("dispose",C),T(b)}function P(R){let b=n.get(R);if(b.__webglInit===void 0)return;let k=R.source,K=d.get(k);if(K){let te=K[b.__cacheKey];te.usedTimes--,te.usedTimes===0&&_(R),Object.keys(K).length===0&&d.delete(k)}n.remove(R)}function _(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let k=R.source,K=d.get(k);delete K[b.__cacheKey],o.memory.textures--}function T(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let te=0;te<b.__webglFramebuffer[K].length;te++)i.deleteFramebuffer(b.__webglFramebuffer[K][te]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let k=R.textures;for(let K=0,te=k.length;K<te;K++){let J=n.get(k[K]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(k[K])}n.remove(R)}let N=0;function O(){N=0}function A(){let R=N;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),N+=1,R}function L(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function D(R,b){let k=n.get(R);if(R.isVideoTexture&&ue(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(k,R,b);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+b)}function F(R,b){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){X(k,R,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+b)}function $(R,b){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){X(k,R,b);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+b)}function V(R,b){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Q(k,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+b)}let G={[cs]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[br]:i.MIRRORED_REPEAT},ie={[zt]:i.NEAREST,[Rc]:i.NEAREST_MIPMAP_NEAREST,[Vs]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[Ur]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},he={[Dp]:i.NEVER,[kp]:i.ALWAYS,[Np]:i.LESS,[Gu]:i.LEQUAL,[Up]:i.EQUAL,[Op]:i.GEQUAL,[Fp]:i.GREATER,[Bp]:i.NOTEQUAL};function Ae(R,b){if(b.type===Un&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===sn||b.magFilter===Ur||b.magFilter===Vs||b.magFilter===Kn||b.minFilter===sn||b.minFilter===Ur||b.minFilter===Vs||b.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,G[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,G[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,G[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ie[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ie[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,he[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===zt||b.minFilter!==Vs&&b.minFilter!==Kn||b.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ce(R,b){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",M));let K=b.source,te=d.get(K);te===void 0&&(te={},d.set(K,te));let J=L(b);if(J!==R.__cacheKey){te[J]===void 0&&(te[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),te[J].usedTimes++;let Te=te[R.__cacheKey];Te!==void 0&&(te[R.__cacheKey].usedTimes--,Te.usedTimes===0&&_(b)),R.__cacheKey=J,R.__webglTexture=te[J].texture}return k}function Oe(R,b,k){return Math.floor(Math.floor(R/k)/b)}function Pe(R,b,k,K){let J=R.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,k,K,b.data);else{J.sort((oe,de)=>oe.start-de.start);let Te=0;for(let oe=1;oe<J.length;oe++){let de=J[Te],He=J[oe],De=de.start+de.count,xe=Oe(He.start,b.width,4),Ye=Oe(de.start,b.width,4);He.start<=De+1&&xe===Ye&&Oe(He.start+He.count-1,b.width,4)===xe?de.count=Math.max(de.count,He.start+He.count-de.start):(++Te,J[Te]=He)}J.length=Te+1;let re=i.getParameter(i.UNPACK_ROW_LENGTH),Me=i.getParameter(i.UNPACK_SKIP_PIXELS),Le=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let oe=0,de=J.length;oe<de;oe++){let He=J[oe],De=Math.floor(He.start/4),xe=Math.ceil(He.count/4),Ye=De%b.width,B=Math.floor(De/b.width),le=xe,me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Ye,B,le,me,k,K,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function X(R,b,k){let K=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=i.TEXTURE_3D);let te=Ce(R,b),J=b.source;t.bindTexture(K,R.__webglTexture,i.TEXTURE0+k);let Te=n.get(J);if(J.version!==Te.__version||te===!0){t.activeTexture(i.TEXTURE0+k);let re=it.getPrimaries(it.workingColorSpace),Me=b.colorSpace===Vi?null:it.getPrimaries(b.colorSpace),Le=b.colorSpace===Vi||re===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let oe=y(b.image,!1,s.maxTextureSize);oe=Ve(b,oe);let de=r.convert(b.format,b.colorSpace),He=r.convert(b.type),De=w(b.internalFormat,de,He,b.colorSpace,b.isVideoTexture);Ae(K,b);let xe,Ye=b.mipmaps,B=b.isVideoTexture!==!0,le=Te.__version===void 0||te===!0,me=J.dataReady,Ee=S(b,oe);if(b.isDepthTexture)De=x(b.format===kr,b.type),le&&(B?t.texStorage2D(i.TEXTURE_2D,1,De,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,De,oe.width,oe.height,0,de,He,null));else if(b.isDataTexture)if(Ye.length>0){B&&le&&t.texStorage2D(i.TEXTURE_2D,Ee,De,Ye[0].width,Ye[0].height);for(let ae=0,ne=Ye.length;ae<ne;ae++)xe=Ye[ae],B?me&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,xe.width,xe.height,de,He,xe.data):t.texImage2D(i.TEXTURE_2D,ae,De,xe.width,xe.height,0,de,He,xe.data);b.generateMipmaps=!1}else B?(le&&t.texStorage2D(i.TEXTURE_2D,Ee,De,oe.width,oe.height),me&&Pe(b,oe,de,He)):t.texImage2D(i.TEXTURE_2D,0,De,oe.width,oe.height,0,de,He,oe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){B&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,De,Ye[0].width,Ye[0].height,oe.depth);for(let ae=0,ne=Ye.length;ae<ne;ae++)if(xe=Ye[ae],b.format!==Sn)if(de!==null)if(B){if(me)if(b.layerUpdates.size>0){let Ie=ju(xe.width,xe.height,b.format,b.type);for(let $e of b.layerUpdates){let pt=xe.data.subarray($e*Ie/xe.data.BYTES_PER_ELEMENT,($e+1)*Ie/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,$e,xe.width,xe.height,1,de,pt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,xe.width,xe.height,oe.depth,de,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,De,xe.width,xe.height,oe.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,xe.width,xe.height,oe.depth,de,He,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,De,xe.width,xe.height,oe.depth,0,de,He,xe.data)}else{B&&le&&t.texStorage2D(i.TEXTURE_2D,Ee,De,Ye[0].width,Ye[0].height);for(let ae=0,ne=Ye.length;ae<ne;ae++)xe=Ye[ae],b.format!==Sn?de!==null?B?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,xe.width,xe.height,de,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,De,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?me&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,xe.width,xe.height,de,He,xe.data):t.texImage2D(i.TEXTURE_2D,ae,De,xe.width,xe.height,0,de,He,xe.data)}else if(b.isDataArrayTexture)if(B){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,De,oe.width,oe.height,oe.depth),me)if(b.layerUpdates.size>0){let ae=ju(oe.width,oe.height,b.format,b.type);for(let ne of b.layerUpdates){let Ie=oe.data.subarray(ne*ae/oe.data.BYTES_PER_ELEMENT,(ne+1)*ae/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,oe.width,oe.height,1,de,He,Ie)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,de,He,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,oe.width,oe.height,oe.depth,0,de,He,oe.data);else if(b.isData3DTexture)B?(le&&t.texStorage3D(i.TEXTURE_3D,Ee,De,oe.width,oe.height,oe.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,de,He,oe.data)):t.texImage3D(i.TEXTURE_3D,0,De,oe.width,oe.height,oe.depth,0,de,He,oe.data);else if(b.isFramebufferTexture){if(le)if(B)t.texStorage2D(i.TEXTURE_2D,Ee,De,oe.width,oe.height);else{let ae=oe.width,ne=oe.height;for(let Ie=0;Ie<Ee;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,De,ae,ne,0,de,He,null),ae>>=1,ne>>=1}}else if(Ye.length>0){if(B&&le){let ae=Je(Ye[0]);t.texStorage2D(i.TEXTURE_2D,Ee,De,ae.width,ae.height)}for(let ae=0,ne=Ye.length;ae<ne;ae++)xe=Ye[ae],B?me&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,de,He,xe):t.texImage2D(i.TEXTURE_2D,ae,De,de,He,xe);b.generateMipmaps=!1}else if(B){if(le){let ae=Je(oe);t.texStorage2D(i.TEXTURE_2D,Ee,De,ae.width,ae.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,He,oe)}else t.texImage2D(i.TEXTURE_2D,0,De,de,He,oe);m(b)&&p(K),Te.__version=J.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Q(R,b,k){if(b.image.length!==6)return;let K=Ce(R,b),te=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let J=n.get(te);if(te.version!==J.__version||K===!0){t.activeTexture(i.TEXTURE0+k);let Te=it.getPrimaries(it.workingColorSpace),re=b.colorSpace===Vi?null:it.getPrimaries(b.colorSpace),Me=b.colorSpace===Vi||Te===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Le=b.isCompressedTexture||b.image[0].isCompressedTexture,oe=b.image[0]&&b.image[0].isDataTexture,de=[];for(let ne=0;ne<6;ne++)!Le&&!oe?de[ne]=y(b.image[ne],!0,s.maxCubemapSize):de[ne]=oe?b.image[ne].image:b.image[ne],de[ne]=Ve(b,de[ne]);let He=de[0],De=r.convert(b.format,b.colorSpace),xe=r.convert(b.type),Ye=w(b.internalFormat,De,xe,b.colorSpace),B=b.isVideoTexture!==!0,le=J.__version===void 0||K===!0,me=te.dataReady,Ee=S(b,He);Ae(i.TEXTURE_CUBE_MAP,b);let ae;if(Le){B&&le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Ye,He.width,He.height);for(let ne=0;ne<6;ne++){ae=de[ne].mipmaps;for(let Ie=0;Ie<ae.length;Ie++){let $e=ae[Ie];b.format!==Sn?De!==null?B?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie,0,0,$e.width,$e.height,De,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie,Ye,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie,0,0,$e.width,$e.height,De,xe,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie,Ye,$e.width,$e.height,0,De,xe,$e.data)}}}else{if(ae=b.mipmaps,B&&le){ae.length>0&&Ee++;let ne=Je(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Ye,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(oe){B?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,de[ne].width,de[ne].height,De,xe,de[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ye,de[ne].width,de[ne].height,0,De,xe,de[ne].data);for(let Ie=0;Ie<ae.length;Ie++){let pt=ae[Ie].image[ne].image;B?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie+1,0,0,pt.width,pt.height,De,xe,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie+1,Ye,pt.width,pt.height,0,De,xe,pt.data)}}else{B?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,De,xe,de[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ye,De,xe,de[ne]);for(let Ie=0;Ie<ae.length;Ie++){let $e=ae[Ie];B?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie+1,0,0,De,xe,$e.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie+1,Ye,De,xe,$e.image[ne])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),J.__version=te.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function fe(R,b,k,K,te,J){let Te=r.convert(k.format,k.colorSpace),re=r.convert(k.type),Me=w(k.internalFormat,Te,re,k.colorSpace),Le=n.get(b),oe=n.get(k);if(oe.__renderTarget=b,!Le.__hasExternalTextures){let de=Math.max(1,b.width>>J),He=Math.max(1,b.height>>J);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,J,Me,de,He,b.depth,0,Te,re,null):t.texImage2D(te,J,Me,de,He,0,Te,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),W(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,te,oe.__webglTexture,0,tt(b)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,te,oe.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(R,b,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let K=b.depthTexture,te=K&&K.isDepthTexture?K.type:null,J=x(b.stencilBuffer,te),Te=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=tt(b);W(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,J,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,J,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,J,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,R)}else{let K=b.textures;for(let te=0;te<K.length;te++){let J=K[te],Te=r.convert(J.format,J.colorSpace),re=r.convert(J.type),Me=w(J.internalFormat,Te,re,J.colorSpace),Le=tt(b);k&&W(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Me,b.width,b.height):W(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le,Me,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Me,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),D(b.depthTexture,0);let te=K.__webglTexture,J=tt(b);if(b.depthTexture.format===Sr)W(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(b.depthTexture.format===kr)W(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function q(R){let b=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let K=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){let te=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",te)};K.addEventListener("dispose",te),b.__depthDisposeCallback=te}b.__boundDepthTexture=K}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let K=R.texture.mipmaps;K&&K.length>0?pe(b.__webglFramebuffer[0],R):pe(b.__webglFramebuffer,R)}else if(k){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=i.createRenderbuffer(),ee(b.__webglDepthbuffer[K],R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,J)}}else{let K=R.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ee(b.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(R,b,k){let K=n.get(R);b!==void 0&&fe(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&q(R)}function I(R){let b=R.texture,k=n.get(R),K=n.get(b);R.addEventListener("dispose",C);let te=R.textures,J=R.isWebGLCubeRenderTarget===!0,Te=te.length>1;if(Te||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=b.version,o.memory.textures++),J){k.__webglFramebuffer=[];for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[re]=[];for(let Me=0;Me<b.mipmaps.length;Me++)k.__webglFramebuffer[re][Me]=i.createFramebuffer()}else k.__webglFramebuffer[re]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let re=0;re<b.mipmaps.length;re++)k.__webglFramebuffer[re]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Te)for(let re=0,Me=te.length;re<Me;re++){let Le=n.get(te[re]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&W(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let re=0;re<te.length;re++){let Me=te[re];k.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[re]);let Le=r.convert(Me.format,Me.colorSpace),oe=r.convert(Me.type),de=w(Me.internalFormat,Le,oe,Me.colorSpace,R.isXRRenderTarget===!0),He=tt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,de,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,k.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,b);for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)fe(k.__webglFramebuffer[re][Me],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me);else fe(k.__webglFramebuffer[re],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let re=0,Me=te.length;re<Me;re++){let Le=te[re],oe=n.get(Le),de=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(de=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,oe.__webglTexture),Ae(de,Le),fe(k.__webglFramebuffer,R,Le,i.COLOR_ATTACHMENT0+re,de,0),m(Le)&&p(de)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,K.__webglTexture),Ae(re,b),b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)fe(k.__webglFramebuffer[Me],R,b,i.COLOR_ATTACHMENT0,re,Me);else fe(k.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,re,0);m(b)&&p(re),t.unbindTexture()}R.depthBuffer&&q(R)}function We(R){let b=R.textures;for(let k=0,K=b.length;k<K;k++){let te=b[k];if(m(te)){let J=v(R),Te=n.get(te).__webglTexture;t.bindTexture(J,Te),p(J),t.unbindTexture()}}}let Ue=[],Ne=[];function Se(R){if(R.samples>0){if(W(R)===!1){let b=R.textures,k=R.width,K=R.height,te=i.COLOR_BUFFER_BIT,J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(R),re=b.length>1;if(re)for(let Le=0;Le<b.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Me=R.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Le=0;Le<b.length;Le++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Le]);let oe=n.get(b[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,k,K,0,0,k,K,te,i.NEAREST),l===!0&&(Ue.length=0,Ne.length=0,Ue.push(i.COLOR_ATTACHMENT0+Le),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ue.push(J),Ne.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Le=0;Le<b.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Le]);let oe=n.get(b[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function tt(R){return Math.min(s.maxSamples,R.samples)}function W(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ue(R){let b=o.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function Ve(R,b){let k=R.colorSpace,K=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Ht&&k!==Vi&&(it.getTransfer(k)===lt?(K!==Sn||te!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function Je(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=O,this.setTexture2D=D,this.setTexture2DArray=F,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=se,this.setupRenderTarget=I,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=W}function ib(i,e){function t(n,s=Vi){let r,o=it.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uu)return i.BYTE;if(n===Fu)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===Ic)return i.INT;if(n===hs)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Br)return i.HALF_FLOAT;if(n===ku)return i.ALPHA;if(n===zu)return i.RGB;if(n===Sn)return i.RGBA;if(n===Sr)return i.DEPTH_COMPONENT;if(n===kr)return i.DEPTH_STENCIL;if(n===Dc)return i.RED;if(n===Nc)return i.RED_INTEGER;if(n===Hu)return i.RG;if(n===Uc)return i.RG_INTEGER;if(n===Fc)return i.RGBA_INTEGER;if(n===Zo||n===jo||n===Jo||n===Qo)if(o===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===Oc||n===kc||n===zc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hc||n===Vc||n===Gc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hc||n===Vc)return o===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$c||n===Wc||n===Xc||n===qc||n===Yc||n===Kc||n===Zc||n===jc||n===Jc||n===Qc||n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$c)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sl||n===rl||n===ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sl)return o===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===al||n===cl||n===ll||n===ul)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sb=`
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

}`,uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yn({vertexShader:sb,fragmentShader:rb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hh=class extends Pi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new uh,p={},v=t.getContextAttributes(),w=null,x=null,S=[],M=[],C=new Ke,P=null,_=new Rt;_.viewport=new ot;let T=new Rt;T.viewport=new ot;let N=[_,T],O=new yc,A=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=S[X];return Q===void 0&&(Q=new Ar,S[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=S[X];return Q===void 0&&(Q=new Ar,S[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=S[X];return Q===void 0&&(Q=new Ar,S[X]=Q),Q.getHandSpace()};function D(X){let Q=M.indexOf(X.inputSource);if(Q===-1)return;let fe=S[Q];fe!==void 0&&(fe.update(X.inputSource,X.frame,c||o),fe.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",$);for(let X=0;X<S.length;X++){let Q=M[X];Q!==null&&(M[X]=null,S[X].disconnect(Q))}A=null,L=null,m.reset();for(let X in p)delete p[X];e.setRenderTarget(w),f=null,d=null,h=null,s=null,x=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",F),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(C),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,ee=null,pe=null;v.depth&&(pe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=v.stencil?kr:Sr,ee=v.stencil?Or:hs);let q={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(q),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new ai(d.textureWidth,d.textureHeight,{format:Sn,type:Zn,depthTexture:new Uo(d.textureWidth,d.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let fe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ai(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(X){for(let Q=0;Q<X.removed.length;Q++){let fe=X.removed[Q],ee=M.indexOf(fe);ee>=0&&(M[ee]=null,S[ee].disconnect(fe))}for(let Q=0;Q<X.added.length;Q++){let fe=X.added[Q],ee=M.indexOf(fe);if(ee===-1){for(let q=0;q<S.length;q++)if(q>=M.length){M.push(fe),ee=q;break}else if(M[q]===null){M[q]=fe,ee=q;break}if(ee===-1)break}let pe=S[ee];pe&&pe.connect(fe)}}let V=new U,G=new U;function ie(X,Q,fe){V.setFromMatrixPosition(Q.matrixWorld),G.setFromMatrixPosition(fe.matrixWorld);let ee=V.distanceTo(G),pe=Q.projectionMatrix.elements,q=fe.projectionMatrix.elements,se=pe[14]/(pe[10]-1),I=pe[14]/(pe[10]+1),We=(pe[9]+1)/pe[5],Ue=(pe[9]-1)/pe[5],Ne=(pe[8]-1)/pe[0],Se=(q[8]+1)/q[0],tt=se*Ne,W=se*Se,ue=ee/(-Ne+Se),Ve=ue*-Ne;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ve),X.translateZ(ue),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),pe[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Je=se+ue,R=I+ue,b=tt-Ve,k=W+(ee-Ve),K=We*I/R*Je,te=Ue*I/R*Je;X.projectionMatrix.makePerspective(b,k,K,te,Je,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function he(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,fe=X.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),O.near=T.near=_.near=Q,O.far=T.far=_.far=fe,(A!==O.near||L!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),A=O.near,L=O.far),O.layers.mask=X.layers.mask|6,_.layers.mask=O.layers.mask&3,T.layers.mask=O.layers.mask&5;let ee=X.parent,pe=O.cameras;he(O,ee);for(let q=0;q<pe.length;q++)he(pe[q],ee);pe.length===2?ie(O,_,T):O.projectionMatrix.copy(_.projectionMatrix),Ae(X,O,ee)};function Ae(X,Q,fe){fe===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(fe.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ns*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(X){return p[X]};let Ce=null;function Oe(X,Q){if(u=Q.getViewerPose(c||o),g=Q,u!==null){let fe=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ee=!1;fe.length!==O.cameras.length&&(O.cameras.length=0,ee=!0);for(let I=0;I<fe.length;I++){let We=fe[I],Ue=null;if(f!==null)Ue=f.getViewport(We);else{let Se=h.getViewSubImage(d,We);Ue=Se.viewport,I===0&&(e.setRenderTargetTextures(x,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(x))}let Ne=N[I];Ne===void 0&&(Ne=new Rt,Ne.layers.enable(I),Ne.viewport=new ot,N[I]=Ne),Ne.matrix.fromArray(We.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(We.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),I===0&&(O.matrix.copy(Ne.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ee===!0&&O.cameras.push(Ne)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let I=h.getDepthInformation(fe[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(pe&&pe.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let I=0;I<fe.length;I++){let We=fe[I].camera;if(We){let Ue=p[We];Ue||(Ue=new Fo,p[We]=Ue);let Ne=h.getCameraImage(We);Ue.sourceTexture=Ne}}}}for(let fe=0;fe<S.length;fe++){let ee=M[fe],pe=S[fe];ee!==null&&pe!==void 0&&pe.update(ee,Q,c||o)}Ce&&Ce(X,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Pe=new mm;Pe.setAnimationLoop(Oe),this.setAnimationLoop=function(X){Ce=X},this.dispose=function(){}}},Ws=new Nn,ob=new Xe;function ab(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Yu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,w,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Vt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Vt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),w=v.envMap,x=v.envMapRotation;w&&(m.envMap.value=w,Ws.copy(x),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),m.envMapRotation.value.setFromMatrix4(ob.makeRotationFromEuler(Ws)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cb(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,w){let x=w.program;n.uniformBlockBinding(v,x)}function c(v,w){let x=s[v.id];x===void 0&&(g(v),x=u(v),s[v.id]=x,v.addEventListener("dispose",m));let S=w.program;n.updateUBOMapping(v,S);let M=e.render.frame;r[v.id]!==M&&(d(v),r[v.id]=M)}function u(v){let w=h();v.__bindingPointIndex=w;let x=i.createBuffer(),S=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,S,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,x),x}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let w=s[v.id],x=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,C=x.length;M<C;M++){let P=Array.isArray(x[M])?x[M]:[x[M]];for(let _=0,T=P.length;_<T;_++){let N=P[_];if(f(N,M,_,S)===!0){let O=N.__offset,A=Array.isArray(N.value)?N.value:[N.value],L=0;for(let D=0;D<A.length;D++){let F=A[D],$=y(F);typeof F=="number"||typeof F=="boolean"?(N.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,O+L,N.__data)):F.isMatrix3?(N.__data[0]=F.elements[0],N.__data[1]=F.elements[1],N.__data[2]=F.elements[2],N.__data[3]=0,N.__data[4]=F.elements[3],N.__data[5]=F.elements[4],N.__data[6]=F.elements[5],N.__data[7]=0,N.__data[8]=F.elements[6],N.__data[9]=F.elements[7],N.__data[10]=F.elements[8],N.__data[11]=0):(F.toArray(N.__data,L),L+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,w,x,S){let M=v.value,C=w+"_"+x;if(S[C]===void 0)return typeof M=="number"||typeof M=="boolean"?S[C]=M:S[C]=M.clone(),!0;{let P=S[C];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return S[C]=M,!0}else if(P.equals(M)===!1)return P.copy(M),!0}return!1}function g(v){let w=v.uniforms,x=0,S=16;for(let C=0,P=w.length;C<P;C++){let _=Array.isArray(w[C])?w[C]:[w[C]];for(let T=0,N=_.length;T<N;T++){let O=_[T],A=Array.isArray(O.value)?O.value:[O.value];for(let L=0,D=A.length;L<D;L++){let F=A[L],$=y(F),V=x%S,G=V%$.boundary,ie=V+G;x+=G,ie!==0&&S-ie<$.storage&&(x+=S-ie),O.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=$.storage}}}let M=x%S;return M>0&&(x+=S-M),v.__size=x,v.__cache={},this}function y(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),w}function m(v){let w=v.target;w.removeEventListener("dispose",m);let x=o.indexOf(w.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var $r=class{constructor(e={}){let{canvas:t=zp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,v=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,S=!1;this._outputColorSpace=Tt;let M=0,C=0,P=null,_=-1,T=null,N=new ot,O=new ot,A=null,L=new Be(0),D=0,F=t.width,$=t.height,V=1,G=null,ie=null,he=new ot(0,0,F,$),Ae=new ot(0,0,F,$),Ce=!1,Oe=new Pr,Pe=!1,X=!1,Q=new Xe,fe=new U,ee=new ot,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function se(){return P===null?V:1}let I=n;function We(E,z){return t.getContext(E,z)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",ae,!1),I===null){let z="webgl2";if(I=We(z,E),I===null)throw We(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ue,Ne,Se,tt,W,ue,Ve,Je,R,b,k,K,te,J,Te,re,Me,Le,oe,de,He,De,xe,Ye;function B(){Ue=new E_(I),Ue.init(),De=new ib(I,Ue),Ne=new __(I,Ue,e,De),Se=new tb(I,Ue),Ne.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),tt=new R_(I),W=new Vv,ue=new nb(I,Ue,Se,W,Ne,De,tt),Ve=new b_(x),Je=new T_(x),R=new U0(I),xe=new y_(I,R),b=new A_(I,R,tt,xe),k=new P_(I,b,R,tt),oe=new I_(I,Ne,ue),re=new v_(W),K=new Hv(x,Ve,Je,Ue,Ne,xe,re),te=new ab(x,W),J=new $v,Te=new Zv(Ue),Le=new g_(x,Ve,Je,Se,k,f,l),Me=new Qv(x,k,Ne),Ye=new cb(I,tt,Ne,Se),de=new x_(I,Ue,tt),He=new C_(I,Ue,tt),tt.programs=K.programs,x.capabilities=Ne,x.extensions=Ue,x.properties=W,x.renderLists=J,x.shadowMap=Me,x.state=Se,x.info=tt}B();let le=new hh(x,I);this.xr=le,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=Ue.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ue.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(F,$,!1))},this.getSize=function(E){return E.set(F,$)},this.setSize=function(E,z,Y=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=E,$=z,t.width=Math.floor(E*V),t.height=Math.floor(z*V),Y===!0&&(t.style.width=E+"px",t.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(F*V,$*V).floor()},this.setDrawingBufferSize=function(E,z,Y){F=E,$=z,V=Y,t.width=Math.floor(E*Y),t.height=Math.floor(z*Y),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(N)},this.getViewport=function(E){return E.copy(he)},this.setViewport=function(E,z,Y,Z){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,z,Y,Z),Se.viewport(N.copy(he).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(Ae)},this.setScissor=function(E,z,Y,Z){E.isVector4?Ae.set(E.x,E.y,E.z,E.w):Ae.set(E,z,Y,Z),Se.scissor(O.copy(Ae).multiplyScalar(V).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(E){Se.setScissorTest(Ce=E)},this.setOpaqueSort=function(E){G=E},this.setTransparentSort=function(E){ie=E},this.getClearColor=function(E){return E.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,Y=!0){let Z=0;if(E){let H=!1;if(P!==null){let ce=P.texture.format;H=ce===Fc||ce===Uc||ce===Nc}if(H){let ce=P.texture.type,_e=ce===Zn||ce===hs||ce===Fr||ce===Or||ce===Pc||ce===Lc,Re=Le.getClearColor(),we=Le.getClearAlpha(),ze=Re.r,Ge=Re.g,Fe=Re.b;_e?(g[0]=ze,g[1]=Ge,g[2]=Fe,g[3]=we,I.clearBufferuiv(I.COLOR,0,g)):(y[0]=ze,y[1]=Ge,y[2]=Fe,y[3]=we,I.clearBufferiv(I.COLOR,0,y))}else Z|=I.COLOR_BUFFER_BIT}z&&(Z|=I.DEPTH_BUFFER_BIT),Y&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Le.dispose(),J.dispose(),Te.dispose(),W.dispose(),Ve.dispose(),Je.dispose(),k.dispose(),xe.dispose(),Ye.dispose(),K.dispose(),le.dispose(),le.removeEventListener("sessionstart",Qn),le.removeEventListener("sessionend",rd),xs.stop()};function me(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let E=tt.autoReset,z=Me.enabled,Y=Me.autoUpdate,Z=Me.needsUpdate,H=Me.type;B(),tt.autoReset=E,Me.enabled=z,Me.autoUpdate=Y,Me.needsUpdate=Z,Me.type=H}function ae(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ne(E){let z=E.target;z.removeEventListener("dispose",ne),Ie(z)}function Ie(E){$e(E),W.remove(E)}function $e(E){let z=W.get(E).programs;z!==void 0&&(z.forEach(function(Y){K.releaseProgram(Y)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,Y,Z,H,ce){z===null&&(z=pe);let _e=H.isMesh&&H.matrixWorld.determinant()<0,Re=Ym(E,z,Y,Z,H);Se.setMaterial(Z,_e);let we=Y.index,ze=1;if(Z.wireframe===!0){if(we=b.getWireframeAttribute(Y),we===void 0)return;ze=2}let Ge=Y.drawRange,Fe=Y.attributes.position,nt=Ge.start*ze,ut=(Ge.start+Ge.count)*ze;ce!==null&&(nt=Math.max(nt,ce.start*ze),ut=Math.min(ut,(ce.start+ce.count)*ze)),we!==null?(nt=Math.max(nt,0),ut=Math.min(ut,we.count)):Fe!=null&&(nt=Math.max(nt,0),ut=Math.min(ut,Fe.count));let Mt=ut-nt;if(Mt<0||Mt===1/0)return;xe.setup(H,Z,Re,Y,we);let yt,dt=de;if(we!==null&&(yt=R.get(we),dt=He,dt.setIndex(yt)),H.isMesh)Z.wireframe===!0?(Se.setLineWidth(Z.wireframeLinewidth*se()),dt.setMode(I.LINES)):dt.setMode(I.TRIANGLES);else if(H.isLine){let ke=Z.linewidth;ke===void 0&&(ke=1),Se.setLineWidth(ke*se()),H.isLineSegments?dt.setMode(I.LINES):H.isLineLoop?dt.setMode(I.LINE_LOOP):dt.setMode(I.LINE_STRIP)}else H.isPoints?dt.setMode(I.POINTS):H.isSprite&&dt.setMode(I.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))dt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ke=H._multiDrawStarts,_t=H._multiDrawCounts,rt=H._multiDrawCount,gn=we?R.get(we).bytesPerElement:1,Zs=W.get(Z).currentProgram.getUniforms();for(let yn=0;yn<rt;yn++)Zs.setValue(I,"_gl_DrawID",yn),dt.render(ke[yn]/gn,_t[yn])}else if(H.isInstancedMesh)dt.renderInstances(nt,Mt,H.count);else if(Y.isInstancedBufferGeometry){let ke=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,_t=Math.min(Y.instanceCount,ke);dt.renderInstances(nt,Mt,_t)}else dt.render(nt,Mt)};function pt(E,z,Y){E.transparent===!0&&E.side===pn&&E.forceSinglePass===!1?(E.side=Vt,E.needsUpdate=!0,ha(E,z,Y),E.side=qn,E.needsUpdate=!0,ha(E,z,Y),E.side=pn):ha(E,z,Y)}this.compile=function(E,z,Y=null){Y===null&&(Y=E),p=Te.get(Y),p.init(z),w.push(p),Y.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),E!==Y&&E.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let Z=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ce=H.material;if(ce)if(Array.isArray(ce))for(let _e=0;_e<ce.length;_e++){let Re=ce[_e];pt(Re,Y,H),Z.add(Re)}else pt(ce,Y,H),Z.add(ce)}),p=w.pop(),Z},this.compileAsync=function(E,z,Y=null){let Z=this.compile(E,z,Y);return new Promise(H=>{function ce(){if(Z.forEach(function(_e){W.get(_e).currentProgram.isReady()&&Z.delete(_e)}),Z.size===0){H(E);return}setTimeout(ce,10)}Ue.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let at=null;function xi(E){at&&at(E)}function Qn(){xs.stop()}function rd(){xs.start()}let xs=new mm;xs.setAnimationLoop(xi),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(E){at=E,le.setAnimationLoop(E),E===null?xs.stop():xs.start()},le.addEventListener("sessionstart",Qn),le.addEventListener("sessionend",rd),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(z),z=le.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,z,P),p=Te.get(E,w.length),p.init(z),w.push(p),Q.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Oe.setFromProjectionMatrix(Q,Wn,z.reversedDepth),X=this.localClippingEnabled,Pe=re.init(this.clippingPlanes,X),m=J.get(E,v.length),m.init(),v.push(m),le.enabled===!0&&le.isPresenting===!0){let ce=x.xr.getDepthSensingMesh();ce!==null&&Tl(ce,z,-1/0,x.sortObjects)}Tl(E,z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(G,ie),q=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,q&&Le.addToRenderList(m,E),this.info.render.frame++,Pe===!0&&re.beginShadows();let Y=p.state.shadowsArray;Me.render(Y,E,z),Pe===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,H=m.transmissive;if(p.setupLights(),z.isArrayCamera){let ce=z.cameras;if(H.length>0)for(let _e=0,Re=ce.length;_e<Re;_e++){let we=ce[_e];ad(Z,H,E,we)}q&&Le.render(E);for(let _e=0,Re=ce.length;_e<Re;_e++){let we=ce[_e];od(m,E,we,we.viewport)}}else H.length>0&&ad(Z,H,E,z),q&&Le.render(E),od(m,E,z);P!==null&&C===0&&(ue.updateMultisampleRenderTarget(P),ue.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(x,E,z),xe.resetDefaultState(),_=-1,T=null,w.pop(),w.length>0?(p=w[w.length-1],Pe===!0&&re.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Tl(E,z,Y,Z){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Oe.intersectsSprite(E)){Z&&ee.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Q);let _e=k.update(E),Re=E.material;Re.visible&&m.push(E,_e,Re,Y,ee.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Oe.intersectsObject(E))){let _e=k.update(E),Re=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ee.copy(E.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),ee.copy(_e.boundingSphere.center)),ee.applyMatrix4(E.matrixWorld).applyMatrix4(Q)),Array.isArray(Re)){let we=_e.groups;for(let ze=0,Ge=we.length;ze<Ge;ze++){let Fe=we[ze],nt=Re[Fe.materialIndex];nt&&nt.visible&&m.push(E,_e,nt,Y,ee.z,Fe)}}else Re.visible&&m.push(E,_e,Re,Y,ee.z,null)}}let ce=E.children;for(let _e=0,Re=ce.length;_e<Re;_e++)Tl(ce[_e],z,Y,Z)}function od(E,z,Y,Z){let H=E.opaque,ce=E.transmissive,_e=E.transparent;p.setupLightsView(Y),Pe===!0&&re.setGlobalState(x.clippingPlanes,Y),Z&&Se.viewport(N.copy(Z)),H.length>0&&ua(H,z,Y),ce.length>0&&ua(ce,z,Y),_e.length>0&&ua(_e,z,Y),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function ad(E,z,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new ai(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?Br:Zn,minFilter:Kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let ce=p.state.transmissionRenderTarget[Z.id],_e=Z.viewport||N;ce.setSize(_e.z*x.transmissionResolutionScale,_e.w*x.transmissionResolutionScale);let Re=x.getRenderTarget(),we=x.getActiveCubeFace(),ze=x.getActiveMipmapLevel();x.setRenderTarget(ce),x.getClearColor(L),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear(),q&&Le.render(Y);let Ge=x.toneMapping;x.toneMapping=Hi;let Fe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),Pe===!0&&re.setGlobalState(x.clippingPlanes,Z),ua(E,Y,Z),ue.updateMultisampleRenderTarget(ce),ue.updateRenderTargetMipmap(ce),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let ut=0,Mt=z.length;ut<Mt;ut++){let yt=z[ut],dt=yt.object,ke=yt.geometry,_t=yt.material,rt=yt.group;if(_t.side===pn&&dt.layers.test(Z.layers)){let gn=_t.side;_t.side=Vt,_t.needsUpdate=!0,cd(dt,Y,Z,ke,_t,rt),_t.side=gn,_t.needsUpdate=!0,nt=!0}}nt===!0&&(ue.updateMultisampleRenderTarget(ce),ue.updateRenderTargetMipmap(ce))}x.setRenderTarget(Re,we,ze),x.setClearColor(L,D),Fe!==void 0&&(Z.viewport=Fe),x.toneMapping=Ge}function ua(E,z,Y){let Z=z.isScene===!0?z.overrideMaterial:null;for(let H=0,ce=E.length;H<ce;H++){let _e=E[H],Re=_e.object,we=_e.geometry,ze=_e.group,Ge=_e.material;Ge.allowOverride===!0&&Z!==null&&(Ge=Z),Re.layers.test(Y.layers)&&cd(Re,z,Y,we,Ge,ze)}}function cd(E,z,Y,Z,H,ce){E.onBeforeRender(x,z,Y,Z,H,ce),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(x,z,Y,Z,E,ce),H.transparent===!0&&H.side===pn&&H.forceSinglePass===!1?(H.side=Vt,H.needsUpdate=!0,x.renderBufferDirect(Y,z,Z,H,E,ce),H.side=qn,H.needsUpdate=!0,x.renderBufferDirect(Y,z,Z,H,E,ce),H.side=pn):x.renderBufferDirect(Y,z,Z,H,E,ce),E.onAfterRender(x,z,Y,Z,H,ce)}function ha(E,z,Y){z.isScene!==!0&&(z=pe);let Z=W.get(E),H=p.state.lights,ce=p.state.shadowsArray,_e=H.state.version,Re=K.getParameters(E,H.state,ce,z,Y),we=K.getProgramCacheKey(Re),ze=Z.programs;Z.environment=E.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(E.isMeshStandardMaterial?Je:Ve).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,ze===void 0&&(E.addEventListener("dispose",ne),ze=new Map,Z.programs=ze);let Ge=ze.get(we);if(Ge!==void 0){if(Z.currentProgram===Ge&&Z.lightsStateVersion===_e)return ud(E,Re),Ge}else Re.uniforms=K.getUniforms(E),E.onBeforeCompile(Re,x),Ge=K.acquireProgram(Re,we),ze.set(we,Ge),Z.uniforms=Re.uniforms;let Fe=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Fe.clippingPlanes=re.uniform),ud(E,Re),Z.needsLights=Zm(E),Z.lightsStateVersion=_e,Z.needsLights&&(Fe.ambientLightColor.value=H.state.ambient,Fe.lightProbe.value=H.state.probe,Fe.directionalLights.value=H.state.directional,Fe.directionalLightShadows.value=H.state.directionalShadow,Fe.spotLights.value=H.state.spot,Fe.spotLightShadows.value=H.state.spotShadow,Fe.rectAreaLights.value=H.state.rectArea,Fe.ltc_1.value=H.state.rectAreaLTC1,Fe.ltc_2.value=H.state.rectAreaLTC2,Fe.pointLights.value=H.state.point,Fe.pointLightShadows.value=H.state.pointShadow,Fe.hemisphereLights.value=H.state.hemi,Fe.directionalShadowMap.value=H.state.directionalShadowMap,Fe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Fe.spotShadowMap.value=H.state.spotShadowMap,Fe.spotLightMatrix.value=H.state.spotLightMatrix,Fe.spotLightMap.value=H.state.spotLightMap,Fe.pointShadowMap.value=H.state.pointShadowMap,Fe.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=Ge,Z.uniformsList=null,Ge}function ld(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Gr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function ud(E,z){let Y=W.get(E);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function Ym(E,z,Y,Z,H){z.isScene!==!0&&(z=pe),ue.resetTextureUnits();let ce=z.fog,_e=Z.isMeshStandardMaterial?z.environment:null,Re=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ht,we=(Z.isMeshStandardMaterial?Je:Ve).get(Z.envMap||_e),ze=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ge=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Fe=!!Y.morphAttributes.position,nt=!!Y.morphAttributes.normal,ut=!!Y.morphAttributes.color,Mt=Hi;Z.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Mt=x.toneMapping);let yt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,dt=yt!==void 0?yt.length:0,ke=W.get(Z),_t=p.state.lights;if(Pe===!0&&(X===!0||E!==T)){let en=E===T&&Z.id===_;re.setState(Z,E,en)}let rt=!1;Z.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==_t.state.version||ke.outputColorSpace!==Re||H.isBatchedMesh&&ke.batching===!1||!H.isBatchedMesh&&ke.batching===!0||H.isBatchedMesh&&ke.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&ke.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&ke.instancing===!1||!H.isInstancedMesh&&ke.instancing===!0||H.isSkinnedMesh&&ke.skinning===!1||!H.isSkinnedMesh&&ke.skinning===!0||H.isInstancedMesh&&ke.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ke.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ke.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ke.instancingMorph===!1&&H.morphTexture!==null||ke.envMap!==we||Z.fog===!0&&ke.fog!==ce||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==re.numPlanes||ke.numIntersection!==re.numIntersection)||ke.vertexAlphas!==ze||ke.vertexTangents!==Ge||ke.morphTargets!==Fe||ke.morphNormals!==nt||ke.morphColors!==ut||ke.toneMapping!==Mt||ke.morphTargetsCount!==dt)&&(rt=!0):(rt=!0,ke.__version=Z.version);let gn=ke.currentProgram;rt===!0&&(gn=ha(Z,z,H));let Zs=!1,yn=!1,eo=!1,vt=gn.getUniforms(),Rn=ke.uniforms;if(Se.useProgram(gn.program)&&(Zs=!0,yn=!0,eo=!0),Z.id!==_&&(_=Z.id,yn=!0),Zs||T!==E){Se.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),vt.setValue(I,"projectionMatrix",E.projectionMatrix),vt.setValue(I,"viewMatrix",E.matrixWorldInverse);let cn=vt.map.cameraPosition;cn!==void 0&&cn.setValue(I,fe.setFromMatrixPosition(E.matrixWorld)),Ne.logarithmicDepthBuffer&&vt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&vt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),T!==E&&(T=E,yn=!0,eo=!0)}if(H.isSkinnedMesh){vt.setOptional(I,H,"bindMatrix"),vt.setOptional(I,H,"bindMatrixInverse");let en=H.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),vt.setValue(I,"boneTexture",en.boneTexture,ue))}H.isBatchedMesh&&(vt.setOptional(I,H,"batchingTexture"),vt.setValue(I,"batchingTexture",H._matricesTexture,ue),vt.setOptional(I,H,"batchingIdTexture"),vt.setValue(I,"batchingIdTexture",H._indirectTexture,ue),vt.setOptional(I,H,"batchingColorTexture"),H._colorsTexture!==null&&vt.setValue(I,"batchingColorTexture",H._colorsTexture,ue));let In=Y.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&oe.update(H,Y,gn),(yn||ke.receiveShadow!==H.receiveShadow)&&(ke.receiveShadow=H.receiveShadow,vt.setValue(I,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Rn.envMap.value=we,Rn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&z.environment!==null&&(Rn.envMapIntensity.value=z.environmentIntensity),yn&&(vt.setValue(I,"toneMappingExposure",x.toneMappingExposure),ke.needsLights&&Km(Rn,eo),ce&&Z.fog===!0&&te.refreshFogUniforms(Rn,ce),te.refreshMaterialUniforms(Rn,Z,V,$,p.state.transmissionRenderTarget[E.id]),Gr.upload(I,ld(ke),Rn,ue)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Gr.upload(I,ld(ke),Rn,ue),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&vt.setValue(I,"center",H.center),vt.setValue(I,"modelViewMatrix",H.modelViewMatrix),vt.setValue(I,"normalMatrix",H.normalMatrix),vt.setValue(I,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let en=Z.uniformsGroups;for(let cn=0,El=en.length;cn<El;cn++){let _s=en[cn];Ye.update(_s,gn),Ye.bind(_s,gn)}}return gn}function Km(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Zm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,z,Y){let Z=W.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),W.get(E.texture).__webglTexture=z,W.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let Y=W.get(E);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0};let jm=I.createFramebuffer();this.setRenderTarget=function(E,z=0,Y=0){P=E,M=z,C=Y;let Z=!0,H=null,ce=!1,_e=!1;if(E){let we=W.get(E);if(we.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(I.FRAMEBUFFER,null),Z=!1;else if(we.__webglFramebuffer===void 0)ue.setupRenderTarget(E);else if(we.__hasExternalTextures)ue.rebindTextures(E,W.get(E.texture).__webglTexture,W.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Fe=E.depthTexture;if(we.__boundDepthTexture!==Fe){if(Fe!==null&&W.has(Fe)&&(E.width!==Fe.image.width||E.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(E)}}let ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(_e=!0);let Ge=W.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ge[z])?H=Ge[z][Y]:H=Ge[z],ce=!0):E.samples>0&&ue.useMultisampledRTT(E)===!1?H=W.get(E).__webglMultisampledFramebuffer:Array.isArray(Ge)?H=Ge[Y]:H=Ge,N.copy(E.viewport),O.copy(E.scissor),A=E.scissorTest}else N.copy(he).multiplyScalar(V).floor(),O.copy(Ae).multiplyScalar(V).floor(),A=Ce;if(Y!==0&&(H=jm),Se.bindFramebuffer(I.FRAMEBUFFER,H)&&Z&&Se.drawBuffers(E,H),Se.viewport(N),Se.scissor(O),Se.setScissorTest(A),ce){let we=W.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,we.__webglTexture,Y)}else if(_e){let we=z;for(let ze=0;ze<E.textures.length;ze++){let Ge=W.get(E.textures[ze]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ze,Ge.__webglTexture,Y,we)}}else if(E!==null&&Y!==0){let we=W.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,we.__webglTexture,Y)}_=-1},this.readRenderTargetPixels=function(E,z,Y,Z,H,ce,_e,Re=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=W.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(we=we[_e]),we){Se.bindFramebuffer(I.FRAMEBUFFER,we);try{let ze=E.textures[Re],Ge=ze.format,Fe=ze.type;if(!Ne.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Z&&Y>=0&&Y<=E.height-H&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Re),I.readPixels(z,Y,Z,H,De.convert(Ge),De.convert(Fe),ce))}finally{let ze=P!==null?W.get(P).__webglFramebuffer:null;Se.bindFramebuffer(I.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(E,z,Y,Z,H,ce,_e,Re=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=W.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(we=we[_e]),we)if(z>=0&&z<=E.width-Z&&Y>=0&&Y<=E.height-H){Se.bindFramebuffer(I.FRAMEBUFFER,we);let ze=E.textures[Re],Ge=ze.format,Fe=ze.type;if(!Ne.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.bufferData(I.PIXEL_PACK_BUFFER,ce.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Re),I.readPixels(z,Y,Z,H,De.convert(Ge),De.convert(Fe),0);let ut=P!==null?W.get(P).__webglFramebuffer:null;Se.bindFramebuffer(I.FRAMEBUFFER,ut);let Mt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Hp(I,Mt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ce),I.deleteBuffer(nt),I.deleteSync(Mt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,Y=0){let Z=Math.pow(2,-Y),H=Math.floor(E.image.width*Z),ce=Math.floor(E.image.height*Z),_e=z!==null?z.x:0,Re=z!==null?z.y:0;ue.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,_e,Re,H,ce),Se.unbindTexture()};let Jm=I.createFramebuffer(),Qm=I.createFramebuffer();this.copyTextureToTexture=function(E,z,Y=null,Z=null,H=0,ce=null){ce===null&&(H!==0?(wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=H,H=0):ce=0);let _e,Re,we,ze,Ge,Fe,nt,ut,Mt,yt=E.isCompressedTexture?E.mipmaps[ce]:E.image;if(Y!==null)_e=Y.max.x-Y.min.x,Re=Y.max.y-Y.min.y,we=Y.isBox3?Y.max.z-Y.min.z:1,ze=Y.min.x,Ge=Y.min.y,Fe=Y.isBox3?Y.min.z:0;else{let In=Math.pow(2,-H);_e=Math.floor(yt.width*In),Re=Math.floor(yt.height*In),E.isDataArrayTexture?we=yt.depth:E.isData3DTexture?we=Math.floor(yt.depth*In):we=1,ze=0,Ge=0,Fe=0}Z!==null?(nt=Z.x,ut=Z.y,Mt=Z.z):(nt=0,ut=0,Mt=0);let dt=De.convert(z.format),ke=De.convert(z.type),_t;z.isData3DTexture?(ue.setTexture3D(z,0),_t=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ue.setTexture2DArray(z,0),_t=I.TEXTURE_2D_ARRAY):(ue.setTexture2D(z,0),_t=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);let rt=I.getParameter(I.UNPACK_ROW_LENGTH),gn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Zs=I.getParameter(I.UNPACK_SKIP_PIXELS),yn=I.getParameter(I.UNPACK_SKIP_ROWS),eo=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,yt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,yt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ze),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ge),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Fe);let vt=E.isDataArrayTexture||E.isData3DTexture,Rn=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let In=W.get(E),en=W.get(z),cn=W.get(In.__renderTarget),El=W.get(en.__renderTarget);Se.bindFramebuffer(I.READ_FRAMEBUFFER,cn.__webglFramebuffer),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,El.__webglFramebuffer);for(let _s=0;_s<we;_s++)vt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,W.get(E).__webglTexture,H,Fe+_s),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,W.get(z).__webglTexture,ce,Mt+_s)),I.blitFramebuffer(ze,Ge,_e,Re,nt,ut,_e,Re,I.DEPTH_BUFFER_BIT,I.NEAREST);Se.bindFramebuffer(I.READ_FRAMEBUFFER,null),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||W.has(E)){let In=W.get(E),en=W.get(z);Se.bindFramebuffer(I.READ_FRAMEBUFFER,Jm),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,Qm);for(let cn=0;cn<we;cn++)vt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,In.__webglTexture,H,Fe+cn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,In.__webglTexture,H),Rn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,en.__webglTexture,ce,Mt+cn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,en.__webglTexture,ce),H!==0?I.blitFramebuffer(ze,Ge,_e,Re,nt,ut,_e,Re,I.COLOR_BUFFER_BIT,I.NEAREST):Rn?I.copyTexSubImage3D(_t,ce,nt,ut,Mt+cn,ze,Ge,_e,Re):I.copyTexSubImage2D(_t,ce,nt,ut,ze,Ge,_e,Re);Se.bindFramebuffer(I.READ_FRAMEBUFFER,null),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Rn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(_t,ce,nt,ut,Mt,_e,Re,we,dt,ke,yt.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(_t,ce,nt,ut,Mt,_e,Re,we,dt,yt.data):I.texSubImage3D(_t,ce,nt,ut,Mt,_e,Re,we,dt,ke,yt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ce,nt,ut,_e,Re,dt,ke,yt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ce,nt,ut,yt.width,yt.height,dt,yt.data):I.texSubImage2D(I.TEXTURE_2D,ce,nt,ut,_e,Re,dt,ke,yt);I.pixelStorei(I.UNPACK_ROW_LENGTH,rt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,gn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Zs),I.pixelStorei(I.UNPACK_SKIP_ROWS,yn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,eo),ce===0&&z.generateMipmaps&&I.generateMipmap(_t),Se.unbindTexture()},this.initRenderTarget=function(E){W.get(E).__webglFramebuffer===void 0&&ue.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ue.setTextureCube(E,0):E.isData3DTexture?ue.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ue.setTexture2DArray(E,0):ue.setTexture2D(E,0),Se.unbindTexture()},this.resetState=function(){M=0,C=0,P=null,Se.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var na=new U;function Fn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;na.copy(e),na[n]=0,na.normalize();let c=.5*o/(o+a),u=1-na.angleTo(i)/l;return Math.sign(na[t])===1?u*c:a/(o+a)+c+c*(1-u)}var mn=class i extends ci{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,u=new U(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,y=new U,m=.5/o;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:y.set(1,0,0),f[v+0]=Fn(y,c,"z","y",r,n),f[v+1]=1-Fn(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),f[v+0]=1-Fn(y,c,"z","y",r,n),f[v+1]=1-Fn(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),f[v+0]=1-Fn(y,c,"x","z",r,e),f[v+1]=Fn(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),f[v+0]=1-Fn(y,c,"x","z",r,e),f[v+1]=1-Fn(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),f[v+0]=1-Fn(y,c,"x","y",r,e),f[v+1]=1-Fn(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),f[v+0]=Fn(y,c,"x","y",r,e),f[v+1]=1-Fn(y,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var qr=class extends Li{constructor(){super();let e=new ci;e.deleteAttribute("uv");let t=new At({side:Vt}),n=new At,s=new ks(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ze(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Us(e,n,6),a=new gt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Ze(e,Xr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ze(e,Xr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Ze(e,Xr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Ze(e,Xr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new Ze(e,Xr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Ze(e,Xr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Xr(i){return new zo({color:0,emissive:16777215,emissiveIntensity:i})}function fh(i,e){if(e===Vu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===zr||e===ea){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===zr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var gl=class extends di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Nh(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ki.extractUrlBase(e);o=ki.resolveURL(c,this.path)}else o=ki.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Nr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Tm){try{o[et.KHR_BINARY_GLTF]=new Uh(e)}catch(h){s&&s(h);return}r=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Vh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case et.KHR_MATERIALS_UNLIT:o[h]=new xh;break;case et.KHR_DRACO_MESH_COMPRESSION:o[h]=new Fh(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[h]=new Bh;break;case et.KHR_MESH_QUANTIZATION:o[h]=new Oh;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function lb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yh=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Be(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Ht);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Oi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ks(u),c.distance=h;break;case"spot":c=new Wo(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),mi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},xh=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return jt}extendParams(e,t,n){let s=[];e.color=new Be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ht),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Tt))}return Promise.all(s)}},_h=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},vh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ke(a,a)}return Promise.all(r)}},bh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Sh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Mh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ht)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Tt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},wh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Th=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(a[0],a[1],a[2],Ht),Promise.all(r)}},Eh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ah=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(a[0],a[1],a[2],Ht),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Tt)),Promise.all(r)}},Ch=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Rh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Ih=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ph=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Lh=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Dh=class{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Nh=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Bn.TRIANGLES&&c.mode!==Bn.TRIANGLE_STRIP&&c.mode!==Bn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let y=new Xe,m=new U,p=new rn,v=new U(1,1,1),w=new Us(g.geometry,g.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&v.fromBufferAttribute(l.SCALE,x),w.setMatrixAt(x,y.compose(m,p,v));for(let x in l)if(x==="_COLOR_0"){let S=l[x];w.instanceColor=new us(S.array,S.itemSize,S.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);gt.prototype.copy.call(w,g),this.parser.assignFinalMaterial(w),f.push(w)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Tm="glTF",ia=12,bm={JSON:1313821514,BIN:5130562},Uh=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ia),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Tm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ia,r=new DataView(e,ia),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===bm.JSON){let c=new Uint8Array(e,ia+o,a);this.content=n.decode(c)}else if(l===bm.BIN){let c=ia+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Fh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=zh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=zh[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Yr[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let y=f.attributes[g],m=l[g];m!==void 0&&(y.normalized=m)}h(f)},a,c,Ht,d)})})}},Bh=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Oh=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},yl=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,y=g-c,m=-2*f+3*d,p=f-d,v=1-m,w=p-d+h;for(let x=0;x!==a;x++){let S=o[y+x+a],M=o[y+x+l]*u,C=o[g+x+a],P=o[g+x]*u;r[x]=v*S+w*M+m*C+p*P}return r}},ub=new rn,kh=class extends yl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ub.fromArray(r).normalize().toArray(r),r}},Bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Yr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sm={9728:zt,9729:sn,9984:Rc,9985:Ur,9986:Vs,9987:Kn},Mm={33071:ri,33648:br,10497:cs},ph={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},hb={CUBICSPLINE:void 0,LINEAR:Ds,STEP:Ls},mh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function db(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new At({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qn})),i.DefaultMaterial}function Ys(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function mi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function fb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function pb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function mb(i){let e,t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gh(t.attributes):e=i.indices+":"+gh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+gh(i.targets[n]);return e}function gh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Hh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function gb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var yb=new Xe,Vh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new lb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Bs(this.options.manager):this.textureLoader=new Xo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Nr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ys(r,a,s),mi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ki.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=ph[s.type],a=Yr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Pt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=ph[s.type],c=Yr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,m;if(f&&f!==h){let p=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,w=t.cache.get(v);w||(y=new c(a,p*f,s.count*f/u),w=new Cr(y,f/u),t.cache.add(v,w)),m=new Rr(w,l,d%f/u,g)}else a===null?y=new c(s.count*l):y=new c(a,d,s.count*l),m=new Pt(y,l,g);if(s.sparse!==void 0){let p=ph.SCALAR,v=Yr[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,S=new v(o[1],w,s.sparse.count*p),M=new c(o[2],x,s.sparse.count*l);a!==null&&(m=new Pt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,P=S.length;C<P;C++){let _=S[C];if(m.setX(_,M[C*l]),l>=2&&m.setY(_,M[C*l+1]),l>=3&&m.setZ(_,M[C*l+2]),l>=4&&m.setW(_,M[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Sm[d.magFilter]||sn,u.minFilter=Sm[d.minFilter]||Kn,u.wrapS=Mm[d.wrapS]||cs,u.wrapT=Mm[d.wrapT]||cs,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==zt&&u.minFilter!==sn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(y){let m=new Dt(y);m.needsUpdate=!0,d(m)}),t.load(ki.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),mi(h,o),h.userData.mimeType=o.mimeType||gb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Dr,on.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Lr,on.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return At}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){let h=s[et.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Be(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Ht),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Tt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=pn);let u=r.alphaMode||mh.OPAQUE;if(u===mh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===mh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==jt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ke(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==jt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==jt){let h=r.emissiveFactor;a.emissive=new Be().setRGB(h[0],h[1],h[2],Ht)}return r.emissiveTexture!==void 0&&o!==jt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Tt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),mi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ys(s,h,r),h})}createUniqueName(e){let t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return wm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=mb(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=wm(new Jt,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?db(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let y=u[f],m=o[f],p,v=c[f];if(m.mode===Bn.TRIANGLES||m.mode===Bn.TRIANGLE_STRIP||m.mode===Bn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Co(y,v):new Ze(y,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Bn.TRIANGLE_STRIP?p.geometry=fh(p.geometry,ea):m.mode===Bn.TRIANGLE_FAN&&(p.geometry=fh(p.geometry,zr));else if(m.mode===Bn.LINES)p=new Po(y,v);else if(m.mode===Bn.LINE_STRIP)p=new Fs(y,v);else if(m.mode===Bn.LINE_LOOP)p=new Lo(y,v);else if(m.mode===Bn.POINTS)p=new Do(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&pb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),mi(p,r),m.extensions&&Ys(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ys(s,h[0],r),h[0];let d=new It;r.extensions&&Ys(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Rt(Xu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Bi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),mi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Xe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Io(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],y=f.target,m=y.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],y=h[3],m=h[4],p=[];for(let w=0,x=d.length;w<x;w++){let S=d[w],M=f[w],C=g[w],P=y[w],_=m[w];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let T=n._createAnimationTracks(S,M,C,P,_);if(T)for(let N=0;N<T.length;N++)p.push(T[N])}let v=new Vo(r,void 0,p);return mi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,yb)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Ir:c.length>1?u=new It:c.length===1?u=c[0]:u=new gt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),mi(u,r),r.extensions&&Ys(n,u,r),r.matrix!==void 0){let h=new Xe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new It;n.name&&(r.name=s.createUniqueName(n.name)),mi(r,n),n.extensions&&Ys(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof on||d instanceof Dt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];fs[r.path]===fs.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(fs[r.path]){case fs.weights:c=li;break;case fs.rotation:c=ui;break;case fs.translation:case fs.scale:c=hi;break;default:switch(n.itemSize){case 1:c=li;break;case 2:case 3:default:c=hi;break}break}let u=s.interpolation!==void 0?hb[s.interpolation]:Ds,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+fs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Hh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ui?kh:yl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function xb(i,e,t){let n=e.attributes,s=new Zt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){let u=Hh(Yr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,l=new U;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let y=Hh(Yr[d.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new hn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function wm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=zh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return it.workingColorSpace!==Ht&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),mi(i,e),xb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?fb(i,e.targets,t):i})}var Kr,Gi,jn,Mn=2433844,Jn=12042193,Zr=16774635,Em=16745368,xl=5726939,sa=15313753;function Am(i){i&&(Array.isArray(i)?i.forEach(e=>e?.dispose()):i.dispose())}function _b(i){i.traverse(e=>{e.geometry?.dispose(),Am(e.material)})}function Cm(i){let e=new It,t=(d=0,f=0,g=0,y=e)=>{let m=new It;return m.position.set(d,f,g),y.add(m),m};function n(d,f,g,y,m,p=e,v=.15){let w=new Ze(d,new At({color:f,roughness:.32,metalness:v}));return p.add(w),w.position.set(g,y,m),w}let s=(d,f,g,y,m,p=0,v=0,w=0,x,S)=>n(new mn(d,f,g,5,y),m,p,v,w,x,S),r=(d,f,g,y=0,m=0,p=0,v,w)=>n(new Bo(d,d,f,64),g,y,m,p,v,w),o=(...d)=>{let f=r(...d);return f.rotation.x=Math.PI/2,f},a=(d,f,g,y,m,p,v,w=Math.PI*2)=>n(new ko(d,f,20,80,w),g,y,m,p,v);if(i===0){a(1,.119,Mn,0,.2,0,e,Math.PI),a(1,.117,Jn,0,.27,0,e,Math.PI);for(let d of[-1,1]){r(.079,.68,Jn,d,.01,0);let f=t(d,-.56,0);f.rotation.z=d*.23,s(.42,1.3,1.04,.205,Jn,0,0,0,f,.62),s(.38,1.22,1,.18,Mn,-d*.31,0,0,f),s(.12,.81,.62,.06,1118234,-d*.5,0,0,f),r(.09,.1,Mn,0,.65,.23,f)}}else if(i===1)s(2.85,1.66,1.2,.31,15895176,0,-.31),s(2.9,.34,1.24,.14,16759725,0,.23),s(.92,.35,.64,.09,Zr,0,.01,.61),r(.45,.58,16761524,0,.62),r(.49,.12,sa,0,.88,0,e,.8),s(1.19,.67,.95,.2,6501438,0,1.27);else if(i===2)s(3.1,1.94,1.25,.25,Mn),s(3.13,.47,1.28,.12,Jn,0,.72,0,e,.7),s(1,.45,.96,.08,Jn,0,1),r(.22,.22,Mn,-1,1.04),r(.15,.13,16738629,1,1),o(.76,.64,1578791,.13,-.05,.84),o(.72,.11,Jn,.13,-.05,1.13),o(.69,.17,Mn,.13,-.05,1.23),o(.53,.05,591896,.13,-.05,1.33),o(.39,.04,2503531,.13,-.05,1.37,e,.75),o(.11,.02,7503045,-.01,.08,1.4),s(.49,.23,.08,.04,Zr,.99,.72,.65);else if(i===3){s(2.96,1.26,.91,.42,Zr,0,.18);for(let d of[-1,1])s(.87,1.78,.92,.4,Zr,d*1.13,-.17).rotation.z=d*.36,o(.23,.22,Mn,d*.47,-.18,.49),o(.18,.06,4342356,d*.47,-.18,.61);s(.6,.17,.14,.05,Mn,-.99,.35,.49),s(.17,.59,.14,.05,Mn,-.99,.35,.49),[Em,xl,sa,4243091].forEach((d,f)=>o(.115,.15,d,.97+.22*Math.cos(f*1.57),.35+.22*Math.sin(f*1.57),.49)),s(.75,.43,.1,.05,Mn,0,.52,.45)}else if(i===4)s(1.28,3.4,.51,.24,16090428),s(1.95,2.11,.8,.45,Jn,0,0,.21,e,.65),s(1.8,1.96,.39,.19,1315361,0,0,.49),a(.65,.066,Em,0,0,.7,e,5.3),a(.46,.067,12710212,0,0,.7,e,4.6),a(.27,.069,6348287,0,0,.7,e,3.6),r(.18,.19,Jn,1,.35,.19).rotation.z=1.57;else if(i===5)for(let d of[-1,1]){let f=t(d*.42,d*.29,0);f.rotation.z=-.61,a(.55,.125,d<0?sa:Jn,0,.73,0,f),s(.31,1.47,.21,.08,d<0?sa:Jn,0,-.49,0,f,.68);for(let g=0;g<3;g++)s(.31,.19,.21,.03,d<0?sa:Jn,.14,-.61-g*.26,0,f)}else if(i===6){s(2,2.48,1.2,.54,5470565),a(.34,.084,Mn,0,1.19,0,e,3.14),s(1.68,1.09,.69,.27,8296833,0,-.54,.51),s(1.43,.06,.1,.03,Mn,0,-.28,.85),s(.5,.34,.1,.03,13404242,0,.61,.6);for(let d of[-1,1])s(.32,2.1,.61,.15,Mn,d*.57,.01,-.6)}else r(.93,1.94,Zr,0,-.25),r(.72,.45,Zr,0,.73),r(.88,.58,xl,0,1.06),r(.94,1.21,11652863,0,-.25),s(.76,.26,.12,.04,xl,0,-.25,.94),s(.26,.76,.12,.04,xl,0,-.25,.94);e.rotation.set(.18,[-.65,-.39,-.46,.38,-.5,.35,-.48,-.37][i]||-.4,[-.16,.12,.09,-.17,-.21,.1,.09,-.18][i]||0);let l=new Zt().setFromObject(e,!0),c=l.getSize(new U),u=Math.max(c.x,c.y)||1,h=new It;return h.add(e),e.position.sub(l.getCenter(new U)),h.scale.setScalar(3.48/u),h}function Rm(i){return Cm(i)}var vb=new U(0,1,0),bb=new U(1,0,0);function Gh(i,e){if(!Kr){Kr=new $r({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),Kr.setSize(600,600,!1),Gi=new Li;let l=new ds(Kr),c=new qr;Gi.environment=l.fromScene(c).texture,Gi.environmentIntensity=.85,l.dispose(),c.dispose(),jn=new Bi(-2,2,2,-2,.1,40),jn.position.z=10;let u=new Oi(16774637,1.7);u.position.set(-4,6,5),Gi.add(u)}for(;Gi.children.length>1;){let l=Gi.children[1];_b(l),Gi.remove(l)}let t=e||Cm(i);Gi.add(t),jn.zoom=1,jn.updateProjectionMatrix();let n=()=>Kr.render(Gi,jn),s=(l,c)=>{let u=new rn().setFromAxisAngle(vb,l),h=new rn().setFromAxisAngle(bb,c);t.quaternion.premultiply(u).premultiply(h).normalize(),n()},r=(l=0,c=0)=>{t.rotation.set(c,l,0),n()},o=l=>(jn.zoom=Math.max(.55,Math.min(2.5,jn.zoom*l)),jn.updateProjectionMatrix(),n(),jn.zoom),a=()=>{t.quaternion.identity(),jn.zoom=1,jn.updateProjectionMatrix(),n()};return n(),{canvas:Kr.domElement,draw:r,rotate:s,zoom:o,reset:a}}async function Im(i){let{scene:e}=await new gl().parseAsync(i,""),t=new Zt().setFromObject(e),n=t.getSize(new U),s=Math.max(n.x,n.y,n.z);if(!Number.isFinite(s)||s<=0)throw Error("\u6A21\u578B\u51E0\u4F55\u5C3A\u5BF8\u5F02\u5E38");e.position.sub(t.getCenter(new U)),e.traverse(o=>{o.isMesh&&(o.geometry.computeVertexNormals(),Am(o.material),o.material=new At({vertexColors:!0,roughness:1,color:12829635,envMapIntensity:.55,metalness:0,side:pn}))});let r=new It;return r.add(e),r.scale.setScalar(3.36/s),Gh(0,r)}var _l={warm:{label:"\u6696\u6728\u65E5\u5149",bg:15920614,floor:14468260,wall:16249836,rug:15327992,shelf:16775923,shelfTrim:12754548,ambient:16774891,keyLight:16773855},cyber:{label:"\u8D5B\u535A\u6697\u591C",bg:987163,floor:1711150,wall:1382184,rug:2498887,shelf:2303292,shelfTrim:8085247,ambient:10063103,keyLight:13624575},minimal:{label:"\u6781\u7B80\u753B\u5ECA",bg:15988218,floor:15132912,wall:16777215,rug:15659256,shelf:16777215,shelfTrim:12107220,ambient:16777215,keyLight:16317439}},Pm=[14208767,16766433,12905471,16770237,13103065,15259135];function Sb(i){let e=i.spaces||[],t=i.items||[],n=e.filter(d=>!d.parentId),s=[],r=new Set;for(let d of n){let f=t.filter(g=>r.has(g.id)?!1:ti(g,e,d.id));f.forEach(g=>r.add(g.id)),s.push({id:d.id,name:d.name,icon:d.icon||"\u{1F3E0}",items:f})}let o=t.filter(d=>!r.has(d.id));(o.length||!s.length)&&s.push({id:"",name:"\u5176\u4ED6\u6536\u85CF",icon:"\u2726",items:o});let a=Math.min(3,Math.max(1,Math.ceil(Math.sqrt(s.length)))),l=Math.ceil(s.length/a),c=4.6,u=4.2;return{zones:s.map((d,f)=>{let g=f%a,y=Math.floor(f/a),m=(g-(a-1)/2)*c,p=(y-(l-1)/2)*u,v=d.items.slice(0,8).map((w,x)=>{let S=x<4?0:1,M=x%4,C=Math.min(4,S===0?d.items.length:d.items.length-4),P=(M-(C-1)/2)*.78;return{item:w,localX:P,localY:S===0?1.02:2.02,localZ:.08}});return{...d,x:m,z:p,colorIndex:f%Pm.length,itemSlots:v}}),floorWidth:Math.max(11,a*c+4.5),floorDepth:Math.max(9.5,l*u+4.5)}}function Mb(i,e,t){let n=document.createElement("canvas");n.width=512,n.height=128;let s=n.getContext("2d");s.fillStyle=t?"rgba(26, 27, 46, 0.92)":"rgba(255, 255, 255, 0.94)",s.beginPath(),s.roundRect(12,12,488,104,28),s.fill(),s.strokeStyle=t?"rgba(138, 114, 255, 0.7)":"rgba(112, 82, 234, 0.35)",s.lineWidth=4,s.stroke(),s.fillStyle=t?"#f1f0ff":"#23233a",s.font='700 38px "Microsoft YaHei", system-ui, sans-serif',s.textAlign="center",s.fillText(i.slice(0,14),256,62),s.fillStyle=t?"#b5b2d9":"#6c6e85",s.font='500 24px "Microsoft YaHei", system-ui, sans-serif',s.fillText(e,256,98);let r=new No(n);return r.colorSpace=Tt,r}function wb(i,e){let t=new It,[n]=(_i[i.k]||_i[0]).split(" "),s=i.finish==="gold"?15317092:parseInt(n,16),r=new Ze(new mn(.56,.06,.24,3,.02),new At({color:3157574,roughness:.4,metalness:.3}));r.position.y=.03,t.add(r);let o=new Ze(new mn(.52,.68,.05,3,.02),new At({color:s,roughness:.25,metalness:.45}));o.position.y=.39,t.add(o);let a=(i.useCut&&i.hasCut?zn("cut",i.id):"")||zn("thumb",i.id)||zn("photo",i.id);if(a){let l=new Bs().load(a);l.colorSpace=Tt,e.push(l);let c=new Ze(new Di(.44,.56),new jt({map:l,transparent:!0}));c.position.set(0,.39,.028),t.add(c)}return t}function Tb(i){let t={expired:16726876,expiring:16752430,lent:16765255,lost:16736929}[i];return t?new Ze(new Oo(.055,12,12),new jt({color:t})):null}function Eb(i,e){i.traverse(t=>{t.geometry?.dispose(),Array.isArray(t.material)?t.material.forEach(n=>{n?.map?.dispose(),n?.dispose()}):t.material&&(t.material.map?.dispose(),t.material.dispose())}),e.forEach(t=>t?.dispose())}function Lm(i,e,t={}){let{styleKey:n="warm",onSelectItem:s,onSelectSpace:r,onHoverText:o}=t,a=_l[n]||_l.warm,l=n==="cyber",c=Sb(e),u;try{u=new $r({antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(W){throw Error("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 WebGL 3D \u623F\u95F4\u9884\u89C8\uFF1A"+(W?.message||""))}u.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let h=i.getBoundingClientRect(),d=Math.max(300,Math.round(h.width||640)),f=Math.max(360,Math.round(h.height||460));u.setSize(d,f,!1),u.shadowMap.enabled=!0,u.shadowMap.type=xc,u.domElement.className="roomCanvas",u.domElement.tabIndex=0,u.domElement.setAttribute("aria-label","3D \u865A\u62DF\u6536\u85CF\u623F\u95F4\uFF0C\u53EF\u62D6\u62FD\u65CB\u8F6C\u3001\u6EDA\u8F6E\u7F29\u653E\u3001\u70B9\u51FB\u5C55\u54C1\u6253\u5F00\u95EA\u5361"),i.replaceChildren(u.domElement);let g=new Li;g.background=new Be(a.bg),g.fog=new Ao(a.bg,18,42);let y=new ds(u),m=new qr,p=y.fromScene(m).texture;g.environment=p,g.environmentIntensity=l?.55:.72,y.dispose(),m.dispose();let v=new Rt(42,d/f,.1,80),w=new Go(a.ambient,a.floor,l?.8:1.05);g.add(w);let x=new Oi(a.keyLight,l?1.25:1.45);x.position.set(7,13,8),x.castShadow=!0,x.shadow.mapSize.set(1024,1024),x.shadow.camera.near=2,x.shadow.camera.far=36;let S=Math.max(c.floorWidth,c.floorDepth)*.7;x.shadow.camera.left=-S,x.shadow.camera.right=S,x.shadow.camera.top=S,x.shadow.camera.bottom=-S,g.add(x);let M=[p],C=[],P=[],_=new Ze(new mn(c.floorWidth,.28,c.floorDepth,3,.08),new At({color:a.floor,roughness:.78,metalness:.04}));_.position.y=-.14,_.receiveShadow=!0,g.add(_);let T=new At({color:a.wall,roughness:.9,metalness:.02}),N=new Ze(new mn(c.floorWidth,4.4,.2,2,.04),T);N.position.set(0,2.06,-c.floorDepth/2-.05),N.receiveShadow=!0,g.add(N);let O=new Ze(new mn(.2,4.4,c.floorDepth,2,.04),T);O.position.set(-c.floorWidth/2-.05,2.06,0),O.receiveShadow=!0,g.add(O);let A=new Ze(new Di(3.2,1.9),new jt({color:l?2897515:16775662}));A.position.set(0,2.55,-c.floorDepth/2+.08),g.add(A);for(let W of c.zones){let ue=new It;ue.position.set(W.x,0,W.z);let Ve=l?a.rug:Pm[W.colorIndex],Je=new Ze(new mn(3.75,.04,2.25,3,.015),new At({color:Ve,roughness:.92,metalness:.02}));Je.position.y=.02,Je.receiveShadow=!0,Je.userData={hitType:"space",zone:W},ue.add(Je),C.push(Je);let R=new At({color:a.shelf,roughness:.45,metalness:.08}),b=new At({color:a.shelfTrim,roughness:.35,metalness:.25}),k=new Ze(new mn(3.35,.92,1.05,4,.08),R);k.position.y=.48,k.castShadow=!0,k.receiveShadow=!0,k.userData={hitType:"space",zone:W},ue.add(k),C.push(k);for(let Te of[-1.58,1.58]){let re=new Ze(new mn(.14,1.15,.92,3,.03),b);re.position.set(Te,1.48,0),re.castShadow=!0,ue.add(re)}let K=new Ze(new mn(3.32,.1,.96,3,.03),b);K.position.y=1.98,K.castShadow=!0,K.receiveShadow=!0,ue.add(K);let te=Mb(`${W.icon} ${W.name}`,`${W.items.length} \u4EF6\u7269\u54C1`,l);M.push(te);let J=new Ze(new Di(2.1,.52),new jt({map:te,transparent:!0}));J.position.set(0,2.75,.2),J.userData={hitType:"space",zone:W},ue.add(J),C.push(J);for(let Te of W.itemSlots){let re=Te.item,Me;if(re.hasPhoto)Me=wb(re,M);else{let de=Rm(re.k??0);de.scale.multiplyScalar(.185),de.position.y=.34,Me=new It,Me.add(de)}Me.position.set(Te.localX,Te.localY,Te.localZ),Me.traverse(de=>{de.isMesh&&(de.castShadow=!0,de.userData={hitType:"item",item:re,zone:W},C.push(de))});let Le=Ki(re,e.dueThreshold||30),oe=Tb(Le.key);oe&&(oe.position.set(.24,.62,.14),Me.add(oe)),ue.add(Me),P.push({obj:Me,baseY:Te.localY,phase:(re.id||1)*.9})}g.add(ue)}let L=new U(0,1.1,0),D=new U(0,1.1,0),F=.56,$=.52,V=Math.max(10.5,Math.max(c.floorWidth,c.floorDepth)*.95),G=V,ie=()=>{L.lerp(D,.12),V+=(G-V)*.14;let W=Math.cos($);v.position.set(L.x+V*W*Math.sin(F),L.y+V*Math.sin($),L.z+V*W*Math.cos(F)),v.lookAt(L)},he=new Yo,Ae=new Ke,Ce=new Map,Oe=null,Pe=0,X=!1,Q=(W,ue)=>{let Ve=u.domElement.getBoundingClientRect();Ae.x=(W-Ve.left)/Ve.width*2-1,Ae.y=-((ue-Ve.top)/Ve.height)*2+1,he.setFromCamera(Ae,v);let Je=he.intersectObjects(C,!1);return Je.length?Je[0].object.userData:null},fe=u.domElement;fe.onpointerdown=W=>{if(fe.setPointerCapture(W.pointerId),Ce.set(W.pointerId,{x:W.clientX,y:W.clientY}),Ce.size===1)X=!1,Oe={x:W.clientX,y:W.clientY,startX:W.clientX,startY:W.clientY};else if(Ce.size===2){X=!0;let[ue,Ve]=[...Ce.values()];Pe=Math.hypot(Ve.x-ue.x,Ve.y-ue.y)}},fe.onpointermove=W=>{if(Ce.has(W.pointerId)){if(Ce.set(W.pointerId,{x:W.clientX,y:W.clientY}),Ce.size===2){let[Ve,Je]=[...Ce.values()],R=Math.hypot(Je.x-Ve.x,Je.y-Ve.y);Pe>0&&R>0&&(G=Math.max(4.5,Math.min(26,G*(Pe/R)))),Pe=R;return}Oe&&(Math.hypot(W.clientX-Oe.startX,W.clientY-Oe.startY)>5&&(X=!0),X&&(F-=(W.clientX-Oe.x)*.0085,$=Math.max(.18,Math.min(1.28,$+(W.clientY-Oe.y)*.0075)),Oe.x=W.clientX,Oe.y=W.clientY));return}let ue=Q(W.clientX,W.clientY);fe.style.cursor=ue?"pointer":"grab",o&&(ue?.hitType==="item"?o(`\u2726 ${ue.item.name} \xB7 ${ue.item.loc}\uFF08\u70B9\u51FB\u6253\u5F00 3D \u95EA\u5361\uFF09`):ue?.hitType==="space"?o(`${ue.zone.icon} ${ue.zone.name} \xB7 ${ue.zone.items.length} \u4EF6\u7269\u54C1\uFF08\u70B9\u51FB\u805A\u7126\u5C55\u67DC\uFF09`):o(""))};let ee=W=>{let ue=!X&&Ce.size===1;if(Ce.delete(W.pointerId),Ce.size<2&&(Pe=0),Ce.size===0&&(Oe=null),ue){let Ve=Q(W.clientX,W.clientY);Ve?.hitType==="item"?s?.(Ve.item):Ve?.hitType==="space"&&(D.set(Ve.zone.x,1.35,Ve.zone.z),G=6.2,r?.(Ve.zone))}};fe.onpointerup=ee,fe.onpointercancel=ee,fe.onwheel=W=>{W.preventDefault(),G=Math.max(4.5,Math.min(26,G*(W.deltaY>0?1.1:.91)))},fe.onkeydown=W=>{W.key==="ArrowLeft"||W.key==="a"||W.key==="A"?(W.preventDefault(),F-=.14):W.key==="ArrowRight"||W.key==="d"||W.key==="D"?(W.preventDefault(),F+=.14):W.key==="ArrowUp"||W.key==="w"||W.key==="W"?(W.preventDefault(),G=Math.max(4.5,G-.6)):W.key==="ArrowDown"||W.key==="s"||W.key==="S"?(W.preventDefault(),G=Math.min(26,G+.6)):W.key==="0"&&(W.preventDefault(),pe())};let pe=()=>{D.set(0,1.1,0),F=.56,$=.52,G=Math.max(10.5,Math.max(c.floorWidth,c.floorDepth)*.95)},q=W=>{G=Math.max(4.5,Math.min(26,G/W))},se=W=>{let ue=c.zones.find(Ve=>Ve.id===W);ue&&(D.set(ue.x,1.35,ue.z),G=6.2,r?.(ue))},I=typeof ResizeObserver<"u"?new ResizeObserver(()=>{let W=i.getBoundingClientRect();!W.width||!W.height||(v.aspect=W.width/W.height,v.updateProjectionMatrix(),u.setSize(Math.round(W.width),Math.round(W.height),!1))}):null;I?.observe(i);let We=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Ue=0,Ne=!1,Se=new qo,tt=()=>{if(Ne)return;let W=Se.getElapsedTime();if(!We)for(let ue of P)ue.obj.position.y=ue.baseY+Math.sin(W*1.4+ue.phase)*.028;ie(),u.render(g,v),Ue=requestAnimationFrame(tt)};return tt(),{resetView:pe,zoom:q,focusZone:se,zones:c.zones,destroy(){Ne=!0,cancelAnimationFrame(Ue),I?.disconnect(),Eb(g,M),u.dispose(),fe.remove()}}}var Tn="",wn=!1,ps="tree",ra="auto",Wi=null;function $h(i){ps=i==="room3d"?"room3d":"tree"}function Wh(){Wi&&(Wi.destroy(),Wi=null)}function Dm(i){Tn=i||"",wn=!1}function Nm(i,e,t=null,n=0){let s=i.filter(o=>(o.parentId||null)===t),r="";for(let o of s){let a=e.filter(c=>ti(c,i,o.id)).length,l=Tn===o.id;r+=`<button type="button" class="spaceNode ${l?"on":""}" data-space="${j(o.id)}" style="--depth:${n}">
      <span class="spaceIcon">${j(o.icon||"\u{1F4E6}")}</span>
      <span class="spaceName">${j(o.name)}</span>
      ${o.hasPhoto?'<span class="spaceTag" title="\u6709\u5B9E\u666F\u56FE">\u{1F4F7}</span>':""}
      <small class="spaceCount">${a}</small>
    </button>`,r+=Nm(i,e,o.id,n+1)}return r}function jr(i,{editSpace:e=null,defaultParentId:t=null}={}){let{modal:n,getState:s,openModal:r,onMutate:o}=i,l=s().spaces||[],c=e?ma(l,e.id):new Set,u=l.filter(f=>!c.has(f.id)),h=e?e.parentId||"":t||"",d=e?.icon||(h?"\u{1F5C4}\uFE0F":"\u{1F6CF}\uFE0F");r(e?"\u7F16\u8F91\u7A7A\u95F4":"\u65B0\u5EFA\u7A7A\u95F4",`<form id="spaceForm">
      <label>\u7A7A\u95F4\u540D\u79F0<input name="name" required maxlength="30" placeholder="\u4F8B\u5982 \u5367\u5BA4\u3001\u5E8A\u5934\u67DC\u3001\u7B2C\u4E00\u5C42\u62BD\u5C49" value="${j(e?.name||"")}"></label>
      <label>\u4E0A\u7EA7\u7A7A\u95F4
        <select name="parentId">
          <option value="">\u{1F3E0} \u6211\u7684\u5BB6\uFF08\u9876\u5C42\u623F\u95F4\uFF09</option>
          ${u.map(f=>`<option value="${j(f.id)}" ${f.id===h?"selected":""}>${j(xn(l,f.id))}</option>`).join("")}
        </select>
      </label>
      <fieldset>
        <legend>\u7A7A\u95F4\u56FE\u6807</legend>
        <div class="iconPicker">
          ${yd.map(f=>`<label><input type="radio" name="icon" value="${f}" ${d===f?"checked":""}><span>${f}</span></label>`).join("")}
        </div>
      </fieldset>
      <button class="primary wide" type="submit">${e?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u7A7A\u95F4"}</button>
    </form>`),n.querySelector("#spaceForm").onsubmit=async f=>{f.preventDefault();let g=new FormData(f.target),y=String(g.get("name")||"").trim(),m=String(g.get("parentId")||"")||null,p=String(g.get("icon")||"\u{1F4E6}");if(!y)return;let v=new Date().toISOString();if(e)await o(w=>({...w,spaces:w.spaces.map(x=>x.id===e.id?{...x,name:y,parentId:m,icon:p,updatedAt:v}:x)}),"\u7A7A\u95F4\u5DF2\u66F4\u65B0");else{let w=`sp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`;Tn=w,await o(x=>({...x,spaces:[...x.spaces,{id:w,name:y,icon:p,parentId:m,hasPhoto:!1,updatedAt:v,pins:[]}]}),`\u5DF2\u521B\u5EFA\u7A7A\u95F4\u300C${y}\u300D`)}}}function Ab(i,e,t,n){let{modal:s,getState:r,openModal:o,onMutate:a}=n,l=r(),c=l.spaces.filter(d=>d.parentId===i.id),u=l.items.filter(d=>ti(d,l.spaces,i.id));o("\u5728\u5B9E\u666F\u56FE\u4E0A\u6DFB\u52A0\u4F4D\u7F6E\u6807\u6CE8",`<form id="pinForm">
      <label>\u6807\u6CE8\u540D\u79F0<input name="label" required maxlength="30" placeholder="\u4F8B\u5982 \u7B2C\u4E00\u5C42\u62BD\u5C49 / \u76F8\u673A"></label>
      <label>\u70B9\u51FB\u540E\u8DF3\u8F6C\u5230\u5B50\u7A7A\u95F4\uFF08\u53EF\u9009\uFF09
        <select name="childSpaceId">
          <option value="">\u4E0D\u5173\u8054\u5B50\u7A7A\u95F4</option>
          ${c.map(d=>`<option value="${j(d.id)}">${j(d.icon)} ${j(d.name)}</option>`).join("")}
        </select>
      </label>
      <label>\u6216\u76F4\u63A5\u6253\u5F00\u7269\u54C1\u95EA\u5361\uFF08\u53EF\u9009\uFF09
        <select name="itemId">
          <option value="0">\u4E0D\u5173\u8054\u5177\u4F53\u7269\u54C1</option>
          ${u.map(d=>`<option value="${d.id}">${j(d.name)} \xB7 ${j(d.loc)}</option>`).join("")}
        </select>
      </label>
      <button class="primary wide" type="submit">\u4FDD\u5B58\u6807\u6CE8\u70B9</button>
    </form>`);let h=s.querySelector("#pinForm");h.childSpaceId.onchange=()=>{if(h.childSpaceId.value&&!h.label.value.trim()){let d=c.find(f=>f.id===h.childSpaceId.value);d&&(h.label.value=d.name)}},h.itemId.onchange=()=>{if(Number(h.itemId.value)&&!h.label.value.trim()){let d=u.find(f=>f.id===Number(h.itemId.value));d&&(h.label.value=d.name)}},h.onsubmit=async d=>{d.preventDefault();let f=h.label.value.trim();if(!f)return;let g=h.childSpaceId.value||"",y=Number(h.itemId.value)||0,m={id:`pin-${Date.now().toString(36)}`,x:Number(e.toFixed(4)),y:Number(t.toFixed(4)),label:f,childSpaceId:g,itemId:y},p=new Date().toISOString();await a(v=>({...v,spaces:v.spaces.map(w=>w.id===i.id?{...w,updatedAt:p,pins:[...w.pins||[],m]}:w)}),"\u5DF2\u6DFB\u52A0\u5B9E\u666F\u6807\u6CE8\u70B9")}}function $i(i,e){Wh();let{getState:t,cardHtml:n,bindAllCards:s,onAddItemInSpace:r,onOpenItem:o,onMutate:a,toast:l}=e,c=t(),u=c.spaces||[],h=`
    <div class="spaceModeBar">
      <div class="viewSwitch" role="group" aria-label="\u7A7A\u95F4\u89C6\u56FE\u6A21\u5F0F">
        <button type="button" class="${ps==="tree"?"on":""}" data-space-mode="tree">\u{1F4CB} \u7A7A\u95F4\u6811\u4E0E\u5B9E\u666F</button>
        <button type="button" class="${ps==="room3d"?"on":""}" data-space-mode="room3d">\u{1F9CA} 3D \u865A\u62DF\u623F\u95F4</button>
      </div>
      ${ps==="room3d"?`<div class="row wrapRow" style="margin:0">
              <select id="roomStyleSelect" aria-label="\u623F\u95F4\u5149\u7167\u98CE\u683C" style="width:auto;padding:7px 10px;font-size:13px">
                <option value="auto" ${ra==="auto"?"selected":""}>\u81EA\u52A8\u98CE\u683C</option>
                ${Object.entries(_l).map(([x,S])=>`<option value="${x}" ${ra===x?"selected":""}>${S.label}</option>`).join("")}
              </select>
              <button type="button" class="soft slim" id="roomZoomOut">\uFF0D</button>
              <button type="button" class="soft slim" id="roomZoomIn">\uFF0B</button>
              <button type="button" class="soft slim" id="roomReset">\u91CD\u7F6E\u4FEF\u77B0</button>
            </div>`:""}
    </div>`;if(ps==="room3d"){let x=ra==="auto"?document.documentElement.dataset.theme==="dark"?"cyber":"warm":ra;i.innerHTML=`
      ${h}
      <div class="roomShell">
        <div id="roomCanvasHost" class="roomCanvasHost"></div>
        <div id="roomHud" class="roomHud">\u62D6\u52A8\u65CB\u8F6C 3D \u623F\u95F4 \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u51FB\u5C55\u54C1\u6253\u5F00 3D \u95EA\u5361 \xB7 \u70B9\u51FB\u5C55\u67DC\u805A\u7126\u7A7A\u95F4</div>
        <div id="roomFocusBar" class="roomFocusBar" hidden></div>
      </div>
      <div class="subSpaceChips" id="roomJumpBar" style="margin-top:12px"></div>`,i.querySelectorAll("[data-space-mode]").forEach(_=>{_.onclick=()=>{ps=_.dataset.spaceMode,$i(i,e)}}),i.querySelector("#roomStyleSelect").onchange=_=>{ra=_.target.value,$i(i,e)};let S=i.querySelector("#roomCanvasHost"),M=i.querySelector("#roomHud"),C=i.querySelector("#roomFocusBar"),P=i.querySelector("#roomJumpBar");try{Wi=Lm(S,c,{styleKey:x,onHoverText:_=>{M.textContent=_||"\u62D6\u52A8\u65CB\u8F6C 3D \u623F\u95F4 \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u51FB\u5C55\u54C1\u6253\u5F00 3D \u95EA\u5361 \xB7 \u70B9\u51FB\u5C55\u67DC\u805A\u7126\u7A7A\u95F4"},onSelectItem:_=>o(_.id),onSelectSpace:_=>{C.hidden=!1,C.innerHTML=`
            <span><b>${j(_.icon)} ${j(_.name)}</b> \xB7 ${_.items.length} \u4EF6\u7269\u54C1</span>
            <div class="row" style="margin:0">
              ${_.id?`<button type="button" class="soft slim" id="focusEnter2d">\u8FDB\u5165\u5E73\u9762\u7BA1\u7406</button>
                     <button type="button" class="primary slim" id="focusAddItem">+ \u5728\u6B64\u6DFB\u52A0</button>`:""}
            </div>`;let T=C.querySelector("#focusEnter2d");T&&(T.onclick=()=>{Tn=_.id,ps="tree",$i(i,e)});let N=C.querySelector("#focusAddItem");N&&(N.onclick=()=>r(_.id,xn(u,_.id)))}}),i.querySelector("#roomZoomIn").onclick=()=>Wi?.zoom(1.18),i.querySelector("#roomZoomOut").onclick=()=>Wi?.zoom(.84),i.querySelector("#roomReset").onclick=()=>{C.hidden=!0,Wi?.resetView()},P.innerHTML=Wi.zones.map(_=>`<button type="button" class="spaceChip" data-focus-zone="${j(_.id)}"><span>${j(_.icon)}</span><b>${j(_.name)}</b><small>${_.items.length} \u4EF6</small></button>`).join(""),P.querySelectorAll("[data-focus-zone]").forEach(_=>{_.onclick=()=>Wi?.focusZone(_.dataset.focusZone)})}catch(_){S.innerHTML=`<p class="hint" style="padding:48px 16px">${j(_?.message||"\u5F53\u524D\u8BBE\u5907\u65E0\u6CD5\u6E32\u67D3 3D \u623F\u95F4\uFF0C\u8BF7\u5207\u6362\u81F3\u300C\u7A7A\u95F4\u6811\u4E0E\u5B9E\u666F\u300D\u89C6\u56FE\u3002")}</p>`}return}Tn&&!u.some(x=>x.id===Tn)&&(Tn="");let d=Tn?u.find(x=>x.id===Tn):null,f=u.filter(x=>(x.parentId||null)===(d?d.id:null)),g=d?c.items.filter(x=>ti(x,u,d.id)):c.items,y=d?`<div class="spaceCrumb">
        <button type="button" data-space="">\u{1F3E0} \u6211\u7684\u5BB6</button>
        ${(()=>{let x=[],S=d,M=new Map(u.map(P=>[P.id,P])),C=new Set;for(;S&&!C.has(S.id);)C.add(S.id),x.unshift(S),S=S.parentId?M.get(S.parentId):null;return x.map((P,_)=>`<span>\u203A</span><button type="button" class="${_===x.length-1?"current":""}" data-space="${j(P.id)}">${j(P.icon)} ${j(P.name)}</button>`).join("")})()}
      </div>`:'<div class="spaceCrumb"><span class="current">\u{1F3E0} \u6211\u7684\u5BB6 \xB7 \u5168\u90E8\u7A7A\u95F4</span></div>',m=d?.hasPhoto?zn("space-photo",d.id):"",p=d?`<div class="spacePhotoCard">
        <div class="row between wrapRow">
          <h3>\u5B9E\u666F\u7167\u7247\u4E0E\u4F4D\u7F6E\u6807\u6CE8</h3>
          <div class="row wrapRow" style="margin:0">
            <button type="button" class="soft slim" id="uploadSpacePhoto">${d.hasPhoto?"\u66F4\u6362\u5B9E\u666F\u56FE":"\u4E0A\u4F20\u5B9E\u666F\u56FE"}</button>
            ${d.hasPhoto?`<button type="button" class="soft slim ${wn?"on":""}" id="togglePinMode">${wn?"\u9000\u51FA\u6807\u6CE8\u6A21\u5F0F":"\u70B9\u51FB\u56FE\u7247\u6807\u6CE8"}</button>
                  <button type="button" class="soft slim danger" id="removeSpacePhoto">\u79FB\u9664\u7167\u7247</button>`:""}
          </div>
        </div>
        ${d.hasPhoto?`<p class="scanHelp">${wn?"\u{1F4CD} \u6807\u6CE8\u6A21\u5F0F\u5DF2\u5F00\u542F\uFF1A\u76F4\u63A5\u70B9\u51FB\u7167\u7247\u4E0A\u7684\u62BD\u5C49\u3001\u9694\u5C42\u6216\u7269\u54C1\u533A\u57DF\u5373\u53EF\u6DFB\u52A0\u6807\u6CE8\u70B9\u3002":"\u70B9\u51FB\u7167\u7247\u4E0A\u7684\u6807\u6CE8\u70B9\u53EF\u76F4\u63A5\u8FDB\u5165\u5B50\u7A7A\u95F4\u6216\u6253\u5F00\u5BF9\u5E94\u7269\u54C1\u95EA\u5361\u3002"}</p>
              <div class="spaceStage ${wn?"pinning":""}" id="spaceStage">
                <img id="spacePhotoImg" src="${m}" alt="${j(d.name)} \u5B9E\u666F\u7167\u7247">
                ${(d.pins||[]).map(x=>`<div class="pinMarker" style="left:${x.x*100}%;top:${x.y*100}%">
                      <button type="button" class="pinDot" data-pin-id="${j(x.id)}" data-pin-space="${j(x.childSpaceId||"")}" data-pin-item="${x.itemId||0}">
                        <span class="pinPulse"></span>
                        <span class="pinLabel">${j(x.label)}</span>
                      </button>
                      ${wn?`<button type="button" class="pinDel" data-del-pin="${j(x.id)}" aria-label="\u5220\u9664\u6807\u6CE8">\xD7</button>`:""}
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
          <button type="button" class="spaceNode ${Tn?"":"on"}" data-space="" style="--depth:0">
            <span class="spaceIcon">\u{1F3E0}</span>
            <span class="spaceName">\u5168\u90E8\u7A7A\u95F4</span>
            <small class="spaceCount">${c.items.length}</small>
          </button>
          ${Nm(u,c.items)}
        </div>
      </aside>
      <div class="spaceDetailPanel">
        <div class="spaceHeader">
          ${y}
          <div class="row wrapRow" style="margin:0">
            ${d?`<button type="button" class="soft slim" id="addChildSpace">+ \u5B50\u7A7A\u95F4</button>
                   <button type="button" class="soft slim" id="editSpaceBtn">\u7F16\u8F91</button>
                   <button type="button" class="soft slim danger" id="delSpaceBtn">\u5220\u9664</button>
                   <button type="button" class="primary slim" id="addItemHere">${kt(3)}\u5728\u6B64\u6DFB\u52A0\u7269\u54C1</button>`:`<button type="button" class="primary slim" id="addTopSpace">${kt(3)}\u65B0\u5EFA\u623F\u95F4</button>`}
          </div>
        </div>

        ${p}

        ${f.length?`<div class="subSpaces">
                <h4>${d?"\u4E0B\u7EA7\u533A\u57DF":"\u623F\u95F4\u5217\u8868"}\uFF08${f.length}\uFF09</h4>
                <div class="subSpaceChips">
                  ${f.map(x=>{let S=c.items.filter(M=>ti(M,u,x.id)).length;return`<button type="button" class="spaceChip" data-space="${j(x.id)}">
                        <span>${j(x.icon)}</span>
                        <b>${j(x.name)}</b>
                        <small>${S} \u4EF6</small>
                      </button>`}).join("")}
                </div>
              </div>`:""}

        <div class="spaceItemsBlock">
          <h4>${d?`\u300C${j(d.name)}\u300D\u5185\u7684\u7269\u54C1`:"\u5168\u90E8\u7269\u54C1"}\uFF08${g.length}\uFF09</h4>
          ${g.length?`<div class="grid">${g.map(n).join("")}</div>`:'<p class="hint">\u8FD9\u4E2A\u7A7A\u95F4\u8FD8\u6CA1\u6709\u6536\u5F55\u7269\u54C1\uFF0C\u70B9\u4E0A\u65B9\u300C\u5728\u6B64\u6DFB\u52A0\u7269\u54C1\u300D\u5373\u53EF\u5FEB\u901F\u5F55\u5165\u3002</p>'}
        </div>
      </div>
    </div>`,s(),d?.hasPhoto&&!m&&Ji("space-photo",d.id).then(x=>{let S=i.querySelector("#spacePhotoImg");S&&x&&(S.src=x)}),i.querySelectorAll("[data-space-mode]").forEach(x=>{x.onclick=()=>{ps=x.dataset.spaceMode,$i(i,e)}}),i.querySelectorAll("[data-space]").forEach(x=>{x.onclick=()=>{Tn=x.dataset.space||"",wn=!1,$i(i,e)}});let v=i.querySelector("#addRootSpace");v&&(v.onclick=()=>jr(e,{defaultParentId:null}));let w=i.querySelector("#addTopSpace");if(w&&(w.onclick=()=>jr(e,{defaultParentId:null})),d){i.querySelector("#addChildSpace").onclick=()=>jr(e,{defaultParentId:d.id}),i.querySelector("#editSpaceBtn").onclick=()=>jr(e,{editSpace:d}),i.querySelector("#delSpaceBtn").onclick=async()=>{let C=ma(u,d.id);confirm(`\u786E\u8BA4\u5220\u9664\u7A7A\u95F4\u300C${d.name}\u300D${C.size>1?`\u53CA\u5176 ${C.size-1} \u4E2A\u5B50\u7A7A\u95F4`:""}\uFF1F\u5176\u4E2D\u7684\u7269\u54C1\u4E0D\u4F1A\u88AB\u5220\u9664\u3002`)&&(Tn=d.parentId||"",wn=!1,await a(P=>({...P,spaces:P.spaces.filter(_=>!C.has(_.id)),items:P.items.map(_=>C.has(_.spaceId)?{..._,spaceId:""}:_)}),`\u5DF2\u5220\u9664\u7A7A\u95F4\u300C${d.name}\u300D`))},i.querySelector("#addItemHere").onclick=()=>r(d.id,xn(u,d.id)),i.querySelector("#uploadSpacePhoto").onclick=()=>{let C=document.createElement("input");C.type="file",C.accept="image/*",C.onchange=async()=>{if(C.files?.length)try{let P=await createImageBitmap(C.files[0]),_=document.createElement("canvas"),T=Math.min(1,1600/Math.max(P.width,P.height));_.width=Math.max(1,Math.round(P.width*T)),_.height=Math.max(1,Math.round(P.height*T)),_.getContext("2d").drawImage(P,0,0,_.width,_.height),P.close();let N=await bs(_,"image/webp",.88),O=new Date().toISOString();await a(A=>({...A,spaces:A.spaces.map(L=>L.id===d.id?{...L,hasPhoto:!0,updatedAt:O}:L)}),"\u5DF2\u4E0A\u4F20\u7A7A\u95F4\u5B9E\u666F\u7167\u7247",{spaceMediaChange:{spaceId:d.id,photo:N}})}catch{l("\u65E0\u6CD5\u8BFB\u53D6\u56FE\u7247\uFF0C\u8BF7\u6362\u7528 JPG \u6216 PNG")}},C.click()};let x=i.querySelector("#togglePinMode");x&&(x.onclick=()=>{wn=!wn,$i(i,e)});let S=i.querySelector("#removeSpacePhoto");S&&(S.onclick=async()=>{wn=!1;let C=new Date().toISOString();await a(P=>({...P,spaces:P.spaces.map(_=>_.id===d.id?{..._,hasPhoto:!1,updatedAt:C,pins:[]}:_)}),"\u5DF2\u79FB\u9664\u7A7A\u95F4\u7167\u7247",{spaceMediaChange:{spaceId:d.id,photo:null}})});let M=i.querySelector("#spaceStage");M&&(M.onclick=C=>{if(!wn||C.target.closest(".pinMarker"))return;let _=M.querySelector("#spacePhotoImg").getBoundingClientRect();if(!_.width||!_.height)return;let T=Math.max(.03,Math.min(.97,(C.clientX-_.left)/_.width)),N=Math.max(.03,Math.min(.97,(C.clientY-_.top)/_.height));Ab(d,T,N,e)},M.querySelectorAll(".pinDot").forEach(C=>{C.onclick=P=>{if(P.stopPropagation(),wn)return;let _=C.dataset.pinSpace,T=Number(C.dataset.pinItem);_?(Tn=_,$i(i,e)):T?o(T):l(`\u4F4D\u7F6E\u6807\u6CE8\uFF1A${C.querySelector(".pinLabel")?.textContent||""}`)}}),M.querySelectorAll("[data-del-pin]").forEach(C=>{C.onclick=async P=>{P.stopPropagation();let _=C.dataset.delPin,T=new Date().toISOString();await a(N=>({...N,spaces:N.spaces.map(O=>O.id===d.id?{...O,updatedAt:T,pins:(O.pins||[]).filter(A=>A.id!==_)}:O)}),"\u5DF2\u5220\u9664\u6807\u6CE8\u70B9")}}))}}function Xh(){return typeof window<"u"&&"DeviceOrientationEvent"in window}async function Um(){if(!Xh())return"unsupported";if(typeof DeviceOrientationEvent.requestPermission=="function")try{return await DeviceOrientationEvent.requestPermission()}catch{return"denied"}return"granted"}function Fm(i,e){let t=null,n=null,s=r=>{if(e?.matches||typeof r.beta!="number"||typeof r.gamma!="number")return;t===null&&(t=r.beta,n=r.gamma);let o=Math.max(-25,Math.min(25,r.beta-t)),l=.5+Math.max(-25,Math.min(25,r.gamma-n))/50,c=.5+o/50,u=12;i.style.setProperty("--x",`${(l*100).toFixed(1)}%`),i.style.setProperty("--y",`${(c*100).toFixed(1)}%`),i.style.setProperty("--rx",`${((.5-c)*u).toFixed(2)}deg`),i.style.setProperty("--ry",`${((l-.5)*u).toFixed(2)}deg`),i.style.setProperty("--angle",`${(110+l*35).toFixed(1)}deg`)};return window.addEventListener("deviceorientation",s),()=>{window.removeEventListener("deviceorientation",s);for(let r of["rx","ry","x","y","angle"])i.style.removeProperty("--"+r)}}var Bm={prism:{bg1:"#cabffc",bg2:"#b7d8ff",bg3:"#ffffff",ink:"#23233a",line:"rgba(255,255,255,0.62)"},ice:{bg1:"#fafcff",bg2:"#a4d8fc",bg3:"#bbc5ef",ink:"#1d2b44",line:"rgba(255,255,255,0.72)"},rose:{bg1:"#ffedde",bg2:"#f9afc0",bg3:"#ffdec5",ink:"#3b1f2b",line:"rgba(255,255,255,0.65)"},gold:{bg1:"#15151d",bg2:"#39343a",bg3:"#17161b",ink:"#fff0c9",line:"rgba(244,193,116,0.5)"}};function Om(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function Cb(i){return new Promise((e,t)=>{let n=new Image;n.crossOrigin="anonymous",n.onload=()=>e(n),n.onerror=t,n.src=i})}async function Rb(i,{artSource:e,dueThreshold:t=30}={}){let r=document.createElement("canvas");r.width=900,r.height=1320;let o=r.getContext("2d"),a=i.finish||"prism",l={...Bm[a]||Bm.prism};if(a==="prism"&&_i[i.k]){let[G,ie]=_i[i.k].split(" ");l.bg1=`#${G}`,l.bg2=`#${ie}`}let c=o.createLinearGradient(0,0,900,1320);c.addColorStop(0,a==="gold"?"#0d0c14":"#eceaf8"),c.addColorStop(1,a==="gold"?"#1e1b2c":"#f7f4fb"),o.fillStyle=c,o.fillRect(0,0,900,1320);let u=64,h=900-u*2,d=1320-u*2-48,f=o.createLinearGradient(u,u,u+h,u+d);a==="gold"?(f.addColorStop(0,"#ffd698"),f.addColorStop(.5,"#996324"),f.addColorStop(1,"#fff0ac")):(f.addColorStop(0,"#ffffff"),f.addColorStop(.3,"#b7bfef"),f.addColorStop(.6,"#fbcde6"),f.addColorStop(1,"#9ae6ec")),o.save(),o.shadowColor="rgba(20, 16, 48, 0.22)",o.shadowBlur=42,o.shadowOffsetY=18,Om(o,u,u,h,d,46),o.fillStyle=f,o.fill(),o.restore();let g=12,y=u+g,m=u+g,p=h-g*2,v=d-g*2;o.save(),Om(o,y,m,p,v,38),o.clip();let w=o.createLinearGradient(y,m,y+p,m+v);w.addColorStop(0,l.bg1),w.addColorStop(.62,l.bg2),w.addColorStop(1,l.bg3),o.fillStyle=w,o.fillRect(y,m,p,v);let x=o.createLinearGradient(y,m,y+p,m+v);x.addColorStop(.15,"rgba(255,255,255,0)"),x.addColorStop(.38,"rgba(255,248,187,0.34)"),x.addColorStop(.52,"rgba(162,255,255,0.28)"),x.addColorStop(.68,"rgba(255,186,226,0.24)"),x.addColorStop(.85,"rgba(255,255,255,0)"),o.fillStyle=x,o.fillRect(y,m,p,v);let S=900/2,M=m+470;o.strokeStyle=l.line,o.lineWidth=2;for(let G of[240,265,295])o.beginPath(),o.arc(S,M,G,0,Math.PI*2),o.stroke();o.fillStyle=l.ink,o.globalAlpha=.84,o.font="600 28px monospace",o.fillText(`\u2726 #${String(i.id).padStart(4,"0")}`,y+44,m+66),o.font="700 32px Arial, sans-serif";let C="mythings",P=o.measureText(C).width;o.fillText(C,y+p-44-P,m+66),o.globalAlpha=1;let _={x:y+74,y:m+130,w:p-148,h:660};try{let G=null;if(e instanceof HTMLCanvasElement?G=e:typeof e=="string"&&e&&(G=await Cb(e)),G){let ie=G.naturalWidth||G.width||1,he=G.naturalHeight||G.height||1,Ae=Math.min(_.w/ie,_.h/he),Ce=ie*Ae,Oe=he*Ae;o.save(),o.shadowColor="rgba(24, 16, 62, 0.26)",o.shadowBlur=24,o.shadowOffsetY=16,o.drawImage(G,_.x+(_.w-Ce)/2,_.y+(_.h-Oe)/2,Ce,Oe),o.restore()}}catch{}o.fillStyle="rgba(255,255,255,0.9)",o.font="40px Arial",o.fillText("\u2726",y+62,m+240),o.font="28px Arial",o.fillText("\u2726",y+p-92,m+640),o.fillStyle=l.ink,o.font='700 46px "Microsoft YaHei", system-ui, sans-serif';let T=String(i.name||"").slice(0,18);o.fillText(T,y+44,m+v-196),o.globalAlpha=.82,o.font='500 28px "Microsoft YaHei", system-ui, sans-serif',o.fillText(`\u{1F4CD} ${String(i.loc||"").slice(0,26)}`,y+44,m+v-142);let N=Ki(i,t),O=bt(i,t),A=[`${N.badge} ${N.label}`,O.date?`${O.source==="pao"?"\u5F00\u5C01\u5230\u671F":"\u5230\u671F"} ${O.date} (${Wt(O.date)})`:""].filter(Boolean).join("  \xB7  ");o.font='500 23px "Microsoft YaHei", system-ui, sans-serif',o.fillText(A,y+44,m+v-96),o.globalAlpha=1,o.strokeStyle=l.line,o.lineWidth=2,o.beginPath(),o.moveTo(y+44,m+v-68),o.lineTo(y+p-44,m+v-68),o.stroke();let L=Math.max(0,Js.indexOf(a));o.fillStyle=l.ink,o.globalAlpha=.86,o.font='600 24px "Microsoft YaHei", system-ui, sans-serif',o.fillText(i.cat||"\u5176\u4ED6",y+44,m+v-28);let D=`\u2727  ${Qs[L]}  \u2727`,F=o.measureText(D).width;o.fillText(D,y+p-44-F,m+v-28),o.restore(),o.fillStyle=a==="gold"?"rgba(255,240,201,0.55)":"rgba(60,58,86,0.55)",o.font='500 22px system-ui, "Microsoft YaHei", sans-serif';let $="mythings \xB7 \u6211\u7684\u5B9E\u4F53\u7269\u54C1 3D \u95EA\u5361\u6536\u85CF\u518C",V=o.measureText($).width;return o.fillText($,(900-V)/2,1286),new Promise((G,ie)=>{r.toBlob(he=>he?G(he):ie(Error("\u6D77\u62A5\u5BFC\u51FA\u5931\u8D25")),"image/png")})}async function km(i,e){let t=await Rb(i,e),n=`${ga(i.name,`card-${i.id}`)}-poster.png`,s=new File([t],n,{type:"image/png"});if(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches&&typeof navigator<"u"&&navigator.canShare&&navigator.canShare({files:[s]}))try{return await navigator.share({title:i.name,text:`${i.name} \xB7 mythings \u6536\u85CF\u5361`,files:[s]}),"shared"}catch{}let o=document.createElement("a");return o.href=URL.createObjectURL(t),o.download=n,o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),3e4),"downloaded"}var Xi=null;function qh(i){let[e,t]=(_i[i.k]||_i[0]).split(" ");return`--c:#${e};--d:#${t}`}function Jr(i,e=!1){if(i.hasPhoto){if(i.useCut&&i.hasCut){let n=zn("cut",i.id);if(n)return n}if(!e){let n=zn("thumb",i.id);if(n)return n}let t=zn("photo",i.id);if(t)return t}return`${i.k??0}.png`}function vl(i,{preferFull:e=!1,dueThreshold:t=30}={}){let n=i.hasPhoto?i.useCut&&i.hasCut?"photo cut":"photo":"",s=i.status||"normal",r=bt(i,t),o=s!=="used"&&s!=="archived"&&r.date&&Ft(r.date)<=r.threshold,a=Yi(s),l=s!=="normal"?`<span class="statusPill status-${s}">${a.badge} ${s==="lent"&&i.lentTo?`\u501F\u7ED9 ${j(i.lentTo)}`:a.label}</span>`:"",c=o?r.source==="pao"?`\u5F00\u5C01\xB7${Wt(r.date)}`:Wt(r.date):"";return`<div class="art"><img alt="" class="${n}" src="${Jr(i,e)}">${l}${o?`<span class="badge">${c}</span>`:""}</div>`}function Yh(i,e,t=!1){i.onpointermove=n=>{if(e.matches||!t&&n.pointerType==="touch")return;let s=i.getBoundingClientRect(),r=Math.max(0,Math.min(1,(n.clientX-s.left)/s.width)),o=Math.max(0,Math.min(1,(n.clientY-s.top)/s.height)),a=t?9:14;for(let[l,c]of Object.entries({x:r*100+"%",y:o*100+"%",rx:(.5-o)*a+"deg",ry:(r-.5)*a+"deg",angle:110+r*35+"deg"}))i.style.setProperty("--"+l,c)},i.onpointerleave=i.onpointercancel=()=>{for(let n of["rx","ry","x","y","angle"])i.style.removeProperty("--"+n)},i.onpointerup=n=>{n.pointerType==="touch"&&i.onpointerleave()}}function zm(i,e){let{modal:t,state:n,motion:s,openModal:r,toast:o,onEdit:a,onBind:l,onRemove:c,onMarkOpened:u}=e,h=String(i.id).padStart(4,"0"),d=n.notes.filter(G=>G.link===i.id),f=`<div class="serial"><b>\u2726</b> #${h}</div>`,g=Math.max(0,Js.indexOf(i.finish||"prism")),y=Ki(i,n.dueThreshold||30),m=y.exp,p=Yi(i.status||"normal"),v=`${y.badge} ${y.label}`;if(i.status==="lent"){let G=[i.lentTo?`\u501F\u7ED9 ${i.lentTo}`:"\u5DF2\u501F\u51FA"];i.returnBy&&G.push(`\u9884\u8BA1 ${i.returnBy} \u5F52\u8FD8`),v=`${p.badge} ${G.join(" \xB7 ")}`}let w=[["\u72B6\u6001",v],["\u5B58\u653E\u4F4D\u7F6E",i.loc],["\u5206\u7C7B",i.cat],["\u8D2D\u4E70\u65E5\u671F",i.buy||"\u672A\u586B\u5199"],["\u5305\u88C5\u5230\u671F",i.end?`${i.end} \xB7 ${Wt(i.end)}`:"\u672A\u8BBE\u7F6E"]];if(i.opened||i.paoMonths>0){let G=i.opened?`\u5DF2\u5F00\u5C01\uFF08${i.openedAt||"\u672A\u586B\u65E5\u671F"}${i.paoMonths?` \xB7 ${i.paoMonths}\u4E2A\u6708 \u2192 ${m.paoEnd}`:""}\uFF09`:`\u672A\u5F00\u5C01${i.paoMonths?`\uFF08\u5F00\u5C01\u540E\u53EF\u7528 ${i.paoMonths} \u4E2A\u6708\uFF09`:""}`;w.push(["\u5F00\u5C01\u7BA1\u7406",G])}m.date&&w.push(["\u751F\u6548\u5230\u671F",`${m.date}\uFF08${m.source==="pao"?"\u6309\u5F00\u5C01\u671F\u8F83\u65E9":"\u6309\u5305\u88C5\u671F"} \xB7 \u63D0\u9192\u65E5 ${m.remindDate}\uFF09`]),i.qty&&Number(i.qty)>1&&w.push(["\u6570\u91CF",`${i.qty}`]),i.price!==""&&i.price!=null&&w.push(["\u8D2D\u5165\u4EF7\u683C",`\xA5${i.price}`]),(i.owner||i.shared===!1)&&w.push(["\u5F52\u5C5E\u4E0E\u5171\u4EAB",`${i.owner||"\u6211"} \xB7 ${i.shared===!1?"\u{1F512} \u4EC5\u4E2A\u4EBA\u79C1\u5BC6":"\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5BB6\u5EAD\u5171\u4EAB"}`]),i.memo&&w.push(["\u5907\u6CE8",i.memo]);let x=Array.isArray(i.locHistory)?[...i.locHistory].reverse():[];r("\u6536\u85CF\u5361",`
    <div class="tilt ${i.finish||"prism"}" style="${qh(i)}">
      <div class="turn">
        <section class="side front" aria-label="\u5361\u7247\u6B63\u9762">
          <div class="face">
            <div class="row between">${f}<span class="stamp">mythings</span></div>
            ${vl(i,{preferFull:!0,dueThreshold:n.dueThreshold})}
            <div class="caption"><h2>${j(i.name)}</h2><span class="loc">${kt(6)}${j(i.loc)}</span></div>
            <div class="row between edition"><span>${j(i.cat)}</span><span>\u2727\u3000${Qs[g]}\u3000\u2727</span></div>
          </div>
        </section>
        <section class="side back" aria-label="\u5361\u7247\u80CC\u9762" inert>
          <div class="face">
            <div class="row between">${f}<span class="stamp">mythings</span></div>
            <div class="records">
              <h2>${j(i.name)}</h2>
              ${w.map(([G,ie])=>`<div class="field"><span>${G}</span><b>${j(ie)}</b></div>`).join("")}
              ${i.hasExtra?'<div class="extraWrap"><img id="extraPreview" alt="\u9644\u4EF6\u7167\u7247"></div>':""}
              ${x.length?`<details class="locHistoryBox">
                      <summary>\u4F4D\u7F6E\u53D8\u66F4\u5386\u53F2 \xB7 ${x.length}</summary>
                      <ul class="historyList">
                        ${x.map(G=>`<li><span>${j(G.from)} \u2192 <b>${j(G.to)}</b></span><small>${j((G.at||"").slice(0,16).replace("T"," "))}</small></li>`).join("")}
                      </ul>
                    </details>`:""}
              <h4>\u5173\u8054\u5907\u5FD8 \xB7 ${d.length}</h4>
              ${d.map(G=>`<button class="task" data-note="${G.id}">${G.done?"\u2713":"\u25CB"} ${j(G.text)}</button>`).join("")}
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
      <button type="button" id="sharePoster" class="viewerPill" title="\u751F\u6210\u5E76\u5206\u4EAB\u9AD8\u6E05\u6536\u85CF\u5361\u6D77\u62A5">\u5206\u4EAB\u6D77\u62A5</button>
      ${Xh()?'<button type="button" id="gyroToggle" class="viewerPill" aria-pressed="false" title="\u7528\u624B\u673A\u503E\u659C\u611F\u5E94\u9A71\u52A8\u956D\u5C04\u53CD\u5149">\u{1F9ED} \u9640\u87BA\u4EEA</button>':""}
      <div id="viewTools" hidden>
        <button type="button" id="zoomOut" aria-label="\u7F29\u5C0F" title="\u7F29\u5C0F">\uFF0D</button>
        <button type="button" id="zoomIn" aria-label="\u653E\u5927" title="\u653E\u5927">\uFF0B</button>
        <button type="button" id="resetView" title="\u91CD\u7F6E\u89C6\u89D2">\u91CD\u7F6E</button>
      </div>
      ${i.hasPhoto?'<div id="modelBar"><button id="build3d" disabled>\u751F\u6210 3D</button><button id="cancel3d" hidden>\u53D6\u6D88</button><button id="download3d" hidden>\u4E0B\u8F7D GLB</button></div>':""}
    </div>`),t.classList.add("viewer");let S=t.querySelector(".tilt"),M=t.querySelector(".front"),C=t.querySelector(".back"),P=t.querySelector(".hint"),_=t.querySelector("#viewTools");Yh(S,s,!0);let T=null,N=t.onclose;t.onclose=()=>{T?.(),T=null,N?.()};let O=t.querySelector("#gyroToggle");O&&(O.onclick=async()=>{if(T){T(),T=null,O.setAttribute("aria-pressed","false"),O.textContent="\u{1F9ED} \u9640\u87BA\u4EEA";return}if(await Um()!=="granted"){o("\u672A\u83B7\u5F97\u8BBE\u5907\u9640\u87BA\u4EEA\u6743\u9650");return}T=Fm(S,s),O.setAttribute("aria-pressed","true"),O.textContent="\u{1F9ED} \u611F\u5E94\u4E2D",o("\u503E\u659C\u624B\u673A\u5373\u53EF\u4F53\u9A8C\u956D\u5C04\u5149\u6548")});let A=t.querySelector("#sharePoster");A.onclick=async()=>{A.disabled=!0,A.textContent="\u751F\u6210\u4E2D\u2026";try{let ie=t.querySelector(".front .art canvas")||Jr(i,!0),he=await km(i,{artSource:ie,dueThreshold:n.dueThreshold||30});o(he==="shared"?"\u6D77\u62A5\u5DF2\u8C03\u7528\u7CFB\u7EDF\u5206\u4EAB":"\u9AD8\u6E05\u6536\u85CF\u5361\u6D77\u62A5\u5DF2\u4E0B\u8F7D")}catch(G){o("\u6D77\u62A5\u751F\u6210\u5931\u8D25\uFF1A"+(G?.message||""))}finally{A.disabled=!1,A.textContent="\u5206\u4EAB\u6D77\u62A5"}},i.hasExtra&&Ji("extra",i.id).then(G=>{let ie=t.querySelector("#extraPreview");ie&&G&&(ie.src=G)}),t.querySelector("#edit").onclick=()=>a(i);let L=t.querySelector("#markOpened");L&&(L.onclick=()=>u(i)),t.querySelector("#bind").onclick=()=>l(i),t.querySelector("#remove").onclick=()=>c(i);let D=!1;function F(){Ea("light");let G=S.classList.toggle("reversed");M.inert=G,C.inert=!G,t.querySelector("#flip span").textContent=G?"\u7FFB\u56DE\u6B63\u9762":"\u7FFB\u9762\u67E5\u770B\u8BE6\u60C5",P.style.visibility=G?"hidden":"visible"}t.querySelector("#flip").onclick=F,M.addEventListener("pointerdown",()=>D=!1,!0),M.onclick=()=>{D||F()};function $(G){let{canvas:ie,rotate:he,zoom:Ae,reset:Ce}=G,Oe=t.querySelector(".art img");Oe&&Oe.replaceWith(ie),ie.tabIndex=0,ie.setAttribute("aria-label",`${i.name} 3D \u89C6\u56FE\uFF0C\u53EF\u62D6\u52A8\u6216\u4F7F\u7528\u65B9\u5411\u952E\u65CB\u8F6C`);let Pe=new Map,X=null,Q=0;ie.onpointerdown=ee=>{if(ie.setPointerCapture(ee.pointerId),Pe.set(ee.pointerId,{x:ee.clientX,y:ee.clientY}),Pe.size===1)X={x:ee.clientX,y:ee.clientY,startX:ee.clientX,startY:ee.clientY};else if(Pe.size===2){D=!0;let[pe,q]=[...Pe.values()];Q=Math.hypot(q.x-pe.x,q.y-pe.y)}},ie.onpointermove=ee=>{if(!Pe.has(ee.pointerId))return;if(Pe.set(ee.pointerId,{x:ee.clientX,y:ee.clientY}),Pe.size===2){let[q,se]=[...Pe.values()],I=Math.hypot(se.x-q.x,se.y-q.y);Q>0&&I>0&&Ae(I/Q),Q=I;return}if(!X)return;if(Math.hypot(ee.clientX-X.startX,ee.clientY-X.startY)>5&&(D=!0),D){let q=ee.clientX-X.x,se=ee.clientY-X.y;he(q*.015,se*.015),X.x=ee.clientX,X.y=ee.clientY}};let fe=ee=>{Pe.delete(ee.pointerId),Pe.size<2&&(Q=0),Pe.size===0&&(X=null)};ie.onpointerup=fe,ie.onpointercancel=fe,ie.onwheel=ee=>{ee.preventDefault(),Ae(ee.deltaY<0?1.12:.89)},ie.onkeydown=ee=>{ee.key==="ArrowLeft"?(ee.preventDefault(),he(-.18,0)):ee.key==="ArrowRight"?(ee.preventDefault(),he(.18,0)):ee.key==="ArrowUp"?(ee.preventDefault(),he(0,-.18)):ee.key==="ArrowDown"?(ee.preventDefault(),he(0,.18)):ee.key==="+"||ee.key==="="?(ee.preventDefault(),Ae(1.15)):ee.key==="-"?(ee.preventDefault(),Ae(.87)):ee.key==="0"&&(ee.preventDefault(),Ce())},_.hidden=!1,t.querySelector("#zoomIn").onclick=()=>Ae(1.18),t.querySelector("#zoomOut").onclick=()=>Ae(.84),t.querySelector("#resetView").onclick=()=>Ce()}function V(){let G=t.querySelector("#modelBar"),ie=t.querySelector("#build3d"),he=t.querySelector("#cancel3d"),Ae=t.querySelector("#download3d"),Ce=null,Oe=!1,Pe=()=>t.open&&G.isConnected;function X(ee){P.textContent=ee,ie.disabled=!1,ie.textContent=Ce?Oe?"\u67E5\u770B\u7167\u7247":"\u67E5\u770B 3D":"\u751F\u6210 3D",he.hidden=!0,Ae.hidden=!Ce}async function Q(){if(Pe())try{let ee=await Im(Ce);if(!Pe())return;$(ee),Oe=!0,X("\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u80CC\u9762\u7531 AI \u63A8\u6D4B")}catch{X("\u5F53\u524D\u8BBE\u5907\u65E0\u6CD5\u9884\u89C8\uFF0C\u53EF\u4E0B\u8F7D\u6A21\u578B")}}async function fe(ee){ie.disabled=!0,ie.textContent="\u751F\u6210\u4E2D\u2026",he.hidden=!1,P.textContent=ee.stageText||"\u6B63\u5728\u672C\u673A\u5EFA\u6A21\uFF0C\u53EF\u5173\u95ED\u5361\u7247\uFF0C\u4FDD\u6301\u9875\u9762\u6253\u5F00",ee.onStage=pe=>{Pe()&&(P.textContent=pe)};try{Ce=await ee.job,await Q(),Pe()||o("3D \u6A21\u578B\u5DF2\u4FDD\u5B58\uFF0C\u91CD\u65B0\u6253\u5F00\u5361\u7247\u5373\u53EF\u67E5\u770B")}catch(pe){let q=pe instanceof TypeError||pe.message==="\u542F\u52A8\u670D\u52A1"?"\u8BF7\u53CC\u51FB\u9879\u76EE\u4E2D\u7684\u300C\u542F\u52A8mythings.cmd\u300D\u540E\u91CD\u8BD5":pe.message;Pe()?X(q):o(q)}}he.onclick=async()=>{!Xi||Xi.id!==i.id||(he.disabled=!0,P.textContent="\u6B63\u5728\u53D6\u6D88\u5EFA\u6A21\u2026",Xi.controller?.abort(),await Yd().catch(()=>{}),he.disabled=!1)},ie.onclick=()=>{if(Oe){t.querySelector(".art").outerHTML=vl(i,{preferFull:!0,dueThreshold:n.dueThreshold}),_.hidden=!0,Oe=!1,X("\u7167\u7247\u5361 \xB7 \u70B9\u51FB\u7167\u7247\u7FFB\u9762");return}if(Ce)return Q();if(Xi){X("\u8BF7\u7B49\u5F85\u4E0A\u4E00\u4EF6\u7269\u54C1\u751F\u6210\u5B8C\u6210");return}let ee=new AbortController,pe={id:i.id,controller:ee,stageText:"",onStage:null};pe.job=Zd(i,{signal:ee.signal,onProgress:(q,se)=>{let I=qd(q,se);pe.stageText=I,pe.onStage?.(I)}}).finally(()=>{Xi===pe&&(Xi=null)}),Xi=pe,fe(pe)},Ae.onclick=()=>{let ee=document.createElement("a");ee.href=URL.createObjectURL(new Blob([Ce],{type:"model/gltf-binary"})),ee.download=ga(i.name,`item-${i.id}`)+".glb",ee.click(),setTimeout(()=>URL.revokeObjectURL(ee.href),3e4)},Xi?.id===i.id?fe(Xi):kd(i.id).then(ee=>{Pe()&&(ee?(Ce=ee,Q()):X(i.hasCut?"\u4F7F\u7528\u62A0\u56FE\u5728\u672C\u673A\u5EFA\u6A21 \xB7 \u80CC\u9762\u7531 AI \u63A8\u6D4B":"\u5EFA\u8BAE\u4F7F\u7528\u80CC\u666F\u5E72\u51C0\u7684\u5355\u4EF6\u7269\u54C1\u7167\u7247"))}).catch(()=>X("\u65E0\u6CD5\u8BFB\u53D6\u6A21\u578B\u7F13\u5B58"))}if(i.hasPhoto)V();else try{$(Gh(i.k))}catch{P.textContent="\u9759\u6001\u9884\u89C8 \xB7 \u8F7B\u70B9\u7FFB\u9762"}}var ye=i=>document.querySelector(i),St=ye("dialog"),Vm=ye("main"),oa=ye("#toast"),Jh=matchMedia("(prefers-reduced-motion: reduce)"),Ib=matchMedia("(pointer: coarse)"),Gm=matchMedia("(prefers-color-scheme: dark)"),Pb=[{id:"home",label:"\u9996\u9875",iconIndex:9},{id:"0",label:"\u6536\u85CF\u518C",iconIndex:0},{id:"spaces",label:"\u7A7A\u95F4",iconIndex:10},{id:"1",label:"\u5230\u671F\u63D0\u9192",iconIndex:1},{id:"2",label:"\u5907\u5FD8\u5F55",iconIndex:2}],ve=null,st="home",On="\u5168\u90E8",Cn="\u5168\u90E8\u72B6\u6001",qi="\u5168\u90E8\u8303\u56F4",En="\u5168\u90E8\u4F4D\u7F6E",gs=!1,yi="recent",ms="grid",gi=0,$t="",aa="",bl=!1,An=!1,$m=!1,xt=new Set,Kh=null,Sl=null,ca=null;function an(i,e=null){if(clearTimeout(Kh),Sl=e,oa.replaceChildren(),!i)return;let t=document.createElement("span");if(t.textContent=i,oa.append(t),e){let n=document.createElement("button");n.type="button",n.className="undoBtn",n.textContent="\u64A4\u9500",n.onclick=async()=>{let s=Sl;Sl=null,clearTimeout(Kh),oa.replaceChildren(),s&&await s()},oa.append(n)}Kh=setTimeout(()=>{Sl=null,oa.replaceChildren()},e?6500:2800)}function Ks(i){return ve.items.find(e=>e.id===Number(i))}function Qh(){let i=ve.items.map(t=>t.loc.trim()).filter(Boolean),e=(ve.spaces||[]).map(t=>xn(ve.spaces,t.id)).filter(Boolean);return[...new Set([...i,...e])].sort((t,n)=>t.localeCompare(n,"zh-CN"))}function ys(i,e){St.onclose=null,St.classList.remove("viewer"),St.innerHTML=`<div class="row between"><h2>${j(i)}</h2><button aria-label="\u5173\u95ED" id="close">${kt(7)}</button></div>${e}`,ye("#close").onclick=()=>St.close(),St.showModal(),St.scrollTop=0}St.addEventListener("click",i=>{i.target===St&&St.close()});async function Lt(i,e="",t={}){let{added:n=!1,mediaChanges:s=null,spaceMediaChange:r=null,keepModal:o=!1,undoAction:a=null}=t;try{return ve=await Fd(i,{mediaChanges:s,spaceMediaChange:r}),!o&&St.open&&St.close(),kn(),n&&Lb(),e&&an(e,a),rr(ve),ve}catch(l){return an("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u7A7A\u95F4\uFF1A"+(l?.message||"")),null}}function Lb(){let i=ye(".card");i&&(i.getBoundingClientRect().top<0&&window.scrollTo(0,0),!Jh.matches&&(i.classList.add("arrive"),i.addEventListener("animationend",e=>{e.animationName==="arrive"&&i.classList.remove("arrive")})))}function ed(i,e){if(!e)return!0;let t=ve.notes.filter(n=>n.link===i.id).map(n=>n.text).join(" ");return[i.name,i.loc,i.cat,i.memo||"",i.lentTo||"",t].join(" ").toLowerCase().includes(e)}function Wm(i){let e=On==="\u5168\u90E8"||i.cat===On||On==="\u7279\u522B\u6536\u85CF"&&i.fav,t=En==="\u5168\u90E8\u4F4D\u7F6E"||i.loc===En;if(!e||!t)return!1;if(Cn!=="\u5168\u90E8\u72B6\u6001"){let n=Ki(i,ve.dueThreshold||30);if(Cn==="expiring"||Cn==="expired"){if(n.key!==Cn)return!1}else if((i.status||"normal")!==Cn)return!1}return qi==="shared"&&i.shared===!1||qi==="private"&&i.shared!==!1||qi.startsWith("owner:")&&(i.owner||"\u6211")!==qi.slice(6)?!1:ed(i,$t.trim().toLowerCase())}function Db(i){let e=[...i];return yi==="due"?e.sort((t,n)=>Ft(bt(t,ve.dueThreshold).date)-Ft(bt(n,ve.dueThreshold).date)):yi==="name"?e.sort((t,n)=>t.name.localeCompare(n.name,"zh-CN")):yi==="loc"?e.sort((t,n)=>t.loc.localeCompare(n.loc,"zh-CN")||t.name.localeCompare(n.name,"zh-CN")):yi==="cat"&&e.sort((t,n)=>t.cat.localeCompare(n.cat,"zh-CN")||t.name.localeCompare(n.name,"zh-CN")),e}function Xm(){let i=ve?.theme||"auto",e=i==="auto"?Gm.matches?"dark":"light":i;document.documentElement.dataset.theme=e;let t=ye("#themeBtn");t&&(t.textContent=e==="dark"?"\u2600\uFE0F":"\u{1F319}",t.title=e==="dark"?"\u5207\u6362\u6D45\u8272\u6A21\u5F0F":"\u5207\u6362\u6DF1\u8272\u6A21\u5F0F")}Gm.addEventListener("change",()=>Xm());function Qr(i){let e=xt.has(i.id),t=An&&st===0;return`<article class="card ${i.finish||"prism"} ${t&&e?"picked":""}" style="${qh(i)}">
    <div class="face">
      <button class="open" data-show="${i.id}">
        <div class="serial"><b>\u2726</b> #${String(i.id).padStart(4,"0")}</div>
        ${vl(i,{preferFull:!1,dueThreshold:ve.dueThreshold})}
        <div class="name">${j(i.name)}</div>
        <span class="loc">${kt(6)}${j(i.loc)}</span>
      </button>
      ${t?`<button class="pickBox ${e?"checked":""}" aria-label="\u9009\u62E9\u7269\u54C1" aria-pressed="${e}" data-pick="${i.id}">${e?"\u2713":""}</button>`:`<button class="fav ${i.fav?"liked":""}" aria-label="\u7279\u522B\u6536\u85CF" aria-pressed="${!!i.fav}" data-fav="${i.id}">${kt(5)}</button>`}
    </div>
  </article>`}function td(){document.querySelectorAll(".card").forEach(i=>Yh(i,Jh))}function Nb(){if($m)return"";let i=location.protocol==="file:",e=ve.items.some(t=>!t.demo);return i&&e?`<div class="migrationBanner">
      <span>\u5F53\u524D\u4EE5\u672C\u5730\u6587\u4EF6 (file://) \u6253\u5F00\u3002\u82E5\u6539\u7528\u300C\u542F\u52A8mythings.cmd\u300D(127.0.0.1)\uFF0C\u9700\u5148\u5BFC\u51FA\u8FC1\u79FB\u5305\u518D\u5BFC\u5165\u3002</span>
      <div class="row" style="margin:0">
        <button type="button" class="soft slim" id="quickExportMigrate">\u4E00\u952E\u5BFC\u51FA\u8FC1\u79FB\u5305</button>
        <button type="button" class="soft slim" id="dismissBanner">\u77E5\u9053\u4E86</button>
      </div>
    </div>`:!i&&!e&&ve.notes.length===0?`<div class="migrationBanner">
      <span>\u6B22\u8FCE\u4F7F\u7528\u672C\u5730\u670D\u52A1\u5165\u53E3\uFF01\u5982\u679C\u4F60\u4E4B\u524D\u76F4\u63A5\u6253\u5F00\u8FC7 index.html \u5E76\u5F55\u5165\u8FC7\u7269\u54C1\uFF0C\u53EF\u4ECE\u65E7\u9875\u9762\u5BFC\u51FA\u540E\u5728\u6B64\u5BFC\u5165\u3002</span>
      <div class="row" style="margin:0">
        <button type="button" class="soft slim" id="openSettingsFromBanner">\u524D\u5F80\u5BFC\u5165\u8FC1\u79FB\u5305</button>
        <button type="button" class="soft slim" id="dismissBanner">\u77E5\u9053\u4E86</button>
      </div>
    </div>`:""}function qm(i,e){i&&(i.onclick=()=>{if(ca){ca(),ca=null,i.classList.remove("listening");return}if(!Rd()){an("\u5F53\u524D\u6D4F\u89C8\u5668\u6682\u4E0D\u652F\u6301\u8BED\u97F3\u641C\u7D22\uFF0C\u5EFA\u8BAE\u4F7F\u7528 Edge / Chrome");return}i.classList.add("listening"),an("\u6B63\u5728\u8046\u542C\uFF0C\u8BF7\u8BF4\u51FA\u4F60\u60F3\u627E\u7684\u7269\u54C1\u6216\u95EE\u9898\u2026"),ca=Id({onInterim:t=>e(t,!1),onResult:t=>e(t,!0),onError:t=>an(t),onEnd:()=>{ca=null,i.classList.remove("listening")}})})}function la(i){let e=ve.notes.filter(f=>!f.done).sort((f,g)=>(f.when||"z").localeCompare(g.when||"z")),t=ve.items.filter(f=>f.status==="lent"||f.status==="lost"),n=i.length+e.length+t.length,s=$t.trim(),r=s.toLowerCase(),o=s?(()=>{let g=Ad(s)?Cd(s,ve):null,y=g?g.items:ve.items.filter(p=>ed(p,r)),m=g?g.notes:[];return`<div class="homeBlock">
          ${g?`<div class="nlAnswerCard">
                  <div class="nlHead"><span>\u2728 \u667A\u80FD\u67E5\u7269\u56DE\u7B54</span><button type="button" class="soft slim" id="clearHomeQuery">\u6E05\u9664</button></div>
                  <p class="nlText">${j(g.answer)}</p>
                </div>`:`<div class="row between">
                  <h3>\u{1F50D} \u641C\u7D22\u7ED3\u679C\uFF08${y.length}\uFF09</h3>
                  <button type="button" class="soft slim" id="goGallerySearch">\u5728\u6536\u85CF\u518C\u4E2D\u7B5B\u9009 \u2192</button>
                </div>`}
          ${y.length?`<div class="grid">${y.map(Qr).join("")}</div>`:m.length||g?"":'<p class="hint">\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u7269\u54C1\uFF0C\u8BD5\u8BD5\u6362\u4E2A\u5173\u952E\u8BCD\u3002</p>'}
          ${m.length?`<div style="margin-top:12px">${m.map(p=>`<div class="entry compact">
                      <button data-note="${p.id}">
                        <span class="${p.done?"done":""}">\u25CB ${j(p.text)}<small>${p.when?j(p.when.replace("T"," ")):"\u65E0\u8BA1\u5212\u65F6\u95F4"}</small></span>
                      </button>
                      <button class="soft slim" data-toggle="${p.id}">${p.done?"\u64A4\u9500":"\u5B8C\u6210"}</button>
                    </div>`).join("")}</div>`:""}
        </div>`})():"",a=ve.items.slice(0,4),l=(ve.spaces||[]).filter(f=>!f.parentId).slice(0,6);ye("section").innerHTML=`
    <div class="homeHero">
      <div class="homeHeroTop">
        <div>
          <h2>${vd()} \u{1F44B}</h2>
          <p class="heroSub">${n?`\u4ECA\u5929\u6709 <b>${n}</b> \u4EF6\u4E8B\u60C5\u9700\u8981\u5173\u6CE8`:"\u4E00\u5207\u4E95\u4E95\u6709\u6761\uFF0C\u4ECA\u5929\u6CA1\u6709\u7D27\u6025\u63D0\u9192"}</p>
        </div>
        <div class="search homeSearch">
          ${kt(4)}
          <input type="search" id="homeSearchInput" placeholder="\u641C\u7269\u54C1\uFF0C\u6216\u76F4\u63A5\u95EE\uFF1A\u8033\u673A\u5728\u54EA\uFF1F\u54EA\u4E9B\u5316\u5986\u54C1\u4E0B\u4E2A\u6708\u8FC7\u671F\uFF1F" value="${j($t)}">
          <button type="button" class="voiceBtn" id="homeVoiceBtn" aria-label="\u8BED\u97F3\u641C\u7D22" title="\u8BED\u97F3\u641C\u7D22">\u{1F399}\uFE0F</button>
        </div>
      </div>
      ${s?"":`<div class="nlPrompts">
              ${Ed.map(f=>`<button type="button" class="promptChip" data-nl-prompt="${j(f)}">${j(f)}</button>`).join("")}
            </div>`}
    </div>

    ${o}

    <div class="statGrid">
      <button type="button" class="statCard" data-page="0">
        <span class="statNum">${ve.items.length}</span>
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
            ${a.length?`<div class="grid">${a.map(Qr).join("")}</div>`:'<p class="hint">\u8FD8\u6CA1\u6709\u6536\u85CF\u7269\u54C1\uFF0C\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u6DFB\u52A0\u7269\u54C1\u300D\u5236\u4F5C\u7B2C\u4E00\u5F20\u95EA\u5361\u5427\u3002</p>'}
          </div>`}

    <div class="homeColumns">
      <div class="homeBlock">
        <div class="row between">
          <h3>\u23F3 \u5373\u5C06\u8FC7\u671F</h3>
          <button type="button" class="soft slim" data-page="1">\u5168\u90E8 (${i.length})</button>
        </div>
        ${i.length?i.slice(0,4).map(({item:f,exp:g})=>`<div class="entry compact">
                    <button data-show="${f.id}">
                      <img src="${Jr(f)}">
                      <span>${j(f.name)}<small>${j(f.loc)} \xB7 ${g.source==="pao"?"\u5F00\u5C01\u5230\u671F ":""}${g.date}</small></span>
                    </button>
                    <span class="danger">${Wt(g.date)}</span>
                  </div>`).join(""):'<p class="hint">\u6682\u65E0\u4E34\u671F\u6216\u8FC7\u671F\u7269\u54C1</p>'}
      </div>

      <div class="homeBlock">
        <div class="row between">
          <h3>\u{1F4DD} \u5F85\u529E\u5907\u5FD8</h3>
          <button type="button" class="soft slim" data-page="2">\u5168\u90E8 (${e.length})</button>
        </div>
        ${e.length?e.slice(0,4).map(f=>{let g=so(f.repeat);return`<div class="entry compact">
                    <button data-note="${f.id}">
                      <span>\u25CB ${j(f.text)}${g.key!=="none"?`<em class="repeatBadge">\u{1F501} ${g.label}</em>`:""}<small>${f.when?j(f.when.replace("T"," ")):"\u65E0\u8BA1\u5212\u65F6\u95F4"}</small></span>
                    </button>
                    <button class="soft slim" data-toggle="${f.id}">\u5B8C\u6210</button>
                  </div>`}).join(""):'<p class="hint">\u6CA1\u6709\u5F85\u529E\u5907\u5FD8\uFF0C\u751F\u6D3B\u8F7B\u677E\u81EA\u5728</p>'}
      </div>
    </div>

    ${t.length?`<div class="homeBlock">
            <h3>\u{1F4CC} \u72B6\u6001\u5173\u6CE8\uFF08\u501F\u51FA / \u627E\u4E0D\u5230\uFF09</h3>
            <div class="subSpaceChips">
              ${t.map(f=>`<button type="button" class="spaceChip" data-show="${f.id}">
                    <span>${f.status==="lent"?"\u{1F7E1}":"\u2753"}</span>
                    <b>${j(f.name)}</b>
                    <small>${f.status==="lent"?f.lentTo?`\u501F\u7ED9 ${j(f.lentTo)}`:"\u5DF2\u501F\u51FA":"\u627E\u4E0D\u5230"}</small>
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
        ${l.map(f=>`<button type="button" class="spaceChip" data-jump-space="${j(f.id)}">
              <span>${j(f.icon)}</span>
              <b>${j(f.name)}</b>
            </button>`).join("")}
      </div>
    </div>`,td();let c=ye("#homeSearchInput");c.oninput=f=>{$t=f.target.value,la(i);let g=ye("#homeSearchInput");g&&(g.focus(),g.setSelectionRange($t.length,$t.length))},qm(ye("#homeVoiceBtn"),f=>{$t=f,la(i)});let u=ye("#clearHomeQuery");u&&(u.onclick=()=>{$t="",la(i)}),document.querySelectorAll("[data-nl-prompt]").forEach(f=>{f.onclick=()=>{$t=f.dataset.nlPrompt,la(i)}});let h=ye("#goGallerySearch");h&&(h.onclick=()=>{st=0,kn()}),document.querySelectorAll("[data-jump-space]").forEach(f=>{f.onclick=()=>{$h("tree"),Dm(f.dataset.jumpSpace),st="spaces",kn()}});let d=ye("#enterRoom3dHome");d&&(d.onclick=()=>{$h("room3d"),st="spaces",kn()})}function Gt(){let i=ve.categories||Pn;On!=="\u5168\u90E8"&&On!=="\u7279\u522B\u6536\u85CF"&&!i.includes(On)&&(On="\u5168\u90E8");let e=Qh();En!=="\u5168\u90E8\u4F4D\u7F6E"&&!e.includes(En)&&(En="\u5168\u90E8\u4F4D\u7F6E");let t=Db(ve.items.filter(Wm)),n=gs?`<div class="locMenu" role="menu">
        <button type="button" class="${En==="\u5168\u90E8\u4F4D\u7F6E"?"on":""}" data-loc="\u5168\u90E8\u4F4D\u7F6E">\u5168\u90E8\u4F4D\u7F6E</button>
        ${e.map(h=>`<button type="button" class="${En===h?"on":""}" data-loc="${j(h)}">${j(h)}</button>`).join("")}
      </div>`:"",s=`
    <div class="filters">
      ${["\u5168\u90E8",...i,"\u7279\u522B\u6536\u85CF"].map(h=>`<button class="${On===h?"on":""}" data-filter="${j(h)}">${h==="\u7279\u522B\u6536\u85CF"?kt(5):""}${j(h)}</button>`).join("")}
    </div>
    <div class="subbar">
      <div class="locWrap">
        <button type="button" class="soft slim ${En!=="\u5168\u90E8\u4F4D\u7F6E"?"on":""}" id="locFilterBtn" aria-expanded="${gs}">${kt(6)}<span>${j(En)}</span></button>
        ${n}
      </div>
      <select id="statusSelect" aria-label="\u6309\u72B6\u6001\u7B5B\u9009">
        <option value="\u5168\u90E8\u72B6\u6001" ${Cn==="\u5168\u90E8\u72B6\u6001"?"selected":""}>\u5168\u90E8\u72B6\u6001</option>
        ${vs.map(h=>`<option value="${h.key}" ${Cn===h.key?"selected":""}>${h.badge} ${h.label}</option>`).join("")}
        <option value="expiring" ${Cn==="expiring"?"selected":""}>\u{1F7E0} \u5373\u5C06\u8FC7\u671F</option>
        <option value="expired" ${Cn==="expired"?"selected":""}>\u{1F534} \u5DF2\u8FC7\u671F</option>
      </select>
      <select id="scopeSelect" aria-label="\u6309\u6210\u5458\u6216\u5171\u4EAB\u8303\u56F4\u7B5B\u9009">
        <option value="\u5168\u90E8\u8303\u56F4" ${qi==="\u5168\u90E8\u8303\u56F4"?"selected":""}>\u5168\u90E8\u6210\u5458</option>
        <option value="shared" ${qi==="shared"?"selected":""}>\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u4EC5\u5BB6\u5EAD\u5171\u4EAB</option>
        <option value="private" ${qi==="private"?"selected":""}>\u{1F512} \u4EC5\u4E2A\u4EBA\u79C1\u5BC6</option>
        ${(ve.family?.members||["\u6211","\u5BB6\u4EBA"]).map(h=>`<option value="owner:${j(h)}" ${qi===`owner:${h}`?"selected":""}>\u6210\u5458\uFF1A${j(h)}</option>`).join("")}
      </select>
      <select id="sortSelect" aria-label="\u6392\u5E8F\u65B9\u5F0F">
        <option value="recent" ${yi==="recent"?"selected":""}>\u9ED8\u8BA4\u6392\u5E8F</option>
        <option value="due" ${yi==="due"?"selected":""}>\u5230\u671F\u65F6\u95F4\u4F18\u5148</option>
        <option value="name" ${yi==="name"?"selected":""}>\u6309\u540D\u79F0\u6392\u5E8F</option>
        <option value="loc" ${yi==="loc"?"selected":""}>\u6309\u4F4D\u7F6E\u5206\u7EC4</option>
        <option value="cat" ${yi==="cat"?"selected":""}>\u6309\u5206\u7C7B\u6392\u5E8F</option>
      </select>
      <div class="viewSwitch" role="group" aria-label="\u5207\u6362\u6D4F\u89C8\u6A21\u5F0F">
        <button type="button" class="${ms==="grid"?"on":""}" data-view="grid">\u7F51\u683C</button>
        <button type="button" class="${ms==="deck"?"on":""}" data-view="deck">\u5361\u5806</button>
        <button type="button" class="${ms==="timeline"?"on":""}" data-view="timeline">\u65F6\u95F4\u8F74</button>
      </div>
      <button type="button" class="soft slim ${An?"on":""}" id="toggleBatch">${An?"\u5B8C\u6210\u6279\u91CF":"\u6279\u91CF\u7BA1\u7406"}</button>
    </div>
    ${An?`<div class="batchBar">
            <span>\u5DF2\u9009 ${xt.size} \u9879</span>
            <button type="button" class="soft slim" id="batchAll">${xt.size===t.length&&t.length?"\u53D6\u6D88\u5168\u9009":"\u5168\u9009\u5F53\u524D"}</button>
            <button type="button" class="soft slim" id="batchMove" ${xt.size?"":"disabled"}>\u6279\u91CF\u6539\u4F4D\u7F6E</button>
            <button type="button" class="soft slim" id="batchCat" ${xt.size?"":"disabled"}>\u6279\u91CF\u6539\u5206\u7C7B</button>
            <button type="button" class="soft slim danger" id="batchDel" ${xt.size?"":"disabled"}>\u6279\u91CF\u5220\u9664</button>
          </div>`:""}`,r=ve.album||{title:"\u6211\u7684\u6536\u85CF",subtitle:"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361",cover:"aurora"},o=bd(r.cover),a=_a(ve),l=`
    <div class="albumBanner" style="background:${o.grad}">
      <div>
        <div class="albumTitle">${j(r.title)}</div>
        <div class="albumSub">${j(r.subtitle)}</div>
      </div>
      <button type="button" class="albumPill" id="openAlbumSettings">\u{1F3C6} \u6210\u5C31 ${a.unlockedCount}/${a.totalCount} \xB7 \u81EA\u5B9A\u4E49\u5C01\u9762</button>
    </div>`,c="";if(!t.length)c='<p class="hint">\u8FD9\u91CC\u8FD8\u6CA1\u6709\u7269\u54C1\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u5206\u7C7B\u6216\u6DFB\u52A0\u4E00\u4EF6\u3002</p>';else if(ms==="deck")gi>=t.length&&(gi=0),gi<0&&(gi=t.length-1),c=`
      <div class="deckView">
        <div class="deckStage" id="deckStage">
          ${[0,1,2].map(d=>({item:t[(gi+d)%t.length],offset:d})).filter((d,f,g)=>g.findIndex(y=>y.item.id===d.item.id)===f).reverse().map(({item:d,offset:f})=>`<div class="deckSlot offset-${f}">${Qr(d)}</div>`).join("")}
        </div>
        <div class="deckControls">
          <button type="button" class="soft slim" id="deckPrev">\u2190 \u4E0A\u4E00\u5F20</button>
          <span class="deckCounter">${gi+1} / ${t.length}</span>
          <button type="button" class="soft slim" id="deckNext">\u4E0B\u4E00\u5F20 \u2192</button>
        </div>
      </div>`;else if(ms==="timeline"){let h=new Map;for(let f of t){let g=f.buy?f.buy.slice(0,7):"\u672A\u6807\u6CE8\u8D2D\u5165\u65E5\u671F";h.has(g)||h.set(g,[]),h.get(g).push(f)}c=`<div class="timelineList">
      ${[...h.keys()].sort((f,g)=>f==="\u672A\u6807\u6CE8\u8D2D\u5165\u65E5\u671F"?1:g==="\u672A\u6807\u6CE8\u8D2D\u5165\u65E5\u671F"?-1:g.localeCompare(f)).map(f=>`<div class="timelineGroup">
            <div class="timelineDate"><span>\u2726</span><b>${j(f)}</b><small>${h.get(f).length} \u4EF6</small></div>
            <div class="grid">${h.get(f).map(Qr).join("")}</div>
          </div>`).join("")}
    </div>`}else c='<div class="grid">'+t.map(Qr).join("")+"</div>";ye("section").innerHTML=l+s+c;let u=ye("#openAlbumSettings");if(u&&(u.onclick=()=>wl()),document.querySelectorAll(".viewSwitch [data-view]").forEach(h=>{h.onclick=()=>{ms=h.dataset.view,ms!=="grid"&&(An=!1,xt.clear()),Gt()}}),ms==="deck"&&t.length){let h=()=>{gi=(gi+1)%t.length,Gt()},d=()=>{gi=(gi-1+t.length)%t.length,Gt()};ye("#deckNext").onclick=h,ye("#deckPrev").onclick=d;let f=ye("#deckStage"),g=null;f.onpointerdown=y=>{g=y.clientX},f.onpointerup=y=>{if(g===null)return;let m=y.clientX-g;g=null,m<-45?h():m>45&&d()}}ye("#locFilterBtn").onclick=h=>{h.stopPropagation(),gs=!gs,Gt()},document.querySelectorAll(".locMenu [data-loc]").forEach(h=>{h.onclick=d=>{d.stopPropagation(),En=h.dataset.loc,gs=!1,Gt()}}),ye("#statusSelect").onchange=h=>{Cn=h.target.value,Gt()},ye("#scopeSelect").onchange=h=>{qi=h.target.value,Gt()},ye("#sortSelect").onchange=h=>{yi=h.target.value,Gt()},ye("#toggleBatch").onclick=()=>{An=!An,xt.clear(),Gt()},An&&(ye("#batchAll").onclick=()=>{xt.size===t.length&&t.length?xt.clear():t.forEach(h=>xt.add(h.id)),Gt()},ye("#batchMove").onclick=()=>Ub(),ye("#batchCat").onclick=()=>Fb(),ye("#batchDel").onclick=()=>nd(h=>xt.has(h.id),{skipConfirm:!1})),td()}function Ub(){let i=Qh(),e=new Set(xt);ys(`\u6279\u91CF\u4FEE\u6539\u4F4D\u7F6E\uFF08${e.size} \u4EF6\uFF09`,`<form id="batchForm">
      <label>\u65B0\u7684\u5B58\u653E\u4F4D\u7F6E
        <input name="loc" list="batchLocList" required maxlength="100" placeholder="\u4F8B\u5982 \u4E66\u623F\u7B2C\u4E8C\u5C42\u62BD\u5C49">
        <datalist id="batchLocList">${i.map(t=>`<option value="${j(t)}">`).join("")}</datalist>
      </label>
      <button class="primary wide" type="submit">\u786E\u8BA4\u4FEE\u6539</button>
    </form>`),ye("#batchForm").onsubmit=async t=>{t.preventDefault();let n=t.target.loc.value.trim();if(!n)return;let s=new Date().toISOString();An=!1,xt.clear(),await Lt(r=>({...r,items:r.items.map(o=>{if(!e.has(o.id))return o;let a=o.loc!==n?[...o.locHistory||[],{from:o.loc,to:n,at:s}].slice(-30):o.locHistory||[];return{...o,loc:n,locHistory:a}})}),`\u5DF2\u66F4\u65B0 ${e.size} \u4EF6\u7269\u54C1\u7684\u4F4D\u7F6E`)}}function Fb(){let i=new Set(xt);ys(`\u6279\u91CF\u4FEE\u6539\u5206\u7C7B\uFF08${i.size} \u4EF6\uFF09`,`<form id="batchForm">
      <label>\u76EE\u6807\u5206\u7C7B
        <select name="cat">${ve.categories.map(e=>`<option>${j(e)}</option>`).join("")}</select>
      </label>
      <button class="primary wide" type="submit">\u786E\u8BA4\u4FEE\u6539</button>
    </form>`),ye("#batchForm").onsubmit=async e=>{e.preventDefault();let t=e.target.cat.value;An=!1,xt.clear(),await Lt(n=>({...n,items:n.items.map(s=>i.has(s.id)?{...s,cat:t}:s)}),`\u5DF2\u5C06 ${i.size} \u4EF6\u7269\u54C1\u79FB\u81F3\u300C${t}\u300D`)}}function Zh(){let i=aa.trim().toLowerCase(),e=[...ve.notes].filter(r=>{if(bl&&r.done)return!1;if(!i)return!0;let o=Ks(r.link);return[r.text,r.when||"",o?.name||"",o?.loc||""].join(" ").toLowerCase().includes(i)}).sort((r,o)=>Number(r.done)-Number(o.done)||(r.when||"z").localeCompare(o.when||"z")),t=`
    <div class="subbar notesBar">
      <div class="search slimSearch">${kt(4)}<input id="noteSearch" type="search" placeholder="\u641C\u7D22\u5907\u5FD8\u6216\u5173\u8054\u7269\u54C1" value="${j(aa)}"></div>
      <button type="button" class="soft slim ${bl?"on":""}" id="toggleTodoOnly">\u4EC5\u770B\u5F85\u529E</button>
      <button type="button" class="soft slim" id="exportNotesIcs">\u5BFC\u51FA .ics</button>
    </div>`,n=e.map(r=>{let o=so(r.repeat),a=r.visibility==="family"?'<em class="visBadge">\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5171\u4EAB</em>':r.visibility==="member"?`<em class="visBadge">\u{1F464} ${j(r.visibleTo||"\u6210\u5458")}</em>`:"";return`<div class="entry">
        <button data-note="${r.id}">
          <span class="${r.done?"done":""}">${j(r.text)}${o.key!=="none"?`<em class="repeatBadge">\u{1F501} ${o.label}</em>`:""}${a}<small>${r.when?j(r.when.replace("T"," ")):""}</small></span>
        </button>
        ${Ks(r.link)?`<button data-show="${r.link}">${j(Ks(r.link).name)}</button>`:""}
        <button class="soft" data-toggle="${r.id}">${r.done?"\u64A4\u9500":"\u5B8C\u6210"}</button>
      </div>`}).join("");ye("section").innerHTML=t+(n||'<p class="hint">\u8FD8\u6CA1\u6709\u5339\u914D\u7684\u5907\u5FD8\uFF0C\u70B9\u51FB\u300C\u65B0\u5EFA\u5907\u5FD8\u300D\u8BB0\u5F55\u4E00\u4EF6\u4E8B</p>');let s=ye("#noteSearch");s.oninput=r=>{aa=r.target.value,Zh();let o=ye("#noteSearch");o&&(o.focus(),o.setSelectionRange(aa.length,aa.length))},ye("#toggleTodoOnly").onclick=()=>{bl=!bl,Zh()},ye("#exportNotesIcs").onclick=()=>{let r=wa(ve);Ms(new Blob([r],{type:"text/calendar;charset=utf-8"}),`mythings-reminders-${ht()}.ics`),an("\u65E5\u5386\u6587\u4EF6\u5DF2\u5BFC\u51FA")}}function Bb(i){let e=i.filter(y=>y.diff<0),t=i.filter(y=>y.diff>=0&&y.diff<=7),n=i.filter(y=>y.diff>7),s=ve.items.filter(y=>y.status==="lent"&&y.returnBy).map(y=>({item:y,diff:Ft(y.returnBy)})).sort((y,m)=>y.diff-m.diff),r=(y,m,p)=>p.length?`<div class="reminderGroup ${m}">
          <h3>${y}\uFF08${p.length}\uFF09</h3>
          ${p.map(({item:v,exp:w})=>`<div class="entry">
                <button data-show="${v.id}">
                  <img src="${Jr(v)}">
                  <span>${j(v.name)}<small>${j(v.loc)} \xB7 ${w.source==="pao"?`\u5F00\u5C01\u5230\u671F ${w.date} (${v.paoMonths}M)`:`\u5305\u88C5\u5230\u671F ${w.date}`}</small></span>
                </button>
                <span class="danger">${Wt(w.date)}</span>
                <button type="button" class="soft slim" data-mark-used="${v.id}" title="\u6807\u8BB0\u4E3A\u5DF2\u7528\u5B8C\u5E76\u79FB\u51FA\u8FC7\u671F\u63D0\u9192">\u5DF2\u7528\u5B8C</button>
              </div>`).join("")}
        </div>`:"",o=s.length?`<div class="reminderGroup lent">
        <h3>\u{1F7E1} \u501F\u51FA\u5F52\u8FD8\u8DDF\u8E2A\uFF08${s.length}\uFF09</h3>
        ${s.map(({item:y})=>`<div class="entry">
              <button data-show="${y.id}">
                <img src="${Jr(y)}">
                <span>${j(y.name)}<small>\u501F\u7ED9 ${j(y.lentTo||"\u672A\u586B\u5199")} \xB7 \u9884\u8BA1 ${y.returnBy} \u5F52\u8FD8</small></span>
              </button>
              <span class="danger">${Wt(y.returnBy)}</span>
              <button type="button" class="soft slim" data-mark-returned="${y.id}">\u5DF2\u5F52\u8FD8</button>
            </div>`).join("")}
      </div>`:"",a=ao(ve),l=a.filter(y=>y.scheduleState==="scheduled"),c=a.filter(y=>y.scheduleState==="deferred"),h=`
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
        ${a.length?a.slice(0,12).map(y=>{let m=y.scheduleState==="scheduled"?"\u2713 \u5DF2\u6392\u7A0B":y.scheduleState==="deferred"?"\u23F3 \u987A\u5EF6":"\u5DF2\u8FC7\u70B9";return`<div class="field" style="padding:7px 0"><span>${j(y.title)} \xB7 ${j(y.body.split(`
`)[0].slice(0,32))} <small>[${m}]</small></span><b>${j(y.at.replace("T"," "))}</b></div>`}).join(""):'<p class="hint">\u5F53\u524D\u6CA1\u6709\u5F85\u89E6\u53D1\u7684\u63D0\u9192\u8BA1\u5212</p>'}
      </div>
    </details>`+r("\u{1F534} \u5DF2\u8FC7\u671F","expired",e)+r("\u{1F7E0} 7 \u5929\u5185\u7D27\u6025\u5904\u7406","urgent",t)+r("\u{1F7E1} \u5373\u5C06\u5230\u671F","upcoming",n)+o;ye("section").innerHTML=h||'<p class="hint">\u6682\u65E0\u4E34\u671F\u3001\u8FC7\u671F\u6216\u5F85\u5F52\u8FD8\u7269\u54C1</p>';let d=ye("#resyncNotifyBtn");d&&(d.onclick=async()=>{let y=await rr(ve);an(`\u63D0\u9192\u961F\u5217\u5DF2\u5237\u65B0\uFF08\u5DF2\u6392\u7A0B ${y?.scheduled??l.length} \u6761\uFF09`)});let f=ye("#centerTestNotify");f&&(f.onclick=()=>{Aa()?an("\u5DF2\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5"):an("\u8BF7\u5728\u300C\u6570\u636E\u4E0E\u8BBE\u7F6E\u300D\u4E2D\u5148\u5F00\u542F\u901A\u77E5\u6743\u9650\uFF08\u9700 127.0.0.1 \u6216\u539F\u751F App\uFF09")});let g=ye("#openNotifySettings");g&&(g.onclick=()=>wl())}function kn(){st!=="spaces"&&Wh(),Xm();let{items:i,notes:e}=ve,t=ve.dueThreshold||30,n=i.map(c=>{let u=c.status||"normal";if(u==="used"||u==="archived")return null;let h=bt(c,t);if(!h.date)return null;let d=Ft(h.date);return d>h.threshold?null:{item:c,exp:h,diff:d}}).filter(Boolean).sort((c,u)=>c.diff-u.diff);ye("nav").innerHTML=Pb.map(c=>{let u=String(st)===c.id,h=c.id==="1"&&n.length?`<small>${n.length}</small>`:"";return`<button class="${u?"on":""}" data-page="${c.id}">${kt(c.iconIndex)}<span>${c.label}</span>${h}</button>`}).join("");let s=st===2?"\u65B0\u5EFA\u5907\u5FD8":st==="spaces"?"\u65B0\u5EFA\u7A7A\u95F4":"\u6DFB\u52A0\u7269\u54C1";ye("#add").innerHTML=kt(3)+s;let r=st==="home"?"":st===0?`<h1>\u6211\u7684\u6536\u85CF<small>${i.length} \u4EF6\u7269\u54C1</small></h1>`:st==="spaces"?`<h1>\u7A7A\u95F4\u7BA1\u7406<small>${(ve.spaces||[]).length} \u4E2A\u7A7A\u95F4</small></h1>`:st===1?`<h1>\u5230\u671F\u63D0\u9192<small>${t} \u5929\u5185\u53CA\u5DF2\u8FC7\u671F</small></h1>`:`<h1>\u5907\u5FD8\u5F55<small>${e.filter(c=>!c.done).length} \u9879\u5F85\u529E</small></h1>`;Vm.innerHTML=`
    ${Nb()}
    ${r?`<div class="title">
            ${r}
            ${st===0?`<div class="search">${kt(4)}<input type="search" placeholder="\u641C\u7D22\u7269\u54C1\u3001\u4F4D\u7F6E\u3001\u5206\u7C7B\u6216\u5907\u6CE8" value="${j($t)}"><button type="button" class="voiceBtn" id="galleryVoiceBtn" aria-label="\u8BED\u97F3\u641C\u7D22" title="\u8BED\u97F3\u641C\u7D22">\u{1F399}\uFE0F</button></div>`:""}
          </div>`:""}
    ${st===1||st===2?'<p class="hint">\u63D0\u9192\u4EC5\u5728\u5E94\u7528\u5185\u663E\u793A\uFF0C\u53EF\u5728\u300C\u6570\u636E\u4E0E\u8BBE\u7F6E\u300D\u4E2D\u5BFC\u51FA .ics \u65E5\u5386</p>':""}
    <section></section>
    <footer>
      <span>\u672C\u5730\u79BB\u7EBF\u5B58\u50A8</span>
      <button type="button" id="openSettings">${kt(8)}\u6570\u636E\u4E0E\u8BBE\u7F6E</button>
      ${i.some(c=>c.demo)?'<button type="button" id="clear">\u6E05\u9664\u793A\u4F8B\u7269\u54C1</button>':""}
    </footer>`;let o=ye("#dismissBanner");o&&(o.onclick=()=>{$m=!0,kn()});let a=ye("#quickExportMigrate");a&&(a.onclick=async()=>{let c=await tr(ve,{includeMeshes:!1});Ms(new Blob([JSON.stringify(c)],{type:"application/json"}),Ta()),an("\u8FC1\u79FB\u5907\u4EFD\u5305\u5DF2\u5BFC\u51FA\uFF0C\u53EF\u5728 127.0.0.1 \u9875\u9762\u5BFC\u5165")});let l=ye("#openSettingsFromBanner");l&&(l.onclick=()=>wl()),st==="home"?la(n):st===0?(ye(".search input").oninput=c=>{$t=c.target.value,Gt()},qm(ye("#galleryVoiceBtn"),c=>{$t=c;let u=ye(".search input");u&&(u.value=c),Gt()}),Gt()):st==="spaces"?$i(ye("section"),{modal:St,getState:()=>ve,openModal:ys,cardHtml:Qr,bindAllCards:td,toast:an,onMutate:Lt,onOpenItem:c=>id(Ks(c)),onAddItemInSpace:(c,u)=>Ml({spaceId:c,loc:u})}):st===1?Bb(n):Zh()}async function nd(i,{skipConfirm:e=!1}={}){let t=ve.items.filter(i);if(!t.length||!e&&!confirm(`\u786E\u8BA4\u5220\u9664\u8FD9 ${t.length} \u4EF6\u7269\u54C1\uFF1F\u5173\u8054\u5907\u5FD8\u4F1A\u4FDD\u7559\uFF0C\u5220\u9664\u540E\u53EF\u7ACB\u5373\u64A4\u9500\u3002`))return;let n=new Map;for(let o of t)n.set(o.id,await Bd(o.id));let s=new Set(t.map(o=>o.id)),r=new Map;for(let o of ve.notes)s.has(o.link)&&r.set(o.id,o.link);An=!1,xt.clear(),await Lt(o=>({...o,items:o.items.filter(a=>!s.has(a.id)),notes:o.notes.map(a=>s.has(a.link)?{...a,link:0}:a)}),`\u5DF2\u5220\u9664 ${t.length} \u4EF6\u7269\u54C1`,{undoAction:async()=>{ve=await Od(t,r,n),kn(),an("\u5DF2\u6062\u590D\u5220\u9664\u7684\u7269\u54C1")}})}function id(i){i&&zm(i,{modal:St,state:ve,motion:Jh,openModal:ys,toast:an,onEdit:e=>Ml(e),onBind:e=>jh({link:e.id}),onRemove:e=>nd(t=>t.id===e.id,{skipConfirm:!0}),onMarkOpened:async e=>{let t=ht(),n=e.paoMonths>0?e.paoMonths:e.cat==="\u7F8E\u5986"?12:6,r=(await Lt(o=>({...o,items:o.items.map(a=>a.id===e.id?{...a,opened:!0,openedAt:t,paoMonths:n}:a)}),`\u5DF2\u6807\u8BB0\u4ECA\u65E5\u5F00\u5C01\uFF08\u5F00\u5C01\u671F ${n} \u4E2A\u6708\uFF09`))?.items?.find(o=>o.id===e.id);r&&id(r)}})}async function Ml(i={}){let e=i.k??0,t=i.id&&i.hasPhoto?await Ji("photo",i.id):"",n=i.id&&i.hasCut?await Ji("cut",i.id):"",s=i.id&&i.hasExtra?await Ji("extra",i.id):"",r=null,o=null,a=null,l=null,c=!1,u=!1,h=!1,d=!!(n&&i.useCut),f=null,g=0,y=!1,m=ve.categories||Pn,p=i.cat&&m.includes(i.cat)?i.cat:m[0],v=Qh(),w=ve.spaces||[],x=i.status||"normal",S=Ib.matches;ys(i.id?"\u7F16\u8F91\u7269\u54C1":"\u6DFB\u52A0\u7269\u54C1",`<form>
      <div class="icons">
        ${Cl.map((q,se)=>`<button type="button" title="${q}"><img src="${se}.png" alt="${q}"></button>`).join("")}
      </div>
      <input type="file" accept="image/*" hidden>
      <div class="row capture">
        ${S?'<button type="button" class="primary" id="snap">\u62CD\u7167\u8BC6\u522B</button>':""}
        <button type="button" class="${S?"soft":"primary"}" id="pick">\u9009\u62E9\u7167\u7247</button>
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
          ${Js.map((q,se)=>`<label class="${q}"><input type="radio" name="finish" value="${q}" ${(i.finish||"prism")===q?"checked":""}><span>${Qs[se]}</span></label>`).join("")}
        </div>
      </fieldset>
      <label>\u7269\u54C1\u540D\u79F0<input name="item" required maxlength="60" placeholder="\u4F8B\u5982 \u65C5\u884C\u76F8\u673A" value="${j(i.name)}"></label>
      <label>\u5173\u8054\u7A7A\u95F4\uFF08\u9009\u586B\uFF09
        <select name="spaceId">
          <option value="">\u4E0D\u7ED1\u5B9A\u7A7A\u95F4\u6811</option>
          ${w.map(q=>`<option value="${j(q.id)}" ${i.spaceId===q.id?"selected":""}>${j(q.icon)} ${j(xn(w,q.id))}</option>`).join("")}
        </select>
      </label>
      <label>\u5B58\u653E\u4F4D\u7F6E
        <input name="loc" list="locSuggestions" required maxlength="100" placeholder="\u4F8B\u5982 \u4E66\u623F\u7B2C\u4E8C\u5C42\u62BD\u5C49" value="${j(i.loc)}">
        <datalist id="locSuggestions">${v.map(q=>`<option value="${j(q)}">`).join("")}</datalist>
      </label>
      <div class="row">
        <label>\u5206\u7C7B
          <select name="cat">${m.map(q=>`<option ${p===q?"selected":""}>${j(q)}</option>`).join("")}</select>
        </label>
        <label>\u7269\u54C1\u72B6\u6001
          <select name="status">
            ${vs.map(q=>`<option value="${q.key}" ${x===q.key?"selected":""}>${q.badge} ${q.label}</option>`).join("")}
          </select>
        </label>
      </div>
      <div id="lentFields" class="row" ${x==="lent"?"":"hidden"}>
        <label>\u501F\u7ED9\u8C01<input name="lentTo" maxlength="40" placeholder="\u4F8B\u5982 \u5C0F\u660E" value="${j(i.lentTo||"")}"></label>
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
              ${xd.map(q=>`<option value="${q.value}" ${Number(i.paoMonths||0)===q.value?"selected":""}>${q.label}</option>`).join("")}
            </select>
          </label>
        </div>
        <label>\u5355\u54C1\u63D0\u524D\u63D0\u9192\u5929\u6570\uFF08\u7559\u7A7A\u5219\u8DDF\u968F\u5168\u5C40 ${ve.dueThreshold||30} \u5929\uFF09
          <input type="number" name="remindDays" min="1" max="365" placeholder="\u4F8B\u5982 \u98DF\u54C1\u586B 7\u3001\u836F\u54C1\u586B 60" value="${i.remindDays||""}">
        </label>
        <p id="paoPreview" class="scanHelp" style="margin-top:6px"></p>
      </details>
      <details id="moreFields" ${i.qty>1||i.price||i.memo||i.hasExtra||i.shared===!1?"open":""}>
        <summary>\u66F4\u591A\u4FE1\u606F\uFF08\u6570\u91CF\u3001\u4EF7\u683C\u3001\u5F52\u5C5E\u6210\u5458\u3001\u5907\u6CE8\u3001\u9644\u56FE\uFF09</summary>
        <div class="row">
          <label>\u6570\u91CF<input type="number" name="qty" min="1" max="9999" value="${i.qty||1}"></label>
          <label>\u4EF7\u683C\uFF08\u5143\uFF09<input type="number" name="price" min="0" step="0.01" placeholder="\u9009\u586B" value="${j(i.price??"")}"></label>
        </div>
        <div class="row">
          <label>\u5F52\u5C5E\u6210\u5458
            <select name="owner">
              ${(ve.family?.members||["\u6211","\u5BB6\u4EBA"]).map(q=>`<option value="${j(q)}" ${(i.owner||ve.family?.activeMember||"\u6211")===q?"selected":""}>${j(q)}</option>`).join("")}
            </select>
          </label>
          <label>\u5171\u4EAB\u8303\u56F4
            <select name="shared">
              <option value="1" ${i.shared!==!1?"selected":""}>\u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u5BB6\u5EAD\u5171\u4EAB</option>
              <option value="0" ${i.shared===!1?"selected":""}>\u{1F512} \u4EC5\u4E2A\u4EBA\u79C1\u5BC6</option>
            </select>
          </label>
        </div>
        <label>\u5907\u6CE8<textarea name="memo" rows="2" maxlength="300" placeholder="\u578B\u53F7\u3001\u5E8F\u5217\u53F7\u3001\u4F7F\u7528\u8BF4\u660E\u7B49">${j(i.memo||"")}</textarea></label>
        <div class="row extraRow">
          <button type="button" class="soft slim" id="pickExtra">${s?"\u66F4\u6362\u9644\u56FE/\u51ED\u8BC1":"\u6DFB\u52A0\u9644\u56FE/\u51ED\u8BC1"}</button>
          <button type="button" class="soft slim danger" id="clearExtra" ${s?"":"hidden"}>\u79FB\u9664\u9644\u56FE</button>
          <img id="extraThumb" class="extraThumb" alt="" ${s?`src="${s}"`:"hidden"}>
        </div>
      </details>
      <p id="formError" class="formError" hidden></p>
      <button class="primary wide" type="submit">\u4FDD\u5B58\u5361\u7247</button>
    </form>`);let M=ye("form"),C=ye("[type=file]"),P=[...document.querySelectorAll(".icons button")],_=new Set(i.id?["item","loc","cat","buy","end"]:i.loc?["loc"]:[]),T=new Set,N=ye("#pick"),O=ye("#photoTools"),A=ye("#status"),L=ye("#choices"),D=ye("#preview"),F=M.querySelector("[type=submit]"),$=ye("#dates"),V=ye("#formError"),G=ye("#lentFields"),ie=[],he=q=>{let se=URL.createObjectURL(q);return ie.push(se),se};function Ae(q){V.textContent=q,V.hidden=!q}function Ce(){$.querySelector("summary").textContent=M.buy.value||M.end.value||M.opened.checked?"\u8D2D\u4E70\u3001\u5230\u671F\u4E0E\u5F00\u5C01\u671F\u9650\uFF08\u9009\u586B\uFF09":"\u6DFB\u52A0\u8D2D\u4E70\u3001\u5230\u671F\u6216\u5F00\u5C01\u671F\u9650\uFF08\u9009\u586B\uFF09";let q=ye("#paoPreview");if(q){let se=bt({end:M.end.value,opened:M.opened.checked,openedAt:M.openedAt.value,paoMonths:Number(M.paoMonths.value)||0,remindDays:Number(M.remindDays.value)||0},ve.dueThreshold||30);se.date?q.textContent=`\u751F\u6548\u5230\u671F\u65E5\uFF1A${se.date}\uFF08${se.source==="pao"?"\u6309\u5F00\u5C01\u671F\u9650\u8F83\u65E9":"\u6309\u5305\u88C5\u5230\u671F"}\uFF09\xB7 \u63D0\u9192\u65E5\uFF1A${se.remindDate}`:q.textContent=""}}M.opened.onchange=()=>{let q=ye("#paoFields");q.hidden=!M.opened.checked&&!Number(M.paoMonths.value),M.opened.checked&&!M.openedAt.value&&(M.openedAt.value=ht()),M.opened.checked&&!Number(M.paoMonths.value)&&(M.paoMonths.value="12"),Ce()},M.openedAt.oninput=M.paoMonths.onchange=M.remindDays.oninput=Ce,M.spaceId.onchange=()=>{if(M.spaceId.value){let q=xn(w,M.spaceId.value);q&&(M.loc.value=q,_.add("loc"),T.delete("loc"),M.loc.classList.remove("autofilled"))}},M.status.onchange=()=>{G.hidden=M.status.value!=="lent"};for(let q of["item","loc","cat","buy","end"]){let se=M.elements.namedItem(q);se.oninput=se.onchange=()=>{_.add(q),T.delete(q),se.classList.remove("autofilled"),Ae(""),Ce()}}function Oe(q,se){if(!se||_.has(q))return;let I=M.elements.namedItem(q);q==="cat"&&!m.includes(se)||(I.value=se,T.add(q),I.classList.add("autofilled"),(q==="buy"||q==="end")&&($.open=!0,Ce()))}function Pe(){for(let q of T){let se=M.elements.namedItem(q);se.value=q==="cat"?m.includes("\u5176\u4ED6")?"\u5176\u4ED6":m[0]:"",se.classList.remove("autofilled")}T.clear(),Ce()}$.open=!!(i.buy||i.end||i.opened||i.paoMonths||i.remindDays),Ce();function X(){if(P.forEach((q,se)=>q.classList.toggle("selected",se===e&&!t)),O.hidden=!t,N.innerHTML=t?`<img width="32" height="32" style="object-fit:cover;border-radius:6px" src="${t}"> \u66F4\u6362\u7167\u7247`:"\u9009\u62E9\u7167\u7247",!!t){D.className=M.querySelector("[name=finish]:checked").value,D.querySelector("img").src=d&&n?n:t;for(let[q,se]of[...O.querySelectorAll("[data-version]")].entries())se.disabled=!!q&&!n,se.setAttribute("aria-pressed",String(!!q===d))}}M.querySelectorAll("[name=finish]").forEach(q=>q.onchange=X),O.querySelectorAll("[data-version]").forEach((q,se)=>{q.onclick=()=>{d=!!se,X()}});function Q(){g++,y=!1,f?.abort(),F.disabled=!1,L.replaceChildren(),A.textContent=""}St.onclose=()=>{Q();for(let q of ie)URL.revokeObjectURL(q);ie.length=0};function fe(q){M.item.value=q.name,M.item.oninput(),_.has("cat")||Oe("cat",q.category)}async function ee(q){let se=g;y=!0,f=new AbortController;let I=f.signal,We=ve.aiConfig?.mode==="cloud"&&!!ve.aiConfig?.apiKey;A.textContent=We?"\u6B63\u5728\u672C\u5730\u62A0\u56FE\u5E76\u8C03\u7528\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\u2026\uFF08\u53EF\u5148\u76F4\u63A5\u4FDD\u5B58\uFF09":"\u6B63\u5728\u672C\u673A\u8BC6\u522B\u7269\u54C1\u3001\u4F4D\u7F6E\u548C\u6807\u7B7E\u2026\uFF08\u53EF\u5148\u76F4\u63A5\u4FDD\u5B58\uFF09";let Ue=dd(q,I),Ne=gd(q,K=>{se===g&&(K?(o=tn(K),n=o?he(o):"",u=!0,d=!!n):(o=null,n="",u=!0,d=!1),X())},I),Se=We?Md(q,ve.aiConfig,m,I):Promise.resolve(null),[tt,W,ue]=await Promise.allSettled([Ne,Ue,Se]);if(se!==g||I.aborted)return;y=!1;let Ve=tt.status==="fulfilled"?tt.value?.items||[]:[],Je=Ve[0],R=W.status==="fulfilled"?W.value||{}:{},b=ue.status==="fulfilled"&&ue.value?ue.value:{};Pe(),Oe("item",b.item||R.item||Je?.name),Oe("cat",b.cat||R.cat||Je?.category),Oe("loc",b.loc||R.loc||(tt.status==="fulfilled"?tt.value?.location:"")),Oe("buy",b.buy||R.buy),Oe("end",b.end||R.end),b.paoMonths&&!M.paoMonths.value&&(M.paoMonths.value=String(b.paoMonths),$.open=!0,ye("#paoFields").hidden=!1,Ce()),b.memo&&!M.memo.value&&(M.memo.value=b.memo);let k=[];We&&ue.status==="fulfilled"&&Object.keys(b).length?k.push("\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\u5B8C\u6210"):We&&ue.status==="rejected"&&k.push("\u4E91\u7AEF\u6682\u4E0D\u53EF\u7528\uFF0C\u5DF2\u56DE\u9000\u672C\u5730\u8BC6\u522B"),T.size&&k.push(`\u5DF2\u81EA\u52A8\u586B\u5199 ${T.size} \u9879\uFF0C\u8BF7\u6838\u5BF9`),M.item.value||k.push("\u8BF7\u624B\u52A8\u586B\u5199\u540D\u79F0"),M.loc.value||k.push("\u8BF7\u624B\u52A8\u586B\u5199\u5B58\u653E\u4F4D\u7F6E"),k.length||k.push("\u5DF2\u4FDD\u7559\u624B\u52A8\u586B\u5199\u7684\u5185\u5BB9"),(tt.status==="rejected"||W.status==="rejected")&&k.push("\u90E8\u5206\u8BC6\u522B\u4E0D\u53EF\u7528"),A.textContent=k.join(" \xB7 "),L.replaceChildren();for(let K of Ve){if(M.item.value===K.name)continue;let te=document.createElement("button");te.type="button",te.textContent=K.name,te.onclick=()=>fe(K),L.append(te)}}P.forEach((q,se)=>{q.onclick=()=>{if(Q(),t="",n="",r=null,o=null,a=null,c=!0,u=!0,d=!1,e=se,C.value="",Pe(),!_.has("cat")){let I=Pn[Rl[se]];m.includes(I)&&(M.cat.value=I)}X()}}),X(),N.onclick=()=>{C.removeAttribute("capture"),C.click()};let pe=ye("#snap");pe&&(pe.onclick=()=>{C.setAttribute("capture","environment"),C.click()}),ye("#retry").onclick=async()=>{if(!t)return;Q();let q=g,se=new Image;se.src=t,await se.decode(),g===q&&ee(se)},ye("#pickExtra").onclick=()=>{let q=document.createElement("input");q.type="file",q.accept="image/*",q.onchange=async()=>{if(q.files?.length)try{let se=await createImageBitmap(q.files[0]),I=document.createElement("canvas"),We=Math.min(1,1400/Math.max(se.width,se.height));I.width=Math.max(1,Math.round(se.width*We)),I.height=Math.max(1,Math.round(se.height*We)),I.getContext("2d").drawImage(se,0,0,I.width,I.height),se.close(),l=await bs(I,"image/webp",.88),s=he(l),h=!0;let Ue=ye("#extraThumb");Ue.src=s,Ue.hidden=!1,ye("#clearExtra").hidden=!1,ye("#pickExtra").textContent="\u66F4\u6362\u9644\u56FE/\u51ED\u8BC1"}catch{Ae("\u65E0\u6CD5\u8BFB\u53D6\u9644\u56FE\uFF0C\u8BF7\u6362\u7528 JPG \u6216 PNG\u3002")}},q.click()},ye("#clearExtra").onclick=()=>{l=null,s="",h=!0,ye("#extraThumb").hidden=!0,ye("#clearExtra").hidden=!0,ye("#pickExtra").textContent="\u6DFB\u52A0\u9644\u56FE/\u51ED\u8BC1"},C.onchange=async()=>{if(!C.files.length)return;Q();let q=g;F.disabled=!0,Ae("");try{let se=await createImageBitmap(C.files[0]);if(q!==g){se.close();return}let I=document.createElement("canvas"),We=Math.min(1,1400/Math.max(se.width,se.height));if(I.width=Math.max(1,Math.round(se.width*We)),I.height=Math.max(1,Math.round(se.height*We)),I.getContext("2d").drawImage(se,0,0,I.width,I.height),se.close(),r=await bs(I,"image/webp",.9),a=await ni(I,420,.85),q!==g)return;t=he(r),n="",o=null,c=!0,u=!0,d=!1,Pe(),!_.has("cat")&&m.includes("\u5176\u4ED6")&&(M.cat.value="\u5176\u4ED6"),X(),ee(I)}catch{Ae("\u65E0\u6CD5\u8BFB\u53D6\u7167\u7247\uFF0C\u8BF7\u6362\u7528 JPG\u3001PNG \u6216 WebP \u683C\u5F0F\u3002")}finally{q===g&&(F.disabled=!1),C.value=""}},M.onsubmit=async q=>{q.preventDefault(),Ae("");let se=Object.fromEntries(new FormData(M)),I=String(se.item||"").trim(),We=String(se.loc||"").trim();if(!I||!We){Ae("\u8BF7\u8F93\u5165\u7269\u54C1\u540D\u79F0\u548C\u5B58\u653E\u4F4D\u7F6E");return}if(se.buy&&se.end&&se.buy>se.end){$.open=!0,Ae("\u5230\u671F\u65E5\u671F\u4E0D\u80FD\u65E9\u4E8E\u8D2D\u4E70\u65E5\u671F");return}if(!i.id){let K=await Dl(ve.rev);K&&(ve=K)}let Ue=i.id||ve.next,Ne=!!t,Se=!!n,tt=!!s,W=c||u?(i.photoRev||0)+1:i.photoRev||0,ue=se.status||"normal",Ve=Array.isArray(i.locHistory)?i.locHistory:[],Je=i.id&&i.loc&&i.loc!==We?[...Ve,{from:i.loc,to:We,at:new Date().toISOString()}].slice(-30):Ve,R={id:Ue,uid:i.uid||`item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,updatedAt:new Date().toISOString(),owner:String(se.owner||ve.family?.activeMember||"\u6211"),shared:se.shared!=="0",k:e,name:I,loc:We,spaceId:String(se.spaceId||""),status:ue,lentTo:ue==="lent"?String(se.lentTo||"").trim():"",returnBy:ue==="lent"?String(se.returnBy||""):"",locHistory:Je,finish:se.finish||"prism",cat:se.cat,buy:se.buy||"",end:se.end||"",opened:M.opened.checked,openedAt:M.opened.checked?se.openedAt||ht():se.openedAt||"",paoMonths:Math.max(0,Math.round(Number(se.paoMonths)||0)),remindDays:Math.max(0,Math.round(Number(se.remindDays)||0)),qty:Math.max(1,Math.round(Number(se.qty)||1)),price:se.price!==""?String(se.price).trim():"",memo:String(se.memo||"").trim(),fav:!!i.fav,hasPhoto:Ne,hasCut:Se,hasExtra:tt,useCut:Se&&d,photoRev:W,demo:!1},b={id:Ue};c&&(b.photo=Ne?r:null,b.thumb=Ne?a:null),u&&(b.cut=Se?o:null),h&&(b.extra=tt?l:null),i.id?(st===0&&!Wm(R)||st==="home"&&$t.trim()&&!ed(R,$t.trim().toLowerCase()))&&(On="\u5168\u90E8",Cn="\u5168\u90E8\u72B6\u6001",En="\u5168\u90E8\u4F4D\u7F6E",$t=""):(st!=="spaces"&&(st=0),On="\u5168\u90E8",Cn="\u5168\u90E8\u72B6\u6001",En="\u5168\u90E8\u4F4D\u7F6E",$t="");let k=y;Q(),await Lt(K=>({...K,next:Math.max(K.next,Ue+1),items:i.id?K.items.map(te=>te.id===i.id?R:te):[R,...K.items]}),i.id?k?"\u5361\u7247\u5DF2\u4FDD\u5B58\uFF08\u8BC6\u522B\u672A\u5B8C\u6210\uFF0C\u53EF\u7A0D\u540E\u91CD\u65B0\u8BC6\u522B\uFF09":"\u5361\u7247\u5DF2\u4FDD\u5B58":"\u2726  \u65B0\u5361\u5DF2\u5165\u518C",{added:!i.id,mediaChanges:b})}}function jh(i={}){let e=i.repeat||"none",t=i.visibility||"private",n=ve.family?.members||["\u6211","\u5BB6\u4EBA"];ys(i.id?"\u7F16\u8F91\u5907\u5FD8":"\u65B0\u5EFA\u5907\u5FD8",`<form>
      <label>\u8BB0\u5F97\u505A\u4EC0\u4E48<input name="task" required maxlength="160" value="${j(i.text)}"></label>
      <div class="row">
        <label>\u8BA1\u5212\u65F6\u95F4<input type="datetime-local" name="when" value="${i.when||""}"></label>
        <label>\u91CD\u590D\u5468\u671F
          <select name="repeat">
            ${js.map(r=>`<option value="${r.key}" ${e===r.key?"selected":""}>${r.label}</option>`).join("")}
          </select>
        </label>
      </div>
      <div class="row">
        <label>\u9690\u79C1\u6743\u9650\uFF08\u5BB6\u5EAD\u5171\u4EAB\u9694\u79BB\uFF09
          <select name="visibility">
            ${sf.map(r=>`<option value="${r.key}" ${t===r.key?"selected":""}>${r.label}</option>`).join("")}
          </select>
        </label>
        <label id="visibleToWrap" ${t==="member"?"":"hidden"}>\u6307\u5B9A\u53EF\u89C1\u6210\u5458
          <select name="visibleTo">
            ${n.map(r=>`<option value="${j(r)}" ${(i.visibleTo||n[0])===r?"selected":""}>${j(r)}</option>`).join("")}
          </select>
        </label>
      </div>
      <label>\u5173\u8054\u7269\u54C1
        <select name="link">
          <option value="0">\u4E0D\u5173\u8054</option>
          ${ve.items.map(r=>`<option value="${r.id}" ${r.id===i.link?"selected":""}>${j(r.name)} \xB7 ${j(r.loc)}</option>`).join("")}
        </select>
      </label>
      <button class="primary wide" type="submit">\u4FDD\u5B58\u5907\u5FD8</button>
    </form>
    ${i.id?'<button class="wide danger" id="del">\u5220\u9664\u5907\u5FD8</button>':""}`);let s=ye("form");s.visibility.onchange=()=>{ye("#visibleToWrap").hidden=s.visibility.value!=="member"},i.id&&(ye("#del").onclick=()=>{let r={...i};Lt(o=>({...o,notes:o.notes.filter(a=>a.id!==i.id)}),"\u5DF2\u5220\u9664\u5907\u5FD8",{undoAction:()=>Lt(o=>({...o,notes:o.notes.some(a=>a.id===r.id)?o.notes:[r,...o.notes]}),"\u5DF2\u6062\u590D\u5907\u5FD8")})}),ye("form").onsubmit=r=>{r.preventDefault();let o=r.target,a=o.task.value.trim();if(!a)return;let l=o.visibility?.value||"private",c={id:i.id||Date.now()+Math.floor(Math.random()*1e3),uid:i.uid||`note-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`,updatedAt:new Date().toISOString(),text:a,when:o.when.value,repeat:o.repeat.value||"none",visibility:l,visibleTo:l==="member"&&o.visibleTo?.value||"",link:Number(o.link.value),done:!!i.done};st=2,Lt(u=>({...u,notes:[c,...u.notes.filter(h=>h.id!==c.id)]}),"\u5907\u5FD8\u5DF2\u4FDD\u5B58")}}function wl(){co({modal:St,getState:()=>ve,openModal:ys,toast:an,onStateReplaced:(i,e)=>{ve=i,st="home",On="\u5168\u90E8",Cn="\u5168\u90E8\u72B6\u6001",En="\u5168\u90E8\u4F4D\u7F6E",$t="",St.open&&St.close(),kn(),an(e)},onMutate:Lt})}async function sd(){if(ve)try{let i=await Dl(ve.rev);if(!i)return;ve=i,(!St.open||St.classList.contains("viewer"))&&kn()}catch{}}Dd(()=>sd());window.addEventListener("focus",()=>sd());document.addEventListener("visibilitychange",()=>{document.hidden||sd()});document.addEventListener("click",i=>{gs&&!i.target.closest(".locWrap")&&(gs=!1,st===0&&ve&&Gt());let e=i.target.closest("button");if(!e||!ve)return;let t=e.dataset;if(e.id==="add")st===2?jh():st==="spaces"?jr({modal:St,getState:()=>ve,openModal:ys,onMutate:Lt}):Ml();else if(e.id==="clear")nd(n=>n.demo,{skipConfirm:!1});else if(e.id==="openSettings"||e.id==="settingsBtn")wl();else if(e.id==="themeBtn"){let s=(document.documentElement.dataset.theme==="dark"?"dark":"light")==="dark"?"light":"dark";document.documentElement.dataset.theme=s,e.textContent=s==="dark"?"\u2600\uFE0F":"\u{1F319}",Lt(r=>({...r,theme:s}),s==="dark"?"\u5DF2\u5207\u6362\u6DF1\u8272\u6A21\u5F0F":"\u5DF2\u5207\u6362\u6D45\u8272\u6A21\u5F0F",{keepModal:!0})}else if(t.page!==void 0)st=t.page==="home"||t.page==="spaces"?t.page:Number(t.page),An=!1,gs=!1,xt.clear(),kn();else if(t.filter!==void 0)On=t.filter,Gt();else if(t.pick!==void 0){let n=Number(t.pick);xt.has(n)?xt.delete(n):xt.add(n),Gt()}else if(t.show!==void 0)if(An&&st===0&&!St.open){let n=Number(t.show);xt.has(n)?xt.delete(n):xt.add(n),Gt()}else id(Ks(t.show));else if(t.fav!==void 0){Ea("light");let n=Number(t.fav);Lt(s=>({...s,items:s.items.map(r=>r.id===n?{...r,fav:!r.fav}:r)}),"",{keepModal:!0})}else if(t.markUsed!==void 0){let n=Number(t.markUsed),s=Ks(n)?.status||"normal";Lt(r=>({...r,items:r.items.map(o=>o.id===n?{...o,status:"used"}:o)}),"\u5DF2\u6807\u8BB0\u4E3A\u300C\u5DF2\u7528\u5B8C\u300D",{keepModal:!0,undoAction:()=>Lt(r=>({...r,items:r.items.map(o=>o.id===n?{...o,status:s}:o)}),"\u5DF2\u64A4\u9500\u72B6\u6001\u4FEE\u6539")})}else if(t.markReturned!==void 0){let n=Number(t.markReturned),s=Ks(n);Lt(r=>({...r,items:r.items.map(o=>o.id===n?{...o,status:"normal",lentTo:"",returnBy:""}:o)}),"\u5DF2\u6807\u8BB0\u4E3A\u5F52\u8FD8",{keepModal:!0,undoAction:()=>s?Lt(r=>({...r,items:r.items.map(o=>o.id===n?{...o,status:"lent",lentTo:s.lentTo,returnBy:s.returnBy}:o)}),"\u5DF2\u6062\u590D\u501F\u51FA\u72B6\u6001"):null})}else if(t.note!==void 0)jh(ve.notes.find(n=>n.id===Number(t.note)));else if(t.toggle!==void 0){let n=Number(t.toggle),s=ve.notes.find(r=>r.id===n);if(s&&!s.done&&s.repeat&&s.repeat!=="none"){let r=_d(s.when,s.repeat),o=Date.now()+Math.floor(Math.random()*1e3)+1,a={...s,id:o,done:!1,when:r};Lt(l=>({...l,notes:[a,...l.notes.map(c=>c.id===n?{...c,done:!0}:c)]}),`\u5DF2\u5B8C\u6210\uFF0C\u5DF2\u751F\u6210\u4E0B\u6B21\u91CD\u590D\u5907\u5FD8\uFF08${r.replace("T"," ")}\uFF09`,{keepModal:!0,undoAction:()=>Lt(l=>({...l,notes:l.notes.filter(c=>c.id!==o).map(c=>c.id===n?{...c,done:!1}:c)}),"\u5DF2\u64A4\u9500\u672C\u6B21\u5B8C\u6210")})}else Lt(r=>({...r,notes:r.notes.map(o=>o.id===n?{...o,done:!o.done}:o)}),"",{keepModal:!0})}});var Hm=ht();setInterval(()=>{ve&&(ht()!==Hm&&(Hm=ht(),kn()),Gl(ve))},3e4);Ud().then(i=>{ve=i;let e=new URLSearchParams(location.search),t=e.get("page");t==="spaces"||t==="home"?st=t:(t==="0"||t==="1"||t==="2")&&(st=Number(t)),kn(),e.get("action")==="add"&&Ml(),df(),hf(()=>{St.open?St.close():st!=="home"&&(st="home",kn())}),rr(ve)}).catch(()=>{Vm.textContent="\u8BF7\u5141\u8BB8\u6D4F\u89C8\u5668\u4F7F\u7528\u672C\u5730\u5B58\u50A8\u540E\u91CD\u8BD5"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
